# دليل دراسة مشروع QuickCart للمناقشة

> **ENG.MUSTAFA AL DAYOUB** — استخدم هذا الدليل للتحضير لمناقشة المشروع الجامعي.

---

## 1. التعريف السريع (احفظه)

**QuickCart** تطبيق E-commerce مبني بـ **MERN** (MongoDB, Express, React, Node.js).

- المستخدم يسجّل/يدخل عبر **JWT**
- يتصفح المنتجات ويفلترها (Category + Price)
- يضيف للسلة (**React Context + LocalStorage**)
- ينفّذ **checkout وهمي** (بدون دفع حقيقي)
- **Admin** يدير المنتجات عبر **CRUD REST API**
- الواجهة: **React + Tailwind CSS** (luxury minimal design)

---

## 2. المعمارية (Architecture)

```
المستخدم (Browser)
    ↓
React Frontend (port 3000)
    ├── Pages (Home, Cart, Checkout, Login...)
    ├── Context (Auth + Cart)
    └── api.js → fetch + JWT header
    ↓ HTTP REST
Express Backend (port 5000)
    ├── Routes (/api/auth, /api/products, /api/orders)
    ├── Controllers (business logic)
    ├── Middleware (protect, admin)
    └── Models (User, Product, Order)
    ↓ Mongoose
MongoDB (port 27017 — Docker)
```

---

## 3. الملفات الأساسية — Backend

| الملف | الدور |
|-------|-------|
| `backend/server.js` | نقطة الدخول — Express + routes + seed |
| `backend/config/db.js` | اتصال MongoDB |
| `backend/middleware/authMiddleware.js` | `protect` (JWT) + `admin` |
| `backend/models/User.js` | Schema: name, email, password (hashed), isAdmin |
| `backend/models/Product.js` | Schema: name, description, price, image, category, stock |
| `backend/models/Order.js` | Schema: user, orderItems[], shippingAddress, totalPrice, status |
| `backend/controllers/authController.js` | register, login, profile |
| `backend/controllers/productController.js` | CRUD products |
| `backend/controllers/orderController.js` | create order, get orders, update status |
| `backend/data/mockProducts.js` | 24 منتج في 4 فئات |

---

## 4. الملفات الأساسية — Frontend

| الملف | الدور |
|-------|-------|
| `frontend/src/App.jsx` | Routing + ProtectedRoute + Footer |
| `frontend/src/context/AuthContext.jsx` | login/register/logout + localStorage |
| `frontend/src/context/CartContext.jsx` | cart state + localStorage |
| `frontend/src/services/api.js` | كل طلبات API + Bearer token |
| `frontend/src/components/ProtectedRoute.jsx` | حماية الصفحات + adminOnly |
| `frontend/src/pages/Home.jsx` | Hero + Filter + ProductGrid |
| `frontend/src/pages/Checkout.jsx` | إنشاء الطلب |
| `frontend/src/pages/AdminProducts.jsx` | CRUD للمنتجات |
| `frontend/src/components/LuxuryImage.jsx` | صور + fallback |

---

## 4b. أوامر `package.json` — ماذا تفعل؟ لماذا؟ أين تُستخدم؟

ملف `package.json` في `backend/` و `frontend/` يحتوي على **scripts** (أوامر تشغيل) و **dependencies** (مكتبات).  
`package-lock.json` يُنشأ تلقائياً عند `npm install` — يثبت إصدارات الحزم؛ **لا تحتاج شرحه للمناقشة** إلا إذا سُئلت عنه مباشرة.

---

### Backend — الأوامر (`scripts`)

| الأمر | ماذا ينفّذ | ماذا يفعل | لماذا | أين في المشروع |
|-------|------------|-----------|-------|----------------|
| `npm run dev` | `nodemon server.js` | يشغّل API ويعيد التشغيل تلقائياً عند تعديل أي ملف `.js` | للتطوير — لا حاجة لإيقاف وإعادة تشغيل يدوياً | `backend/server.js` → port **5000** |
| `npm start` | `node server.js` | يشغّل الخادم مرة واحدة بدون مراقبة | للإنتاج (production) أو تشغيل عادي | نفس `server.js` |
| `npm run seed` | `node seed.js` | يتصل بـ MongoDB ويحمّل **users + products** | إعادة بذر كامل للبيانات التجريبية | `backend/seed.js` → `config/seedData.js` |
| `npm run seed:products` | `node seed-products.js` | يحمّل **المنتجات فقط** (24 منتج) | عند حذف المنتجات دون المساس بالمستخدمين | `backend/seed-products.js` |

