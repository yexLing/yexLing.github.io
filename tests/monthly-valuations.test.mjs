import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { aggregateMonth, buildMonthly, monthlyFigure, priceAt } from '../scripts/build-monthly-valuations.mjs';

const json = async name => JSON.parse(await readFile(new URL(`../public/data/${name}.json`, import.meta.url), 'utf8'));
const base = await json('china-us-tech-valuations');
const listed = await json('china-us-monthly-public');
const fx = await json('china-us-monthly-fx');
const data = buildMonthly(base, listed, fx);
const point = (id, date) => data.series.find(s => s.id === id).points.find(p => p.month === date);

test('six monthly series, exactly five priced members at every non-null point', () => {
  assert.equal(data.months.length, 47);
  assert.equal(data.end, '2026-11-30');
  assert.equal(data.verifiedOn, listed.retrievedOn);
  assert.equal(data.companies.length, 63);
  assert.equal(data.series.length, 6);
  for (const series of data.series) {
    assert.equal(series.points.length, data.months.length);
    for (const p of series.points) {
      assert.equal(new Set(p.candidates.map(c => c.name)).size, p.candidates.length);
      assert.deepEqual(p.members, p.candidates.slice(0, 5));
      if (p.value === null) { assert.ok(p.count < 5); continue; }
      assert.equal(p.count, 5);
      assert.equal(p.value, p.members.reduce((sum, c) => sum + c.value, 0) / 5);
      assert.equal(p.median, p.members[2].value);
      for (const c of p.members) {
        assert.equal(c.group, series.group);
        assert.equal(c.category, series.category);
        assert.ok(c.priceDate <= p.month, `${c.name}: no future price backfill`);
        assert.match(c.source, /^https:\/\//);
        if (c.kind === 'public') assert.ok(Date.parse(p.month) - Date.parse(c.priceDate) <= 8 * 86400000);
      }
    }
  }
});

test('ranking changes each month, rather than fixing current winners', () => {
  assert.ok(point('tech-US', '2023-01-31').members.some(c => c.name === 'Tesla'));
  assert.ok(!point('tech-US', '2026-08-31').members.some(c => c.name === 'Tesla'));
  assert.ok(point('tech-CN', '2025-08-31').members.some(c => c.name === 'Xiaomi'));
  assert.ok(point('tech-CN', '2026-07-31').members.some(c => c.name === 'CXMT'));
  assert.ok(!point('tech-CN', '2026-06-30').members.some(c => c.name === 'CXMT'));
  assert.ok(point('robot-US', '2025-08-31').members.some(c => c.name === 'FieldAI'));
  assert.ok(point('robot-US', '2026-08-31').members.some(c => c.name === 'Generalist'));
  assert.ok(point('robot-CN', '2025-08-31').members.some(c => c.name === '傅利叶'));
  assert.ok(point('robot-CN', '2026-08-31').members.some(c => c.name === '小鹏机器人'));
});

test('acquisitions, scope exits and IPOs are dated', () => {
  assert.ok(point('llm-US', '2026-01-31').members.some(c => c.name === 'xAI'));
  assert.ok(!point('llm-US', '2026-02-28').candidates.some(c => c.name === 'xAI'));
  assert.ok(!point('llm-US', '2024-08-31').candidates.some(c => c.name === 'Character.AI'));
  assert.equal(point('llm-US', '2024-08-31').value, null);
  const zhipu = data.companies.find(c => c.name === 'Zhipu');
  assert.equal(priceAt(zhipu, '2025-12-31', 7).kind, 'private');
  assert.equal(priceAt(zhipu, '2026-01-31', 7).kind, 'public');
  assert.equal(priceAt({ ...zhipu, observations: [] }, '2026-01-31', 7), null, 'no financing fallback after IPO');
});

test('private prices carry forward but never backward; public observations expire', () => {
  const c = { name: 'Example', events: [{ date: '2025-03-10', value: 1, source: 'https://example.com/a' }, { date: '2025-05-10', value: 2, source: 'https://example.com/b' }], observations: [] };
  assert.equal(priceAt(c, '2025-02-28', 7), null);
  assert.equal(priceAt(c, '2025-04-30', 7).value, 1);
  assert.equal(priceAt(c, '2025-04-30', 7).carried, true);
  assert.equal(priceAt(c, '2025-05-31', 7).value, 2);
  const listedCompany = { ...c, publicFrom: '2025-01-01', observations: [{ month: '2025-04-30', date: '2025-04-10', value: 3 }] };
  assert.equal(priceAt(listedCompany, '2025-04-30', 7), null);
  assert.equal(priceAt(listedCompany, '2025-05-31', 7), null);
});

test('unknown candidates and fewer than five prices do not become zeros', () => {
  assert.equal(point('robot-CN', '2025-07-31').value, null);
  assert.ok(point('robot-CN', '2025-08-31').value > 0);
  const companies = [1,2,3,4].map((value, i) => ({ name: String(i), group: 'US', category: 'llm', events: [{date: '2025-01-01', value}], observations: [] }));
  companies.push({ name: 'Unknown', group: 'US', category: 'llm', events: [], observations: [] });
  assert.equal(aggregateMonth(companies, 'US', 'llm', '2025-01-31', 7).value, null);
  assert.ok(point('robot-US', '2026-08-31').hasFloors);
  assert.ok(data.methodology.uncertainty.includes('incomplete candidate coverage'));
});

test('CNY records use historical monthly FX and keep original amounts', () => {
  for (const s of data.series) for (const p of s.points) for (const c of p.candidates) {
    if (c.valueCny === undefined) continue;
    const rate = fx.observations.find(f => f.month === p.month);
    assert.equal(c.cnyPerUsd, rate.value);
    assert.equal(c.value, c.valueCny / rate.value);
    assert.ok(rate.date <= p.month);
  }
  assert.equal(point('tech-CN', '2026-07-31').members[0].valueCny, 3610);
  assert.equal(point('robot-CN', '2026-08-31').members[0].valueCny, 228.5);
  const cxmt = base.historicalMarketCaps.companies.find(c => c.name === 'CXMT');
  assert.equal(cxmt.values.at(-1), cxmt.closingValueCny / base.methodology.fx.cnyPerUsd);
  assert.throws(() => buildMonthly(base, listed, { observations: [] }), /Invalid FX/);
});

test('November uses stock prices after IPO and excludes December announcements', () => {
  const find = (id, month, name) => point(id, month).members.find(c => c.name === name);
  assert.equal(find('llm-US', '2026-10-31', 'Anthropic').kind, 'private');
  assert.equal(find('llm-US', data.end, 'Anthropic').kind, 'public');
  assert.equal(point('robot-US', data.end).candidates.find(c => c.name === 'Agility Robotics').kind, 'public');
  assert.equal(find('llm-US', data.end, 'Thinking Machines Lab').value, 40);
  assert.equal(find('llm-CN', '2026-08-31', '阶跃星辰').priceDate, '2026-05-31');
  assert.equal(find('llm-CN', data.end, 'DeepSeek').valueCny, 600);
  assert.equal(find('llm-CN', data.end, 'DeepSeek').relation, 'greaterThan');
  assert.equal(find('robot-CN', data.end, '宇树').valueCny, 810.90 * 404464340 / 1e9);
  assert.equal(find('robot-CN', data.end, '智元').valueCny, 50);
  assert.equal(find('robot-US', data.end, 'Physical Intelligence').value, 11.19);
  assert.equal(data.companies.find(c => c.name === '智元').events.at(-1).valueCny, 60);
  assert.equal(data.companies.find(c => c.name === 'Physical Intelligence').events.at(-1).value, 20.6);
});

test('every displayed monthly average, lower-bound flag and November median matches the chart', async () => {
  const article = await readFile(new URL('../src/content/blog/zh/china-us-tech-valuations.md', import.meta.url), 'utf8');
  const english = await readFile(new URL('../src/content/blog/en/china-us-tech-valuations.md', import.meta.url), 'utf8');
  const sectors = { tech: 'Tech giants', llm: 'AI labs', robot: 'Robotics' };
  const fmt = value => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  for (const s of data.series) {
    const label = s.label.slice(2).replace('新兴', '') + ' · ' + s.label.slice(0, 2);
    const values = s.points.slice(-4).map(p => fmt(p.value) + (p.hasFloors ? '†' : ''));
    assert.ok(article.includes('| ' + [label, ...values, fmt(s.points.at(-1).median)].join(' | ') + ' |'), s.id);
    const enLabel = sectors[s.category] + ' · ' + (s.group === 'US' ? 'US' : 'China');
    assert.ok(english.includes('| ' + [enLabel, ...values, fmt(s.points.at(-1).median)].join(' | ') + ' |'), s.id);
  }
  assert.doesNotMatch(article, /\]\(\/data\/.*\.json\)/);
});

