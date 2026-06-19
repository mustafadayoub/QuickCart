# سيناريو العرض — QuickCart (5–7 دقائق)

> **موقع العرض التفاعلي:** افتح `http://localhost:3000/presentation/` — قسم «سيناريو العرض» يوجّهك خطوة بخطوة.

> اقرأ هذا بصوت عالٍ أثناء تشغيل المشروع. تدرب مرتين قبل المناقشة.

---

## قبل العرض — تأكد من:

- [ ] Docker Desktop شغّال
- [ ] `docker compose up -d` — MongoDB
- [ ] Backend: `npm run dev` → `Server running on http://localhost:5000`
- [ ] Frontend: `npm run dev` → `http://localhost:3000`
- [ ] المتصفح على **http://localhost:3000**

---

## الخطوة 1: الصفحة الرئيسية (60 ثانية)

**افتح:** http://localhost:3000

**قل:**
> "هذه الصفحة الرئيسية. Hero section سينمائي، و24 منتج في 4 فئات: Electronics, Fashion, Home Decor, Accessories."

**اعرض:**
1. Scroll للأسفل — Product Grid
2. Sidebar Filter — اختر **Fashion** → المنتجات تتغير
3. غيّر Price Range → **Over $600**

**قل:**
> "الفلاتر client-side — بعد جلب المنتجات من API، نفلتر في React بدون طلب جديد للخادم."

---

## الخطوة 2: تفاصيل المنتج + السلة (60 ثانية)

**اعرض:**
1. اضغط على أي منتج
2. Scroll — صورة كبيرة + sticky panel
3. Accordion: Shipping / Returns / Care
4. اضغط **Add to Bag**
5. Badge على **Bag** في Navbar يزيد

**قل:**
> "السلة تُدار بـ React Context وتُحفظ في localStorage — لا تذهب لقاعدة البيانات حتى checkout."

---

## الخطوة 3: Checkout كمستخدم (90 ثانية)

**اعرض:**
1. اضغط **Bag** → Cart
2. **Proceed to Checkout**
3. إذا طُلب Login → `user@quickcart.com` / `user123`
4. املأ عنوان الشحن (أي بيانات)
5. **Place Order**

**قل:**
> "Checkout وهمي — لا payment gateway. Backend ينشئ Order، ينقص stock، ويضع isPaid=true."

6. Redirect لصفحة Order Details

---

## الخطوة 4: طلبات المستخدم (30 ثانية)

**اعرض:**
1. Navbar → **Orders**
2. قائمة الطلبات
3. **Details** على أي طلب

**قل:**
> "GET /api/orders/myorders — محمي بـ JWT. كل user يرى طلباته فقط."

---

## الخطوة 5: Admin Panel (90 ثانية)

**اعرض:**
1. **Logout**
2. Login: `admin@quickcart.com` / `admin123`
3. Navbar → **Admin**
4. أضف منتج تجريبي:
   - Name: Test Product
   - Category: Electronics
   - Price: 99
   - Stock: 5
5. **Add Product**
6. عدّل أو احذف المنتج

**قل:**
> "Admin routes محمية بـ middleware protect + admin في Backend، و ProtectedRoute adminOnly في Frontend."

---

## الخطوة 6: Footer + UI (20 ثانية)

**Scroll للأسفل**

**قل:**
> "Footer يحمل اسم المطور. التصميم luxury minimal: Tailwind CSS، Playfair Display للعناوين، monochrome palette."

---

## الخطوة 7: Auth Pages (اختياري — 30 ثانية)

**افتح:** /login و /register

**قل:**
> "Split-screen layout، floating labels، ultra-thin borders — تصميم inspired by luxury brands."

---

## إذا سألك الدكتور "أرني الكود"

| السؤال | افتح الملف |
|--------|------------|
| كيف يعمل JWT؟ | `backend/middleware/authMiddleware.js` |
| كيف تُنشأ الطلبات؟ | `backend/controllers/orderController.js` |
| أين السلة؟ | `frontend/src/context/CartContext.jsx` |
| Routing؟ | `frontend/src/App.jsx` |
| API calls؟ | `frontend/src/services/api.js` |

---

## مشاكل شائعة أثناء العرض

| المشكلة | الحل السريع |
|---------|-------------|
| No products | Backend غير شغّال — `npm run dev` في backend |
| ECONNREFUSED MongoDB | `docker compose up -d` |
| Port 5000 in use | أوقف terminal backend القديم (Ctrl+C) |
| صور لا تظهر | LuxuryImage fallback — أو `npm run seed:products` |
| Docker غير متاح | ضع `USE_MEMORY_DB=true` في `backend/.env` ثم أعد تشغيل Backend |

**تحقق سريع من API (اختياري):**
```powershell
powershell -ExecutionPolicy Bypass -File scripts\verify-demo-api.ps1
```

---

**بالتوفيق في المناقشة.**
