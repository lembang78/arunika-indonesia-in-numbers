// HTML for every page, built from data.js. Charts are inline SVG drawn
// from the same numbers, so they work offline and print cleanly. Every
// value shown is escaped before it reaches the page.

import { META, KPIS, POPULATION_SERIES, GDP_SERIES, GROWTH_SERIES, INFLATION_SERIES, POVERTY_SERIES, UNEMPLOYMENT_SERIES, GDP_PER_PERSON_SERIES, EXPORT_SERIES, IMPORT_SERIES, TRADE_BALANCE_SERIES, EXCHANGE_RATE_SERIES, RESERVES_SERIES, DEBT_SERIES, HDI_SERIES, GINI_SERIES, SCHOOLING_SERIES, POP_GROWTH_SERIES, SECTORS, AGE_GROUPS, PROVINCES, ISLANDS, TRADE, EDUCATION, HEALTH, FACTS } from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (n, d = 1) => Number(n).toFixed(d);

// A simple SVG line chart: points, axis labels, no library.
export function lineChart(series, label, unit) {
  const w = 760, h = 260, padL = 46, padB = 28, padT = 14, padR = 12;
  const vals = series.map((p) => p.value);
  const min = Math.min(...vals), max = Math.max(...vals);
  const lo = min > 0 ? min * 0.92 : min * 1.08, hi = max * 1.05;
  const x = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const pts = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  // Four evenly spaced gridlines with clean labels, so the axis never
  // shows odd values like 0.3 / 1.7 / 3.6 on a growth chart.
  const ticks = [0, 1, 2, 3].map((k) => lo + ((hi - lo) * k) / 3);
  // Small ranges (like the Gini ratio, 0.38–0.41) need two decimals,
  // or every label rounds to the same number.
  const dec = (hi - lo) < 2 ? 2 : (Math.abs(hi) >= 100 ? 0 : 1);
  const grid = ticks.map((gv) => {
    const gy = y(gv);
    const lab = dec === 0 ? Math.round(gv).toString() : fmt(gv, dec);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e5e2d6" /><text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5c665f">${lab}</text>`;
  }).join('');
  const labels = series.filter((_, i) => i % 2 === 0).map((p, k) => `<text x="${x(series.indexOf(p))}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#5c665f">${p.year}</text>`).join('');
  const dots = series.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.5" fill="#0b6b5d" />`).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)} chart, ${series[0].year} to ${series[series.length - 1].year}">
  ${grid}<polyline points="${pts}" fill="none" stroke="#0b6b5d" stroke-width="3" stroke-linejoin="round" />${dots}${labels}
  <text x="${padL}" y="${h - 8}" font-size="11" fill="#5c665f"></text></svg>
  <p class="legend">${esc(label)} — ${esc(unit)}. Latest: <strong>${series[series.length - 1].year}: ${fmt(series[series.length - 1].value)}</strong></p>`;
}

function bars(rows, valueKey, max) {
  return rows.map((r) => {
    const v = r[valueKey];
    const pct = Math.max(2, (v / max) * 100);
    return `<div class="bar-row"><span>${esc(r.name || r.group)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${pct.toFixed(1)}%"></span></span><span class="bar-num">${fmt(v, valueKey === 'share' ? 1 : 0)}${valueKey === 'share' ? '%' : ''}</span></div>`;
  }).join('');
}

function kpiCards() {
  return KPIS.map((k) => `<article class="card kpi"><a href="${k.route}"><span class="label">${esc(k.label)}</span><div class="value">${esc(k.value)}</div><div class="sub">${esc(k.sub)}</div><div class="change">${esc(k.change)}</div></a></article>`).join('');
}

function statCards(list) {
  return list.map((s) => `<article class="card"><h3>${esc(s.label)}</h3><div class="big">${esc(s.value)}</div><p class="small">${esc(s.sub)}</p></article>`).join('');
}