**ملاحظة:** عادةً **لا تحتاج** `npm run seed` — `server.js` يستدعي `seedIfEmpty()` تلقائياً إذا كانت قاعدة البيانات فارغة.

---

### Frontend — الأوامر (`scripts`)

| الأمر | ماذا ينفّذ | ماذا يفعل | لماذا | أين في المشروع |
|-------|------------|-----------|-------|----------------|
| `npm run dev` | `vite` | خادم تطوير + Hot Reload | أثناء البرمجة — التغييرات تظهر فوراً | port **3000** · `vite.config.js` |
| `npm run build` | `vite build` | يبني نسخة production في `dist/` | قبل النشر على استضافة | يجمّع React + Tailwind |
| `npm run preview` | `vite preview` | يعرّض مجلد `dist/` محلياً | اختبار build قبل الرفع | بعد `npm run build` |

**Vite proxy:** في `vite.config.js` — طلبات `/api/*` تُوجَّه إلى `localhost:5000` حتى يعمل Frontend مع Backend.

---

### Backend — المكتبات (`dependencies`) — أين تُستخدم؟

| المكتبة | ماذا تعمل | لماذا في QuickCart | الملف / المكان |
|---------|-----------|-------------------|----------------|
| **express** | إطار REST API | routes، controllers، middleware | `server.js` · `routes/` · `controllers/` |
| **mongoose** | ODM لـ MongoDB | Schemas: User, Product, Order | `models/` · `config/db.js` |
| **jsonwebtoken** | إنشاء وفك JWT | login يرجع token · protect يتحقق منه | `authController.js` · `authMiddleware.js` |
| **bcryptjs** | تشفير passwords | hash قبل الحفظ · compare عند login | `models/User.js` · `authController.js` |
| **cors** | السماح بطلبات من Frontend | React :3000 → Express :5000 | `server.js` → `app.use(cors())` |
| **dotenv** | قراءة `.env` | PORT، JWT_SECRET، MONGODB_URI | `server.js` · `config/db.js` |
| **mongodb-memory-server** | MongoDB مؤقت في الذاكرة | بدون تثبيت MongoDB — `USE_MEMORY_DB=true` | `config/db.js` |

### Backend — `devDependencies`

| المكتبة | ماذا تعمل | لماذا |
|---------|-----------|-------|
| **nodemon** | يراقب الملفات ويعيد تشغيل `server.js` | يُستخدم فقط مع `npm run dev` — لا يُرفع للإنتاج |

---

### Frontend — المكتبات (`dependencies`) — أين تُستخدم؟

| المكتبة | ماذا تعمل | لماذا في QuickCart | الملف / المكان |
|---------|-----------|-------------------|----------------|
| **react** | بناء UI بـ Components | كل صفحات ومكوّنات المشروع | `frontend/src/**/*.jsx` |
| **react-dom** | ربط React بـ DOM | عرض التطبيق على `#root` | `main.jsx` → `ReactDOM.createRoot()` |
| **react-router-dom** | تنقل SPA | Home, Cart, Login, Admin... | `App.jsx` · `ProtectedRoute.jsx` |

### Frontend — `devDependencies`

| المكتبة | ماذا تعمل | أين |
|---------|-----------|-----|
| **vite** | dev server + bundler | `vite.config.js` · `npm run dev` |
| **@vitejs/plugin-react** | دعم JSX/React في Vite | `vite.config.js` |
| **tailwindcss** | styling بـ utility classes | `tailwind.config.cjs` · `index.css` |
| **postcss** + **autoprefixer** | معالجة CSS | `postcss.config.js` |

---

### أوامر npm العامة (خارج scripts)

| الأمر | متى تستخدمه |
|-------|-------------|
| `npm install` | أول مرة أو بعد سحب المشروع — يثبت كل `dependencies` في `node_modules/` |
| `npm run dev` | **كل يوم** — تشغيل Backend أو Frontend حسب المجلد |

**جملة للمناقشة:**  
> «في `package.json` عرّفت scripts للتشغيل: Backend `dev` يشغّل Express عبر nodemon، Frontend `dev` يشغّل Vite على 3000. dependencies هي المكتبات الفعلية — express للـ API، react للواجهة، mongoose لـ MongoDB.»

---

## 5. تدفق البيانات (Data Flow)

