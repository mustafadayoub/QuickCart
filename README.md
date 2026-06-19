# QuickCart — E-commerce Web Application

A simplified full-stack e-commerce web application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js) for university coursework.

## Features

- **User Authentication** — Register, login, and logout using JWT tokens
- **Product Catalog** — Browse products on the home page and view individual product details
- **Shopping Cart** — Add/remove items with quantities (React Context + LocalStorage)
- **Dummy Checkout** — Place orders without real payment integration
- **Order Management** — View order history and order details
- **Admin CRUD** — Admin users can create, read, update, and delete products

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Frontend | React.js, React Router DOM, Vite    |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB with Mongoose               |
| Auth     | JSON Web Tokens (JWT)               |

## Folder Structure

```
QuickCart/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, profile
│   │   ├── productController.js  # Product CRUD logic
│   │   └── orderController.js    # Order CRUD logic
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT protection & admin check
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Product.js            # Product schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth routes
│   │   ├── productRoutes.js      # /api/products routes
│   │   └── orderRoutes.js        # /api/orders routes
│   ├── .env.example              # Environment variables template
│   ├── package.json
│   ├── seed.js                   # Seed sample data
│   └── server.js                 # Express entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Auth state management
│   │   │   └── CartContext.jsx   # Cart state + LocalStorage
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── MyOrders.jsx
│   │   │   ├── OrderDetails.jsx
│   │   │   └── AdminProducts.jsx
│   │   ├── services/
│   │   │   └── api.js            # API helper functions
│   │   ├── App.jsx               # Routing setup
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Prerequisites

Before running the project, make sure you have installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)
- **MongoDB** — one of the following:
  - Local MongoDB (`winget install MongoDB.Server`)
  - Docker Desktop + `docker compose up -d`
  - Or set `USE_MEMORY_DB=true` in `backend/.env` (no install needed, first run downloads MongoDB binary ~600MB)

> **Note:** You do **not** need to run `npm run seed` manually. The server automatically loads sample products and demo users on first start when the database is empty.

## Installation & Setup

### 1. Clone or download the project

```bash
cd QuickCart
```

### 2. Set up the Backend

```bash
cd backend
npm install
```

Copy the environment file:

```bash
# Windows (PowerShell)
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

**Start MongoDB** (choose one):

```bash
# Option A — Docker (recommended if Docker Desktop is installed)
docker compose up -d

# Option B — Local MongoDB (Windows)
winget install MongoDB.Server
# Then start the service from Services app, or:
net start MongoDB

# Option C — No MongoDB install (memory mode)
# Edit backend/.env and set: USE_MEMORY_DB=true
```

Start the backend server (auto-loads sample data on first run):

```bash
npm run dev
```

The API will be available at **http://localhost:5000**.

**Windows shortcut:** run `.\scripts\start-backend.ps1` from the project root — it tries to start MongoDB automatically.

### 3. Set up the Frontend

Open a **new terminal** window:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at **http://localhost:3000**.

**Windows shortcut:** run `.\scripts\start-frontend.ps1` from the project root.

## Troubleshooting

### `connect ECONNREFUSED 127.0.0.1:27017`

MongoDB is not running. Use one of the options in step 2 above.

### `Seed error: connect ECONNREFUSED`

You don't need to run `npm run seed` — just start the backend with `npm run dev`. It seeds automatically when the database is empty.

### Frontend shows no products

Make sure the backend is running on port 5000 before opening the frontend.

### Docker error

Start **Docker Desktop** first, then run `docker compose up -d`.

---

## استكشاف الأخطاء (Troubleshooting — Arabic)

### المشكلة: `connect ECONNREFUSED 127.0.0.1:27017`

**السبب:** MongoDB غير مثبت أو غير شغّال.

**الحلول:**
1. **Docker:** شغّل Docker Desktop ثم نفّذ `docker compose up -d`
2. **تثبيت MongoDB:** `winget install MongoDB.Server` ثم `net start MongoDB`
3. **بدون تثبيت:** في ملف `backend/.env` غيّر إلى `USE_MEMORY_DB=true`

### لا تحتاج `npm run seed`

شغّل الخادم مباشرة: `npm run dev` — البيانات التجريبية تُحمّل تلقائياً.

### خطوات التشغيل السريع

**Terminal 1 — Backend:**
```powershell
cd d:\QuickCart\backend
npm run dev
```

**Terminal 2 — Frontend:**
```powershell
cd d:\QuickCart\frontend
npm run dev
```

ثم افتح: **http://localhost:3000**

## Demo Accounts

After running the seed script, you can log in with:

| Role  | Email                | Password  |
| ----- | -------------------- | --------- |
| Admin | admin@quickcart.com  | admin123  |
| User  | user@quickcart.com   | user123   |

The admin account can access **Admin → Manage Products** to perform CRUD operations.

## API Endpoints

### Auth
| Method | Endpoint            | Description       | Access  |
| ------ | ------------------- | ----------------- | ------- |
| POST   | /api/auth/register  | Register user     | Public  |
| POST   | /api/auth/login     | Login user        | Public  |
| GET    | /api/auth/profile   | Get user profile  | Private |

### Products
| Method | Endpoint            | Description       | Access        |
| ------ | ------------------- | ----------------- | ------------- |
| GET    | /api/products       | Get all products  | Public        |
| GET    | /api/products/:id   | Get one product   | Public        |
| POST   | /api/products       | Create product    | Admin         |
| PUT    | /api/products/:id   | Update product    | Admin         |
| DELETE | /api/products/:id   | Delete product    | Admin         |

### Orders
| Method | Endpoint              | Description         | Access        |
| ------ | --------------------- | ------------------- | ------------- |
| POST   | /api/orders           | Create order        | Private       |
| GET    | /api/orders/myorders  | Get user's orders   | Private       |
| GET    | /api/orders/:id       | Get order by ID     | Private       |
| GET    | /api/orders           | Get all orders      | Admin         |
| PUT    | /api/orders/:id       | Update order status | Admin         |
| DELETE | /api/orders/:id       | Delete order        | Admin         |

## License

This project is created for educational purposes.

---

## Project Discussion / Study Materials (Arabic)

For preparing your university project presentation, see:

| Document | Description |
| -------- | ----------- |
| [docs/STUDY_GUIDE.md](docs/STUDY_GUIDE.md) | Full study guide — architecture, features, demo accounts |
| [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md) | Step-by-step presentation script (5–7 min) |
| [docs/QA_CHEATSHEET.md](docs/QA_CHEATSHEET.md) | Expected Q&A with ready answers |
| [docs/CODE_REVIEW.md](docs/CODE_REVIEW.md) | Key files to review before discussion |
| **[study-portal/index.html](study-portal/index.html)** | **Interactive study website (Arabic) — open in browser or http://localhost:3000/study/** |
| **[presentation-portal/index.html](presentation-portal/index.html)** | **دليل العرض بالعربية — التقنيات والمعمارية: http://localhost:3000/presentation/** |
