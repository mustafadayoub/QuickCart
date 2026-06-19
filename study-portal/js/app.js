document.querySelectorAll('.accordion-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach((i) => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.group;
    const target = btn.dataset.tab;
    document.querySelectorAll(`.tab-btn[data-group="${group}"]`).forEach((b) => b.classList.remove('active'));
    document.querySelectorAll(`.tab-panel[data-group="${group}"]`).forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector(`.tab-panel[data-group="${group}"][data-tab="${target}"]`)?.classList.add('active');
  });
});

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const code = btn.closest('.code-wrap').querySelector('code').innerText;
    await navigator.clipboard.writeText(code);
    const original = btn.textContent;
    btn.textContent = 'تم النسخ ✓';
    setTimeout(() => { btn.textContent = original; }, 2000);
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const onScroll = () => {
  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
};

window.addEventListener('scroll', onScroll);
onScroll();

// Glossary render + filter
const catLabels = { mern: 'MERN', react: 'React', backend: 'Backend', db: 'Database', auth: 'Auth', general: 'عام' };

function renderGlossary(filter = '', category = 'all') {
  const grid = document.getElementById('glossaryGrid');
  if (!grid || !window.GLOSSARY) return;
  grid.innerHTML = '';
  const q = filter.toLowerCase();
  window.GLOSSARY.filter((item) => {
    const matchCat = category === 'all' || item.cat === category;
    const matchQ = !q || item.en.toLowerCase().includes(q) || item.ar.includes(q) || item.desc.includes(q);
    return matchCat && matchQ;
  }).forEach((item) => {
    const el = document.createElement('div');
    el.className = 'glossary-item';
    el.dataset.cat = item.cat;
    el.innerHTML = `
      <div class="term-en">${item.en}</div>
      <div class="term-ar">${item.ar}</div>
      <div class="term-desc">${item.desc}</div>
      <span class="term-tag">${catLabels[item.cat] || item.cat}</span>`;
    grid.appendChild(el);
  });
}

const searchInput = document.getElementById('glossarySearch');
let activeCat = 'all';
if (searchInput) {
  searchInput.addEventListener('input', (e) => renderGlossary(e.target.value, activeCat));
  document.querySelectorAll('.cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderGlossary(searchInput.value, activeCat);
    });
  });
  renderGlossary();
}
