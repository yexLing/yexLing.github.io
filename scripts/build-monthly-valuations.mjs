import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { supplements, publicSupplements } from './monthly-valuation-history.mjs';
import { chartLabels } from './valuation-chart-labels.mjs';

export const categoryNames = { tech: '科技巨头', llm: '独立大模型', robot: '新兴具身智能' };
const alias = name => ({ '智谱': 'Zhipu', '优必选': 'UBTech' })[name] ?? name;
const endOfMonth = date => date.length === 7 ? new Date(Date.UTC(+date.slice(0, 4), +date.slice(5, 7), 0)).toISOString().slice(0, 10) : date;

export function monthlyUniverse(base, listed) {
  const companies = new Map();
  const merge = row => {
    const name = alias(row.name);
    const old = companies.get(name) ?? { name, events: [], observations: [] };
    const observations = (row.observations ?? []).map(o => ({ source: row.source, ...o }));
    companies.set(name, { ...old, ...row, name, events: [...old.events, ...(row.events ?? [])], observations: [...old.observations, ...observations] });
  };
  for (const c of listed.companies) merge(c);
  for (const c of publicSupplements) merge(c);
  const byte = base.historicalMarketCaps.companies.find(c => c.name === 'ByteDance');
  merge({ name: byte.name, label: byte.label, group: 'CN', category: 'tech', events: byte.priceEvents });
  for (const c of base.llmPriceHistory) merge({ ...c, category: 'llm' });
  for (const c of base.roboticsSnapshot.selectedPriceHistory) merge({ ...c, group: 'US', category: 'robot', events: c.events.map(e => ({ ...e, source: c.source, basis: c.basis })) });
  for (const [category, rows] of [['llm', base.llmSnapshot.companies], ['robot', base.roboticsSnapshot.companies]]) {
    for (const c of rows) {
      // Public September snapshots must not become carried financing prices.
      if (/public market cap/.test(c.basis)) continue;
      merge({ name: c.name, group: c.group, category, events: [c] });
    }
  }
  for (const c of supplements) merge(c);
  return [...companies.values()].map(c => ({
    ...c,
    events: c.events.map(e => ({ relation: 'equal', ...e, date: endOfMonth(e.date) })).sort((a, b) => a.date.localeCompare(b.date)),
    observations: c.observations.sort((a, b) => a.month.localeCompare(b.month) || a.date.localeCompare(b.date)),
  }));
}

export function priceAt(company, month, cnyPerUsd) {
  if (company.activeUntil && month >= company.activeUntil) return null;
  const publicPrice = company.observations.filter(o => o.month === month && o.date <= month && Date.parse(month) - Date.parse(o.date) <= 8 * 86400000).at(-1);
  const alreadyListed = company.publicFrom ? month >= company.publicFrom : company.observations.some(o => o.date <= month);
  const price = publicPrice ?? (alreadyListed ? null : company.events.filter(e => e.date <= month).at(-1));
  if (!price) return null;
  const value = price.value ?? price.valueCny / cnyPerUsd;
  if (!Number.isFinite(value) || value <= 0) throw new Error(`Invalid price: ${company.name} ${month}`);
  return { name: company.name, label: company.label ?? company.name, group: company.group, category: company.category,
    value, relation: price.relation ?? 'equal', priceDate: price.date, source: price.source,
    basis: price.basis ?? 'last available provider market-cap observation within 8 days of month-end',
    kind: publicPrice ? 'public' : 'private', carried: !publicPrice && price.date.slice(0, 7) !== month.slice(0, 7),
    ...(price.valueCny !== undefined ? { valueCny: price.valueCny, cnyPerUsd } : {}),
  };
}

export function aggregateMonth(companies, group, category, month, fx) {
  const candidates = companies.filter(c => c.group === group && c.category === category)
    .map(c => priceAt(c, month, fx)).filter(Boolean).sort((a, b) => b.value - a.value || a.name.localeCompare(b.name));
  const members = candidates.slice(0, 5);
  return { month, candidates, members, count: members.length,
    value: members.length === 5 ? members.reduce((sum, c) => sum + c.value, 0) / 5 : null,
    median: members.length === 5 ? members[2].value : null,
    hasFloors: members.some(c => ['greaterThan', 'atLeast'].includes(c.relation)),
  };
}

