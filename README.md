# Trendify E-Commerce Website

Trendify is a responsive e-commerce storefront built with Next.js and React. It presents products and categories sourced from the DummyJSON API, and uses Supabase for authentication and persistent cart and wishlist data.

The project includes a desktop and mobile interface, product discovery and filtering, account flows, cart and wishlist drawers, detailed product pages, and a visual checkout flow.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Application Structure](#application-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Supabase Setup](#supabase-setup)
- [Running the Project](#running-the-project)
- [Architecture and Workflow](#architecture-and-workflow)
- [Routes and API Integration](#routes-and-api-integration)
- [Authentication and Authorization](#authentication-and-authorization)
- [Build and Deployment](#build-and-deployment)
- [Known Implementation Limits](#known-implementation-limits)
- [Future Improvements](#future-improvements)

## Features

### Shopping experience

- Responsive home page with a category-aware carousel
- Shop-by-category sections
- Best-seller, new-arrival, and flash-sale product sections
- Category pages with price sorting and eight-item pagination
- Product detail pages with image galleries, descriptions, ratings, reviews, availability, and discounted prices
- Similar-product recommendations
- Debounced live product search through a modal
- Responsive desktop and mobile navigation

### Cart

- Add products to the cart
- Increase quantity when the same product is added again
- Remove items
- Cart drawer and full cart details view
- Cart subtotal calculation
- Checkout subtotal and fixed `$50` shipping calculation

### Wishlist

- Add products to a wishlist
- Prevent duplicate wishlist entries
- Remove items
- Wishlist drawer and full wishlist view
- Move wishlist items into the cart

### Accounts

- Email/password sign-up with first-name and last-name metadata
- Email/password sign-in
- Sign-out
- Account navigation for profile and order placeholders
- Protected checkout route

### Other pages

- About page
- Contact page
- Password-reset form UI
- 404, loading, and error routes

## Tech Stack

### Core

- **Next.js 16** with the App Router
- **React 19**
- **JavaScript**
- **Node.js** and npm

### Styling and UI

- **Tailwind CSS 4**
- **Poppins** and **Roboto** through `next/font/google`
- **Lucide React** and **React Icons**
- **Swiper** for carousels
- **Radix UI Slot**
- **class-variance-authority**, **clsx**, and **tailwind-merge**
- **tailwindcss-animate**
- **react-hot-toast** for notifications

### Data and services

- **Supabase Auth** for user accounts and sessions
- **Supabase database** for cart and wishlist records
- **@supabase/ssr** for cookie-based server session access
- **DummyJSON** for products and categories

### Development

- **ESLint 9** with Next.js Core Web Vitals rules
- **Prettier 3** and the Tailwind CSS Prettier plugin
- npm lockfile

## Application Structure

```text
.
├── app/
│   ├── _components/
│   │   ├── forms/             # Sign-in, sign-up, checkout, contact, and reset forms
│   │   ├── layout/            # Header, navigation, mobile navigation, top bar, footer
│   │   ├── navigation/        # Breadcrumb component
│   │   ├── products/          # Product cards, lists, filters, and gallery items
│   │   └── ui/                # Shared UI, drawers, carousels, buttons, and skeletons
│   ├── _lib/
│   │   ├── categories.js      # DummyJSON category data access
│   │   ├── products.js        # DummyJSON product data access
│   │   ├── supabase.js        # Browser/client Supabase instance
│   │   └── user.js            # Current Supabase user helper
│   ├── _styles/
│   │   └── globals.css        # Global Tailwind and application styles
│   ├── actions/
│   │   ├── auth.js            # Sign-up and sign-in server actions
│   │   ├── cart.js            # Cart database operations
│   │   ├── wishlist.js        # Wishlist database operations
│   │   └── removeItem.js      # Shared client-side removal workflow
│   ├── api/
│   │   ├── auth/signout/      # Sign-out API route
│   │   └── search/            # Live product-search API
│   ├── auth/                  # Sign-in, sign-up, and reset pages
│   ├── cart/                  # Cart drawer page and cart details
│   ├── wishlist/              # Wishlist drawer page and wishlist details
│   ├── categories/[category]/ # Dynamic category route and category grouping
│   ├── products/[productId]/  # Dynamic product detail route
│   ├── checkout/              # Checkout summary and shipping form
│   ├── account/               # Account layout, profile, and orders placeholder
│   ├── contexts/              # Cart/wishlist drawer and dropdown context
│   ├── hooks/                 # Debounce and document-title hooks
│   ├── utils/
│   │   ├── supabase/          # Server and proxy session helpers
│   │   ├── calculateTotalPrice.js
│   │   ├── date.js
│   │   └── getBreadcrumbs.js
│   ├── layout.js              # Root layout and providers
│   ├── page.js                # Home page
│   └── error.js, loading.js, not-found.js
├── public/
│   ├── categories/            # Category artwork
│   ├── home-banners/          # Carousel and promotional assets
│   ├── payment/               # Payment logos
│   └── ...                    # Brand and page artwork
├── proxy.js                   # Next.js proxy/session guard entry point
├── next.config.mjs            # Image and Next.js configuration
├── tailwind.config.mjs        # Tailwind theme customization
├── postcss.config.mjs
├── eslint.config.mjs
├── jsconfig.json              # `@/*` path alias
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.9 or later is required for Next.js 16
- npm
- A Supabase project
- Internet access for DummyJSON product data

### Installation

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd ecommerce-website
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` in the project root:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. Configure the Supabase tables described below.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000`.

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL used by browser and server clients |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous/public API key used for authentication and database access |

Use the project-specific values from the **Supabase project settings and API** page. Never commit real project credentials or service-role keys. This application uses public client variables only; no service-role key is referenced.

## Supabase Setup

The application expects two database tables:

### `cart`

| Column | Type | Purpose |
| --- | --- | --- |
| `id` | Primary key | Supabase row identifier |
| `userId` | Text/UUID | Authenticated Supabase user ID |
| `productId` | Integer or text | DummyJSON product ID |
| `quantity` | Integer | Item quantity |

### `wishlist`

| Column | Type | Purpose |
| --- | --- | --- |
| `id` | Primary key | Supabase row identifier |
| `userId` | Text/UUID | Authenticated Supabase user ID |
| `productId` | Integer or text | DummyJSON product ID |

A minimal SQL starting point is:

```sql
create table public.cart (
  id bigint generated by default as identity primary key,
  "userId" uuid not null,
  "productId" bigint not null,
  quantity integer not null default 1
);

create table public.wishlist (
  id bigint generated by default as identity primary key,
  "userId" uuid not null,
  "productId" bigint not null
);
```

Configure Row Level Security so users can only read and modify rows whose `userId` matches `auth.uid()`. The application uses the authenticated user ID for every cart and wishlist operation.

Email/password authentication must also be enabled in the Supabase Auth settings. If email confirmation is enabled, Supabase may require a confirmation step before sign-in.

## Running the Project

### Development

```bash
npm run dev
```

### Production build

```bash
npm run build
npm run start
```

The production server listens on port `3000` unless Next.js is configured otherwise.

### Lint

```bash
npm run lint
```

## Architecture and Workflow

### Product data

DummyJSON is the product source of truth for this repository. Server-side helpers in [app/_lib/products.js](app/_lib/products.js) fetch products, flash-sale items, similar products, and search results. Category data is fetched through [app/_lib/categories.js](app/_lib/categories.js).

Product and category requests use Next.js server cache revalidation where configured. Live search uses `cache: 'no-store'`.

### Supabase

The browser Supabase client is created in [app/_lib/supabase.js](app/_lib/supabase.js). Server Components and server actions use the cookie-aware client in [app/utils/supabase/server.js](app/utils/supabase/server.js).

Cart and wishlist records are stored in Supabase. Product titles, prices, and images are still fetched from DummyJSON using the saved product IDs.

### State management

The `DrawerProvider` in [app/contexts/DrawerContext.js](app/contexts/DrawerContext.js) owns the client-side cart and wishlist arrays and the open drawer state.

On initial page load, server-side cart and wishlist queries populate provider state. User actions update both Supabase and the local provider state:

1. The user triggers a cart or wishlist action.
2. The server action verifies the current Supabase user.
3. Supabase records are inserted, updated, or deleted.
4. The client state is updated for immediate UI feedback.
5. `react-hot-toast` displays success or error feedback.

### Session protection

[proxy.js](proxy.js) delegates session handling to [app/utils/supabase/middleware.js](app/utils/supabase/middleware.js):

- Signed-in users are redirected away from sign-in and sign-up routes.
- Signed-out users are redirected to `/auth/signin` when they request `/checkout`.
- Other routes continue normally.

## Routes and API Integration

### Main application routes

| Route | Description |
| --- | --- |
| `/` | Home page, categories, best sellers, new arrivals, and flash sale |
| `/categories/[category]` | Category product listing with sorting and pagination |
| `/products/[productId]` | Product details and similar products |
| `/search?q=<query>` | Search results page |
| `/cart/details` | Full cart view |
| `/wishlist/details` | Full wishlist view |
| `/checkout` | Checkout and shipping-information UI |
| `/auth/signin` | Sign-in |
| `/auth/signup` | Sign-up |
| `/auth/reset` | Password-reset form UI |
| `/account` | Account profile UI |
| `/account/orders` | Orders placeholder |
| `/about` | About page |
| `/contact` | Contact page |

### Internal API routes

| Method | Route | Implementation |
| --- | --- | --- |
| `GET` | `/api/search?q=<query>` | Searches DummyJSON products and returns matching products as JSON |
| `POST` | `/api/auth/signout` | Signs out the active Supabase user and redirects to `/` |

Example search request:

```bash
curl "http://localhost:3000/api/search?q=phone"
```

Example sign-out request:

```bash
curl -X POST "http://localhost:3000/api/auth/signout"
```

### External APIs

- `https://dummyjson.com/products`
- `https://dummyjson.com/products/category/<category>`
- `https://dummyjson.com/products/category-list`
- `https://dummyjson.com/products/search?q=<query>`
- `https://dummyjson.com/products/<id>`

## Authentication and Authorization

Authentication is implemented with Supabase email/password Auth.

- Sign-up records `fname` and `lname` as Supabase user metadata.
- Sign-in uses `signInWithPassword`.
- Sign-out calls `supabase.auth.signOut`.
- Server helpers call `supabase.auth.getUser()` to identify the active user.
- Cart and wishlist actions require an authenticated user.
- The proxy redirects unauthenticated checkout requests to sign-in.
- Signed-in users cannot open the sign-in or sign-up pages.

No role-based authorization or administrator permission system is implemented. Data access must be protected with Supabase RLS policies in the project database.

## Build and Deployment

### Local production test

```bash
npm run build
npm run start
```

### Vercel

The project can be deployed to Vercel as a standard Next.js application:

1. Import the repository into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Project Settings → Environment Variables.
3. Add them for the required environments: Production, Preview, and/or Development.
4. Deploy with the default Next.js build settings:

   ```text
   Build command: npm run build
   Install command: npm install
   Output: Next.js managed output
   ```

### Other Node.js hosting

Run the build and start commands on a Node.js host that supports Next.js server-side rendering:

```bash
npm install
npm run build
npm run start
```

Configure the two Supabase environment variables in the hosting provider and enable Supabase URL configuration for the deployed origin.

## Known Implementation Limits

The following areas are present in the interface but are not connected to complete backend workflows:

- Checkout payment fields and “Pay now” action do not create or persist an order.
- The account profile update button does not update Supabase user metadata.
- The password-reset form has no submit action.
- The contact form has no submission action.
- The newsletter form does not persist subscriptions.
- The orders page is a placeholder and does not show real orders.
- Footer support and legal links are placeholders.
- Social media icons are visual links and are not connected to external profiles.

## Future Improvements

- Add a real checkout and order-processing workflow
- Persist and display customer orders
- Add a profile-update server action
- Implement password recovery with Supabase Auth
- Connect contact and newsletter forms to a real backend
- Add complete Supabase RLS policies and migrations
- Improve search-page integration and remove duplicated search implementations
- Add automated unit, integration, and end-to-end tests
- Add loading and error fallbacks around all external API calls
- Replace placeholder footer links and customer-support pages
- Add an administrator catalog-management interface
