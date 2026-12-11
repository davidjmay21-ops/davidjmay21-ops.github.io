const grid = document.getElementById('project-grid');
const filters = document.getElementById('filters');

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function renderProjects(tag) {
  grid.innerHTML = '';
  PROJECTS.filter(p => tag === 'All' || p.tags.includes(tag)).forEach((p, i) => {
    const card = el('article', 'card');
    card.style.animationDelay = (i * 80) + 'ms';
    if (p.image) {
      const img = el('img');
      img.src = p.image;
      img.alt = p.title + ' screenshot';
      img.loading = 'lazy';
      if (p.page) {
        const a = el('a');
        a.href = p.page;
        a.append(img);
        card.append(a);
      } else {
        card.append(img);
      }
    }
    card.append(el('h3', null, p.title), el('p', null, p.description));
    const tags = el('div', 'tags');
    p.tags.forEach(t => tags.append(el('span', 'tag', t)));
    card.append(tags);
    const links = el('div', 'links');
    if (p.page) { const a = el('a', null, 'Read the case study →'); a.href = p.page; links.append(a); }
    if (p.repo) { const a = el('a', null, 'Code ↗'); a.href = p.repo; a.target = '_blank'; a.rel = 'noopener'; links.append(a); }
    if (p.demo) { const a = el('a', null, 'Live ↗'); a.href = p.demo; a.target = '_blank'; a.rel = 'noopener'; links.append(a); }
    if (links.children.length) card.append(links);
    grid.append(card);
  });
}

const allTags = ['All', ...new Set(PROJECTS.flatMap(p => p.tags))];
allTags.forEach((t, i) => {
  const b = el('button', i === 0 ? 'active' : '', t);
  b.onclick = () => {
    filters.querySelectorAll('button').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderProjects(t);
  };
  filters.append(b);
});
renderProjects('All');

// Theme toggle
document.getElementById('theme-toggle').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
};

document.getElementById('year').textContent = new Date().getFullYear();

// Nav: add a border once the page scrolls
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Fade sections in as they scroll into view
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => io.observe(r));
} else {
  reveals.forEach(r => r.classList.add('visible'));
}

// Highlight the nav link for the section on screen
const links = [...document.querySelectorAll('.nav nav a[href^="#"]')];
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
}