test('committed monthly data and curve reproduce from inputs', async () => {
  assert.deepEqual(await json('china-us-monthly-top-five'), data);
  const expected = monthlyFigure(data);
  const english = monthlyFigure(data, 'en');
  assert.equal(await readFile(new URL('../public/images/blog/china-us-tech-valuations/en/monthly-top-five.svg', import.meta.url), 'utf8'), english);
  assert.doesNotMatch(english, /\p{Script=Han}|NaN|undefined/u);
  assert.deepEqual(english.match(/data-series="[^"]+" d="[^"]+"/g), expected.match(/data-series="[^"]+" d="[^"]+"/g));
  assert.equal(await readFile(new URL('../public/images/blog/china-us-tech-valuations/monthly-top-five.svg', import.meta.url), 'utf8'), expected);
  assert.equal((expected.match(/data-series=/g) || []).length, 6);
  assert.equal((expected.match(/data-point=/g) || []).length, data.series.reduce((n, s) => n + s.points.filter(p => p.value !== null).length, 0));
  assert.doesNotMatch(expected, /NaN|undefined/);
  const llmUS = expected.match(/data-series="llm-US" d="([^"]*)"/)[1];
  assert.equal((llmUS.match(/M/g) || []).length, 2, 'do not bridge the missing August 2024 observation');
  assert.match(expected, /每月重选成员/);
  assert.match(expected, /2023\.01 至 2026\.11/);
});
