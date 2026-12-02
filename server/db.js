// ===== Postgres pool + migrations + seed =====
require('dotenv').config();
const { Pool } = require('pg');
const config = require('./config');
const bcrypt = require('bcryptjs');

let pool = null;

function getPool() {
  if (!pool) {
    if (!config.pgConfig) {
      throw new Error('DATABASE_URL not configured');
    }
    pool = new Pool({
      ...config.pgConfig,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });
    pool.on('error', (err) => {
      console.error('Unexpected pg pool error:', err);
    });
  }
  return pool;
}

async function query(text, params) {
  return getPool().query(text, params);
}

// ===== Full schema =====
const MIGRATION_SQL = `
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Drop old tables (fresh start)
DROP TABLE IF EXISTS order_tracking CASCADE;
DROP TABLE IF EXISTS quotations CASCADE;
DROP TABLE IF EXISTS sourcing_requests CASCADE;
DROP TABLE IF EXISTS payments CASCADE;
DROP TABLE IF EXISTS media CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS promos CASCADE;
DROP TABLE IF EXISTS wishlists CASCADE;
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS settings CASCADE;
DROP TABLE IF EXISTS otps CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS subcategories CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS suppliers CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ===== USERS =====
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  email TEXT,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer',
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_uniq ON users(lower(email)) WHERE email IS NOT NULL;

-- ===== CATEGORIES (8 main categories) =====
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===== SUBCATEGORIES =====
CREATE TABLE IF NOT EXISTS subcategories (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  UNIQUE(category_id, slug)
);

-- ===== SUPPLIERS (for sourcing) =====
CREATE TABLE IF NOT EXISTS suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  country TEXT DEFAULT 'China',
  contact_person TEXT,
  email TEXT,
  phone TEXT,
  wechat TEXT,
  whatsapp TEXT,
  rating NUMERIC(2,1) DEFAULT 5.0,
  notes TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===== PRODUCTS =====
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  subcategory_id TEXT REFERENCES subcategories(id) ON DELETE SET NULL,
  sub TEXT,
  price INT NOT NULL,
  old_price INT,
  cost_price INT,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.5,
  reviews INT NOT NULL DEFAULT 0,
  img TEXT NOT NULL,
  images JSONB NOT NULL DEFAULT '[]',
  description TEXT,
  badge TEXT,
  -- Ordering type: 'available' | 'pre_order' | 'on_request' | 'out_of_stock'
  ordering_type TEXT NOT NULL DEFAULT 'available',
  supplier_id UUID REFERENCES suppliers(id) ON DELETE SET NULL,
  estimated_arrival TEXT,
  min_order_qty INT DEFAULT 1,
  bulk_pricing JSONB,
  in_stock BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS products_cat_idx ON products(category_id);
CREATE INDEX IF NOT EXISTS products_subcat_idx ON products(subcategory_id);
CREATE INDEX IF NOT EXISTS products_ordering_type_idx ON products(ordering_type);

-- ===== OTPS =====
CREATE TABLE IF NOT EXISTS otps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT NOT NULL,
  code TEXT NOT NULL,
  purpose TEXT NOT NULL DEFAULT 'verify',
  attempts INT NOT NULL DEFAULT 0,
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS otps_phone_idx ON otps(phone);

-- ===== ORDERS =====
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  items JSONB NOT NULL,
  total INT NOT NULL,
  subtotal INT NOT NULL DEFAULT 0,
  delivery_fee INT NOT NULL DEFAULT 0,
  -- Order type: 'ready' | 'pre_order' | 'sourcing' | 'wholesale'
  order_type TEXT NOT NULL DEFAULT 'ready',
  -- Delivery: 'nairobi' | 'upcountry' | 'pickup'
  delivery_type TEXT NOT NULL DEFAULT 'nairobi',
  delivery_address TEXT NOT NULL,
  delivery_instructions TEXT,
  pickup_point TEXT,
  -- Payment: 'mpesa' | 'card' | 'kcb_paybill' | 'cod'
  payment_method TEXT NOT NULL,
  payment_status TEXT NOT NULL DEFAULT 'pending',
  status TEXT NOT NULL DEFAULT 'order_received',
  tracking_number TEXT,
  estimated_delivery TIMESTAMPTZ,
  phone TEXT,
  email TEXT,
  customer_name TEXT,
  notes TEXT,
  quotation_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS orders_user_idx ON orders(user_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);

-- ===== ORDER TRACKING (8 stages) =====
CREATE TABLE IF NOT EXISTS order_tracking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  -- Stages: order_received | payment_confirmed | supplier_confirmed | procurement_underway | in_transit | arrived_kenya | out_for_delivery | completed
  stage TEXT NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS order_tracking_order_idx ON order_tracking(order_id);

-- ===== PAYMENTS =====
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT REFERENCES orders(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  provider_ref TEXT,
  phone TEXT,
  amount INT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  raw JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS payments_order_idx ON payments(order_id);

-- ===== SOURCING REQUESTS =====
-- Customers request products they've seen elsewhere
CREATE TABLE IF NOT EXISTS sourcing_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  -- What they want
  product_name TEXT,
  product_description TEXT,
  product_link TEXT,
  product_image_url TEXT,
  quantity INT NOT NULL DEFAULT 1,
  -- Source platform: 'tiktok' | 'instagram' | 'other'
  source_platform TEXT,
  -- Status: 'received' | 'researching' | 'quoted' | 'accepted' | 'declined' | 'procured'
  status TEXT NOT NULL DEFAULT 'received',
  -- Supplier info
  supplier_id UUID REFERENCES suppliers(id) ON DELETE SET NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS sourcing_user_idx ON sourcing_requests(user_id);
CREATE INDEX IF NOT EXISTS sourcing_status_idx ON sourcing_requests(status);

-- ===== QUOTATIONS =====
-- Quotes sent to customers for sourcing requests
CREATE TABLE IF NOT EXISTS quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sourcing_request_id UUID REFERENCES sourcing_requests(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  -- Pricing
  unit_cost INT NOT NULL,
  total_cost INT NOT NULL,
  delivery_cost INT,
  grand_total INT NOT NULL,
  currency TEXT DEFAULT 'KES',
  -- Terms
  deposit_required INT DEFAULT 0,
  deposit_percentage INT DEFAULT 0,
  estimated_arrival TEXT,
  valid_until TIMESTAMPTZ,
  -- Status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired'
  status TEXT NOT NULL DEFAULT 'draft',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS quotations_request_idx ON quotations(sourcing_request_id);

-- ===== WISHLISTS =====
CREATE TABLE IF NOT EXISTS wishlists (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, product_id)
);

-- ===== MESSAGES =====
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===== SETTINGS =====
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===== PROMOS =====
CREATE TABLE IF NOT EXISTS promos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  badge TEXT,
  discount_pct INT,
  product_ids TEXT[],
  starts_at TIMESTAMPTZ,
  ends_at TIMESTAMPTZ,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===== NOTIFICATIONS =====
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'info',
  link TEXT,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS notif_user_idx ON notifications(user_id);

-- ===== MEDIA =====
CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  stored_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  storage_provider TEXT NOT NULL DEFAULT 'seaweedfs',
  storage_key TEXT NOT NULL,
  cloudinary_public_id TEXT,
  media_url TEXT,
  media_type TEXT NOT NULL DEFAULT 'image',
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  entity_type TEXT,
  entity_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS media_user_idx ON media(user_id);
`;

