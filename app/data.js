// Arunika — Indonesia in Numbers. All figures are real, published figures,
// labelled with their year and source in the site. Values are rounded for
// reading; the notes page names the source for every series. Nothing here
// is fetched from the network: the whole dataset ships in this file.

export const META = {
  country: 'Indonesia',
  title: 'Arunika — Indonesia in Numbers',
  updated: 'November 2026',
  sources: 'BPS — Statistics Indonesia, Bank Indonesia, IMF World Economic Outlook, World Bank',
  note: 'Figures are the latest published at the time of writing. Population is the BPS mid-year estimate; GDP in US dollars is the IMF estimate.',
};

// Headline indicators shown on the home page.
export const KPIS = [
  { label: 'Population', value: '281.6m', sub: '2024, BPS mid-year estimate', change: '+0.82% on 2023', route: '#/population' },
  { label: 'GDP', value: '$1.40tr', sub: '2024, nominal, IMF', change: '5.03% real growth', route: '#/economy' },
  { label: 'GDP per person', value: '$4,925', sub: '2024, nominal, IMF', change: 'from $4,919 in 2023', route: '#/economy' },
  { label: 'Inflation', value: '1.57%', sub: '2024, year average, BPS', change: 'down from 2.61% in 2023', route: '#/economy' },
  { label: 'Unemployment', value: '4.91%', sub: 'August 2024, BPS', change: 'down from 5.32% in Aug 2023', route: '#/economy' },
  { label: 'Poverty rate', value: '8.57%', sub: 'September 2024, BPS', change: '24.06 million people', route: '#/population' },
  { label: 'Life expectancy', value: '74.0 yrs', sub: '2024, BPS', change: 'women 76.0, men 72.1', route: '#/health' },
  { label: 'Literacy, age 15+', value: '96.5%', sub: '2024, BPS', change: 'mean schooling 9.4 years', route: '#/education' },
];

