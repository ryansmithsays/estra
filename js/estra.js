'use strict';
// Phone menu
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
if (menu && nav) {
  const setOpen = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menu.focus();
    }
  });
}

// Home page nation tabs
const tabs = [...document.querySelectorAll('.nation-tab')];
const selectTab = tab => tabs.forEach(t => {
  const on = t === tab;
  t.setAttribute('aria-selected', String(on));
  t.tabIndex = on ? 0 : -1;
  document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
});
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(tabs[next]);
    tabs[next].focus();
  });
});

// Story text size
const reader = document.querySelector('.reading');
const sizes = [...document.querySelectorAll('[data-reading-size]')];
sizes.forEach(b => b.addEventListener('click', () => {
  if (reader) reader.dataset.size = b.dataset.readingSize;
  sizes.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
}));

// Section links that follow the reader down long pages
const contents = document.querySelector('.contents');
const jumpBar = document.querySelector('.jump-bar');
if (contents && jumpBar) {
  const list = jumpBar.querySelector('details');
  const links = [...list.querySelectorAll('a')];
  const headings = links.map(a => document.getElementById(a.hash.slice(1)));
  const current = jumpBar.querySelector('[data-current-section]');
  const update = () => {
    jumpBar.hidden = contents.getBoundingClientRect().bottom > 0;
    if (jumpBar.hidden) list.open = false;
    // The last section can be too short to reach the top of the window.
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const i = atEnd ? links.length - 1 : Math.max(0, headings.findLastIndex(h => h.getBoundingClientRect().top < 120));
    current.textContent = links[i].textContent;
    links.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
  links.forEach(a => a.addEventListener('click', () => { list.open = false; }));
  document.addEventListener('click', e => { if (!jumpBar.contains(e.target)) list.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && list.open) {
      list.open = false;
      list.querySelector('summary').focus();
    }
  });
}