// ===== Seed data =====
const SEED_CATEGORIES = [
  { id: 'cat_electronics', name: 'Electronics & Gadgets', slug: 'electronics', icon: 'fa-bolt', description: 'Phones, tablets, laptops, earphones, smartwatches, speakers and accessories', sort_order: 1 },
  { id: 'cat_fashion', name: 'Fashion', slug: 'fashion', icon: 'fa-shirt', description: "Women's and men's clothing, dresses, shoes, handbags and accessories", sort_order: 2 },
  { id: 'cat_home_kitchen', name: 'Home & Kitchen', slug: 'home-kitchen', icon: 'fa-house', description: 'Appliances, kitchenware, household items, storage and home décor', sort_order: 3 },
  { id: 'cat_beauty', name: 'Beauty & Personal Care', slug: 'beauty', icon: 'fa-spray-can', description: 'Skincare, beauty tools, haircare and grooming products', sort_order: 4 },
  { id: 'cat_baby', name: 'Baby & Children', slug: 'baby-children', icon: 'fa-baby', description: 'Baby essentials, toys, children\'s clothing and educational products', sort_order: 5 },
  { id: 'cat_automotive', name: 'Automotive Accessories', slug: 'automotive', icon: 'fa-car', description: 'Car gadgets and vehicle accessories', sort_order: 6 },
  { id: 'cat_office', name: 'Office, School & Lifestyle', slug: 'office-lifestyle', icon: 'fa-briefcase', description: 'Stationery, bags, office products and travel accessories', sort_order: 7 },
  { id: 'cat_wholesale', name: 'Wholesale & Bulk Orders', slug: 'wholesale', icon: 'fa-warehouse', description: 'For retailers, businesses and institutions', sort_order: 8 },
];