export function buildMonthly(base, listed, fx) {
  const companies = monthlyUniverse(base, listed);
  const months = [];
  for (let year = 2023; year <= 2026; year++) for (let month = 1; month <= 12; month++) {
    const date = new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
    if (date >= listed.start && date <= listed.end) months.push(date);
  }
  return { start: months[0], end: months.at(-1), verifiedOn: listed.retrievedOn, unit: 'USD billion', months,
    methodology: {
      selection: 'Each month, independently rank all available prices in each country/category and average exactly five. Membership is not fixed to current winners. This is an observed-price sample, not an exhaustive census or an investable index.',
      public: listed.basis,
      private: 'Carry the latest dated equity price until a new observation, listing or documented scope exit. Retrospective financing records are allowed; this is not a point-in-time publicly tradable backtest. Missing or proposed prices are not zero. Round dates with month precision use month-end.',
      currency: 'Provider historical market caps are already in USD. Supplemental CNY prices are converted each month at the last available Federal Reserve H.10 CNY/USD observation; dates and rates are retained. Exchange-rate changes can move a carried CNY price in USD.',
      uncertainty: 'Amounts disclosed as over/at least enter at their stated floor, retaining flags on every record/month. Stale marks, indirect prices and incomplete candidate coverage prevent claiming exact national Top-5 levels or growth rates.',
      uncovered: ['Chinese robotics: fewer than five verified priced candidates before August 2025. Blank curve before that month.', 'Several Chinese robotics companies share the same disclosed floor. Ties are ordered by name only for reproducibility.'],
    },
    companies, fx,
    series: Object.keys(categoryNames).flatMap(category => ['US', 'CN'].map(group => ({
      id: `${category}-${group}`, category, group, label: `${group === 'US' ? '美国' : '中国'}${categoryNames[category]}`,
      points: months.map(month => {
        const rate = fx.observations.find(row => row.month === month);
        if (!rate || !Number.isFinite(rate.value) || rate.value <= 0 || rate.date > month) throw new Error(`Invalid FX: ${month}`);
        return aggregateMonth(companies, group, category, month, rate.value);
      }),
    }))),
  };
}

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const text = (x, y, value, attrs = '') => `<text x="${x}" y="${y}" ${attrs}>${escape(value)}</text>`;
const colors = { tech: '#256989', llm: '#af4931', robot: '#367153' };
const number = value => value >= 100 ? value.toLocaleString('en-US', { maximumFractionDigits: 0 }) : value.toFixed(1);