### تسجيل الدخول
1. المستخدم يملأ Login → `AuthContext.login()`
2. `POST /api/auth/login` → Backend يتحقق من bcrypt
3. يرجع `{ token, name, email, isAdmin }`
4. يُحفظ في `localStorage.userInfo`

### إضافة للسلة
1. `ProductDetails` → `addToCart(product, qty)`
2. `CartContext` يحدّث state
3. `useEffect` يحفظ في `localStorage.cartItems`
4. **لا يوجد طلب للـ Backend**

### إنشاء طلب
1. `Checkout` → `POST /api/orders` مع token
2. Backend: يتحقق من stock → ينقص stock → ينشئ Order
3. `isPaid: true` (dummy)
4. Frontend: `clearCart()` → redirect لصفحة الطلب

### Admin CRUD
1. `POST/PUT/DELETE /api/products` — يتطلب `protect` + `admin`
2. Frontend: `/admin/products` — `ProtectedRoute adminOnly`

---

## 6. API Endpoints (احفظها)

### Auth
- `POST /api/auth/register` — Public
- `POST /api/auth/login` — Public
- `GET /api/auth/profile` — Private (JWT)

### Products
- `GET /api/products` — Public
- `GET /api/products/:id` — Public
- `POST /api/products` — Admin
- `PUT /api/products/:id` — Admin
- `DELETE /api/products/:id` — Admin

### Orders
- `POST /api/orders` — Private
- `GET /api/orders/myorders` — Private
- `GET /api/orders/:id` — Private
- `GET /api/orders` — Admin
- `PUT /api/orders/:id` — Admin
- `DELETE /api/orders/:id` — Admin

---

## 7. حسابات تجريبية

| الدور | Email | Password |
|-------|-------|----------|
| Admin | admin@quickcart.com | admin123 |
| User | user@quickcart.com | user123 |

---

## 8. التشغيل قبل المناقشة

```powershell
# Terminal 1 — MongoDB
cd d:\QuickCart
docker compose up -d

# Terminal 2 — Backend
cd d:\QuickCart\backend
npm run dev

# Terminal 3 — Frontend
cd d:\QuickCart\frontend
npm run dev
```

افتح: **http://localhost:3000**

---

## 9. نقاط القوة (اذكرها في المناقشة)

- RESTful API منظم (routes / controllers / models)
- JWT authentication + role-based access (admin)
- React Context لإدارة الحالة
- 24 منتج + seed scripts
- Luxury UI بـ Tailwind CSS
- Docker لـ MongoDB
- LuxuryImage fallback للصور المعطّلة

---

## 10. تحسينات مستقبلية (إذا سُئلت)

- Payment gateway حقيقي (Stripe)
- Cart في Database
- Pagination + Search
- Image upload
- Unit tests
- Refresh tokens

---

## 11. خطة الليلة (2–3 ساعات)

| الوقت | المهمة |
|-------|--------|
| 30 د | اقرأ هذا الدليل + README |
| 45 د | راجع 5 ملفات Backend (انظر القسم 3) |
| 45 د | راجع 5 ملفات Frontend (انظر القسم 4) |
| 45 د | نفّذ `DEMO_SCRIPT.md` بصوت عالٍ |
| 15 د | راجع `QA_CHEATSHEET.md` |

---

## 12. جملة الافتتاح والختام

**افتتاح:**
> "مشروع QuickCart هو تطبيق E-commerce full-stack مبني بـ MERN. يوفّر تسجيل دخول JWT، كatalog منتجات مع فلاتر، سلة تسوق، checkout وهمي، ولوحة Admin لإدارة المنتجات."

**ختام:**
> "المشروع يطبّق REST API، JWT authentication، CRUD للمنتجات والطلبات، وسلة client-side. التصميم luxury minimal بـ Tailwind. Checkout وهمي مناسب لحجم مشروع جامعي، والبنية قابلة للتوسع."

---

**ملفات مساعدة:**
- [DEMO_SCRIPT.md](./DEMO_SCRIPT.md) — سيناريو العرض خطوة بخطوة
- [QA_CHEATSHEET.md](./QA_CHEATSHEET.md) — أسئلة وأجوبة جاهزة
- [CODE_REVIEW.md](./CODE_REVIEW.md) — ملخص الملفات الأساسية للمراجعة
- **[../study-portal/index.html](../study-portal/index.html)** — **موقع دراسة تفاعلي** (`http://localhost:3000/study/`)
- **[../presentation-portal/index.html](../presentation-portal/index.html)** — **دليل العرض** — التقنيات والمعمارية (`http://localhost:3000/presentation/`)
