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
import { PROVINCES, POPULATION_SERIES, GDP_SERIES, GROWTH_SERIES, INFLATION_SERIES, POVERTY_SERIES, UNEMPLOYMENT_SERIES, GDP_PER_PERSON_SERIES, EXPORT_SERIES, IMPORT_SERIES, TRADE_BALANCE_SERIES, EXCHANGE_RATE_SERIES, RESERVES_SERIES, DEBT_SERIES, HDI_SERIES, GINI_SERIES, SCHOOLING_SERIES, POP_GROWTH_SERIES } from './data.js';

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

  // Download all data as CSV: every series in data.js plus the provinces.
  // Built in the browser from the same numbers the charts draw, so the
  // download always matches what the site shows.
  const dl = document.getElementById('dl-csv');
  if (dl) dl.addEventListener('click', () => {
    const series = { population_m: POPULATION_SERIES, gdp_usd_bn: GDP_SERIES, real_growth_pct: GROWTH_SERIES, inflation_pct: INFLATION_SERIES, poverty_pct: POVERTY_SERIES, unemployment_pct: UNEMPLOYMENT_SERIES, gdp_per_person_usd: GDP_PER_PERSON_SERIES, exports_usd_bn: EXPORT_SERIES, imports_usd_bn: IMPORT_SERIES, trade_balance_usd_bn: TRADE_BALANCE_SERIES, idr_per_usd: EXCHANGE_RATE_SERIES, reserves_usd_bn: RESERVES_SERIES, gov_debt_pct_gdp: DEBT_SERIES, hdi: HDI_SERIES, gini: GINI_SERIES, schooling_years: SCHOOLING_SERIES, pop_growth_pct: POP_GROWTH_SERIES };
    const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
    const lines = ['year,' + Object.keys(series).join(',')];
    for (const y of years) lines.push([y, ...Object.values(series).map((s) => { const p = s.find((r) => r.year === y); return p ? p.value : ''; })].join(','));
    lines.push('');
    lines.push('province,capital,island,population_m_2024');
    for (const p of PROVINCES) lines.push([p.name, p.capital, p.island, p.pop].join(','));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'arunika-indonesia-in-numbers.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