const SEED_SUBCATEGORIES = [
  // Electronics
  { id: 'sub_phones', category_id: 'cat_electronics', name: 'Phones', slug: 'phones' },
  { id: 'sub_tablets', category_id: 'cat_electronics', name: 'Tablets', slug: 'tablets' },
  { id: 'sub_laptops', category_id: 'cat_electronics', name: 'Laptops', slug: 'laptops' },
  { id: 'sub_earphones', category_id: 'cat_electronics', name: 'Earphones & Headphones', slug: 'earphones' },
  { id: 'sub_smartwatches', category_id: 'cat_electronics', name: 'Smartwatches', slug: 'smartwatches' },
  { id: 'sub_speakers', category_id: 'cat_electronics', name: 'Speakers', slug: 'speakers' },
  { id: 'sub_accessories', category_id: 'cat_electronics', name: 'Accessories', slug: 'accessories' },
  // Fashion
  { id: 'sub_women_clothing', category_id: 'cat_fashion', name: "Women's Clothing", slug: 'womens-clothing' },
  { id: 'sub_men_clothing', category_id: 'cat_fashion', name: "Men's Clothing", slug: 'mens-clothing' },
  { id: 'sub_dresses', category_id: 'cat_fashion', name: 'Dresses', slug: 'dresses' },
  { id: 'sub_shoes', category_id: 'cat_fashion', name: 'Shoes', slug: 'shoes' },
  { id: 'sub_handbags', category_id: 'cat_fashion', name: 'Handbags', slug: 'handbags' },
  // Home & Kitchen
  { id: 'sub_appliances', category_id: 'cat_home_kitchen', name: 'Appliances', slug: 'appliances' },
  { id: 'sub_kitchenware', category_id: 'cat_home_kitchen', name: 'Kitchenware', slug: 'kitchenware' },
  // Baby
  { id: 'sub_baby_essentials', category_id: 'cat_baby', name: 'Baby Essentials', slug: 'baby-essentials' },
  { id: 'sub_toys', category_id: 'cat_baby', name: 'Toys', slug: 'toys' },
  // Automotive
  { id: 'sub_car_gadgets', category_id: 'cat_automotive', name: 'Car Gadgets', slug: 'car-gadgets' },
];