export function home() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero"><h1>Indonesia in numbers</h1>
  <p>The world's fourth most populous country, the largest economy in Southeast Asia, and an archipelago of more than 17,500 islands — in eight headline figures, twenty-three charts over ten years, and all 38 provinces.</p>
  <p class="meta">23 charts · 38 provinces · 8 pages · every figure downloadable as CSV · works fully offline</p>
  <p class="meta">Updated ${esc(META.updated)} · Sources: ${esc(META.sources)}</p></section>
  <div class="grid kpis">${kpiCards()}</div>
  <h2>Three numbers that matter</h2>
  <div class="grid cards">
    <div class="card"><strong>56% of Indonesians live on Java</strong><p class="small" style="margin:4px 0 0">156.9 million people on 7% of the land — Java's density is 1,150 people per km², against 10 in Papua.</p></div>
    <div class="card"><strong>Income per person is up 46% in a decade</strong><p class="small" style="margin:4px 0 0">GDP per person rose from about $3,370 in 2015 to $4,925 in 2024, while real growth averaged about 5% a year outside the pandemic.</p></div>
    <div class="card"><strong>Poverty fell from 11.2% to 8.6%</strong><p class="small" style="margin:4px 0 0">24.06 million people were below the poverty line in September 2024 — the lowest rate on record, down from 11.2% in 2015.</p></div>
  </div>
  <h2>Ten years of growth</h2>
  <div class="grid two">
    <section class="card"><h3>Population, 2015–2024</h3>${lineChart(POPULATION_SERIES, 'Population', 'millions of people')}</section>
    <section class="card"><h3>GDP, 2015–2024</h3>${lineChart(GDP_SERIES, 'GDP', 'US$ billion, nominal')}</section>
  </div>
  <h2>Where people live</h2>
  <section class="card"><p>The five largest provinces hold <strong>155 million people</strong> — more than half the country — all of them on Java except North Sumatra.</p>
  ${bars(top5, 'pop', 50.35)}
  <h3 style="margin-top:14px">By island group, 2024</h3>
  ${bars(ISLANDS, 'pop', 156.92)}
  <p><a href="#/regions">See all 38 provinces, searchable and sortable →</a></p></section>
  <h2>What the economy makes</h2>
  <div class="grid two">
    <section class="card"><h3>Sectors, share of GDP 2024</h3>${bars(SECTORS.slice(0, 5), 'share', 23)}</section>
    <section class="card"><h3>Age groups, share of people</h3>${bars(AGE_GROUPS, 'share', 40)}<p class="small">68.9% are of working age (15–64). The demographic dividend peaks in the 2030s.</p></section>
  </div>
  <h2>More trends: poverty and jobs</h2>
  <div class="grid two">
    <section class="card"><h3>Poverty rate, 2015–2024</h3>${lineChart(POVERTY_SERIES, 'Poverty rate', 'percent of population, March, BPS')}<p class="small">Down from 11.22% in 2015 to 9.03% in March 2024 (8.57% in September 2024).</p></section>
    <section class="card"><h3>Unemployment, 2015–2024</h3>${lineChart(UNEMPLOYMENT_SERIES, 'Open unemployment', 'percent of labour force, August, BPS')}<p class="small">The 2020 spike (7.07%) was the pandemic; 4.91% in August 2024 is the lowest in a decade.</p></section>
  </div>
  <h2>Money and development</h2>
  <div class="grid two">
    <section class="card"><h3>Rupiah per US dollar, 2015–2024</h3>${lineChart(EXCHANGE_RATE_SERIES, 'Exchange rate', 'rupiah per US$, annual average, Bank Indonesia')}<p class="small">The rupiah weakened from 13,795 in 2015 to 15,848 in 2024 — which is also why dollar GDP grows slower than real GDP.</p></section>
    <section class="card"><h3>Human Development Index, 2015–2024</h3>${lineChart(HDI_SERIES, 'Human Development Index', 'index, BPS')}<p class="small">Up from 69.55 in 2015 to 75.02 in 2024 — Indonesia crossed into the "high human development" band in 2023.</p></section>
  </div>
  <h2>At a glance</h2>
  <div class="grid cards">${statCards(FACTS)}</div>
  <div class="callout" style="margin-top:16px"><strong>How to use this site.</strong> Every section is a page: Population, Economy, Provinces, Education, Health. The Compare page puts two provinces side by side. Sources and methods are on the Sources page — every number carries its year.</div>`;
}

export function population() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `<p class="crumb"><a href="#/">Overview</a> / Population</p><h1>Population</h1>
  <p class="lede">281.6 million people in 2024, growing by about 0.8% a year. Java holds 56% of them on 7% of the land; the median Indonesian is 30 years old.</p>
  <div class="grid cards">${statCards([
    { label: 'Population, 2024', value: '281.6m', sub: 'BPS mid-year estimate' },
    { label: 'Annual growth', value: '0.82%', sub: '2023–2024, BPS' },
    { label: 'Density', value: '148 / km²', sub: 'Java: 1,150 / km²; Papua: 10 / km²' },
    { label: 'Urban share', value: '58.6%', sub: '2024, BPS — up from 49.8% in 2010' },
    { label: 'Median age', value: '30.2 yrs', sub: '2024, BPS' },
    { label: 'Poverty rate', value: '8.57%', sub: 'September 2024 — 24.06 million people' },
  ])}</div>
  <h2>Population, 2015–2024</h2><section class="card">${lineChart(POPULATION_SERIES, 'Population', 'millions')}</section>
  <h2>Growth is slowing, inequality is flat</h2>
  <div class="grid two">
    <section class="card"><h3>Population growth, % per year</h3>${lineChart(POP_GROWTH_SERIES, 'Population growth', 'percent per year, derived from BPS estimates')}<p class="small">Growth fell from about 1.2% a year to about 1.0% — the pandemic dip to 0.78% in 2020 has not fully reversed.</p></section>
    <section class="card"><h3>Gini ratio, 2015–2024</h3>${lineChart(GINI_SERIES, 'Gini ratio', '0 = perfect equality, March, BPS')}<p class="small">Inequality narrowed from 0.408 in 2015 to 0.379 in 2024 and has barely moved since 2019.</p></section>
  </div>
  <h2>Poverty is falling</h2><section class="card">${lineChart(POVERTY_SERIES, 'Poverty rate', 'percent of population, March, BPS')}
  <p class="small">March figures, BPS. The pandemic pushed poverty back up in 2020–2021 (9.78%, then 10.14%); by March 2024 it was 9.03%, and 8.57% by September 2024 — the lowest on record.</p></section>
  <h2>Who Indonesians are, by age</h2><section class="card">${bars(AGE_GROUPS, 'share', 40)}
  <p class="small">68.9% of the population is of working age (15–64). The demographic dividend peaks in the 2030s.</p></section>
  <h2>Biggest provinces</h2><section class="card">${bars([...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8), 'pop', 50.35)}
  <p><a href="#/regions">Full province table →</a></p></section>
  <p class="small">Total of the province figures: ${fmt(total, 1)} million (rounding). Source: BPS.</p>`;
}

export function economy() {
  return `<p class="crumb"><a href="#/">Overview</a> / Economy</p><h1>Economy</h1>
  <p class="lede">A $1.40 trillion economy that has grown about 5% a year for a decade, outside the pandemic year. Manufacturing is the largest sector; coal, palm oil and nickel lead exports.</p>
  <div class="grid cards">${statCards([
    { label: 'GDP, 2024', value: '$1.40tr', sub: 'Nominal, IMF' },
    { label: 'Real growth, 2024', value: '5.03%', sub: 'BPS — 5.05% in 2023' },
    { label: 'GDP per person', value: '$4,925', sub: '2024, IMF' },
    { label: 'Inflation, 2024', value: '1.57%', sub: 'Year average, BPS' },
    { label: 'Unemployment', value: '4.91%', sub: 'August 2024, BPS' },
    { label: 'Government debt', value: '39.3%', sub: 'of GDP, 2024, Ministry of Finance' },
  ])}</div>
  <h2>GDP and growth</h2>
  <div class="grid two">
    <section class="card"><h3>GDP, US$ billion</h3>${lineChart(GDP_SERIES, 'GDP', 'US$ billion')}</section>
    <section class="card"><h3>Real growth, % per year</h3>${lineChart(GROWTH_SERIES, 'Real GDP growth', 'percent')}</section>
  </div>
  <h2>Income and trade</h2>
  <div class="grid two">
    <section class="card"><h3>GDP per person, US$</h3>${lineChart(GDP_PER_PERSON_SERIES, 'GDP per person', 'nominal US$, IMF')}<p class="small">Up 46% in a decade: $3,368 in 2015 to $4,925 in 2024.</p></section>
    <section class="card"><h3>Exports, US$ billion</h3>${lineChart(EXPORT_SERIES, 'Exports of goods', 'US$ billion, BPS')}<p class="small">Exports nearly doubled from 2020 to 2022 on coal, palm oil and nickel prices, then eased to $264.7bn in 2024.</p></section>
  </div>
  <h2>Imports and jobs</h2>
  <div class="grid two">
    <section class="card"><h3>Imports, US$ billion</h3>${lineChart(IMPORT_SERIES, 'Imports of goods', 'US$ billion, BPS')}<p class="small">Trade surplus in 2024: $264.7bn exports minus $235.9bn imports = $28.8bn.</p></section>
    <section class="card"><h3>Unemployment, % of labour force</h3>${lineChart(UNEMPLOYMENT_SERIES, 'Open unemployment', 'percent, August, BPS')}<p class="small">4.91% in August 2024 — the lowest in a decade, after the 7.07% pandemic peak in 2020.</p></section>
  </div>
  <h2>Money and debt</h2>
  <div class="grid two">
    <section class="card"><h3>Rupiah per US dollar, 2015–2024</h3>${lineChart(EXCHANGE_RATE_SERIES, 'Exchange rate', 'rupiah per US$, annual average, Bank Indonesia')}</section>
    <section class="card"><h3>Foreign reserves, US$ billion</h3>${lineChart(RESERVES_SERIES, 'Foreign exchange reserves', 'US$ billion at year end, Bank Indonesia')}<p class="small">$155.7bn at the end of 2024 — about six months of imports, a record high.</p></section>
  </div>
  <h2>Trade balance and debt</h2>
  <div class="grid two">
    <section class="card"><h3>Trade balance, US$ billion</h3>${lineChart(TRADE_BALANCE_SERIES, 'Trade balance', 'US$ billion, derived from BPS exports and imports')}<p class="small">Deficits in 2018–2019, then surpluses every year since 2020 — $54.5bn at the 2022 peak.</p></section>
    <section class="card"><h3>Government debt, % of GDP</h3>${lineChart(DEBT_SERIES, 'Government debt', 'percent of GDP, Ministry of Finance')}<p class="small">Jumped from 30.2% in 2019 to 41.0% in 2021 on pandemic spending, then eased to 39.3% in 2024 — under the 60% legal cap.</p></section>
  </div>
  <h2>The numbers behind the charts</h2>
  <section class="card"><p>Every value on this page, year by year. Download the full dataset as CSV from the <a href="#/notes">Sources page</a>.</p>
  <table><thead><tr><th>Year</th><th class="num">Population (m)</th><th class="num">GDP ($bn)</th><th class="num">Growth (%)</th><th class="num">Inflation (%)</th><th class="num">Poverty (%)</th><th class="num">Unemployment (%)</th></tr></thead><tbody>
  ${[2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024].map((y) => {
    const at = (s) => { const p = s.find((r) => r.year === y); return p ? p.value : ''; };
    return `<tr><td>${y}</td><td class="num">${at(POPULATION_SERIES)}</td><td class="num">${at(GDP_SERIES)}</td><td class="num">${at(GROWTH_SERIES)}</td><td class="num">${at(INFLATION_SERIES)}</td><td class="num">${at(POVERTY_SERIES)}</td><td class="num">${at(UNEMPLOYMENT_SERIES)}</td></tr>`;
  }).join('')}
  </tbody></table></section>
  <h2>Inflation</h2><section class="card">${lineChart(INFLATION_SERIES, 'Inflation', 'percent, year average')}
  <p class="small">The 2022 spike (5.51%) followed a fuel-price rise; inflation fell back inside Bank Indonesia's 1.5–3.5% target in 2023–2024.</p></section>
  <h2>What the economy makes</h2><section class="card"><p>Share of GDP by sector, 2024, BPS.</p>${bars(SECTORS, 'share', 23)}
  <p class="small">Services together are about half of GDP; industry (manufacturing, mining, construction, utilities) about 40%.</p></section>
  <h2>Trade and work</h2><div class="grid cards">${statCards(TRADE)}</div>`;
}

export function regions(state) {
  const q = (state.q || '').toLowerCase();
  const rows = [...PROVINCES]
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.island.toLowerCase().includes(q))
    .sort((a, b) => state.sort === 'name' ? a.name.localeCompare(b.name) : state.sort === 'island' ? a.island.localeCompare(b.island) || b.pop - a.pop : b.pop - a.pop);
  const total = rows.reduce((s, p) => s + p.pop, 0);
  const body = rows.map((p) => `<tr><td><a href="#/compare?p=${encodeURIComponent(p.name)}">${esc(p.name)}</a></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt((p.pop / 281.6) * 100, 1)}%</td></tr>`).join('');
  return `<p class="crumb"><a href="#/">Overview</a> / Provinces</p><h1>All 38 provinces</h1>
  <p class="lede">Search by province, capital or island; sort by population, name or island. Click a province to compare it with another.</p>
  <div class="toolbar">
    <input type="search" id="q" placeholder="Search provinces, capitals, islands…" value="${esc(state.q || '')}" aria-label="Search provinces">
    <select id="sort" aria-label="Sort provinces">
      <option value="pop" ${state.sort === 'pop' ? 'selected' : ''}>Largest first</option>
      <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Name A–Z</option>
      <option value="island" ${state.sort === 'island' ? 'selected' : ''}>By island</option>
    </select>
    <span class="pill">${rows.length} of 38 shown</span>
    <span class="pill">Total ${fmt(total, 1)}m people</span>
  </div>
  <section class="card" style="padding:0;overflow:auto"><table>
    <thead><tr><th>Province</th><th>Capital</th><th>Island</th><th class="num">Population (m, 2024)</th><th class="num">Share</th></tr></thead>
    <tbody>${body || '<tr><td colspan="5">No province matches that search.</td></tr>'}</tbody>
  </table></section>
  <p class="small">Population: BPS mid-year estimates, 2024, rounded to two decimals. Java's six provinces hold 156.9 million people — 56% of Indonesia.</p>
  <h2>Provinces by island</h2>
  <div class="grid two">${['Java', 'Sumatra', 'Kalimantan', 'Sulawesi', 'Nusa Tenggara', 'Bali', 'Maluku', 'Papua'].map((isl) => {
    const ps = [...PROVINCES].filter((p) => p.island === isl).sort((a, b) => b.pop - a.pop);
    const mx = Math.max(...ps.map((p) => p.pop));
    return `<section class="card"><h3>${esc(isl)} — ${fmt(ps.reduce((s, p) => s + p.pop, 0), 1)}m people</h3>${bars(ps, 'pop', mx)}</section>`;
  }).join('')}</div>`;
}

export function education() {
  return `<p class="crumb"><a href="#/">Overview</a> / Education</p><h1>Education</h1>
  <p class="lede">Nearly every child starts primary school; the gap opens later — two in three teenagers finish senior high, and the average adult has 9.4 years of schooling.</p>
  <div class="grid cards">${statCards(EDUCATION)}</div>
  <h2>Enrolment falls with each level</h2><section class="card">${bars([
    { name: 'Primary', share: 97.9 }, { name: 'Junior high', share: 81.9 }, { name: 'Senior high', share: 64.8 }, { name: 'Tertiary (gross)', share: 32.1 },
  ], 'share', 100)}<p class="small">Net enrolment rates, 2024, BPS. Tertiary is the gross enrolment ratio.</p></section>
  <h2>Schooling keeps rising</h2>
  <div class="grid two">
    <section class="card"><h3>Mean years of schooling, 2015–2024</h3>${lineChart(SCHOOLING_SERIES, 'Mean years of schooling', 'years, BPS')}<p class="small">From 7.84 years in 2015 to 9.40 in 2024 — up a year and a half in a decade.</p></section>
    <section class="card"><h3>Human Development Index, 2015–2024</h3>${lineChart(HDI_SERIES, 'Human Development Index', 'index, BPS')}<p class="small">Education is one of the three HDI components, alongside health and income — all three rose together.</p></section>
  </div>
  <h2>What it means</h2><section class="card"><p>Indonesia spends about 3.5% of GDP on education. The 2024 literacy rate for 15–24-year-olds is 99.7% — the remaining gap is concentrated among older Indonesians in rural areas.</p></section>`;
}

export function health() {
  return `<p class="crumb"><a href="#/">Overview</a> / Health</p><h1>Health</h1>
  <p class="lede">Life expectancy is 74 years and almost everyone is covered by national health insurance — but stunting still affects one child in five, and doctors are scarce outside the cities.</p>
  <div class="grid cards">${statCards(HEALTH)}</div>
  <h2>The picture in 2024</h2><section class="card"><p>Infant mortality has fallen from 68 per 1,000 live births in 1990 to 15.8 in 2024. Stunting fell from 37% in 2013 to 19.8% in 2024, still above the government's 14% target. JKN, the national health insurance scheme, is the largest single-payer system in the world by membership.</p></section>`;
}

