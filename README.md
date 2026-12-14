# Inventory Management System

A full-stack Inventory Management System built with **Next.js, TypeScript, MongoDB, and Mongoose**. This application helps manage products, track stock levels, and identify products that need restocking.

## Features

- Add new products.
- Edit existing product details.
- Delete products.
- View all products in a dashboard.
- Search products by name or SKU.
- Filter products by low-stock status.
- Increase or decrease product stock.
- Prevent negative stock values.
- Validate product information.
- Prevent duplicate SKUs.
- Display low-stock warnings when stock is below 5.
- Responsive dashboard interface.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React | User interface |
| TypeScript | Type safety |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| Zod | Input validation |
| Tailwind CSS | Styling |

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/athuljain/inventory-management.git
cd inventory-management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/inventory_management
```

Make sure MongoDB is running locally, or replace the URI with your MongoDB connection string.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check database connection |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create a product |
| GET | `/api/products/:id` | Get a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| PATCH | `/api/products/:id/stock` | Increase or decrease stock |

### Product fields

| Field | Type | Validation |
|---|---|---|
| name | String | Required, maximum 100 characters |
| sku | String | Required, unique, maximum 50 characters |
| price | Number | Required, must be zero or greater |
| stock | Number | Required, non-negative integer |

## Low Stock Rule

Products with stock below **5 units** are considered low-stock products.

For example:

- Stock: 2 → Low stock
- Stock: 4 → Low stock
- Stock: 5 → Normal stock
- Stock: 10 → Normal stock

## Project Structure

```text
inventory-management/
├── app/
│   ├── api/
│   │   ├── health/
│   │   │   └── route.ts
│   │   └── products/
│   │       ├── [id]/
│   │       │   ├── route.ts
│   │       │   └── stock/
│   │       │       └── route.ts
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── ProductForm.tsx
│   ├── ProductTable.tsx
│   ├── Sidebar.tsx
│   └── StatsCards.tsx
├── lib/
│   └── mongodb.ts
├── models/
│   └── Product.ts
├── schemas/
│   └── productSchema.ts
├── types/
│   └── product.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Validation and Error Handling

- Product data is validated using Zod.
- MongoDB enforces unique SKU values through a unique index.
- Duplicate SKU requests return HTTP `409`.
- Invalid product data returns HTTP `400`.
- Missing products return HTTP `404`.
- Stock cannot be decreased below zero.
- Unexpected server errors return HTTP `500`.

## Production Build

Run the following commands before deployment:

```bash
npx tsc --noEmit
npm run build
```

## Future Improvements

- User authentication and role-based access.
- Product categories.
- Stock movement history.
- Export inventory reports.
- Dashboard analytics.
- Pagination and server-side filtering.

## Author

**Athul Jain**

- GitHub: https://github.com/athuljain
- LinkedIn: https://www.linkedin.com/in/athul-jain-5382b0215/
- Portfolio: https://athuljain-personal-website.vercel.app/

---

Built as a full-stack inventory management project using Next.js, TypeScript, and MongoDB.
