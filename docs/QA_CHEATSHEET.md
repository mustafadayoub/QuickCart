# أسئلة وأجوبة — QuickCart (Cheatsheet)

> راجع هذا قبل المناقشة مباشرة.

---

## أسئلة عامة

**س: ما هو المشروع؟**  
ج: QuickCart — تطبيق E-commerce full-stack بـ MERN. تسجيل دخول، منتجات، سلة، checkout وهمي، Admin CRUD.

**س: لماذا MERN؟**  
ج: JavaScript في كل الطبقات. MongoDB مرن للمنتجات (documents). Express سريع لـ REST. React لـ SPA تفاعلية.

**س: ما الفرق بين Frontend و Backend؟**  
ج: Frontend (React) = واجهة المستخدم. Backend (Express) = API + منطق + قاعدة بيانات.

---

## Authentication

**س: كيف يعمل تسجيل الدخول؟**  
ج: POST /api/auth/login → bcrypt يتحقق من password → JWT يُنشأ → Frontend يحفظ token في localStorage → كل طلب محمي يرسل `Authorization: Bearer <token>`.

**س: لماذا JWT وليس Sessions؟**  
ج: Stateless — الخادم لا يحفظ session. مناسب لـ SPA وREST API.

**س: أين يُخزّن Token؟**  
ج: localStorage (`userInfo`). يرسل في header كل طلب محمي.

**س: كيف تحمي Admin؟**  
ج: Backend: middleware `protect` ثم `admin`. Frontend: `ProtectedRoute adminOnly`.

---

## Database & Models

**س: ما Models الموجودة؟**  
ج: User (email, password hashed, isAdmin), Product (name, price, category, stock...), Order (user, orderItems, shippingAddress, totalPrice, status).

**س: لماذا MongoDB؟**  
ج: NoSQL — مرن، JSON-like documents، مناسب للمنتجات والطلبات.

**س: ما الفرق بين Model و Controller و Route؟**  
ج: Model = شكل البيانات (Schema). Controller = المنطق (create, read...). Route = URL → Controller.

---

## Cart & Orders

**س: أين تُخزّن السلة؟**  
ج: React Context + localStorage — client-side. لا في MongoDB.

**س: متى تُحفظ في Database؟**  
ج: عند Checkout — POST /api/orders ينشئ Order document.

**س: لماذا dummy checkout؟**  
ج: مشروع جامعي — التركيز على flow وCRUD وليس payment integration.

**س: ماذا يحدث عند إنشاء Order؟**  
ج: Backend يتحقق stock → ينقص quantity → ينشئ Order → isPaid=true (وهمي).

---

## Frontend

**س: كيف تدير State؟**  
ج: AuthContext (user + token), CartContext (cart items). localStorage لل persistence.

**س: كيف تعمل الفلاتر؟**  
ج: Frontend only — `filterProducts()` في utils/filters.js بعد GET /api/products.

**س: ما Tailwind CSS؟**  
ج: Utility-first CSS — classes مثل `bg-white`, `font-serif` بدل كتابة CSS منفصل.

**س: ماذا لو فشلت صورة؟**  
ج: LuxuryImage component — onError يعرض fallback حسب category.

---

## API & Security

**س: ما REST API؟**  
ج: GET (read), POST (create), PUT (update), DELETE (delete) — URLs واضحة، JSON.

**س: كيف password آمن؟**  
ج: bcrypt hash في User model — pre('save') hook.

**س: CORS؟**  
ج: `app.use(cors())` — يسمح للـ Frontend (3000) بالاتصال بـ Backend (5000).

---

## التصميم

**س: ما style التصميم؟**  
ج: Luxury minimal — Playfair Display + Inter، jet/white/champagne/gold، whitespace واسع.

**س: Split-screen في Login؟**  
ج: 50% صورة cinematic، 50% form مع floating labels.

---

## تحسينات مستقبلية

**س: ماذا تطوّر لاحقاً؟**  
ج: Stripe payment، cart في DB، pagination، image upload، unit tests، refresh tokens.

---

## جمل جاهزة

**افتتاح:**  
"QuickCart — E-commerce MERN: JWT auth، product catalog مع filters، cart client-side، dummy checkout، Admin CRUD."

**ختام:**  
"REST API، JWT، CRUD، luxury UI بـ Tailwind. Checkout وهمي مناسب للمشروع الجامعي. البنية قابلة للتوسع."

---

## حسابات Demo

- **User:** user@quickcart.com / user123  
- **Admin:** admin@quickcart.com / admin123
