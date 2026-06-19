const MERN_DATA = {
  M: { title: 'MongoDB', desc: 'قاعدة NoSQL — documents مرنة للمنتجات والطلبات. Collections: users, products, orders.', path: 'backend/models/ · config/db.js · docker-compose.yml' },
  E: { title: 'Express.js', desc: 'REST API — auth, products, orders. Middleware JWT protect + admin.', path: 'backend/server.js · routes/ · controllers/' },
  R: { title: 'React', desc: 'SPA luxury UI — Pages, Components, Context (Auth + Cart), Tailwind CSS.', path: 'frontend/src/ · port 3000' },
  N: { title: 'Node.js', desc: 'JavaScript على الخادم — يشغّل Express ويتصل بـ MongoDB عبر Mongoose.', path: 'backend/server.js · port 5000' },
};

const ARCH_DATA = {
  browser: { title: 'المتصفح', desc: 'المستخدم يتفاعل مع React SPA — تحديث بدون reload كامل.', path: 'Chrome · localhost:3000' },
  react: { title: 'React Frontend', desc: 'AuthContext · CartContext · api.js · Vite proxy /api → 5000', path: 'frontend/src/App.jsx' },
  express: { title: 'Express API', desc: 'REST endpoints · JWT middleware · CORS · JSON body parser', path: 'backend/server.js · port 5000' },
  mongo: { title: 'MongoDB', desc: 'Mongoose ODM — User, Product, Order schemas. Docker أو memory mode.', path: 'backend/models/ · port 27017' },
};

const TIMELINE = [
  {
    num: '01', title: 'الصفحة الرئيسية', brief: 'Hero · 24 منتج · فلاتر Category و Price',
    show: 'افتح localhost:3000 — scroll للمنتجات — جرّب filter Fashion و Over $600',
    say: 'هذه الصفحة الرئيسية. Hero سينمائي، و24 منتج في 4 فئات. الفلاتر client-side — بعد جلب المنتجات من API، نفلتر في React.',
    link: 'http://localhost:3000/',
  },
  {
    num: '02', title: 'المنتج والسلة', brief: 'ProductDetails · Add to Bag · CartContext',
    show: 'اضغط منتج → Add to Bag → Badge على Navbar يزيد',
    say: 'السلة تُدار بـ React Context وتُحفظ في localStorage — لا تذهب لقاعدة البيانات حتى checkout.',
    link: 'http://localhost:3000/cart',
  },
  {
    num: '03', title: 'Checkout', brief: 'user@quickcart.com · shipping · Place Order',
    show: 'Cart → Checkout → login → عنوان → Place Order → Order Details',
    say: 'Checkout وهمي — لا payment gateway. Backend ينشئ Order، ينقص stock، isPaid=true.',
    link: 'http://localhost:3000/checkout',
  },
  {
    num: '04', title: 'طلبات المستخدم', brief: 'My Orders · JWT protected',
    show: 'Navbar → Orders → Details',
    say: 'GET /api/orders/myorders — محمي بـ JWT. كل user يرى طلباته فقط.',
    link: 'http://localhost:3000/orders',
  },
  {
    num: '05', title: 'Admin Panel', brief: 'admin@quickcart.com · CRUD منتجات',
    show: 'Logout → Login admin → Admin → Add/Edit/Delete product',
    say: 'Admin routes محمية بـ protect + admin في Backend، و ProtectedRoute adminOnly في Frontend.',
    link: 'http://localhost:3000/admin/products',
  },
  {
    num: '06', title: 'UI والFooter', brief: 'Luxury design · Auth pages · Developer credit',
    show: 'Scroll Footer · /login split-screen',
    say: 'Footer: Designed & Developed by ENG.MUSTAFA AL DAYOUB. Tailwind luxury minimal.',
    link: 'http://localhost:3000/login',
  },
];

const BENTO = [
  { icon: '◆', title: 'Authentication', desc: 'JWT + bcrypt · register · login · protected routes', detail: 'POST /api/auth/login → token في localStorage → Bearer header', say: 'مصادقة stateless — مناسبة لـ SPA', wide: false },
  { icon: '◆', title: 'Product Catalog', desc: '24 منتج · 4 فئات · client-side filters', detail: 'GET /api/products → filterProducts() في React', say: 'Electronics · Fashion · Home Decor · Accessories', wide: false },
  { icon: '◆', title: 'Shopping Cart', desc: 'React Context + localStorage', detail: 'addToCart · updateQuantity · removeFromCart', say: 'Client-side — لا DB حتى checkout', wide: false },
  { icon: '◆', title: 'Orders & Checkout', desc: 'Dummy payment · stock management', detail: 'POST /api/orders · isPaid:true · GET /myorders', say: 'Backend يتحقق stock وينقص quantity', wide: true },
  { icon: '◆', title: 'Admin CRUD', desc: 'POST/PUT/DELETE /api/products', detail: 'protect + admin middleware · ProtectedRoute adminOnly', say: 'Admin فقط يدير المنتجات', wide: false },
  { icon: '◆', title: 'Luxury UI', desc: 'Tailwind · Playfair · Gold palette · LuxuryImage', detail: 'Split-screen auth · Hero cinematic · category fallbacks', say: 'Designed by ENG.MUSTAFA AL DAYOUB', wide: false },
];