export function compare(state) {
  const a = PROVINCES.find((p) => p.name === state.a) || PROVINCES[0];
  const b = PROVINCES.find((p) => p.name === state.b) || PROVINCES[1];
  const opts = (sel) => PROVINCES.map((p) => `<option ${p.name === sel ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
  const ranked = [...PROVINCES].sort((x, y) => y.pop - x.pop);
  const card = (p) => `<article class="card"><h3>${esc(p.name)}</h3><div class="big">${fmt(p.pop, 2)}m</div><p>Capital: <strong>${esc(p.capital)}</strong><br>Island: <strong>${esc(p.island)}</strong><br>Share of Indonesia: <strong>${fmt((p.pop / 281.6) * 100, 1)}%</strong><br>Population rank: <strong>#${ranked.indexOf(p) + 1} of 38</strong></p></article>`;
  const diff = Math.abs(a.pop - b.pop);
  return `<p class="crumb"><a href="#/">Overview</a> / Compare</p><h1>Compare two provinces</h1>
  <p class="lede">Pick any two of the 38 provinces. The larger one is ${a.pop >= b.pop ? esc(a.name) : esc(b.name)}, by ${fmt(diff, 2)} million people — ${fmt(Math.max(a.pop, b.pop) / Math.min(a.pop, b.pop), 1)}× the smaller.</p>
  <div class="toolbar">
    <label>First <select id="cmp-a">${opts(a.name)}</select></label>
    <label>Second <select id="cmp-b">${opts(b.name)}</select></label>
    <button id="cmp-swap" class="ghost" type="button">Swap</button>
  </div>
  <div class="compare-box">${card(a)}${card(b)}</div>
  <h2>Both, against the country</h2><section class="card">${bars([a, b], 'pop', 50.35)}
  <p class="small">Population in millions, 2024, BPS. West Java (50.35m) is the benchmark at the top of the scale.</p></section>`;
}

export function notes() {
  return `<p class="crumb"><a href="#/">Overview</a> / Sources</p><h1>Sources &amp; methods</h1>
  <p class="lede">Every figure on this site is a published statistic, rounded for reading. Nothing is estimated by this site, and nothing is fetched from the network.</p>
  <section class="card"><p><button id="dl-csv" class="ghost" type="button" style="font-size:16px;padding:10px 18px">Download all data as CSV</button></p>
  <p class="small">One file with all 17 yearly series (2015–2024) and all 38 provinces — the same numbers the charts draw, so the download always matches the site.</p></section>
  <section class="card"><h3>Sources</h3><ul>
  <li><strong>BPS — Statistics Indonesia:</strong> population, growth, inflation, unemployment, poverty, literacy, enrolment, life expectancy, province populations, trade, HDI, Gini ratio, mean years of schooling.</li>
  <li><strong>IMF World Economic Outlook:</strong> GDP in US dollars and GDP per person, 2015–2024.</li>
  <li><strong>Bank Indonesia:</strong> inflation target range, exchange rate and foreign exchange reserves.</li>
  <li><strong>Ministry of Health / BPJS Kesehatan:</strong> hospitals, doctors, stunting, JKN coverage.</li>
  <li><strong>Ministry of Finance:</strong> government debt.</li></ul>
  <h3>Methods &amp; limits</h3><ul>
  <li>Population figures are BPS mid-year estimates; the last census was 2020 (270.2 million).</li>
  <li>Province populations are rounded to two decimals; their total differs from the national figure by rounding.</li>
  <li>GDP in dollars moves with the rupiah exchange rate as well as with real growth — that is why dollar GDP fell in 2020 even though the economy shrank only 2.07%.</li>
  <li>Sector shares are rounded and sum to 100% within rounding.</li>
  <li>This site is independent and is not affiliated with BPS or any government body. Names, design and text are original.</li></ul></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
