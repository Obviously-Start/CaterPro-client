
# CaterPro – Catering Service Management Platform

CaterPro is a full-stack catering service management platform that connects customers with professional catering businesses.

## Project Purpose

The platform allows customers to explore catering packages, view included menus, submit event booking requests, track booking progress and pay after successful service completion.

Catering managers can manage packages, menu items, customer requests and events. Admins can manage users, managers, categories and platform activities.

## Live Website

https://caterpro.netlify.app

## Server API

    https://caterpro-server-erra.onrender.com

## Key Features

- Responsive landing page and navigation.
- Dynamic catering packages.
- Package details and included menu items.
- Package search, filtering, sorting and pagination.
- BetterAuth email/password authentication.
- Google authentication.
- JWT-based authentication.
- Role-based Customer, Manager and Admin dashboards.
- Manager application and approval workflow.
- Booking request management.
- Event progress tracking.
- Pay-after-completion SSLCommerz payments.
- Payment history and transaction records.
- CaterPro Assistant powered by Gemini.
- MongoDB aggregation-based analytics.
- Responsive dashboard layouts.
- Loading, empty and error states.

## Technology Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React
- BetterAuth
- MongoDB
- Express.js
- Zod
- JOSE
- SSLCommerz
- Gemini API

## Installation

```bash
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=    https://caterpro-server-erra.onrender.com
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Main Routes

- `/`
- `/packages`
- `/packages/[id]`
- `/about`
- `/contact`
- `/login`
- `/register`
- `/assistant`
- `/dashboard/customer`
- `/dashboard/manager`
- `/dashboard/admin`

## Deployment

- Hosting: Render
- Database: MongoDB Atlas

## Environment Variables

- PORT
- NODE_ENV
- CLIENT_URL
- MONGODB_URI
- DB_NAME
- BETTER_AUTH_URL
- BETTER_AUTH_SECRET
- GOOGLE_CLIENT_ID
- GOOGLE_CLIENT_SECRET
- GEMINI_API_KEY
- SSL_STORE_ID
- SSL_STORE_PASSWORD
- SSL_IS_LIVE
## License

Developed as part of Assignment-10_CAT_0015.