export function monthlyFigure(data, locale = 'zh') {
  const { t, label: translate } = chartLabels(locale);
  const left = 78, right = 520, top = 182, bottom = 706;
  const x = month => left + data.months.indexOf(month) / (data.months.length - 1) * (right - left);
  const y = value => bottom - (Math.log10(value) - Math.log10(0.2)) / (4 - Math.log10(0.2)) * (bottom - top);
  const title = t('中美三类公司的月度 Top 5 均值', 'Monthly top-five valuations');
  let body = text(28, 46, title, 'class="title"');
  const period = [data.start, data.end].map(d => d.slice(0, 7).replace('-', '.')).join(t(' 至 ', ' to '));
  body += text(28, 83, period + t(' · 每月重选成员 · 十亿美元', ' · Reranked monthly · USD billions'), 'class="muted"');
  Object.entries(categoryNames).forEach(([key, label], i) => { body += `<path d="M${28 + i * 216} 119h26" stroke="${colors[key]}" stroke-width="4"/>` + text(64 + i * 216, 126, translate(label), `style="fill:${colors[key]}"`); });
  body += `<path d="M28 153h30" stroke="#444" stroke-width="2"/>` + text(70, 160, t('美国', 'US'), 'class="small"');
  body += `<path d="M155 153h30" stroke="#444" stroke-width="2" stroke-dasharray="7 5"/>` + text(197, 160, t('中国', 'China'), 'class="small"');
  body += text(652, 160, t('对数刻度', 'Log scale'), 'text-anchor="end" class="small muted"');
  for (const tick of [0.2, 1, 10, 100, 1000, 10000]) {
    body += `<path d="M${left} ${y(tick)}H${right}" stroke="#dce2e5"/>`;
    body += text(left - 10, y(tick) + 7, tick.toLocaleString('en-US'), 'text-anchor="end" class="small muted"');
  }
  for (const date of ['2023-01-31', '2024-01-31', '2025-01-31', '2026-01-31', data.end]) {
    body += `<path d="M${x(date)} ${top}V${bottom}" stroke="#e9ecef"/>`;
    body += text(x(date), bottom + 32, date === data.end ? t(date.slice(5, 7) + '月', new Date(date).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })) : date.slice(0, 4), 'text-anchor="middle" class="small muted"');
  }
  const labels = [];
  for (const series of data.series) {
    let path = '', previous = null;
    for (const point of series.points) {
      if (point.value === null) { previous = null; continue; }
      const px = x(point.month), py = y(point.value);
      // Monthly samples are connected linearly; gaps are never bridged or smoothed.
      path += `${previous ? 'L' : 'M'}${px.toFixed(2)} ${py.toFixed(2)} `;
      previous = point;
      const name = t(series.label, series.group + ' ' + translate(categoryNames[series.category]));
      const title = `${point.month}: ${name} ${point.hasFloors ? t('按披露下限 ', 'using floors: ') : ''}${number(point.value)}B${t('；', '; ')}${point.members.map(c => `${translate(c.label)} ${number(c.value)}`).join(t('、', ', '))}`;
      body += `<circle data-point="${series.id}-${point.month}" cx="${px}" cy="${py}" r="2.2" fill="${colors[series.category]}"><title>${escape(title)}</title></circle>`;
    }
    body += `<path data-series="${series.id}" d="${path}" fill="none" stroke="${colors[series.category]}" stroke-width="2.7" ${series.group === 'CN' ? 'stroke-dasharray="7 5"' : ''}/>`;
    const last = series.points.at(-1);
    if (last.value !== null) labels.push({ series, point: last, py: y(last.value), ly: y(last.value) });
  }
  labels.sort((a, b) => a.py - b.py);
  labels.forEach((label, i) => { if (i > 0) label.ly = Math.max(label.ly, labels[i - 1].ly + 33); });
  for (const { series, point, py, ly } of labels) {
    body += `<path d="M${right + 3} ${py}L540 ${ly}h8" fill="none" stroke="${colors[series.category]}"/>`;
    body += text(652, ly + 7, `${t(series.group === 'US' ? '美' : '中', series.group)} ${number(point.value)}${point.hasFloors ? '†' : ''}`, `text-anchor="end" class="small" style="fill:${colors[series.category]}"`);
  }
  body += `<path d="M28 767H652" stroke="#d5dde2"/>`;
  const notes = [
    t('每个点 = 当月可查定价中最高的五项之和 ÷ 5。', 'Each point averages the five highest valuations.'),
    t('私企沿用最近定价；上市公司取月末附近的记录。', 'Month-end market caps and latest private prices.'),
    t('† 部分企业只披露估值下限，按该金额计算。', '† Uses reported floors where only a minimum is known.'),
    t('不足五家时留空，不补零，不从后来的价格倒推。', 'Gaps indicate fewer than five available prices.'),
    t('人民币记录按各月汇率折算；旧价格不等于现价。', 'Monthly exchange rates apply even to older prices.'),
    t('资料：CompaniesMarketCap、公司公告、融资报道。', 'Sources: CompaniesMarketCap, filings and deal reports.'),
  ];
  notes.forEach((line, i) => { body += text(28, 804 + i * 31, line, 'class="small muted"'); });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="993" viewBox="0 0 680 993" role="img" aria-labelledby="title desc"><title id="title">${escape(title)}</title><desc id="desc">${t('六条曲线共用时间轴和对数美元刻度。每月在各国各类别重新选择五家公司，成员允许变化。未核齐五家时断线，融资估值沿用至更新，数据包含披露下限和旧定价。', 'US and Chinese averages for tech giants, AI labs and robotics on a log scale. Rankings change monthly. Gaps indicate fewer than five available prices. Some values are lower bounds or older financing prices.')}</desc><style>text{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;font-size:23px;fill:#252a2c;letter-spacing:0}.title{font-size:29px;font-weight:650}.small{font-size:20px}.muted{fill:#5d656a}</style><rect width="680" height="993" fill="#fafbfc"/>${body}</svg>\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const base = JSON.parse(await readFile(new URL('../public/data/china-us-tech-valuations.json', import.meta.url), 'utf8'));
  const listed = JSON.parse(await readFile(new URL('../public/data/china-us-monthly-public.json', import.meta.url), 'utf8'));
  const fx = JSON.parse(await readFile(new URL('../public/data/china-us-monthly-fx.json', import.meta.url), 'utf8'));
  const result = buildMonthly(base, listed, fx);
  await writeFile(new URL('../public/data/china-us-monthly-top-five.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  const output = new URL('../public/images/blog/china-us-tech-valuations/', import.meta.url);
  await mkdir(new URL('en/', output), { recursive: true });
  await writeFile(new URL('monthly-top-five.svg', output), monthlyFigure(result));
  await writeFile(new URL('en/monthly-top-five.svg', output), monthlyFigure(result, 'en'));
  for (const series of result.series) console.log(series.id, 'points:', series.points.filter(p => p.value !== null).length, 'first:', series.points.find(p => p.value !== null)?.month, 'last:', series.points.at(-1).value, series.points.at(-1).members.map(c => c.label));
}
