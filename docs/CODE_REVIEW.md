# مراجعة الكود — الملفات الأساسية

> افتح هذه الملفات أثناء الدراسة واقرأ التعليقات أدناه.

---

## Backend — 5 ملفات

### 1. `backend/server.js`
- نقطة الدخول
- `connectDB()` → MongoDB
- `seedIfEmpty()` → بيانات تجريبية
- Routes: `/api/auth`, `/api/products`, `/api/orders`
- Port: 5000

### 2. `backend/middleware/authMiddleware.js`
```javascript
protect  → يقرأ Bearer token → jwt.verify → req.user
admin    → يتحقق req.user.isAdmin
```

### 3. `backend/controllers/productController.js`
- `getProducts` — GET all
- `getProductById` — GET one
- `createProduct` — POST (admin)
- `updateProduct` — PUT (admin)
- `deleteProduct` — DELETE (admin)

### 4. `backend/controllers/orderController.js`
- `createOrder` — يتحقق stock، ينقص، ينشئ Order
- `getMyOrders` — طلبات المستخدم الحالي
- `getOrderById` — تفاصيل (user own أو admin)

### 5. `backend/models/User.js`
- `pre('save')` → bcrypt hash password
- `matchPassword()` → compare login

---

## Frontend — 5 ملفات

### 1. `frontend/src/App.jsx`
- React Router — كل المسارات
- `ProtectedRoute` — /orders, /admin/products
- `Footer` — على كل الصفحات
- Auth pages بدون Navbar

### 2. `frontend/src/context/AuthContext.jsx`
- `login`, `register`, `logout`
- `localStorage.userInfo` = { token, name, email, isAdmin }

### 3. `frontend/src/context/CartContext.jsx`
- `addToCart`, `removeFromCart`, `updateQuantity`, `clearCart`
- `localStorage.cartItems`
- `cartCount`, `cartTotal` computed

### 4. `frontend/src/services/api.js`
- `getAuthHeaders()` → Bearer token من localStorage
- `authAPI`, `productAPI`, `orderAPI`
- Vite proxy: `/api` → localhost:5000

### 5. `frontend/src/pages/Checkout.jsx`
- يتطلب user (AuthContext)
- `orderAPI.create({ orderItems, shippingAddress })`
- `clearCart()` بعد النجاح
- navigate to `/orders/:id`

---

## تدفق سريع — ارسمه على ورقة

```
Login → token in localStorage
Browse → GET /api/products
Add to cart → CartContext (local only)
Checkout → POST /api/orders (with token)
View orders → GET /api/orders/myorders
Admin → POST/PUT/DELETE /api/products (admin token)
```

---

## أوامر مفيدة

```powershell
docker compose up -d          # MongoDB
cd backend && npm run dev     # API
cd frontend && npm run dev    # UI
cd backend && npm run seed:products  # refresh 24 products
```
