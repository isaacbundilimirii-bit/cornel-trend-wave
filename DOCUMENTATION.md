# NEXT WAVE TRENDS — Complete Project Documentation

## Discover. Shop. Request. Source.

---

## TABLE OF CONTENTS

1. [Business Overview](#1-business-overview)
2. [Business Models](#2-business-models)
3. [Product Categories](#3-product-categories)
4. [Product Availability System](#4-product-availability-system)
5. [Product Sourcing System](#5-product-sourcing-system)
6. [Delivery System](#6-delivery-system)
7. [Payment Architecture](#7-payment-architecture)
8. [Order Management](#8-order-management)
9. [Customer Management](#9-customer-management)
10. [Administration System](#10-administration-system)
11. [Financial Management](#11-financial-management)
12. [Platform Architecture](#12-platform-architecture)
13. [Technology Stack](#13-technology-stack)
14. [Database Schema](#14-database-schema)
15. [API Reference](#15-api-reference)
16. [Security Requirements](#16-security-requirements)
17. [User Roles & Permissions](#17-user-roles--permissions)
18. [Business Workflows](#18-business-workflows)
19. [Third-Party Integrations](#19-third-party-integrations)
20. [Deployment Guide](#20-deployment-guide)
21. [Development Setup](#21-development-setup)
22. [15-Stage Development Plan](#22-15-stage-development-plan)

---

## 1. BUSINESS OVERVIEW

**Next Wave Trends** is a Kenya-based online shopping and product-sourcing business.

### Positioning
Discover. Shop. Request. Source.

### Core Value Proposition
One platform where customers can:
- **Discover** trending products across 8 categories
- **Shop** ready-to-order products with confirmed availability
- **Request** products they've seen elsewhere (TikTok, Instagram, Alibaba, etc.)
- **Source** products from international markets (primarily China)

### Operating Model
- **Asset-light** — no physical inventory initially
- **Hybrid** — conventional e-commerce + international sourcing
- **Procurement-on-demand** — products sourced after confirmed orders

### Location
Nairobi, Kenya
Phone: +254 759 051 333
Email: hello@nextwavetrends.co.ke

---

## 2. BUSINESS MODELS

### A. Ready-to-Order Shopping

| Aspect | Description |
|--------|-------------|
| **Availability** | Products confirmed available |
| **Purchase flow** | Browse → Add to cart → Checkout → Pay → Fulfil |
| **Payment timing** | Payment collected BEFORE procurement/fulfilment |
| **Fulfilment** | Local supplier delivery or international procurement |
| **Examples** | Phones in stock, fashion items available immediately |

### B. Pre-Order and Product Sourcing

| Aspect | Description |
|--------|-------------|
| **Availability** | Products NOT in local stock |
| **Purchase flow** | Customer requests → Admin researches → Quotation issued → Customer pays deposit/full → Procurement → Delivery |
| **Sourcing markets** | Primarily China (Alibaba, 1688, etc.) |
| **Payment timing** | Quotation first, then deposit or full payment based on order value |
| **Procurement** | Starts after payment agreement |
| **Lead time** | 2-6 weeks depending on supplier and shipping method |

### C. Wholesale and Bulk Orders

| Aspect | Description |
|--------|-------------|
| **Availability** | For retailers, businesses, institutions |
| **Minimum order** | Varies by product (50-100 units typical) |
| **Pricing** | Separately negotiated |
| **Payment terms** | Separately agreed |
| **Fulfilment** | Bulk delivery or pickup |

---

## 3. PRODUCT CATEGORIES

### Initial 8 Categories

| # | Category | Slug | Icon | Description |
|---|----------|------|------|-------------|
| 1 | Electronics & Gadgets | `electronics` | fa-bolt | Phones, tablets, laptops, earphones, smartwatches, speakers, accessories |
| 2 | Fashion | `fashion` | fa-shirt | Women's and men's clothing, dresses, shoes, handbags, accessories |
| 3 | Home & Kitchen | `home-kitchen` | fa-house | Appliances, kitchenware, household items, storage, home décor |
| 4 | Beauty & Personal Care | `beauty` | fa-spray-can | Skincare, beauty tools, haircare, grooming products |
| 5 | Baby & Children | `baby-children` | fa-baby | Baby essentials, toys, children's clothing, educational products |
| 6 | Automotive Accessories | `automotive` | fa-car | Car gadgets, vehicle accessories |
| 7 | Office, School & Lifestyle | `office-lifestyle` | fa-briefcase | Stationery, bags, office products, travel accessories |
| 8 | Wholesale & Bulk Orders | `wholesale` | fa-warehouse | For retailers, businesses, institutions |

### Subcategories (17 initial)

| Category | Subcategories |
|----------|--------------|
| Electronics | Phones, Tablets, Laptops, Earphones, Smartwatches, Speakers, Accessories |
| Fashion | Women's Clothing, Men's Clothing, Dresses, Shoes, Handbags |
| Home & Kitchen | Appliances, Kitchenware |
| Baby | Baby Essentials, Toys |
| Automotive | Car Gadgets |
| Office | Lifestyle |
| Wholesale | Wholesale |

### Category Management (Admin)
- Create, edit, deactivate, reorganize categories
- Add/edit subcategories
- Set sort order
- Upload category images
- SEO-friendly slugs

---

## 4. PRODUCT AVAILABILITY SYSTEM

### Four Availability Statuses

| Status | Code | Behavior | Purchase Flow |
|--------|------|----------|---------------|
| **Available for Order** | `available` | In stock or confirmed available | Add to cart → Checkout → Pay → Fulfil |
| **Pre-Order** | `pre_order` | Not in stock but can be procured | Add to cart (shows "Pre-order" label) → Checkout → Pay → Procure → Deliver |
| **Available on Request** | `on_request` | Needs supplier research first | "Request Quote" button → Admin researches → Quotation → Pay → Procure |
| **Out of Stock** | `out_of_stock` | Currently unavailable | No purchase button — shows "Notify when available" |

### UI Behavior

| Status | Product Card | Product Detail Page | Action Button |
|--------|--------------|-------------------|-------------|
| Available | Green "Available" badge | Green "In Stock" | "Add to Cart" (gold) |
| Pre-Order | Blue "Pre-Order" badge | Blue "Pre-Order" + arrival estimate | "Pre-Order Now" (blue) |
| On Request | Yellow "On Request" badge | Yellow "Request Quote" | "Request a Quote" (yellow) |
| Out of Stock | Grey "Out of Stock" badge | Red "Out of Stock" | "Notify Me" (grey, disabled) |

### Ordering Rules
- **Available**: Standard cart checkout, immediate payment
- **Pre-Order**: Cart checkout with pre-order label, payment before procurement
- **On Request**: Cannot add to cart — must request a quotation first
- **Out of Stock**: Cannot purchase — notification signup only

---

## 5. PRODUCT SOURCING SYSTEM

### Customer Portal — "My Sourcing Requests"

This is the **standout feature** that differentiates Next Wave Trends from ordinary online shops.

#### Customer Submission Flow

1. Customer visits "Request a Product" page
2. Customer provides:
   - **Product name** (text)
   - **Product description** (text, optional)
   - **Product link** (URL from TikTok, Instagram, Alibaba, 1688, Amazon, etc.)
   - **Product image** (file upload — picture of what they want)
   - **Quantity needed** (number)
   - **Source platform** (dropdown: TikTok, Instagram, Alibaba, 1688, Amazon, Other)
   - **Additional instructions** (text, optional)
3. Customer submits request
4. Request status: "Received"
5. Customer sees request in "My Sourcing Requests" portal

#### Sourcing Request Status Flow

```
Received → Researching → Quoted → Accepted/Rejected → Procured → Delivered
```

| Status | Meaning | Who updates |
|--------|---------|-------------|
| Received | Customer submitted request | System (auto) |
| Researching | Admin researching suppliers | Admin |
| Quoted | Quotation sent to customer | Admin |
| Accepted | Customer accepted quotation | Customer |
| Rejected | Customer rejected quotation | Customer |
| Procured | Product procured from supplier | Admin |
| Delivered | Product delivered to customer | Admin |

#### Admin Sourcing Workflow

1. Admin views new sourcing requests in dashboard
2. Admin researches suppliers (China, local)
3. Admin records:
   - Supplier details (name, country, contact, WeChat/WhatsApp)
   - Supplier product cost (in source currency)
   - International shipping cost
   - Customs and import expenses
   - Local transportation cost
   - Payment processing charges
   - Other operational costs
4. Admin calculates:
   - Total procurement cost
   - Selling price (with markup)
   - Expected profit
5. Admin generates quotation
6. Quotation sent to customer
7. Customer accepts or rejects
8. If accepted → convert to order → start procurement

#### Quotation Structure

| Field | Description |
|-------|-------------|
| Unit cost | Cost per unit from supplier |
| Total cost | Unit cost × quantity |
| Delivery cost | Shipping + customs + local transport |
| Grand total | Total cost + delivery cost + markup |
| Currency | KES (or source currency) |
| Deposit required | Amount or percentage for pre-orders |
| Estimated arrival | Timeframe (e.g., "2-3 weeks") |
| Valid until | Quotation expiry date |
| Status | Draft → Sent → Accepted/Rejected/Expired |

---

## 6. DELIVERY SYSTEM

### Three Fulfilment Options

| Option | Code | Description | Cost |
|--------|------|-------------|------|
| **Nairobi Delivery** | `nairobi` | Rider or courier within Nairobi | Ksh 250-350 |
| **Pickup** | `pickup` | Collect from agreed pickup point | FREE |
| **Upcountry Delivery** | `upcountry` | Parcel/courier to other towns | Ksh 400-600 |

### Delivery Management (Admin)

| Field | Description |
|-------|-------------|
| Courier company | Name of delivery company |
| Tracking reference | Tracking number from courier |
| Delivery status | Pending → Dispatched → In transit → Delivered |
| Delivery cost | Actual cost charged to customer |
| Actual delivery cost | Real cost paid (for profit calculation) |
| Delivery date | Estimated/actual delivery date |

### Delivery Charges

| Area | Time | Cost |
|------|------|------|
| Nairobi CBD & environs | Same day | Ksh 250 |
| Nairobi outer | Same/Next day | Ksh 350 |
| Major towns (Mombasa, Kisumu, Nakuru, Eldoret) | 1-2 days | Ksh 400 |
| Other areas countrywide | 2-3 days | Ksh 600 |
| Pickup (Nairobi shop) | Same day | FREE |
| Free delivery | Orders over Ksh 3,000 | FREE |

---

## 7. PAYMENT ARCHITECTURE

### Payment Methods

| Method | Code | Status | Description |
|--------|------|--------|-------------|
| **M-Pesa STK Push** | `mpesa_stk` | ⚠️ Manual | Daraja API — sends prompt to customer's phone |
| **M-Pesa PayBill** | `mpesa_paybill` | ⚠️ Manual | Customer pays to till/paybill, enters confirmation code |
| **KCB PayBill** | `kcb_paybill` | ❌ Not built | Customer pays to KCB paybill account |
| **Card Payment** | `card` | ❌ Not built | Visa/Mastercard via payment gateway |
| **Cash on Delivery** | `cod` | ✅ Working | Pay when order arrives |

### Payment Flow by Order Type

| Order Type | Payment Flow |
|-----------|-------------|
| Ready-to-Order | Full payment before fulfilment |
| Pre-Order | Deposit (agreed %) or full payment before procurement |
| Sourcing/Request | Quotation → Deposit or full payment based on agreement |
| Wholesale | Separately negotiated payment terms |

### Payment Records

| Field | Description |
|-------|-------------|
| Provider | mpesa, kcb, card, cod |
| Provider reference | Transaction ID / M-Pesa code |
| Amount | Amount paid |
| Status | pending, confirmed, failed, refunded |
| Deposit amount | If partial payment |
| Outstanding balance | Remaining amount |
| Raw data | Full API response (JSON) |

### Payment Security
- Never store card details
- Server-side verification only
- Transaction reconciliation
- Payment reference tracking
- Secure gateway integration

---

## 8. ORDER MANAGEMENT

### Order Statuses (8 stages)

| # | Status | Code | Description | Customer sees |
|---|--------|------|-------------|---------------|
| 1 | Order Received | `order_received` | Order placed by customer | "We've received your order" |
| 2 | Payment Confirmed | `payment_confirmed` | Payment verified | "Payment confirmed" |
| 3 | Supplier Confirmation | `supplier_confirmed` | Supplier confirms availability | "Supplier confirmed" |
| 4 | Procurement Underway | `procurement_underway` | Product being sourced | "We're sourcing your product" |
| 5 | In Transit | `in_transit` | Shipped from supplier country | "Your order is in transit" |
| 6 | Arrived in Kenya | `arrived_kenya` | Arrived in country | "Your order has arrived" |
| 7 | Out for Delivery | `out_for_delivery` | With courier | "Out for delivery" |
| 8 | Completed | `completed` | Delivered to customer | "Order completed" |

### Additional Statuses

| Status | Code | Description |
|--------|------|-------------|
| Cancelled | `cancelled` | Order cancelled |
| Refunded | `refunded` | Payment refunded |
| Delayed | `delayed` | Procurement/shipping delayed |
| Disputed | `disputed` | Customer raised issue |

### Order Types

| Type | Code | Description |
|------|------|-------------|
| Ready | `ready` | Ready-to-order product |
| Pre-Order | `pre_order` | Pre-ordered product |
| Sourcing | `sourcing` | Product sourced via request |
| Wholesale | `wholesale` | Bulk/wholesale order |

### Order Tracking (Customer Portal)

Customers see a progress timeline:
```
● Order Received    → ✓
● Payment Confirmed  → ✓
● Supplier Confirmed → ✓
● Procurement       → ◐ (in progress)
○ In Transit         → pending
○ Arrived in Kenya   → pending
○ Out for Delivery   → pending
○ Completed          → pending
```

### Admin Order Management
- View all orders
- Filter by status, type, date, customer
- Update order status
- Add internal notes (not visible to customer)
- Add tracking number
- Set estimated delivery date
- Record courier company
- Cancel/refund orders
- View payment status
- View profit margin per order

---

## 9. CUSTOMER MANAGEMENT

### Customer Account Fields

| Field | Description |
|-------|-------------|
| Full name | Required |
| Email address | Required (for OTP verification) |
| Phone number | Required (Kenyan format) |
| Password | Encrypted (bcrypt), min 8 chars, caps+lower+number+special |
| Role | customer / admin |
| Verified | Email verification status |
| Created at | Registration timestamp |

### Customer Profile (to build)

| Feature | Description |
|---------|-------------|
| Edit profile | Name, phone, email |
| Change password | With current password verification |
| Delivery addresses | Save multiple addresses |
| Order history | All past orders with status |
| Payment history | All payments made |
| Sourcing requests | All sourcing requests submitted |
| Quotations | All quotations received (accepted/rejected) |
| Notifications | In-app + email notifications |
| Wishlist | Saved products |

### Authentication

| Feature | Description |
|---------|-------------|
| Login | Phone or email + password |
| Signup | Name, phone, email, password + email OTP verification |
| Forgot password | Email OTP reset |
| JWT tokens | 30-day expiry, stored in localStorage |
| Session persistence | Token refresh on page load |
| Role-based access | customer / admin / staff roles |

---

## 10. ADMINISTRATION SYSTEM

### Admin Dashboard Modules

| # | Module | Status | Description |
|---|--------|--------|-------------|
| 1 | **Products** | ✅ Working | Add, edit, delete, image upload, stock toggle |
| 2 | **Categories** | ⚠️ DB only | Create, edit, reorder, activate/deactivate |
| 3 | **Suppliers** | ❌ Not built | Add, edit, contact details, ratings |
| 4 | **Customers** | ❌ Not built | View, search, manage customer accounts |
| 5 | **Sourcing Requests** | ❌ Not built | View, research, assign, quote |
| 6 | **Quotations** | ❌ Not built | Create, send, track, convert to order |
| 7 | **Orders** | ⚠️ Basic | View orders, update status |
| 8 | **Payments** | ❌ Not built | View, verify, reconcile, refunds |
| 9 | **Deliveries** | ❌ Not built | Assign courier, tracking, status |
| 10 | **Procurement** | ❌ Not built | Track procurement progress per order |
| 11 | **Expenses** | ❌ Not built | Record costs per order |
| 12 | **Profit Reports** | ❌ Not built | Revenue, costs, profit, margins |
| 13 | **Promos** | ✅ Working | Create, toggle, delete |
| 14 | **Notifications** | ✅ Working | Broadcast to all users |
| 15 | **Settings** | ⚠️ Basic | M-Pesa till, storage mode |
| 16 | **Reports** | ❌ Not built | Dashboard analytics |

### Dashboard Analytics (to build)

| Metric | Description |
|--------|-------------|
| Total revenue | Sum of all completed orders |
| Total costs | Sum of all procurement + delivery costs |
| Gross profit | Revenue - costs |
| Net profit | Gross profit - operational expenses |
| Pending orders | Orders awaiting payment/fulfilment |
| Sourcing requests | New requests awaiting research |
| Outstanding payments | Unpaid or partially paid orders |
| Low stock alerts | Products low or out of stock |
| Top-selling products | Best performers |
| Customer growth | New registrations over time |

---

## 11. FINANCIAL MANAGEMENT

### Cost Structure Per Order

| Cost Type | Description | Example |
|-----------|-------------|---------|
| Product purchase cost | Cost from supplier | Ksh 1,000 |
| International shipping | Air/sea freight | Ksh 500 |
| Customs & import | Duties and taxes | Ksh 200 |
| Local transportation | Courier to warehouse | Ksh 100 |
| Delivery to customer | Last-mile delivery | Ksh 250 |
| Payment processing | M-Pesa/card fees | Ksh 50 |
| Other operational | Packaging, handling | Ksh 50 |
| **Total cost** | | **Ksh 2,150** |

### Profit Calculation

| Field | Description |
|-------|-------------|
| Selling price | Price charged to customer | Ksh 4,000 |
| Total cost | Sum of all costs | Ksh 2,150 |
| Gross profit | Selling price - total cost | Ksh 1,850 |
| Gross margin | (Profit / Price) × 100 | 46.25% |
| Payment processing | M-Pesa/card fees | Ksh 50 |
| Net profit | Gross profit - processing | Ksh 1,800 |

### Financial Tracking Per Order

| Field | Description |
|-------|-------------|
| Estimated cost | Admin's estimate before procurement |
| Actual cost | Real cost after procurement |
| Estimated profit | Based on estimate |
| Actual profit | Based on actual costs |
| Variance | Difference between estimated and actual |
| Payment received | Amount paid by customer |
| Outstanding balance | Amount still owed |

### Financial Reports (to build)

| Report | Description |
|--------|-------------|
| Daily revenue | Total sales per day |
| Monthly P&L | Profit & loss statement |
| Product profitability | Which products make most profit |
| Sourcing profitability | Which sourcing requests are most profitable |
| Customer lifetime value | Revenue per customer over time |
| Expense breakdown | Where money is spent |
| Payment reconciliation | Match payments to orders |

---

## 12. PLATFORM ARCHITECTURE

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    NEXT WAVE TRENDS PLATFORM                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Website    │  │ Mobile App  │  │  Admin Dashboard    │  │
│  │  (HTML/CSS/  │  │ (Capacitor  │  │  (Admin panel)      │  │
│  │   JS)        │  │  wrapper)   │  │                     │  │
│  └──────┬───────┘  └──────┬──────┘  └──────────┬──────────┘  │
│         │                 │                    │              │
│         └─────────────────┼────────────────────┘              │
│                           │                                   │
│                    ┌──────▼──────┐                           │
│                    │  REST API   │                           │
│                    │  (Express)  │                           │
│                    └──────┬──────┘                           │
│                           │                                   │
│              ┌────────────┼────────────┐                     │
│              │            │            │                      │
│        ┌─────▼─────┐ ┌────▼────┐ ┌────▼─────┐               │
│        │PostgreSQL │ │ Storage │ │ Payments │               │
│        │ Database  │ │(S3/SWF/ │ │(M-Pesa/  │               │
│        │           │ │Cloudinary│ │KCB/Card)│               │
│        └───────────┘ └─────────┘ └──────────┘               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Shared Backend
- Website, mobile app, and admin dashboard all use the **same API**
- Single PostgreSQL database
- Centralized authentication
- Shared business logic

### Scalability
- Modular architecture — add features without breaking existing
- Category system is extensible
- Payment system supports multiple providers
- Storage system supports multiple providers
- Role-based access for future staff expansion

---

## 13. TECHNOLOGY STACK

| Component | Current Technology | Status |
|-----------|-------------------|--------|
| **Website** | HTML + CSS + JavaScript (vanilla) | ✅ Working |
| **Mobile App** | Capacitor (wraps website) | ✅ APK built |
| **Backend** | Node.js + Express.js | ✅ Working |
| **Database** | PostgreSQL | ✅ Working |
| **Auth** | JWT (jsonwebtoken) + bcrypt | ✅ Working |
| **File Upload** | Multer + SeaweedFS/S3/Cloudinary | ✅ Working |
| **Email** | Nodemailer (MailHog dev, Resend prod) | ✅ Working |
| **SMS/OTP** | Africa's Talking | ⚠️ Configured (sandbox) |
| **Payments** | M-Pesa (manual) | ⚠️ Partial |
| **Image Storage** | SeaweedFS (local) / S3 / Cloudinary | ✅ Working |
| **Hosting** | Render (Web Service + PostgreSQL) | ✅ Live |
| **Container** | Docker Compose (SeaweedFS + Postgres + MailHog) | ✅ Working |

### Recommended (from business document)

| Component | Recommended | Current |
|-----------|------------|---------|
| Website | Next.js | HTML/CSS/JS (simpler, working) |
| Mobile | React Native | Capacitor (wraps web, faster to ship) |
| Backend | Node.js / NestJS | Express.js (simpler, working) |
| Database | PostgreSQL | ✅ PostgreSQL |
| Admin | Custom dashboard | ✅ Custom admin panel |
| Payments | Daraja, KCB, card | ⚠️ Only M-Pesa manual |
| Storage | Cloudinary or S3 | ✅ Both supported |
| Hosting | Cloud infrastructure | ✅ Render |

---

## 14. DATABASE SCHEMA

### Current Tables (16)

| # | Table | Purpose | Status |
|---|-------|---------|--------|
| 1 | `users` | Customer + admin accounts | ✅ Working |
| 2 | `categories` | 8 product categories | ✅ Seeded |
| 3 | `subcategories` | 17 subcategories | ✅ Seeded |
| 4 | `suppliers` | Supplier contacts (China, local) | ✅ Created (empty) |
| 5 | `products` | Product catalog with ordering_type | ✅ 23 products seeded |
| 6 | `otps` | One-time passwords for verification | ✅ Working |
| 7 | `orders` | Customer orders with order_type, delivery_type | ✅ Created |
| 8 | `order_tracking` | 8-stage order progress tracking | ✅ Created (empty) |
| 9 | `payments` | Payment records per order | ✅ Created |
| 10 | `sourcing_requests` | Customer product requests | ✅ Created (empty) |
| 11 | `quotations` | Quotes sent to customers | ✅ Created (empty) |
| 12 | `wishlists` | Saved products per user | ✅ Working |
| 13 | `messages` | Contact form messages | ✅ Working |
| 14 | `settings` | System settings (M-Pesa till, etc.) | ✅ Working |
| 15 | `promos` | Promotional campaigns | ✅ Working |
| 16 | `media` | Uploaded file metadata | ✅ Working |
| 17 | `notifications` | In-app notifications | ✅ Working |

### Key Relationships

```
users (1) ──── (N) orders
users (1) ──── (N) sourcing_requests
users (1) ──── (N) quotations
users (1) ──── (N) wishlists
users (1) ──── (N) notifications
users (1) ──── (N) media

categories (1) ──── (N) subcategories
categories (1) ──── (N) products
subcategories (1) ──── (N) products
suppliers (1) ──── (N) products
suppliers (1) ──── (N) sourcing_requests

orders (1) ──── (N) order_tracking
orders (1) ──── (N) payments
sourcing_requests (1) ──── (1) quotations
quotations (1) ──── (1) orders
```

---

## 15. API REFERENCE

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Register new customer | No |
| POST | `/api/auth/login` | Login (phone or email + password) | No |
| POST | `/api/auth/otp/send` | Send OTP to phone/email | No |
| POST | `/api/auth/otp/verify` | Verify OTP code | No |
| POST | `/api/auth/reset/request` | Request password reset | No |
| POST | `/api/auth/reset/confirm` | Reset password with OTP | No |
| GET | `/api/auth/me` | Get current user | Yes |
| POST | `/api/auth/logout` | Logout | Yes |

### Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List all products | No |
| GET | `/api/products/:id` | Get product details | No |
| GET | `/api/products?category=electronics` | Filter by category | No |
| GET | `/api/products?ordering_type=available` | Filter by availability | No |
| GET | `/api/products?search=phone` | Search products | No |

### Categories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/categories` | List all categories | No |
| GET | `/api/categories/:slug` | Get category + subcategories | No |

### Sourcing (TO BUILD)

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/sourcing/request` | Submit sourcing request | Yes |
| GET | `/api/sourcing/my-requests` | Customer's sourcing requests | Yes |
| GET | `/api/sourcing/:id` | Get sourcing request details | Yes |
| POST | `/api/admin/sourcing` | Admin list all requests | Admin |
| PATCH | `/api/admin/sourcing/:id` | Update request status | Admin |
| POST | `/api/admin/sourcing/:id/quote` | Create quotation | Admin |
| POST | `/api/sourcing/:id/accept` | Customer accepts quote | Yes |
| POST | `/api/sourcing/:id/reject` | Customer rejects quote | Yes |

### Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/orders` | Create order | Yes |
| GET | `/api/orders/my-orders` | Customer's orders | Yes |
| GET | `/api/orders/:id` | Get order details | Yes |
| GET | `/api/orders/:id/tracking` | Get order tracking timeline | Yes |
| PATCH | `/api/admin/orders/:id/status` | Update order status | Admin |
| GET | `/api/admin/orders` | Admin list all orders | Admin |

### Payments

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/payments/mpesa/stk` | M-Pesa STK push | Yes |
| GET | `/api/payments/order/:id` | Get payment status | Yes |
| POST | `/api/payments/mpesa/callback` | M-Pesa callback (Daraja) | No |
| POST | `/api/payments/kcb/verify` | KCB payment verification | Yes |

### Admin

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/admin/products` | List all products | Admin |
| POST | `/api/admin/products` | Add/edit product | Admin |
| DELETE | `/api/admin/products/:id` | Delete product | Admin |
| PATCH | `/api/admin/products/:id/stock` | Toggle stock | Admin |
| POST | `/api/admin/upload` | Upload image | Admin |
| GET | `/api/admin/orders` | List all orders | Admin |
| GET | `/api/admin/suppliers` | List suppliers | Admin |
| POST | `/api/admin/suppliers` | Add supplier | Admin |
| GET | `/api/admin/sourcing` | List sourcing requests | Admin |
| GET | `/api/admin/quotations` | List quotations | Admin |
| GET | `/api/admin/payments` | List all payments | Admin |
| GET | `/api/admin/reports/profit` | Profit report | Admin |
| GET | `/api/admin/storage/health` | Storage health | Admin |
| GET | `/api/admin/settings/mpesa` | Get M-Pesa settings | Admin |
| PUT | `/api/admin/settings/mpesa` | Update M-Pesa settings | Admin |

### Public

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/health` | API health check | No |
| GET | `/api/storage/health` | Storage health | No |
| GET | `/api/promos` | Active promotions | No |
| GET | `/api/notifications` | Public notifications | No |
| POST | `/api/contact` | Contact form | No |

---

## 16. SECURITY REQUIREMENTS

### Authentication
- JWT tokens with 30-day expiry
- bcrypt password hashing (10 rounds)
- Password requirements: 8+ chars, uppercase, lowercase, number, special char
- Email OTP verification for signup and password reset
- Role-based access control (customer, admin, staff)

### File Security
- MIME type validation
- File extension whitelist
- Maximum file size: 10MB
- Unique file name generation (timestamp + random)
- Path traversal prevention
- Storage credentials on backend only
- Presigned URLs for private files (S3)

### API Security
- CORS configuration
- Rate limiting (to implement)
- Input sanitization (XSS prevention)
- SQL injection prevention (parameterized queries)
- JWT verification on all protected routes
- Admin role verification on admin routes

### Payment Security
- Never store card details
- Server-side payment verification
- Payment reference tracking
- Transaction reconciliation
- Secure payment gateway integrations

---

## 17. USER ROLES & PERMISSIONS

### Roles

| Role | Access Level | Description |
|------|-------------|-------------|
| `customer` | Basic | Browse, shop, request sourcing, track orders, manage own account |
| `admin` | Full | All customer access + full admin dashboard |
| `staff` (future) | Limited | Assigned modules (procurement, finance, delivery) |

### Permission Matrix

| Feature | Customer | Admin |
|---------|----------|-------|
| Browse products | ✅ | ✅ |
| Add to cart | ✅ | ✅ |
| Checkout | ✅ | ✅ |
| Submit sourcing request | ✅ | ✅ |
| View own orders | ✅ | ✅ |
| View all orders | ❌ | ✅ |
| Manage products | ❌ | ✅ |
| Manage categories | ❌ | ✅ |
| Manage suppliers | ❌ | ✅ |
| Manage customers | ❌ | ✅ |
| Create quotations | ❌ | ✅ |
| Update order status | ❌ | ✅ |
| View financial reports | ❌ | ✅ |
| Manage settings | ❌ | ✅ |
| Send notifications | ❌ | ✅ |

---

## 18. BUSINESS WORKFLOWS

### Workflow A: Ready-to-Order Purchase

```
Customer browses → Selects available product → Adds to cart → 
Checks out (select delivery) → Pays (M-Pesa/KCB/Card) →
Order received → Payment confirmed → Supplier confirmed →
Procurement underway → In transit → Arrived in Kenya →
Out for delivery → Completed
```

### Workflow B: Pre-Order Purchase

```
Customer browses → Selects pre-order product → Adds to cart →
Checks out → Pays (deposit or full) →
Order received → Payment confirmed → Supplier confirmed →
Procurement underway → In transit → Arrived in Kenya →
Out for delivery → Completed
```

### Workflow C: Product Sourcing (Request)

```
Customer finds product elsewhere → Submits sourcing request
(with image/link/description/quantity) →
Admin receives request → Researches suppliers →
Records costs → Creates quotation → Sends to customer →
Customer reviews quotation → Accepts or rejects →
If accepted: Convert to order → Customer pays →
Procurement starts → In transit → Arrived → Delivered
```

### Workflow D: Wholesale Order

```
Customer contacts admin → Negotiates pricing →
Admin creates custom order → Customer pays →
Procurement/bulk fulfillment → Delivery
```

---

## 19. THIRD-PARTY INTEGRATIONS

### Current

| Integration | Purpose | Status |
|-------------|---------|--------|
| PostgreSQL | Database | ✅ Working |
| Multer | File upload handling | ✅ Working |
| SeaweedFS | Local file storage | ✅ Working |
| AWS S3 | Cloud file storage | ✅ Code ready (needs credentials) |
| Cloudinary | Image optimization | ✅ Code ready (needs credentials) |
| Nodemailer | Email sending | ✅ Working |
| MailHog | Dev email testing | ✅ Working |
| Africa's Talking | SMS/OTP | ⚠️ Sandbox configured |
| JSON Web Tokens | Authentication | ✅ Working |
| bcrypt | Password hashing | ✅ Working |

### Required (not yet built)

| Integration | Purpose | Status |
|-------------|---------|--------|
| M-Pesa Daraja API | STK push payments | ⚠️ Manual mode only |
| KCB PayBill API | Bank payments | ❌ Not started |
| Card gateway (Stripe/Flutterwave) | Card payments | ❌ Not started |
| Google OAuth | Google sign-in | ❌ Button only |

---

## 20. DEPLOYMENT GUIDE

### Local Development

```bash
# 1. Start Docker (SeaweedFS + PostgreSQL + MailHog)
cd C:\projects\cornel-trend-wave
docker compose up -d

# 2. Install dependencies
npm install

# 3. Copy .env.example to .env
cp .env.example .env
# Edit .env with your database URL and settings

# 4. Run database migration + seed
npm run migrate:seed

# 5. Start the server
npm start

# 6. Open the site
# http://localhost:8090
```

### Production (Render)

```bash
# 1. Push to GitHub
git add -A
git commit -m "Production deploy"
git push origin main

# 2. Render auto-deploys
# Web Service: npm install && npm start
# PostgreSQL addon: DATABASE_URL set automatically

# 3. Environment variables on Render:
DATABASE_URL=postgres://...
JWT_SECRET=your-secret
ADMIN_PHONE=0712000000
ADMIN_PASSWORD=admin12345
STORAGE_PROVIDER=s3
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=...
```

### Admin Credentials (default)
- Phone: `0712000000`
- Password: `admin12345`

---

## 21. DEVELOPMENT SETUP

### Prerequisites
- Node.js 18+
- Docker Desktop
- Git

### Environment Variables

See `.env.example` for the complete list. Key variables:

```env
PORT=8090
NODE_ENV=development
DATABASE_URL=postgres://pguser:pgpass@localhost:5432/twave
JWT_SECRET=your-secret
ADMIN_PHONE=0712000000
ADMIN_PASSWORD=admin12345
STORAGE_PROVIDER=seaweedfs
SEAWEEDFS_MASTER_URL=http://localhost:9333
SEAWEEDFS_FILER_URL=http://localhost:8888
SMTP_HOST=localhost
SMTP_PORT=1025
AT_USERNAME=sandbox
```

### NPM Scripts

```bash
npm start          # Start the server
npm run migrate    # Run database migrations only
npm run seed       # Seed data only
npm run migrate:seed  # Migrate + seed
```

### Docker Commands

```bash
docker compose up -d     # Start all services
docker compose ps        # Check status
docker compose logs -f   # View logs
docker compose down      # Stop (keeps data)
docker compose down -v   # Stop + delete data (careful!)
```

---

## 22. 15-STAGE DEVELOPMENT PLAN

### Status as of November 2026

| Stage | Description | Status | Completion |
|-------|-------------|--------|------------|
| 01 | Business Architecture & Foundation | ⚠️ Partial | 50% — DB ready, business rules need implementation |
| 02 | Brand Identity & UI/UX | ⚠️ Basic | 30% — Logo + colors, needs design system |
| 03 | Homepage & Navigation | ⚠️ Partial | 40% — Homepage exists, needs 8-category nav |
| 04 | Product Categories & Catalogue | ⚠️ Partial | 60% — DB seeded, frontend needs update |
| 05 | Product Details & Availability | ❌ Not built | 20% — DB field exists, UI missing |
| 06 | Product Sourcing/Request System | ❌ Not built | 10% — DB tables exist, no UI/API |
| 07 | Customer Accounts | ⚠️ Basic | 50% — Login works, profile/address missing |
| 08 | Shopping Cart & Checkout | ⚠️ Partial | 50% — Cart works, needs ordering type logic |
| 09 | M-Pesa, KCB & Card Payments | ❌ Partial | 30% — M-Pesa manual only, KCB/card missing |
| 10 | Order Management & Tracking | ❌ Not built | 15% — DB tables exist, no tracking UI |
| 11 | Delivery & Pickup Management | ❌ Not built | 10% — DB field exists, no management UI |
| 12 | Admin Dashboard | ⚠️ Partial | 40% — Products/promos/notifications done, 11 modules missing |
| 13 | Supplier & Procurement | ❌ Not built | 10% — DB table exists, no UI/API/workflow |
| 14 | Financial Management | ❌ Not built | 5% — cost_price field exists, no calculations |
| 15 | Security & Deployment | ⚠️ Partial | 40% — JWT + roles, needs hardening/testing |

### Overall Completion: ~35%

### Priority Order for Next Development

1. **Stage 03** — Update homepage with 8-category navigation
2. **Stage 05** — Add availability statuses to product cards
3. **Stage 06** — Build sourcing request system (the standout feature)
4. **Stage 10** — Build order tracking page (8-stage timeline)
5. **Stage 09** — Add KCB PayBill + improve M-Pesa
6. **Stage 12** — Expand admin dashboard (suppliers, quotations, financials)
7. **Stage 14** — Financial management & profit reports
8. **Remaining stages** — Delivery, security, testing

---

## DOCUMENTATION VERSION

- **Version**: 1.0
- **Last updated**: November 2026
- **Project**: Next Wave Trends
- **Repository**: github.com/isaacbundilimirii-bit/cornel-trend-wave
- **Live URL**: https://next-wave-trends.onrender.com
- **Local URL**: http://localhost:8090

---

*Discover. Shop. Request. Source.*