const SEED_PRODUCTS = [
  // Electronics - Phones
  { id: 'p_phone_1', name: 'Samsung Galaxy A05 - 6.7", 4GB/128GB', category_id: 'cat_electronics', subcategory_id: 'sub_phones', sub: 'Phones', price: 13999, old_price: 16999, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=70', badge: 'Hot', ordering_type: 'available', description: '6.7" HD+ display, 4GB RAM, 128GB storage, Dual SIM.' },
  { id: 'p_phone_2', name: 'Tecno Spark 10 - 6.8", 8GB/256GB', category_id: 'cat_electronics', subcategory_id: 'sub_phones', sub: 'Phones', price: 11999, old_price: 14999, img: 'https://images.unsplash.com/photo-1598327495783-43b2c4f4f4f4?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'Big 6.8" display, 8GB RAM, 256GB storage.' },
  { id: 'p_phone_3', name: 'iPhone 15 Pro Max - 256GB', category_id: 'cat_electronics', subcategory_id: 'sub_phones', sub: 'Phones', price: 185000, old_price: 195000, img: 'https://images.unsplash.com/photo-1632661674588-890c1d6a6e6e?auto=format&fit=crop&w=600&q=70', badge: 'Best', ordering_type: 'pre_order', description: 'A17 Pro chip, titanium body, Pro camera system. Pre-order — arrives in 2-3 weeks.' },
  // Electronics - Earphones
  { id: 'p_ear_1', name: 'Wireless Earbuds Pro - ANC, Bluetooth 5.3', category_id: 'cat_electronics', subcategory_id: 'sub_earphones', sub: 'Earphones', price: 2499, old_price: 3500, img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=70', badge: 'Hot', ordering_type: 'available', description: 'Active noise cancellation, 30h playtime.' },
  { id: 'p_ear_2', name: 'JBL Tune Buds - Wireless', category_id: 'cat_electronics', subcategory_id: 'sub_earphones', sub: 'Earphones', price: 3500, img: 'https://images.unsplash.com/photo-1590658268063-1b3b4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'JBL Pure Bass Sound, 40h battery.' },
  // Electronics - Smartwatches
  { id: 'p_watch_1', name: 'Smart Watch Series 9 - GPS + Cellular', category_id: 'cat_electronics', subcategory_id: 'sub_smartwatches', sub: 'Smartwatches', price: 8999, old_price: 12000, img: 'https://images.unsplash.com/photo-1546868871-7041f2a554f4?auto=format&fit=crop&w=600&q=70', badge: 'New', ordering_type: 'available', description: 'Heart rate, SpO2, 100+ sport modes, 7-day battery.' },
  // Electronics - Speakers
  { id: 'p_speaker_1', name: 'JBL Go 3 - Waterproof Bluetooth Speaker', category_id: 'cat_electronics', subcategory_id: 'sub_speakers', sub: 'Speakers', price: 4299, old_price: 5500, img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'IP67 waterproof, 5h playtime, bold JBL sound.' },
  // Electronics - Accessories
  { id: 'p_acc_1', name: 'Power Bank 20,000mAh - Fast Charge', category_id: 'cat_electronics', subcategory_id: 'sub_accessories', sub: 'Accessories', price: 1899, old_price: 2500, img: 'https://images.unsplash.com/photo-1583863998132-6f63b5c4f4f4?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: '22.5W fast charge, dual USB + USB-C.' },
  { id: 'p_acc_2', name: 'USB-C Fast Charger 65W - GaN', category_id: 'cat_electronics', subcategory_id: 'sub_accessories', sub: 'Accessories', price: 1299, old_price: 1800, img: 'https://images.unsplash.com/photo-15888783683683683-8e8e8e8e8e8e?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: '65W GaN, charges phones, tablets and laptops.' },
  // Fashion
  { id: 'p_fash_1', name: 'Oversized Graphic Tee - Cotton', category_id: 'cat_fashion', subcategory_id: 'sub_women_clothing', sub: "Women's Clothing", price: 999, old_price: 1500, img: 'https://images.unsplash.com/photo-1521572163474-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge: 'New', ordering_type: 'available', description: '100% cotton oversized tee, unisex fit.' },
  { id: 'p_fash_2', name: 'Slim Denim Jeans - Stretch Fit', category_id: 'cat_fashion', subcategory_id: 'sub_men_clothing', sub: "Men's Clothing", price: 1799, old_price: 2500, img: 'https://images.unsplash.com/photo-1542272604-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'Slim-fit stretch denim, mid-rise.' },
  { id: 'p_fash_3', name: 'Summer Floral Dress', category_id: 'cat_fashion', subcategory_id: 'sub_dresses', sub: 'Dresses', price: 2299, old_price: 3200, img: 'https://images.unsplash.com/photo-1496747611176-8f4f4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge: 'New', ordering_type: 'available', description: 'Lightweight floral dress, adjustable straps.' },
  { id: 'p_fash_4', name: 'Street Sneakers - Lightweight', category_id: 'cat_fashion', subcategory_id: 'sub_shoes', sub: 'Shoes', price: 3499, old_price: 5000, img: 'https://images.unsplash.com/photo-1549298916-b41d501d5f5f?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'Lightweight knit upper, cushioned sole.' },
  { id: 'p_fash_5', name: 'Designer Handbag - Crossbody', category_id: 'cat_fashion', subcategory_id: 'sub_handbags', sub: 'Handbags', price: 2999, old_price: 4200, img: 'https://images.unsplash.com/photo-1584987855483-1a3a3a3a3a3a?auto=format&fit=crop&w=600&q=70', ordering_type: 'on_request', description: 'Stylish crossbody bag. Available on request — we source on order.' },
  // Home & Kitchen
  { id: 'p_home_1', name: 'Air Fryer 5L - Digital', category_id: 'cat_home_kitchen', subcategory_id: 'sub_appliances', sub: 'Appliances', price: 6500, old_price: 8500, img: 'https://images.unsplash.com/photo-1626818488f4f4f4f4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge: 'Hot', ordering_type: 'available', description: '5L capacity, 8 presets, rapid air technology.' },
  { id: 'p_home_2', name: 'Non-Stick Cookware Set - 10 Piece', category_id: 'cat_home_kitchen', subcategory_id: 'sub_kitchenware', sub: 'Kitchenware', price: 4500, old_price: 6000, img: 'https://images.unsplash.com/photo-1585252525252?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: '10-piece set, non-stick, dishwasher safe.' },
  // Baby
  { id: 'p_baby_1', name: 'Baby Monitor - Video & Audio', category_id: 'cat_baby', subcategory_id: 'sub_baby_essentials', sub: 'Baby Essentials', price: 5500, old_price: 7000, img: 'https://images.unsplash.com/photo-1600555757575?auto=format&fit=crop&w=600&q=70', ordering_type: 'pre_order', description: 'HD video, night vision, 2-way audio. Pre-order — arrives in 2 weeks.' },
  { id: 'p_baby_2', name: 'Educational Building Blocks - 100pc', category_id: 'cat_baby', subcategory_id: 'sub_toys', sub: 'Toys', price: 1200, old_price: 1800, img: 'https://images.unsplash.com/photo-1587654774774?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: '100 pieces, non-toxic, ages 3+.' },
  // Automotive
  { id: 'p_auto_1', name: 'Car Phone Mount - Magnetic Wireless Charger', category_id: 'cat_automotive', subcategory_id: 'sub_car_gadgets', sub: 'Car Gadgets', price: 1800, old_price: 2500, img: 'https://images.unsplash.com/photo-1599561341341?auto=format&fit=crop&w=600&q=70', badge: 'New', ordering_type: 'available', description: '15W wireless charging, magnetic mount, fits all phones.' },
  { id: 'p_auto_2', name: 'Dash Cam 4K - Dual Channel', category_id: 'cat_automotive', subcategory_id: 'sub_car_gadgets', sub: 'Car Gadgets', price: 8500, old_price: 11000, img: 'https://images.unsplash.com/photo-1588585858585?auto=format&fit=crop&w=600&q=70', ordering_type: 'pre_order', description: '4K front + 1080p rear, GPS, night vision. Pre-order.' },
  // Office
  { id: 'p_office_1', name: 'Laptop Backpack - Anti-Theft 25L', category_id: 'cat_office', sub: 'Lifestyle', price: 2500, old_price: 3500, img: 'https://images.unsplash.com/photo-1588585858585?auto=format&fit=crop&w=600&q=70', ordering_type: 'available', description: 'Anti-theft, USB charging port, water-resistant.' },
  // Wholesale
  { id: 'p_wholesale_1', name: 'Bulk Earbuds - 50 Units Minimum', category_id: 'cat_wholesale', sub: 'Wholesale', price: 1800, img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=70', ordering_type: 'on_request', description: 'Minimum 50 units. Contact for pricing. Sourced from China.' },
  { id: 'p_wholesale_2', name: 'Bulk Phone Cases - 100 Units Minimum', category_id: 'cat_wholesale', sub: 'Wholesale', price: 50, img: 'https://images.unsplash.com/photo-1601593346745-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type: 'on_request', description: 'Minimum 100 units. Various models available. Contact for quote.' },
];

async function migrate() {
  const p = getPool();
  console.log('[db] Running migrations...');
  await p.query(MIGRATION_SQL);
  console.log('[db] Migrations applied');
}

async function seed() {
  const p = getPool();
  console.log('[db] Seeding...');

  // Seed categories
  for (const cat of SEED_CATEGORIES) {
    await p.query(
      `INSERT INTO categories (id, name, slug, icon, description, sort_order, active)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, slug=EXCLUDED.slug, icon=EXCLUDED.icon, description=EXCLUDED.description, sort_order=EXCLUDED.sort_order`,
      [cat.id, cat.name, cat.slug, cat.icon, cat.description, cat.sort_order, true]
    );
  }
  console.log('[db] Seeded ' + SEED_CATEGORIES.length + ' categories');

  // Seed subcategories
  for (const sub of SEED_SUBCATEGORIES) {
    await p.query(
      `INSERT INTO subcategories (id, category_id, name, slug, sort_order)
       VALUES ($1,$2,$3,$4,0)
       ON CONFLICT (id) DO UPDATE SET name=EXCLUDED.name, slug=EXCLUDED.slug`,
      [sub.id, sub.category_id, sub.name, sub.slug]
    );
  }
  console.log('[db] Seeded ' + SEED_SUBCATEGORIES.length + ' subcategories');

  // Seed products
  let productCount = 0;
  for (const prod of SEED_PRODUCTS) {
    await p.query(
      `INSERT INTO products (id, name, category_id, subcategory_id, sub, price, old_price, rating, reviews, img, images, description, badge, ordering_type, in_stock)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, category_id=EXCLUDED.category_id, subcategory_id=EXCLUDED.subcategory_id,
         sub=EXCLUDED.sub, price=EXCLUDED.price, old_price=EXCLUDED.old_price,
         img=EXCLUDED.img, images=EXCLUDED.images, description=EXCLUDED.description,
         badge=EXCLUDED.badge, ordering_type=EXCLUDED.ordering_type, in_stock=EXCLUDED.in_stock,
         updated_at=NOW()`,
      [
        prod.id, prod.name, prod.category_id, prod.subcategory_id, prod.sub,
        prod.price, prod.old_price || null, 4.5, Math.floor(Math.random() * 200) + 20,
        prod.img, JSON.stringify([prod.img]), prod.description, prod.badge || null,
        prod.ordering_type || 'available',
        (prod.ordering_type === 'out_of_stock') ? false : true
      ]
    );
    productCount++;
  }
  console.log('[db] Seeded ' + productCount + ' products');

  // Create admin user if not exists
  const adminPhone = process.env.ADMIN_PHONE || '0712000000';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin12345';
  const adminName = process.env.ADMIN_NAME || 'Shop Admin';
  
  const existingAdmin = await p.query('SELECT id FROM users WHERE phone = $1', [adminPhone]);
  if (existingAdmin.rows.length === 0) {
    const hash = await bcrypt.hash(adminPassword, 10);
    await p.query(
      'INSERT INTO users (name, phone, password_hash, role, verified) VALUES ($1,$2,$3,$4,true)',
      [adminName, adminPhone, hash, 'admin']
    );
    console.log('[db] Created admin user ' + adminPhone);
  } else {
    console.log('[db] Admin user already exists');
  }
}

async function migrateAndSeed() {
  await migrate();
  await seed();
  console.log('[db] Migration + seed complete');
}

// CLI: node server/db.js migrate | seed | migrate:seed
if (require.main === module) {
  const cmd = process.argv[2];
  (async () => {
    try {
      if (cmd === 'migrate') await migrate();
      else if (cmd === 'seed') await seed();
      else if (cmd === 'migrate:seed' || !cmd) await migrateAndSeed();
      else { console.log('Usage: node server/db.js [migrate|seed|migrate:seed]'); }
      process.exit(0);
    } catch (e) {
      console.error(e); process.exit(1);
    }
  })();
}

module.exports = { getPool, query, migrate, seed, migrateAndSeed };