function initNav() {
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.hero');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    const pastHero = hero && window.scrollY > hero.offsetHeight - 80;
    nav.classList.toggle('dark', !pastHero);
  });
}

function initMern() {
  const cards = document.querySelectorAll('.mern-card');
  const panel = document.getElementById('mernPanel');
  if (!panel) return;
  cards.forEach((card) => {
    card.addEventListener('click', () => {
      cards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      const d = MERN_DATA[card.dataset.letter];
      panel.innerHTML = `<h3>${d.title}</h3><p>${d.desc}</p><div class="path">${d.path}</div>`;
      panel.classList.add('show');
    });
  });
  cards[0]?.click();
}

function initPipeline() {
  const steps = document.querySelectorAll('.pipeline-step');
  const detail = document.getElementById('pipelineDetail');
  if (!detail) return;
  steps.forEach((step) => {
    step.addEventListener('click', () => {
      steps.forEach((s) => s.classList.remove('active'));
      step.classList.add('active');
      const d = ARCH_DATA[step.dataset.node];
      detail.innerHTML = `<h3 style="color:var(--gold);margin-bottom:0.5rem;font-family:'Playfair Display',serif">${d.title}</h3><p style="color:rgba(255,255,255,0.65);font-weight:300;font-size:0.9rem">${d.desc}</p><div style="font-family:Consolas;color:var(--gold-light);direction:ltr;text-align:left;margin-top:0.75rem;font-size:0.75rem">${d.path}</div>`;
      detail.classList.add('show');
    });
  });
  steps[0]?.click();
}

function initBento() {
  const grid = document.getElementById('bentoGrid');
  if (!grid) return;
  BENTO.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'bento-item' + (item.wide ? ' wide' : '');
    el.innerHTML = `
      <div class="icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <div class="expand">
        <p>${item.detail}</p>
        <div class="say-box">${item.say}</div>
      </div>`;
    el.addEventListener('click', () => {
      const open = el.classList.contains('open');
      grid.querySelectorAll('.bento-item').forEach((b) => b.classList.remove('open'));
      if (!open) el.classList.add('open');
    });
    grid.appendChild(el);
  });
}

function initTimeline() {
  const list = document.getElementById('timelineList');
  const body = document.getElementById('timelineBody');
  if (!list || !body) return;

  TIMELINE.forEach((step, i) => {
    const item = document.createElement('div');
    item.className = 'timeline-item' + (i === 0 ? ' active' : '');
    item.innerHTML = `<div class="step-num">Step ${step.num}</div><h3>${step.title}</h3><p class="brief">${step.brief}</p>`;
    item.addEventListener('click', () => showTimelineStep(i));
    list.appendChild(item);
  });
  showTimelineStep(0);
}

function showTimelineStep(index) {
  document.querySelectorAll('.timeline-item').forEach((el, i) => el.classList.toggle('active', i === index));
  const step = TIMELINE[index];
  const body = document.getElementById('timelineBody');
  body.innerHTML = `
    <h4>ماذا تعرض</h4>
    <p>${step.show}</p>
    <h4 style="margin-top:1.5rem">ماذا تقول للدكتور</h4>
    <div class="say">${step.say}</div>
    <a href="${step.link}" target="_blank" class="btn btn-white" style="margin-top:1.5rem;display:inline-flex">افتح في التطبيق ↗</a>`;
}

async function checkStatus() {
  const map = [
    { dot: 'pillFront', text: 'pillFrontText', ok: true, label: 'Frontend :3000' },
    { dot: 'pillApi', text: 'pillApiText' },
    { dot: 'pillBack', text: 'pillBackText' },
  ];
  map[0].dot && document.getElementById(map[0].dot)?.classList.add('ok');

  try {
    const res = await fetch('/api/products', { signal: AbortSignal.timeout(5000) });
    if (res.ok) {
      const data = await res.json();
      setPill('pillApi', 'pillApiText', true, `API · ${data.length} products`);
      setPill('pillBack', 'pillBackText', true, 'Backend :5000');
    } else throw new Error();
  } catch {
    setPill('pillApi', 'pillApiText', false, 'API غير متاح');
    setPill('pillBack', 'pillBackText', false, 'Backend — شغّل npm run dev');
  }
}

function setPill(dotId, textId, ok, label) {
  const dot = document.getElementById(dotId);
  const text = document.getElementById(textId);
  if (dot) { dot.classList.remove('ok', 'err'); dot.classList.add(ok ? 'ok' : 'err'); }
  if (text) text.textContent = label;
}

function initCopy() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = '✓';
      setTimeout(() => { btn.textContent = 'نسخ'; }, 2000);
    });
  });
}

function initCounters() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = +el.dataset.count;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      let n = 0;
      const t = setInterval(() => {
        n += Math.ceil(target / 25);
        if (n >= target) { n = target; clearInterval(t); }
        el.textContent = n;
      }, 30);
      obs.unobserve(el);
    }, { threshold: 0.5 });
    obs.observe(el);
  });
}

function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initMern();
  initPipeline();
  initBento();
  initTimeline();
  initCopy();
  initCounters();
  initReveal();
  checkStatus();
});
