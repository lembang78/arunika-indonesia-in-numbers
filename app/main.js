// Arunika — Indonesia in Numbers. Hash router for the eight pages in
// views.js. The province table and the compare page keep their state in
// memory (search text, sort order, the two provinces), so every control
// re-renders instantly and works offline.
//
//   #/                overview
//   #/population      population
//   #/economy         economy
//   #/regions         all 38 provinces, searchable and sortable
//   #/education       education
//   #/health          health
//   #/compare         compare two provinces (?p= sets the first)
//   #/notes           sources and methods
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { home, population, economy, regions, education, health, compare, notes, missing } from './views.js';
import { PROVINCES } from './data.js';

const app = document.getElementById('app');
const state = { q: '', sort: 'pop', a: PROVINCES[0].name, b: PROVINCES[1].name };

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  const [page, query] = path.split('?');
  const params = new URLSearchParams(query || '');
  let html;
  if (page === '/' || page === '') html = home();
  else if (page === '/population') html = population();
  else if (page === '/economy') html = economy();
  else if (page === '/regions') html = regions(state);
  else if (page === '/education') html = education();
  else if (page === '/health') html = health();
  else if (page === '/compare') {
    if (params.get('p')) state.a = params.get('p');
    html = compare(state);
  } else if (page === '/notes') html = notes();
  else html = missing();

  app.innerHTML = html;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    const key = a.getAttribute('data-nav');
    a.classList.toggle('active', (page === '/' && key === 'home') || page === `/${key}`);
  });
  document.title = page === '/' || page === '' ? 'Arunika — Indonesia in Numbers' : `${document.querySelector('h1')?.textContent || 'Arunika'} | Arunika — Indonesia in Numbers`;

  // Province table controls: typing searches, the select re-sorts.
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => { state.q = q.value; render(); const again = document.getElementById('q'); again.focus(); again.setSelectionRange(again.value.length, again.value.length); });
  }
  const sort = document.getElementById('sort');
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });

  // Compare controls: two selects and a swap button.
  const ca = document.getElementById('cmp-a');
  const cb = document.getElementById('cmp-b');
  if (ca) ca.addEventListener('change', () => { state.a = ca.value; render(); });
  if (cb) cb.addEventListener('change', () => { state.b = cb.value; render(); });
  const swap = document.getElementById('cmp-swap');
  if (swap) swap.addEventListener('click', () => { const t = state.a; state.a = state.b; state.b = t; render(); });

  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
