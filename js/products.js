/* ===== Next Wave Trends — Product catalogue (restructured) ===== */
window.CTW_PRODUCTS = [
  // ---------- ELECTRONICS: PHONES ----------
  { id:'p_phone_1', name:'Samsung Galaxy A05 - 6.7", 4GB/128GB, Dual SIM', cat:'cat_electronics', sub:'Phones', price:13999, oldPrice:16999, rating:4.6, reviews:214, img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=70', badge:'Hot', ordering_type:'available', description:'6.7" HD+ display, 4GB RAM, 128GB storage, 50MP dual camera, 5000mAh battery, Dual SIM. Genuine Samsung Kenya with 1-year warranty.' },
  { id:'p_phone_2', name:'Tecno Spark 10 - 6.8", 8GB/256GB', cat:'cat_electronics', sub:'Phones', price:11999, oldPrice:14999, rating:4.5, reviews:156, img:'https://images.unsplash.com/photo-1598327105624-f4f4f4f4f4f4?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'Big 6.8" display, 8GB RAM, 256GB storage, 5000mAh battery.' },
  { id:'p_phone_3', name:'iPhone 15 Pro Max - 256GB', cat:'cat_electronics', sub:'Phones', price:185000, oldPrice:195000, rating:4.9, reviews:89, img:'https://images.unsplash.com/photo-1632661674588-890c1d6a6e6e?auto=format&fit=crop&w=600&q=70', badge:'Best', ordering_type:'pre_order', description:'A17 Pro chip, titanium body, Pro camera system. Pre-order — arrives in 2-3 weeks.', estimated_arrival:'2-3 weeks' },
  // ---------- ELECTRONICS: EARPHONES ----------
  { id:'p_ear_1', name:'Wireless Earbuds Pro - ANC, Bluetooth 5.3', cat:'cat_electronics', sub:'Earphones', price:2499, oldPrice:3500, rating:4.8, reviews:301, img:'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=70', badge:'Hot', ordering_type:'available', description:'Active noise cancellation, 30h playtime with case, touch controls, IPX5.' },
  { id:'p_ear_2', name:'JBL Tune Buds - Wireless', cat:'cat_electronics', sub:'Earphones', price:3500, oldPrice:4500, rating:4.7, reviews:178, img:'https://images.unsplash.com/photo-1590658268063-1b3b4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'JBL Pure Bass Sound, 40h battery, Bluetooth 5.3.' },
  // ---------- ELECTRONICS: SMARTWATCHES ----------
  { id:'p_watch_1', name:'Smart Watch Series 9 - GPS + Cellular', cat:'cat_electronics', sub:'Smartwatches', price:8999, oldPrice:12000, rating:4.6, reviews:89, img:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=70', badge:'New', ordering_type:'available', description:'Heart rate, SpO2, 100+ sport modes, 7-day battery.' },
  // ---------- ELECTRONICS: SPEAKERS ----------
  { id:'p_speaker_1', name:'JBL Go 3 - Waterproof Bluetooth Speaker', cat:'cat_electronics', sub:'Speakers', price:4299, oldPrice:5500, rating:4.7, reviews:95, img:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'IP67 waterproof, 5h playtime, bold JBL sound.' },
  // ---------- ELECTRONICS: ACCESSORIES ----------
  { id:'p_acc_1', name:'Power Bank 20,000mAh - Fast Charge', cat:'cat_electronics', sub:'Accessories', price:1899, oldPrice:2500, rating:4.7, reviews:156, img:'https://images.unsplash.com/photo-1583863998132-6f63b5c4f4f4?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'22.5W fast charge, dual USB + USB-C, LED display.' },
  { id:'p_acc_2', name:'USB-C Fast Charger 65W - GaN', cat:'cat_electronics', sub:'Accessories', price:1299, oldPrice:1800, rating:4.6, reviews:112, img:'https://images.unsplash.com/photo-1588878363882-8e8e8e8e8e8e?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'65W GaN, charges phones, tablets and laptops.' },
  // ---------- FASHION: WOMEN'S CLOTHING ----------
  { id:'p_fash_1', name:'Oversized Graphic Tee - Cotton, Unisex', cat:'cat_fashion', sub:"Women's Clothing", price:999, oldPrice:1500, rating:4.6, reviews:124, img:'https://images.unsplash.com/photo-1521572163474-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge:'New', ordering_type:'available', description:'100% cotton oversized tee, unisex fit, sizes M-XXL.' },
  // ---------- FASHION: MEN'S CLOTHING ----------
  { id:'p_fash_2', name:'Slim Denim Jeans - Stretch Fit', cat:'cat_fashion', sub:"Men's Clothing", price:1799, oldPrice:2500, rating:4.5, reviews:89, img:'https://images.unsplash.com/photo-1542272604-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'Slim-fit stretch denim, mid-rise, sizes 28-38.' },
  // ---------- FASHION: DRESSES ----------
  { id:'p_fash_3', name:'Summer Floral Dress', cat:'cat_fashion', sub:'Dresses', price:2299, oldPrice:3200, rating:4.7, reviews:112, img:'https://images.unsplash.com/photo-1496747611176-8f4f4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge:'New', ordering_type:'available', description:'Lightweight floral dress, adjustable straps, sizes XS-XL.' },
  // ---------- FASHION: SHOES ----------
  { id:'p_fash_4', name:'Street Sneakers - Lightweight', cat:'cat_fashion', sub:'Shoes', price:3499, oldPrice:5000, rating:4.6, reviews:78, img:'https://images.unsplash.com/photo-1549298916-b41d501d5f5f?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'Lightweight knit upper, cushioned sole, sizes 39-45.' },
  // ---------- FASHION: HANDBAGS ----------
  { id:'p_fash_5', name:'Designer Handbag - Crossbody', cat:'cat_fashion', sub:'Handbags', price:2999, oldPrice:4200, rating:4.5, reviews:56, img:'https://images.unsplash.com/photo-1584987855483-1a3a3a3a3a3a?auto=format&fit=crop&w=600&q=70', ordering_type:'on_request', description:'Stylish crossbody bag. Available on request — we source on order.' },
  // ---------- HOME & KITCHEN: APPLIANCES ----------
  { id:'p_home_1', name:'Air Fryer 5L - Digital', cat:'cat_home_kitchen', sub:'Appliances', price:6500, oldPrice:8500, rating:4.7, reviews:145, img:'https://images.unsplash.com/photo-1626818488f4f4f4f4f4f4f4f?auto=format&fit=crop&w=600&q=70', badge:'Hot', ordering_type:'available', description:'5L capacity, 8 presets, rapid air technology, dishwasher safe.' },
  // ---------- HOME & KITCHEN: KITCHENWARE ----------
  { id:'p_home_2', name:'Non-Stick Cookware Set - 10 Piece', cat:'cat_home_kitchen', sub:'Kitchenware', price:4500, oldPrice:6000, rating:4.5, reviews:67, img:'https://images.unsplash.com/photo-1585252525252?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'10-piece set, non-stick, dishwasher safe.' },
  // ---------- BABY: ESSENTIALS ----------
  { id:'p_baby_1', name:'Baby Monitor - Video & Audio', cat:'cat_baby', sub:'Baby Essentials', price:5500, oldPrice:7000, rating:4.6, reviews:34, img:'https://images.unsplash.com/photo-1600555757575?auto=format&fit=crop&w=600&q=70', ordering_type:'pre_order', description:'HD video, night vision, 2-way audio. Pre-order — arrives in 2 weeks.', estimated_arrival:'2 weeks' },
  // ---------- BABY: TOYS ----------
  { id:'p_baby_2', name:'Educational Building Blocks - 100pc', cat:'cat_baby', sub:'Toys', price:1200, oldPrice:1800, rating:4.5, reviews:89, img:'https://images.unsplash.com/photo-1587654774774?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'100 pieces, non-toxic, ages 3+.' },
  // ---------- AUTOMOTIVE ----------
  { id:'p_auto_1', name:'Car Phone Mount - Magnetic Wireless Charger', cat:'cat_automotive', sub:'Car Gadgets', price:1800, oldPrice:2500, rating:4.6, reviews:78, img:'https://images.unsplash.com/photo-1599561341341?auto=format&fit=crop&w=600&q=70', badge:'New', ordering_type:'available', description:'15W wireless charging, magnetic mount, fits all phones.' },
  { id:'p_auto_2', name:'Dash Cam 4K - Dual Channel', cat:'cat_automotive', sub:'Car Gadgets', price:8500, oldPrice:11000, rating:4.7, reviews:45, img:'https://images.unsplash.com/photo-1588585858585?auto=format&fit=crop&w=600&q=70', ordering_type:'pre_order', description:'4K front + 1080p rear, GPS, night vision. Pre-order.', estimated_arrival:'3 weeks' },
  // ---------- OFFICE ----------
  { id:'p_office_1', name:'Laptop Backpack - Anti-Theft 25L', cat:'cat_office', sub:'Lifestyle', price:2500, oldPrice:3500, rating:4.6, reviews:67, img:'https://images.unsplash.com/photo-1588585858585?auto=format&fit=crop&w=600&q=70', ordering_type:'available', description:'Anti-theft, USB charging port, water-resistant, 25L capacity.' },
  // ---------- WHOLESALE ----------
  { id:'p_ws_1', name:'Bulk Wireless Earbuds - 50 Units Min', cat:'cat_wholesale', sub:'Wholesale', price:1800, rating:4.5, reviews:12, img:'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=70', ordering_type:'on_request', description:'Minimum 50 units. Contact for bulk pricing. Sourced from China.' },
  { id:'p_ws_2', name:'Bulk Phone Cases - 100 Units Min', cat:'cat_wholesale', sub:'Wholesale', price:50, rating:4.3, reviews:8, img:'https://images.unsplash.com/photo-1601593346745-7f3c4f4f4f4f?auto=format&fit=crop&w=600&q=70', ordering_type:'on_request', description:'Minimum 100 units. Various models. Contact for quote.' }
];

// Categories metadata for the UI
window.CTW_CATEGORIES = [
  { id:'cat_electronics', name:'Electronics & Gadgets', slug:'electronics', icon:'fa-bolt', description:'Phones, tablets, laptops, earphones, smartwatches, speakers and accessories' },
  { id:'cat_fashion', name:'Fashion', slug:'fashion', icon:'fa-shirt', description:"Women's and men's clothing, dresses, shoes, handbags and accessories" },
  { id:'cat_home_kitchen', name:'Home & Kitchen', slug:'home-kitchen', icon:'fa-house', description:'Appliances, kitchenware, household items, storage and home décor' },
  { id:'cat_beauty', name:'Beauty & Personal Care', slug:'beauty', icon:'fa-spray-can', description:'Skincare, beauty tools, haircare and grooming products' },
  { id:'cat_baby', name:'Baby & Children', slug:'baby-children', icon:'fa-baby', description:'Baby essentials, toys, children\'s clothing and educational products' },
  { id:'cat_automotive', name:'Automotive Accessories', slug:'automotive', icon:'fa-car', description:'Car gadgets and vehicle accessories' },
  { id:'cat_office', name:'Office, School & Lifestyle', slug:'office-lifestyle', icon:'fa-briefcase', description:'Stationery, bags, office products and travel accessories' },
  { id:'cat_wholesale', name:'Wholesale & Bulk Orders', slug:'wholesale', icon:'fa-warehouse', description:'For retailers, businesses and institutions' }
];