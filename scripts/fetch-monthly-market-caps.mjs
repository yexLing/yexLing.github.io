import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const base = JSON.parse(await readFile(new URL('../public/data/china-us-tech-valuations.json', import.meta.url), 'utf8'));
const start = '2023-01-01';
const end = '2026-11-30';
const file = new URL('../public/data/china-us-monthly-public.json', import.meta.url);
// Keep earlier observations as published, even if the provider revises its historical chart.
const previous = JSON.parse(await readFile(file, 'utf8'));
const companies = base.historicalMarketCaps.companies.filter(c => (c.historicalSource ?? c.source).includes('companiesmarketcap.com')).map(c => ({ name: c.name, label: c.label, group: c.group, category: 'tech', source: c.historicalSource ?? c.source }));
companies.push(
  { name: 'Anthropic', label: 'Anthropic', group: 'US', category: 'llm', source: 'https://companiesmarketcap.com/anthropic/marketcap/' },
  { name: 'Broadcom', label: '博通', group: 'US', category: 'tech', source: 'https://companiesmarketcap.com/broadcom/marketcap/' },
  { name: 'Oracle', label: '甲骨文', group: 'US', category: 'tech', source: 'https://companiesmarketcap.com/oracle/marketcap/' },
  { name: 'SMIC', label: '中芯国际', group: 'CN', category: 'tech', source: 'https://companiesmarketcap.com/smic/marketcap/' },
  { name: 'Cambricon', label: '寒武纪', group: 'CN', category: 'tech', source: 'https://companiesmarketcap.com/cambricon-technologies/marketcap/' },
  { name: 'Zhipu', label: '智谱', group: 'CN', category: 'llm', source: 'https://companiesmarketcap.com/z-ai/marketcap/' },
  { name: 'MiniMax', label: 'MiniMax', group: 'CN', category: 'llm', source: 'https://companiesmarketcap.com/minimax-group/marketcap/' },
  { name: 'UBTech', label: '优必选', group: 'CN', category: 'robot', source: 'https://companiesmarketcap.com/ubtech-robotics/marketcap/' },
);
const months = [];
for (let year = 2023; year <= 2026; year++) for (let month = 1; month <= 12; month++) {
  const date = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
  if (date <= end) months.push(date);
}
const output = { retrievedOn: new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles' }).format(new Date()), start, end, unit: 'USD billion',
  basis: 'For each calendar month select the last provider observation on or before month-end, at most 8 calendar days old. The provider chart is commonly weekly, not necessarily the official final trading-day close. No annual interpolation or current-shares-times-old-price reconstruction. Original observation dates retained.',
  companies: [] };
for (const company of companies) {
  const html = execFileSync('curl', ['-fLsS', '--retry', '2', '--max-time', '40', company.source], { encoding: 'utf8', maxBuffer: 5_000_000 });
  const match = html.match(/\bdata\s*=\s*(\[\{"d"[\s\S]*?\]);/);
  if (!match) throw new Error(`Missing chart data: ${company.name}`);
  // The site's chart encodes market cap in units of USD 100,000.
  const raw = JSON.parse(match[1]).map(row => ({ date: new Date(row.d * 1000).toISOString().slice(0, 10), value: row.m / 10000 })).sort((a, b) => a.date.localeCompare(b.date));
  const old = previous.companies.find(c => c.name === company.name);
  const observations = months.flatMap(month => {
    if (old && month <= '2026-08-31') return old.observations.filter(r => r.month === month);
    if (company.name === 'Anthropic' && month < '2026-11-19') return [];
    const row = raw.filter(r => r.date <= month).at(-1);
    if (!row || Date.parse(month) - Date.parse(row.date) > 8 * 86400000) return [];
    return [{ month, ...row }];
  });
  if (observations.some(o => !Number.isFinite(o.value) || o.value <= 0)) throw new Error(`Invalid series: ${company.name}`);
  if (observations.at(-1)?.month !== end) throw new Error(`Missing November data: ${company.name}`);
  output.companies.push({ ...company, observations });
  console.log(`${company.name}: ${observations.length} monthly observations; last ${JSON.stringify(observations.at(-1))}`);
}
await mkdir(new URL('../public/data/', import.meta.url), { recursive: true });
await writeFile(file, JSON.stringify(output, null, 2) + '\n');
