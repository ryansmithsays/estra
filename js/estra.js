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
