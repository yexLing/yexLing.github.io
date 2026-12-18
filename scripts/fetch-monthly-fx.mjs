import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const source = 'https://fred.stlouisfed.org/series/DEXCHUS';
const end = '2026-11-30';
const csv = execFileSync('curl', ['-fLsS', '--retry', '2', '--max-time', '45', `https://fred.stlouisfed.org/graph/fredgraph.csv?id=DEXCHUS&cosd=2023-01-01&coed=${end}`], { encoding: 'utf8', maxBuffer: 3_000_000 });
// Use the standard CSV parser so quoted headers/missing observations remain safe.
const daily = JSON.parse(execFileSync('python3', ['-c', 'import csv,sys,json\nr=csv.DictReader(sys.stdin)\nassert r.fieldnames == ["observation_date", "DEXCHUS"], r.fieldnames\njson.dump([{"date":x["observation_date"],"value":float(x["DEXCHUS"])} for x in r if x["DEXCHUS"] not in ("", ".")],sys.stdout)'], { input: csv, encoding: 'utf8' }));
const observations = [];
for (let year = 2023; year <= 2026; year++) for (let m = 1; m <= 12; m++) {
  const month = new Date(Date.UTC(year, m, 0)).toISOString().slice(0, 10);
  if (month > end) continue;
  const latest = daily.filter(row => row.date <= month).at(-1);
  if (!latest || Date.parse(month) - Date.parse(latest.date) > 7 * 86400000) throw new Error(`Missing FX: ${month}`);
  observations.push({ month, ...latest });
}
await writeFile(new URL('../public/data/china-us-monthly-fx.json', import.meta.url), JSON.stringify({ source, unit: 'CNY per USD', basis: 'Federal Reserve H.10 New York noon buying rate; last available observation on or before month-end. Used to convert supplemental CNY equity prices in each comparison month.', observations }, null, 2) + '\n');
console.log(observations.length, observations.at(-1));