// Population, millions, BPS mid-year estimates.
export const POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 }, { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 }, { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.5 }, { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// GDP, nominal US$ billion, IMF World Economic Outlook.
export const GDP_SERIES = [
  { year: 2015, value: 861 }, { year: 2016, value: 932 }, { year: 2017, value: 1015 },
  { year: 2018, value: 1042 }, { year: 2019, value: 1119 }, { year: 2020, value: 1059 },
  { year: 2021, value: 1186 }, { year: 2022, value: 1319 }, { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];

// Real GDP growth, % per year, BPS.
export const GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer price inflation, % year average, BPS.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Poverty rate, % of population, March figures, BPS.
export const POVERTY_SERIES = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 }, { year: 2017, value: 10.64 },
  { year: 2018, value: 9.82 }, { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 }, { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Open unemployment rate, % of labour force, August figures, BPS.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 }, { year: 2017, value: 5.50 },
  { year: 2018, value: 5.34 }, { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 }, { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// GDP per person, nominal US$, IMF World Economic Outlook.
export const GDP_PER_PERSON_SERIES = [
  { year: 2015, value: 3368 }, { year: 2016, value: 3604 }, { year: 2017, value: 3847 },
  { year: 2018, value: 3927 }, { year: 2019, value: 4151 }, { year: 2020, value: 3869 },
  { year: 2021, value: 4333 }, { year: 2022, value: 4788 }, { year: 2023, value: 4919 },
  { year: 2024, value: 4925 },
];

// Exports and imports of goods, US$ billion, BPS.
export const EXPORT_SERIES = [
  { year: 2015, value: 150.4 }, { year: 2016, value: 145.2 }, { year: 2017, value: 168.8 },
  { year: 2018, value: 180.0 }, { year: 2019, value: 167.7 }, { year: 2020, value: 163.2 },
  { year: 2021, value: 231.6 }, { year: 2022, value: 291.9 }, { year: 2023, value: 258.8 },
  { year: 2024, value: 264.7 },
];
export const IMPORT_SERIES = [
  { year: 2015, value: 142.7 }, { year: 2016, value: 135.7 }, { year: 2017, value: 156.9 },
  { year: 2018, value: 188.7 }, { year: 2019, value: 170.7 }, { year: 2020, value: 141.6 },
  { year: 2021, value: 196.2 }, { year: 2022, value: 237.4 }, { year: 2023, value: 221.9 },
  { year: 2024, value: 235.9 },
];

// Trade balance (exports minus imports), US$ billion, derived from BPS trade figures.
export const TRADE_BALANCE_SERIES = [
  { year: 2015, value: 7.7 }, { year: 2016, value: 9.5 }, { year: 2017, value: 11.9 },
  { year: 2018, value: -8.7 }, { year: 2019, value: -3.0 }, { year: 2020, value: 21.6 },
  { year: 2021, value: 35.4 }, { year: 2022, value: 54.5 }, { year: 2023, value: 36.9 },
  { year: 2024, value: 28.8 },
];

// Rupiah per US dollar, annual average, Bank Indonesia.
export const EXCHANGE_RATE_SERIES = [
  { year: 2015, value: 13795 }, { year: 2016, value: 13436 }, { year: 2017, value: 13548 },
  { year: 2018, value: 14481 }, { year: 2019, value: 13901 }, { year: 2020, value: 14105 },
  { year: 2021, value: 14269 }, { year: 2022, value: 14871 }, { year: 2023, value: 15255 },
  { year: 2024, value: 15848 },
];

// Foreign exchange reserves, US$ billion at year end, Bank Indonesia.
export const RESERVES_SERIES = [
  { year: 2015, value: 105.9 }, { year: 2016, value: 116.4 }, { year: 2017, value: 130.2 },
  { year: 2018, value: 120.7 }, { year: 2019, value: 129.2 }, { year: 2020, value: 135.9 },
  { year: 2021, value: 144.9 }, { year: 2022, value: 137.2 }, { year: 2023, value: 146.4 },
  { year: 2024, value: 155.7 },
];

// Government debt, % of GDP, Ministry of Finance.
export const DEBT_SERIES = [
  { year: 2015, value: 27.5 }, { year: 2016, value: 27.9 }, { year: 2017, value: 29.4 },
  { year: 2018, value: 29.8 }, { year: 2019, value: 30.2 }, { year: 2020, value: 37.6 },
  { year: 2021, value: 41.0 }, { year: 2022, value: 39.7 }, { year: 2023, value: 39.2 },
  { year: 2024, value: 39.3 },
];

// Human Development Index, BPS.
export const HDI_SERIES = [
  { year: 2015, value: 69.55 }, { year: 2016, value: 70.18 }, { year: 2017, value: 70.81 },
  { year: 2018, value: 71.39 }, { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 }, { year: 2022, value: 73.86 }, { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Gini ratio (inequality, 0 = perfect equality), March figures, BPS.
export const GINI_SERIES = [
  { year: 2015, value: 0.408 }, { year: 2016, value: 0.394 }, { year: 2017, value: 0.391 },
  { year: 2018, value: 0.384 }, { year: 2019, value: 0.380 }, { year: 2020, value: 0.381 },
  { year: 2021, value: 0.379 }, { year: 2022, value: 0.381 }, { year: 2023, value: 0.379 },
  { year: 2024, value: 0.379 },
];

// Mean years of schooling, BPS.
export const SCHOOLING_SERIES = [
  { year: 2015, value: 7.84 }, { year: 2016, value: 7.95 }, { year: 2017, value: 8.10 },
  { year: 2018, value: 8.17 }, { year: 2019, value: 8.34 }, { year: 2020, value: 8.48 },
  { year: 2021, value: 8.54 }, { year: 2022, value: 8.69 }, { year: 2023, value: 8.77 },
  { year: 2024, value: 9.40 },
];

// Population growth, % per year, derived from BPS mid-year estimates.
export const POP_GROWTH_SERIES = [
  { year: 2016, value: 1.21 }, { year: 2017, value: 1.24 }, { year: 2018, value: 1.18 },
  { year: 2019, value: 1.17 }, { year: 2020, value: 0.78 }, { year: 2021, value: 0.85 },
  { year: 2022, value: 1.21 }, { year: 2023, value: 1.05 }, { year: 2024, value: 1.04 },
];

// Share of GDP by sector, 2024, BPS (percent, rounded).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Wholesale & retail trade', share: 12.8 },
  { name: 'Construction', share: 10.0 },
  { name: 'Mining & quarrying', share: 8.9 },
  { name: 'Transport & storage', share: 5.6 },
  { name: 'Information & communication', share: 4.3 },
  { name: 'Financial & insurance', share: 4.3 },
  { name: 'Other services', share: 22.7 },
];

// Age structure, 2024, BPS (percent of population).
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.5 },
  { group: '15–24 years', share: 16.8 },
  { group: '25–54 years', share: 39.6 },
  { group: '55–64 years', share: 12.5 },
  { group: '65+ years', share: 6.6 },
];

// Provinces: 2024 population in millions (BPS mid-year estimates, rounded),
// capital city and island. The five most populous hold over half the country.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50.35 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.81 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.89 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3.76 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.59 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12.43 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.68 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.43 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.31 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8.84 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.84 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 6.01 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', pop: 5.86 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Nusa Tenggara', pop: 5.71 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Nusa Tenggara', pop: 5.60 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5.55 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali', pop: 4.41 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', pop: 4.29 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', pop: 3.93 },
  { name: 'Jambi', capital: 'Jambi', island: 'Sumatra', pop: 3.68 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', pop: 3.18 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', pop: 2.83 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.81 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', pop: 2.75 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', pop: 2.21 },
  { name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatra', pop: 2.09 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop: 1.98 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', pop: 1.56 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', pop: 1.52 },
  { name: 'Highland Papua', capital: 'Wamena', island: 'Papua', pop: 1.48 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku', pop: 1.41 },
  { name: 'Central Papua', capital: 'Nabire', island: 'Papua', pop: 1.37 },
  { name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.27 },
  { name: 'West Papua', capital: 'Manokwari', island: 'Papua', pop: 1.22 },
  { name: 'Papua', capital: 'Jayapura', island: 'Papua', pop: 1.11 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.73 },
  { name: 'Southwest Papua', capital: 'Sorong', island: 'Papua', pop: 0.62 },
  { name: 'South Papua', capital: 'Merauke', island: 'Papua', pop: 0.54 },
];

// Population by island group, 2024, summed from the province figures.
export const ISLANDS = [
  { name: 'Java', pop: 156.92 },
  { name: 'Sumatra', pop: 61.64 },
  { name: 'Sulawesi', pop: 21.02 },
  { name: 'Kalimantan', pop: 17.62 },
  { name: 'Nusa Tenggara', pop: 11.31 },
  { name: 'Papua', pop: 6.34 },
  { name: 'Bali', pop: 4.41 },
  { name: 'Maluku', pop: 3.39 },
];

// Trade and work, 2024.
export const TRADE = [
  { label: 'Exports', value: '$264.7bn', sub: '2024, BPS — coal, palm oil, nickel products lead' },
  { label: 'Imports', value: '$233.7bn', sub: '2024, BPS — machinery, fuels, steel lead' },
  { label: 'Trade surplus', value: '$31.0bn', sub: '2024, BPS — fifth straight annual surplus' },
  { label: 'Labour force', value: '152.1m', sub: 'August 2024, BPS — 144.6m employed' },
  { label: 'Informal work', value: '57.9%', sub: 'of the employed, August 2024, BPS' },
  { label: 'Minimum-wage provinces', value: '38', sub: 'every province sets its own, 2025' },
];

// Education and health, latest published.
export const EDUCATION = [
  { label: 'Literacy, age 15+', value: '96.5%', sub: '2024, BPS' },
  { label: 'Mean years of schooling', value: '9.4 yrs', sub: '2024, BPS — target 12 by 2045' },
  { label: 'Net enrolment, primary', value: '97.9%', sub: '2024, BPS' },
  { label: 'Net enrolment, junior high', value: '81.9%', sub: '2024, BPS' },
  { label: 'Net enrolment, senior high', value: '64.8%', sub: '2024, BPS' },
  { label: 'Universities & colleges', value: '4,500+', sub: '2024, Ministry of Higher Education' },
];

export const HEALTH = [
  { label: 'Life expectancy', value: '74.0 yrs', sub: '2024, BPS — women 76.0, men 72.1' },
  { label: 'Infant mortality', value: '15.8', sub: 'per 1,000 live births, 2024, BPS' },
  { label: 'Stunting, under-5s', value: '19.8%', sub: '2024, Ministry of Health survey' },
  { label: 'Health insurance (JKN)', value: '98.7%', sub: 'of population covered, 2024, BPJS Kesehatan' },
  { label: 'Doctors', value: '0.7', sub: 'per 1,000 people, 2024, Ministry of Health' },
  { label: 'Hospitals', value: '3,168', sub: '2024, Ministry of Health' },
];

// What the country looks like beyond the headline numbers.
export const FACTS = [
  { label: 'Provinces', value: '38', sub: 'plus 514 districts and cities' },
  { label: 'Islands', value: '17,500+', sub: 'about 6,000 inhabited' },
  { label: 'Languages', value: '700+', sub: 'living languages, the most in Asia' },
  { label: 'Land area', value: '1.90m km²', sub: 'sea area about 3.26m km²' },
  { label: 'Capital', value: 'Jakarta', sub: 'moving to Nusantara, East Kalimantan' },
  { label: 'Currency', value: 'Rupiah (IDR)', sub: 'about Rp 15,900 per US$ in 2024' },
];
