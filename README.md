# Ghalia - Handmade Accessories E-Commerce

A beautiful, full-featured e-commerce platform for handmade accessories built with Next.js, Tailwind CSS, PostgreSQL, and Stripe.

## Features

### 🛍️ Product Showcase
- Beautiful product gallery with image browsing
- Category-based browsing (Jewelry, Bags, Scarves, Leather Goods)
- Product detail pages with full descriptions, materials, and dimensions
- Related products recommendations
- SEO-optimized metadata

### 👩‍🎨 Artisan Profiles
- Dedicated artisan pages with personal stories
- Craft process timeline ("How It's Made")
- Product collections by artisan
- Social media links

### 🛒 Shopping Experience
- Client-side shopping cart with localStorage persistence
- Stripe Checkout integration for secure payments
- Multiple shipping options
- Order confirmation page
- Coupon/discount code support

### ✨ Custom Orders
- Custom order request form with design details
- Budget range specification
- Deadline tracking
- Admin review workflow
- 4-step process guide

### ⭐ Customer Reviews
- Star rating system (1-5)
- Review submission form
- Photo upload support (via Cloudinary)
- Verified purchase badges
- Admin moderation queue

### 📸 Instagram Integration
- Instagram feed display on homepage
- API endpoint for syncing posts
- Admin-managed content

### 📧 Newsletter
- Email subscription with re-activation support
- Admin subscriber management

### 🔐 Admin Dashboard
- Secure admin authentication (NextAuth.js)
- Dashboard with analytics overview
- Product inventory management
- Order management with status tracking
- Review moderation system
- Custom order request management
- Newsletter subscriber list
- Low stock alerts

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **PostgreSQL** | Primary database |
| **Prisma ORM** | Database access and migrations |
| **NextAuth.js** | Admin authentication |
| **Stripe** | Payment processing |
| **Cloudinary** | Image management and CDN |
| **Lucide React** | Icon library |
| **Framer Motion** | Animations |
| **React Hot Toast** | Toast notifications |

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Stripe account
- Cloudinary account (optional, for images)

### Environment Variables

Copy `.env.local` and fill in your values:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ghalia"

# NextAuth
AUTH_SECRET="generate-with-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud"
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."

# Instagram
INSTAGRAM_ACCESS_TOKEN="..."
INSTAGRAM_USER_ID="..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_APP_NAME="Ghalia"

# Cron (optional, for Instagram sync)
CRON_SECRET="your-cron-secret"
```

### Installation

```bash
# Install dependencies
npm install

# Setup database
npx prisma migrate dev --name init

# Seed the database
npm run prisma:seed

# Start development server
npm run dev
```

### Seed Data

The seed script creates:
- **Admin user**: admin@ghalia.com / admin123
- **3 Artisans**: Yasmin (jewelry), Karim (leather), Layla (textiles)
- **10 Products**: Across all categories
- **10 Categories**: With subcategories
- **5 Reviews**: Sample customer reviews
- **2 Coupons**: WELCOME10, FREESHIP
- **3 Newsletter subscribers**: Demo subscribers

## Project Structure

```
src/
├── app/
│   ├── (shop)/          # Customer-facing pages
│   │   ├── products/    # Product listing
│   │   ├── product/     # Product detail
│   │   ├── category/    # Category pages
│   │   ├── cart/        # Shopping cart
│   │   ├── artisans/    # Artisan listing
│   │   ├── artisan/     # Artisan detail
│   │   ├── custom-order/# Custom order form
│   │   └── layout.tsx   # Shop layout (Header + Footer)
│   ├── (auth)/          # Auth pages
│   │   └── login/       # Admin login
│   ├── admin/           # Admin dashboard
│   │   ├── products/    # Product management
│   │   ├── orders/      # Order management
│   │   ├── reviews/     # Review moderation
│   │   ├── custom-orders/ # Custom order management
│   │   └── newsletter/  # Subscriber management
│   └── api/             # API routes
│       ├── auth/        # NextAuth
│       ├── checkout/    # Stripe checkout
│       ├── webhooks/    # Stripe webhooks
│       ├── reviews/     # Review submission
│       ├── newsletter/  # Newsletter subscription
│       ├── custom-orders/ # Custom order submission
│       └── instagram/   # Instagram sync
├── components/
│   ├── ui/              # Reusable UI components
│   ├── layout/          # Layout components
│   ├── product/         # Product components
│   ├── review/          # Review components
│   └── admin/           # Admin components
├── lib/
│   ├── prisma.ts        # Prisma client
│   ├── auth.ts          # NextAuth config
│   └── utils.ts         # Utility functions
└── types/               # TypeScript types
```

## API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/auth/[...nextauth]` | GET/POST | Authentication |
| `/api/checkout` | POST | Create Stripe checkout session |
| `/api/webhooks/stripe` | POST | Handle Stripe webhook events |
| `/api/reviews` | POST | Submit customer review |
| `/api/newsletter` | POST | Subscribe to newsletter |
| `/api/custom-orders` | POST | Submit custom order request |
| `/api/instagram` | GET | Sync Instagram posts (cron) |

## Admin Panel

Access the admin panel at `/admin` with:
- **Email**: admin@ghalia.com
- **Password**: admin123

### Admin Features
- **Dashboard**: Store overview with stats and alerts
- **Products**: View, add, edit, and manage inventory
- **Orders**: Track order status and customer details
- **Reviews**: Moderate customer reviews (approve/reject)
- **Custom Orders**: Review and respond to custom requests
- **Newsletter**: View subscriber list

## Deployment

### Build
```bash
npm run build
```

### Production
```bash
npm start
```

## License

Private - All rights reserved.
