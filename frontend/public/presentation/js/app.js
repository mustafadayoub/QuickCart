const MERN = {
  M: { title: 'MongoDB', desc: 'قاعدة NoSQL — documents مرنة. Collections: users, products, orders. Mongoose ODM يعرّف Schemas.', path: 'backend/models/ · config/db.js · port 27017' },
  E: { title: 'Express.js', desc: 'REST API — routes, controllers, middleware. يستقبل HTTP ويرجع JSON على port 5000.', path: 'backend/server.js · routes/ · controllers/' },
  R: { title: 'React', desc: 'SPA — Components, State, Context. AuthContext + CartContext. Vite port 3000.', path: 'frontend/src/ · pages/ · components/' },
  N: { title: 'Node.js', desc: 'JavaScript على الخادم — يشغّل Express. npm run dev في backend/.', path: 'backend/server.js' },
};

const ARCH = {
  browser: { title: 'المتصفح', desc: 'المستخدم يتفاعل مع React SPA — تحديث بدون reload كامل للصفحة.' },
  react: { title: 'React :3000', desc: 'Pages · AuthContext · CartContext · api.js — Vite proxy /api → 5000' },
  express: { title: 'Express :5000', desc: 'REST API · JWT middleware protect + admin · CORS · JSON' },
  mongo: { title: 'MongoDB :27017', desc: 'User · Product · Order — Mongoose ODM · Docker أو memory mode' },
};

const DEMO_STEPS = [
  { num: '01', title: 'Home — الصفحة الرئيسية', body: 'Hero سينمائي، 24 منتج، 4 فئات. فلتر Fashion. الفلاتر client-side بعد GET /api/products.', link: 'http://localhost:3000/' },
  { num: '02', title: 'منتج + سلة', body: 'ProductDetails → Add to Bag. CartContext + localStorage — لا DB حتى checkout.', link: 'http://localhost:3000/cart' },
  { num: '03', title: 'Checkout', body: 'user@quickcart.com / user123 — POST /api/orders، stock ينقص، isPaid=true.', link: 'http://localhost:3000/checkout' },
  { num: '04', title: 'Orders', body: 'GET /api/orders/myorders — JWT. كل user يرى طلباته فقط.', link: 'http://localhost:3000/orders' },
  { num: '05', title: 'Admin CRUD', body: 'admin@quickcart.com / admin123 — Add/Edit/Delete product. protect + admin.', link: 'http://localhost:3000/admin/products' },
  { num: '06', title: 'Footer', body: 'Designed & Developed by ENG.MUSTAFA AL DAYOUB — luxury minimal UI.', link: 'http://localhost:3000/' },
];

function initProgress() {
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = h > 0 ? `${(window.scrollY / h) * 100}%` : '0%';
  });
}

function initToc() {
  const chapters = document.querySelectorAll('.chapter[id]');
  const links = document.querySelectorAll('.toc a');
  window.addEventListener('scroll', () => {
    let cur = '';
    chapters.forEach((ch) => { if (window.scrollY >= ch.offsetTop - 120) cur = ch.id; });
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
  });
}

function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.06 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}

function initMern() {
  const panel = document.getElementById('mernPanel');
  document.querySelectorAll('.mern-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mern-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const d = MERN[tab.dataset.mern];
      panel.innerHTML = `<strong style="color:var(--gold);font-family:'Playfair Display',serif;font-size:1.15rem">${d.title}</strong><p style="margin-top:0.5rem;color:rgba(255,255,255,0.75)">${d.desc}</p><div class="box-path" style="margin-top:0.75rem">${d.path}</div>`;
      panel.classList.add('show');
    });
  });
  document.querySelector('.mern-tab')?.click();
}

function initPipeline() {
  const detail = document.getElementById('pipeDetail');
  document.querySelectorAll('.pipe-node').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('.pipe-node').forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      const d = ARCH[node.dataset.node];
      detail.innerHTML = `<strong style="color:var(--gold)">${d.title}</strong><p style="margin-top:0.5rem;color:rgba(255,255,255,0.7)">${d.desc}</p>`;
      detail.classList.add('show');
    });
  });
  document.querySelector('.pipe-node')?.click();
}

function initDemoSteps() {
  const container = document.getElementById('demoSteps');
  if (!container) return;
  DEMO_STEPS.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'demo-step' + (i === 0 ? ' open' : '');
    el.innerHTML = `
      <button type="button" class="demo-step-header">
        <span><span class="num">${s.num}</span> ${s.title}</span>
        <span class="demo-step-toggle">+</span>
      </button>
      <div class="demo-step-body">
        <p>${s.body}</p>
        <a href="${s.link}" target="_blank" class="btn btn-gold btn-sm" style="display:inline-block;margin-top:0.75rem">فتح في التطبيق</a>
      </div>`;
    el.querySelector('.demo-step-header').addEventListener('click', () => {
      const open = el.classList.contains('open');
      container.querySelectorAll('.demo-step').forEach((d) => d.classList.remove('open'));
      if (!open) el.classList.add('open');
    });
    container.appendChild(el);
  });
}

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(btn.dataset.copy);
    btn.textContent = '✓';
    setTimeout(() => { btn.textContent = 'نسخ'; }, 2000);
  });
});

document.addEventListener('DOMContentLoaded', () => {
  initProgress();
  initToc();
  initReveal();
  initMern();
  initPipeline();
  initDemoSteps();
});
