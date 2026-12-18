import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { chartLabels } from './valuation-chart-labels.mjs';

export const dataUrl = new URL('../public/data/china-us-tech-valuations.json', import.meta.url);
const outputUrl = new URL('../public/images/blog/china-us-tech-valuations/', import.meta.url);
const colors = { US: '#236f91', CN: '#a44332', platform: '#236f91', hardware: '#65733c', chips: '#a44332', mobility: '#886294' };
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const text = (x, y, value, attrs = '') => `<text x="${x}" y="${y}" ${attrs}>${escape(value)}</text>`;
const rule = (y) => `<path d="M28 ${y}H652" stroke="#d5dde2"/>`;
const lineText = (x, y, lines, attrs = '', step = 32) => lines.map((s, i) => text(x, y + i * step, s, attrs)).join('');
const fmt = (v, digits = 1) => v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

function frame(title, description, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="${height}" viewBox="0 0 680 ${height}" role="img" aria-labelledby="title desc">
<title id="title">${escape(title)}</title><desc id="desc">${escape(description)}</desc>
<style>text{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;fill:#242728;font-size:24px;letter-spacing:0}.muted{fill:#5d656a}.title{font-size:30px;font-weight:650}.small{font-size:21px}.strong{font-weight:650}.number{font-size:34px;font-weight:650}</style>
<rect width="680" height="${height}" fill="#fafbfc"/>
${body}
</svg>\n`;
}

export function leadersAt(series, group, year, n = 5, { listedOnly = false } = {}) {
  const i = series.years.indexOf(year);
  if (i === -1) throw new Error(`Unknown year: ${year}`);
  return series.companies
    .filter((c) => c.group === group && Number.isFinite(c.values[i]) && (!listedOnly || !c.privateYears?.includes(year)))
    .map((c) => ({ ...c, value: c.values[i] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, n);
}

export function mean(rows, n) {
  if (rows.length !== n || rows.some((r) => !Number.isFinite(r.value) || r.relation === 'greaterThan')) return null;
  return rows.reduce((sum, c) => sum + c.value, 0) / n;
}

export function llmLeaders(data, group, { excludeIndirect = false } = {}) {
  return data.llmSnapshot.companies
    .filter((c) => c.group === group && (!excludeIndirect || c.name !== 'DeepSeek'))
    .map((c) => ({ ...c, value: c.value ?? c.valueCny / data.methodology.fx.cnyPerUsd }))
    .filter((c) => Number.isFinite(c.value))
    .sort((a, b) => b.value - a.value)
    .slice(0, data.llmSnapshot.topN);
}

export function topFiveSummary(rows, { unresolvedRanking = false } = {}) {
  if (rows.length !== 5 || rows.some((c) => !Number.isFinite(c.value) || c.value <= 0)) return null;
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  const bounded = sorted.some((c) => c.relation === 'greaterThan');
  return {
    rows: sorted,
    value: sorted.reduce((sum, c) => sum + c.value, 0) / 5,
    median: sorted[2].value,
    relation: bounded ? 'greaterThan' : unresolvedRanking ? 'atLeast' : 'equal',
    // A floor in any record can change the median's identity as well as the ranking.
    medianRelation: bounded || unresolvedRanking ? 'atLeast' : 'equal',
    unresolvedRanking,
  };
}

export function categorySnapshots(data) {
  return [
    { key: 'tech', label: '科技巨头', groups: Object.fromEntries(['US', 'CN'].map((g) => [g, topFiveSummary(leadersAt(data.historicalMarketCaps, g, 2026))])) },
    { key: 'llm', label: '独立大模型', groups: Object.fromEntries(['US', 'CN'].map((g) => [g, topFiveSummary(llmLeaders(data, g), { unresolvedRanking: data.llmSnapshot.unresolvedRankingGroups?.includes(g) })])) },
    { key: 'robot', label: '新兴具身智能', groups: Object.fromEntries(['US', 'CN'].map((g) => [g, topFiveSummary(roboticsDisclosureFloor(data, g)?.rows ?? [])])) },
  ];
}

function statisticLabel(value, relation, digits = 2) {
  const prefix = relation === 'greaterThan' ? '>' : relation === 'atLeast' ? '≥' : '';
  const rounded = prefix ? Math.floor(value * 10 ** digits) / 10 ** digits : value;
  return `${prefix}${fmt(rounded, digits)}`;
}

function topFiveFigure(data, locale) {
  const { t, label: translate } = chartLabels(locale);
  const x = (v) => 178 + Math.log10(v) * 85;
  let body = text(28, 48, t('中美三类企业的 Top 5 均值', 'Top-five valuations by sector'), 'class="title"');
  body += text(28, 87, t('截至 2026-09-18 · 十亿美元 · 各组取五项定价', 'September 18, 2026 · Means in USD billions'), 'class="small muted"');
  body += text(28, 122, t('均值 = 五项之和 ÷ 5；箭头表示下限。', 'Each mean covers five firms. Arrows mark floors.'), 'class="small muted"');
  categorySnapshots(data).forEach((category, i) => {
    const top = 173 + i * 229;
    body += text(28, top, translate(category.label), 'class="strong"');
    for (const [j, group] of ['US', 'CN'].entries()) {
      const row = category.groups[group];
      const y = top + 48 + j * 48;
      body += text(28, y + 7, group === 'US' ? t('美国', 'US') : t('中国', 'China'), `class="small" style="fill:${colors[group]}"`);
      if (!row) { body += text(650, y + 7, t('不足五项', 'Fewer than five'), 'text-anchor="end" class="small muted"'); continue; }
      body += `<path d="M178 ${y}H518" stroke="#dbe1e5"/>`;
      const cx = x(row.value);
      body += `<circle data-series="${category.key}-${group}" data-mean="${row.value}" data-relation="${row.relation}" cx="${cx}" cy="${y}" r="6" fill="${row.relation === 'equal' ? colors[group] : '#fafbfc'}" stroke="${colors[group]}" stroke-width="2"/>`;
      if (row.relation !== 'equal') body += `<path d="M${cx + 7} ${y}h15m-6-5 6 5-6 5" fill="none" stroke="${colors[group]}" stroke-width="2"/>`;
      body += text(650, y + 7, statisticLabel(row.value, row.relation), 'text-anchor="end" class="small strong"');
    }
    body += text(28, top + 148, `${t('中位数：美国', 'Median: US')} ${statisticLabel(category.groups.US.median, category.groups.US.medianRelation)} / ${t('中国', 'China')} ${statisticLabel(category.groups.CN.median, category.groups.CN.medianRelation)}`, 'class="small muted"');
    if (i < 2) body += rule(top + 177);
  });
  for (const tick of [1, 10, 100, 1000, 10000]) {
    body += text(x(tick), 838, tick.toLocaleString('en-US'), 'text-anchor="middle" class="small muted"');
  }
  body += text(28, 874, t('横轴为对数刻度，等距相差十倍。', 'Each step on the log scale is a tenfold increase.'), 'class="small muted"');
  body += rule(898);
  body += lineText(28, 936, [t('大模型中国组：阶跃星辰待核定，所示为均值下限。', 'China’s AI labs: floor pending a price for StepFun.'), t('具身智能：部分公司只披露下限，名次尚未确定。', 'Some robot makers reported only lower bounds.'), t('数据含旧融资参考价与推算值，不能当作同日股价。', 'Prices include earlier rounds and estimates.')], 'class="small muted"');
  return frame(t('中美三类企业的 Top 5 均值', 'Top-five valuations by sector'), t('同一对数美元刻度比较中美科技巨头、独立大模型、新兴具身智能三类头部五项定价的均值，并列中位数。中国大模型存在未核定候选，具身智能存在估值下限，因此标注下限而不计算精确比值。', 'US and Chinese means and medians on a common log scale. Lower bounds reflect incomplete valuation data.'), 1030, body);
}

function topFiveMembersFigure(data, locale) {
  const { t, label: translate } = chartLabels(locale);
  let body = text(28, 48, t('均值由哪些公司组成', 'Who made the top five?'), 'class="title"');
  body += text(28, 88, t('每组五项 · 十亿美元 · 保留原始披露口径', 'September 18, 2026 · USD billions'), 'class="small muted"');
  categorySnapshots(data).forEach((category, i) => {
    const top = 143 + i * 290;
    body += text(28, top, translate(category.label), 'class="strong"');
    body += text(28, top + 38, t('美国', 'US'), `class="small strong" style="fill:${colors.US}"`);
    body += text(365, top + 38, t('中国', 'China'), `class="small strong" style="fill:${colors.CN}"`);
    for (const [group, left, right] of [['US', 28, 312], ['CN', 365, 650]]) {
      category.groups[group].rows.forEach((c, j) => {
        const y = top + 77 + j * 34;
        const label = c.label ?? (c.name === 'Physical Intelligence' ? 'PI' : c.name);
        body += text(left, y, translate(label), `class="small" data-member="${category.key}-${group}-${escape(translate(c.name))}"`);
        body += text(right, y, statisticLabel(c.value, c.relation ?? 'equal'), 'text-anchor="end" class="small"');
      });
    }
    body += rule(top + 244);
  });
  body += lineText(28, 1025, [t('中国大模型：百川为旧价参照，阶跃星辰单列待核。', 'Baichuan at its older price; StepFun pending.'), t('中国具身智能：星海图为下限计算的一个代表，', 'Galaxea represents one of several identical floors.'), t('智元、智平方、自变量等也披露了相同金额下限。', 'AgiBot, AI² and X Square reported the same floor.'), t('相同下限不能确定并列名次；来源、日期见文末。', 'Actual rankings may differ. See the source notes.')], 'class="small muted"');
  return frame(t('均值由哪些公司组成', 'Who made the top five?'), t('逐项列出六组各五条记录。公司原始价格、国家和统计数据均来自同一数据文件。中国大模型的缺失候选和中国机器人的相同披露下限另行说明，不能据此认定完整全国排名。', 'September snapshot of the companies used for each mean. StepFun was pending and several Chinese robotics valuations had the same reported floor.'), 1150, body);
}

export function roboticsPriceRows(data, group) {
  return data.roboticsSnapshot.companies.filter((c) => c.group === group).map((c) => ({
    ...c, value: c.value ?? c.valueCny / data.methodology.fx.cnyPerUsd,
  }));
}

export function roboticsDisclosureFloor(data, group) {
  const n = data.roboticsSnapshot.topN;
  const rows = roboticsPriceRows(data, group).filter((c) => Number.isFinite(c.value)).sort((a, b) => b.value - a.value).slice(0, n);
  if (rows.length !== n) return null;
  // The largest five recorded floors bound the sum, not the true membership or ratio.
  return { value: rows.reduce((sum, c) => sum + c.value, 0) / n, rows, relation: rows.some((c) => c.relation === 'greaterThan') ? 'greaterThan' : 'approximate' };
}

export function trajectorySeries(data) {
  const config = data.comparisonTrajectories;
  const market = config.marketCompanies.map((name) => {
    const c = data.historicalMarketCaps.companies.find((row) => row.name === name);
    return { name: c.label, group: c.group, category: 'tech', events: data.historicalMarketCaps.years.map((year, i) => ({
      date: year === 2026 ? data.verifiedOn : `${year}-12-31`,
      value: c.values[i], kind: 'market', source: c.source,
    })).filter((e) => e.date >= config.start && e.date <= config.end && Number.isFinite(e.value)) };
  });
  const llm = config.llmCompanies.map((name) => {
    const c = data.llmPriceHistory.find((row) => row.name === name);
    return { ...c, category: 'llm' };
  });
  const robots = config.robotCompanies.map((c) => ({ ...c, category: 'robot', events: c.events.map((e) => ({
    ...e, value: e.value ?? e.valueCny / data.methodology.fx.cnyPerUsd,
  })) }));
  return [...market, ...llm, ...robots];
}

export function calendarTime(date) {
  return Date.parse(`${date.length === 7 ? `${date}-15` : date}T00:00:00Z`);
}

function comparisonFigure(data, locale) {
  const { t, label: translate } = chartLabels(locale);
  const series = trajectorySeries(data).map(c => ({ ...c, name: translate(c.name) }));
  const palette = { tech: '#236f91', llm: '#8556a2', robot: '#357457' };
  const config = data.comparisonTrajectories;
  const x = (date) => 82 + (calendarTime(date) - calendarTime(config.start)) / (calendarTime(config.end) - calendarTime(config.start)) * 420;
  const y = (value) => 653 - (Math.log10(value) + 1) * 76;
  let body = text(28, 48, t('三类公司的估值变化', 'Six companies across three sectors'), 'class="title"');
  body += text(28, 86, t('公司样本 · 十亿美元 · 同一时间轴与对数刻度', 'Selected valuations · USD billions · Log scale'), 'class="muted small"');
  const categories = [['tech', t('科技巨头', 'Tech giants'), t('英伟达 / 腾讯', 'Nvidia / Tencent')], ['llm', t('大模型', 'AI labs'), 'OpenAI / Kimi'], ['robot', t('具身智能', 'Robotics'), t('Figure / 宇树', 'Figure / Unitree')]];
  categories.forEach(([key, name, companies], i) => {
    const left = 28 + i * 216;
    body += `<path d="M${left} 121h24" stroke="${palette[key]}" stroke-width="5"/>`;
    body += text(left + 34, 129, name, 'class="small strong"');
    body += text(left, 163, companies, 'class="small"');
  });
  body += '<path d="M28 199h30" stroke="#5d656a" stroke-width="3"/>';
  body += '<path d="M191 199h30" stroke="#5d656a" stroke-width="3" stroke-dasharray="6 4"/>';
  body += text(70, 206, t('美国', 'US'), 'class="small muted"') + text(233, 206, t('中国', 'China'), 'class="small muted"');
  body += text(28, 246, t('等距横线相差 10 倍；连线仅连接已披露价格。', 'Each grid step represents a tenfold change.'), 'class="small muted"');
  for (const tick of [0.1, 1, 10, 100, 1000, 10000]) {
    body += `<path d="M82 ${y(tick)}H502" stroke="#dbe1e5"/>`;
    body += text(70, y(tick) + 7, tick.toLocaleString('en-US'), 'text-anchor="end" class="muted small"');
  }
  [['2024-01-01', '2024'], ['2025-01-01', '2025'], ['2026-01-01', '2026'], [config.end, t('9 月', 'Sep')]].forEach(([date, label]) => {
    body += `<path d="M${x(date)} 273V653" stroke="#e8ecef"/>`;
    body += text(x(date), 687, label, 'text-anchor="middle" class="small muted"');
  });
  for (const c of series) {
    const color = palette[c.category];
    const points = c.events.map((e) => `${x(e.date)},${y(e.value)}`).join(' ');
    body += `<polyline data-company="${escape(c.name)}" points="${points}" fill="none" stroke="${color}" stroke-width="3" ${c.group === 'CN' ? 'stroke-dasharray="8 5"' : ''}/>`;
    for (const e of c.events) {
      body += `<circle cx="${x(e.date)}" cy="${y(e.value)}" r="5" fill="${e.kind === 'market' ? color : '#fafbfc'}" stroke="${color}" stroke-width="2"><title>${escape(`${c.name} · ${e.date} · ${fmt(e.value, 2)}B · ${e.kind}`)}</title></circle>`;
    }
  }
  // Separate close endpoint labels without changing the plotted observations.
  const labels = series.map((c) => ({ ...c, last: c.events.at(-1), labelY: y(c.events.at(-1).value) })).sort((a, b) => a.labelY - b.labelY);
  labels.forEach((c, i) => {
    if (i) c.labelY = Math.max(c.labelY, labels[i - 1].labelY + 54);
    body += `<path d="M${x(c.last.date) + 7} ${y(c.last.value)}L520 ${c.labelY}" fill="none" stroke="${palette[c.category]}" stroke-width="1" opacity="0.4"/>`;
    body += text(530, c.labelY - 2, c.name, `class="small strong" style="fill:${palette[c.category]}"`);
    body += text(530, c.labelY + 24, fmt(c.last.value, c.last.value < 100 ? 1 : 0), 'class="small muted"');
  });
  body += rule(720);
  body += lineText(28, 755, [t('实心点：上市市值；空心点：融资、股转或发行价。', 'Filled: market cap. Open: round, transfer or IPO.'), t('六条线为单家公司记录，非 Top N 均值或行业增速。', 'Lines connect reported prices for individual firms.'), t('缺少披露处不补值；宇树按固定汇率折算美元。', 'Unitree uses a fixed exchange rate.')], 'class="small muted"');
  return frame(t('三类公司的估值变化', 'Six companies across three sectors'), t('同一时间轴和对数美元尺度上的六家公司：科技巨头英伟达与腾讯，大模型OpenAI与Kimi，具身智能Figure与宇树。实线为美国、虚线为中国。只连接披露点，不推算缺失值，不代表历史Top N均值。', 'Nvidia and Tencent, OpenAI and Kimi, Figure and Unitree. Solid lines show the US, dashed lines China. No interpolation between disclosures.'), 844, body);
}

function computeFigure({ observations }, locale) {
  const { t } = chartLabels(locale);
  const quarters = [...new Set(observations.map(o => o.quarter))];
  const max = Math.max(...observations.map(o => o.h100e));
  let body = text(28, 49, t('中美新增 AI 芯片的累计算力', 'Compute from new AI chips'), 'class="title"');
  body += text(28, 87, t('从 2022 年起累计，折合英伟达 H100 芯片，单位为万片', 'Since 2022 · Millions of Nvidia H100 equivalents'), 'class="muted small"');
  body += rule(114);
  for (const [i, quarter] of quarters.entries()) {
    const top = 154 + 112 * i;
    const rows = observations.filter(o => o.quarter === quarter);
    body += text(28, top + 19, quarter.slice(0, 4), 'class="strong"');
    body += text(28, top + 49, quarter.endsWith('Q2') ? t('六月底', 'Jun') : t('年底', 'Dec'), 'class="small muted"');
    rows.forEach(({ country, h100e }, j) => {
      const y = top + 40 * j;
      body += text(t(124, 110), y + 8, country === 'US' ? t('美国', 'US') : t('中国', 'China'), `class="small" style="fill:${colors[country]}"`);
      body += `<rect x="184" y="${y - 10}" width="${h100e / max * 352}" height="20" fill="${colors[country]}"/>`;
      body += text(652, y + 8, locale === 'en' ? fmt(h100e / 1e6, 2) : fmt(h100e / 10000), 'text-anchor="end" class="strong"');
    });
    body += rule(top + 72);
  }
  body += lineText(28, 711, [
    t('按芯片目的地估算，包含中国境内供应的国产芯片。', 'By destination, including chips made and used in China.'),
    t('折算值衡量硬件能力，实际训练用量还取决于调度和用途。', 'Capacity measures hardware, not training usage.'),
    t('来源  Epoch AI  ·  Data on AI chip imports  ·  2026 年 12 月版', 'Source: Epoch AI, Data on AI chip imports, Dec 2026'),
  ], 'class="muted small"');
  return frame(t('中美新增 AI 芯片的累计算力', 'Compute from new AI chips'), t('美国和中国自 2022 年起累计获得的 AI 芯片，按 Epoch AI 的估算折为 H100 等效算力。2026 年只统计上半年。', 'Estimated cumulative computing capacity delivered to the US and China since 2022 in H100 equivalents. The 2026 figures cover the first half.'), 805, body);
}

export function renderFigures(data, locale = 'zh') {
  const { t, label: translate } = chartLabels(locale);
  const figures = {
    'category-top-five.svg': topFiveFigure(data, locale),
    'top-five-members.svg': topFiveMembersFigure(data, locale),
    'category-trajectories.svg': comparisonFigure(data, locale),
  };
  const market = data.historicalMarketCaps;
  const values = Object.fromEntries(['US', 'CN'].map((group) => [group, market.years.map((year) => mean(leadersAt(market, group, year), 5))]));
  const ratios = values.US.map((v, i) => v / values.CN[i]);
  const x = (i) => 76 + i * 49;
  const y = (v) => 462 - v / 1000 * 57;
  let body = text(28, 48, t('科技巨头的滚动 Top 5', 'The five largest tech companies'), 'class="title"');
  body += text(28, 86, t('各地区前五家平均定价 · 万亿美元', 'Average valuation by country · USD trillions'), 'class="muted small"');
  ['US', 'CN'].forEach((g, i) => {
    body += `<path d="M${28 + i * 175} 119h30" stroke="${colors[g]}" stroke-width="4"/>` + text(70 + i * 175, 127, g === 'US' ? t('美国', 'US') : t('中国', 'China'));
  });
  for (const tick of [0, 1, 2, 3, 4, 5]) body += `<path d="M76 ${y(tick * 1000)}H566" stroke="#dbe1e5"/>` + text(57, y(tick * 1000) + 7, tick, 'text-anchor="end" class="muted small"');
  for (const group of ['US', 'CN']) {
    const points = values[group].map((v, i) => `${x(i)},${y(v).toFixed(2)}`);
    body += `<polyline points="${points.slice(0, -1).join(' ')}" fill="none" stroke="${colors[group]}" stroke-width="4"/>`;
    body += `<polyline points="${points.slice(-2).join(' ')}" fill="none" stroke="${colors[group]}" stroke-width="4" stroke-dasharray="7 5"/>`;
    body += values[group].map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${colors[group]}"/>`).join('');
    body += text(577, y(values[group].at(-1)) + 7, fmt(values[group].at(-1) / 1000, 2), 'class="strong"');
  }
  for (const i of [0, 2, 4, 6, 8, 10]) body += text(x(i), 501, market.years[i], 'text-anchor="middle" class="small"');
  body += text(28, 548, `${t('美 / 中：2016 年 ', 'US / China: 2016 · ')}${fmt(ratios[0])}${t(' 倍 → 2026 年 ', '× → 2026 · ')}${fmt(ratios.at(-1))}${t(' 倍', '×')}`, 'class="strong"');
  body += lineText(28, 591, [t('2016–2025 为年末；2026 为 9 月 18 日快照。', 'Year-end values through 2025, then Sep 18, 2026.'), t('每年重选成员；含单独标注的私企参考定价。', 'Reranked annually, including private companies.'), t('来源：CompaniesMarketCap、融资与回购披露。', 'Sources: CompaniesMarketCap, deals and buybacks.')], 'class="muted small"');
  figures['platform-market-caps.svg'] = frame(t('科技巨头的滚动 Top 5', 'The five largest tech companies'), t('逐年重新选取候选池内中美各五家企业，比较平均股权定价。2026年使用九月快照，最后一段用虚线区分。', 'Annual top-five average valuations. The dashed final segment ends at the September 2026 snapshot.'), 682, body);

  body = text(28, 48, t('进入前五的公司在变化', 'How the top five changed'), 'class="title"');
  body += text(28, 86, t('同一套筛选规则 · 各年按定价排序', 'Ranked by valuation at each date'), 'class="muted small"');
  body += text(112, 134, t('美国', 'US'), 'class="strong"') + text(384, 134, t('中国', 'China'), 'class="strong"');
  [2016, 2020, 2026].forEach((year, block) => {
    const top = 186 + block * 230;
    body += text(28, top, year, 'class="small strong"');
    for (const [group, column] of [['US', 112], ['CN', 384]]) {
      leadersAt(market, group, year).forEach((company, i) => {
        const baseline = top + i * 38;
        body += `<rect x="${column}" y="${baseline - 18}" width="5" height="21" fill="${colors[company.sector]}"/>`;
        body += text(column + 16, baseline, `${i + 1}  ${translate(company.label)}`);
      });
    }
    body += rule(top + 181);
  });
  [['platform', t('平台与软件', 'Platforms and software')], ['hardware', t('数字硬件', 'Digital hardware')], ['chips', t('半导体', 'Semiconductors')], ['mobility', t('汽车与电池', 'Cars and batteries')]].forEach(([sector, label], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    body += `<rect x="${28 + col * 310}" y="${874 + row * 35}" width="7" height="20" fill="${colors[sector]}"/>`;
    body += text(46 + col * 310, 891 + row * 35, label, 'class="small"');
  });
  body += text(28, 968, t('业务分类用于阅读；完整年度名单见正文表格。', 'See the table for the rankings in every year.'), 'class="muted small"');
  figures['leader-membership.svg'] = frame(t('进入前五的公司在变化', 'How the top five changed'), t('列出2016、2020和2026年中美前五的成员。颜色区分平台与软件、数字硬件、半导体、汽车与电池。', 'Top five US and Chinese companies in 2016, 2020 and 2026, colored by sector.'), 996, body);

  body = text(28, 48, t('大模型公司的价格记录', 'Independent AI lab valuations'), 'class="title"');
  body += text(28, 86, t('部分已发生的定价事件 · 十亿美元', 'Selected transactions · USD billions'), 'class="muted small"');
  data.llmPriceHistory.forEach((company, row) => {
    const top = 142 + row * 180;
    body += text(28, top, company.name, 'class="strong"');
    body += `<path d="M113 ${top + 70}H553" stroke="#d5dde2" stroke-width="2"/>`;
    company.events.forEach((event, i) => {
      const cx = 113 + i * 220;
      body += text(cx, top + 49, fmt(event.value, Number.isInteger(event.value) ? 0 : 1), 'text-anchor="middle" class="number"');
      body += `<circle cx="${cx}" cy="${top + 70}" r="6" fill="${colors[company.group]}"/>`;
      body += text(cx, top + 106, event.date.slice(0, 7), 'text-anchor="middle" class="small muted"');
      if (company.name === 'OpenAI' && i === 1) body += text(cx, top + 136, t('员工股权转让', 'Employee share sale'), 'text-anchor="middle" class="small muted"');
    });
  });
  body += rule(667);
  body += lineText(28, 703, [t('按事件顺序排列，横向距离不代表时间。', 'Events are in sequence, not spaced by time.'), t('融资与股权转让分开标注；未画成连续市值。', 'All points are funding rounds unless marked.'), t('公司记录另列，不用于替代历年 Top 5 均值。', 'Company histories differ from top-five averages.'), t('来源：公司公告及已完成交易报道。', 'Sources: company statements and deal reports.')], 'class="muted small"');
  figures['llm-price-events.svg'] = frame(t('大模型公司的价格记录', 'Independent AI lab valuations'), t('OpenAI、Anthropic、Kimi各三个已披露定价事件。不是连续价格时间序列或完整历史排名。', 'Three transactions each for OpenAI, Anthropic and Kimi. The points are in event order.'), 827, body);

  body = text(28, 48, t('具身智能公司的公开定价', 'Robotics company valuations'), 'class="title"');
  body += text(28, 86, t('整机与机器人基础模型 · 十亿美元', 'Robot makers and robotics labs · USD billions'), 'class="muted small"');
  body += text(28, 121, t('各公司最近可查价格；图中顺序不代表完整排名。', 'Latest known prices as of September 18, 2026'), 'class="muted small"');
  let cursor = 172;
  for (const group of ['US', 'CN']) {
    const rows = roboticsPriceRows(data, group);
    body += text(28, cursor, `${group === 'US' ? t('美国', 'US') : t('中国', 'China')} · ${rows.length}${t(' 家', ' companies')}`, 'class="strong"');
    cursor += 48;
    rows.forEach((company) => {
      const v = company.value;
      const end = 306 + v / 40 * 255;
      body += text(28, cursor, company.name === 'Physical Intelligence' ? 'PI' : translate(company.name));
      body += text(28, cursor + 26, company.date.slice(0, 7), 'class="small muted"');
      body += `<path data-company="${escape(translate(company.name))}" d="M306 ${cursor - 8}H${end}" stroke="${colors[group]}" stroke-width="9" ${company.confidence ? 'stroke-dasharray="4 3"' : ''}/>`;
      if (company.relation === 'greaterThan') body += `<path d="M${end - 2} ${cursor - 14}l9 6-9 6" fill="none" stroke="${colors[group]}" stroke-width="2"/>`;
      const prefix = company.relation === 'greaterThan' ? '>' : company.relation === 'approximate' ? '≈' : '';
      // Round disclosed floors down so a converted lower bound is never overstated.
      const displayValue = company.relation === 'greaterThan' ? Math.floor(v * 100) / 100 : v;
      body += text(650, cursor, `${prefix}${fmt(displayValue, 2)}${company.confidence ? '*' : ''}`, 'text-anchor="end" class="small strong"');
      cursor += 64;
    });
    if (group === 'US') { body += rule(cursor - 12); cursor += 32; }
  }
  body += rule(cursor - 8);
  body += lineText(28, cursor + 30, [t('> 表示披露下限，≈ 表示报道中的约数。', '> marks a floor and ≈ an approximate valuation.'), t('* PI = Physical Intelligence，采用 Forge 文件估值。', '* PI: Physical Intelligence. Estimate from Forge.'), t('智元日期为报道日；银河、千寻、星动沿用旧定价。', 'AgiBot shows the report date. Older prices apply.'), t('世界模型公司 World Labs、AMI Labs 另列于正文。', 'World Labs and AMI Labs are listed separately.'), t('人民币按 6.6973 折算；融资额未混入估值。', 'Exchange rate: RMB 6.6973 per US dollar.')], 'class="muted small"');
  figures['robotics-pricing.svg'] = frame(t('具身智能公司的公开定价', 'Robotics company valuations'), t('列示五家美国及十二家中国机器人整机或基础模型公司的价格和日期。大于号表示披露下限，不将相同下限视为并列实际估值。世界模型公司另列。', 'Prices for five US and twelve Chinese companies. Matching lower bounds do not establish a tie. World model companies are listed separately.'), cursor + 190, body);

  body = text(28, 48, t('宇树上市前后的三次定价', 'Unitree before and after its IPO'), 'class="title"');
  body += text(28, 86, t('总市值 · 十亿元人民币', 'Market capitalization · RMB billions'), 'class="muted small"');
  data.unitreePrices.events.forEach((event, i) => {
    const top = 151 + i * 100;
    body += text(28, top, translate(event.label)) + text(28, top + 31, event.date, 'class="small muted"');
    body += `<rect x="266" y="${top - 22}" width="${event.value / 350 * 300}" height="27" fill="${i === 0 ? colors.US : colors.CN}"/>`;
    body += text(648, top, fmt(event.value), 'text-anchor="end" class="strong"');
  });
  body += rule(415);
  const decrease = 100 * (1 - data.unitreePrices.events[2].value / data.unitreePrices.events[1].value);
  body += text(28, 457, t(`9 月 18 日比首日收盘低 ${fmt(decrease)}%。`, `Down ${fmt(decrease)}% from the first close by Sep 18.`), 'class="strong"');
  body += lineText(28, 498, [t('价格同时受流通筹码、交易预期等因素影响。', 'The float and investor expectations affect prices.'), t('不能把这段变化直接解释成经营能力变化。', 'Price swings can outpace changes in operations.'), t('来源：上市公告书、新京报收盘报道。', 'Sources: listing document and Beijing News.')], 'class="muted small"');
  figures['unitree-repricing.svg'] = frame(t('宇树上市前后的三次定价', 'Unitree before and after its IPO'), t('发行市值609.93亿元，首日收盘3418亿元，9月18日收盘2083亿元人民币。区分发行、开盘和收盘价格。', 'Unitree was worth RMB 60.993 billion at issue, 341.8 billion at the first close and 208.3 billion at the September 18 close.'), 594, body);

  body = text(28, 48, t('三类公司的增长条件', 'How each business grows'), 'class="title"');
  body += text(28, 86, t('商业机制示意 · 不代表所有公司的统一模式', 'Typical revenue sources and costs by sector'), 'class="muted small"');
  const models = [
    [t('科技巨头', 'Tech giants'), t('收入：广告、电商、云服务、硬件等成熟业务', 'Revenue: ads, commerce, cloud services and hardware'), t('扩张：向已有客户销售新服务，扩大基础设施', 'Growth: sell new services and expand capacity'), t('约束：资本开支、折旧，以及新业务的投资回报', 'Costs: capital spending and depreciation')],
    [t('大模型公司', 'AI labs'), t('收入：订阅、模型调用与企业产品', 'Revenue: subscriptions, APIs and enterprise products'), t('扩张：能力改进带来付费，进入更多业务流程', 'Growth: win paying customers for more tasks'), t('约束：训练与推理成本、降价、客户留存', 'Risks: compute costs, price cuts and churn')],
    [t('具身智能公司', 'Robotics companies'), t('收入：设备、模型授权、租赁与现场服务', 'Revenue: equipment, licenses, leases and service'), t('扩张：把已验证的任务复制到更多客户现场', 'Growth: repeat a proven task at more sites'), t('约束：可靠性、交付、维护和人工接管成本', 'Costs: installation, upkeep and human intervention')],
  ];
  models.forEach(([name, ...lines], i) => {
    const top = 146 + i * 204;
    body += text(28, top, name, 'class="strong"');
    body += lineText(28, top + 43, lines, 'class="small"', 35);
    body += rule(top + 151);
  });
  body += text(28, 790, t('比较估值增速时，需要同时观察这些经营条件。', 'These costs help explain differences in growth.'), 'class="muted small"');
  figures['growth-mechanisms.svg'] = frame(t('三类公司的增长条件', 'How each business grows'), t('分别说明科技巨头、大模型公司和具身智能公司的收入来源、扩张方法与主要成本约束。属于分析框架，不是数据评分。', 'Revenue, expansion and costs for tech giants, model developers and robotics companies.'), 818, body);

  figures['compute-arrivals.svg'] = computeFigure(data.computeArrivals, locale);
  body = text(28, 48, t('中美工业机器人新增安装量', 'New industrial robot installations'), 'class="title"');
  body += text(28, 86, `${data.robotInstallations.year}${t(' 年 · 按安装地区统计', ' · By country of installation')}`, 'class="muted small"');
  [[t('中国', 'China'), data.robotInstallations.China], [t('美国', 'US'), data.robotInstallations.US]].forEach(([label, value], i) => {
    const top = 150 + i * 112;
    body += text(28, top, label, 'class="strong"') + text(650, top, `${fmt(value, 0)}${t(' 台', '')}`, 'text-anchor="end" class="strong"');
    body += `<rect x="28" y="${top + 22}" width="${value / data.robotInstallations.China * 624}" height="28" fill="${i === 0 ? colors.CN : colors.US}"/>`;
  });
  body += rule(353);
  body += lineText(28, 394, [t('在中国工厂安装的进口设备也计入中国。', 'China’s count includes imported robots installed there.'), t('统计涵盖各类工业机器人，未单列人形机器人。', 'The data cover all industrial robots, not just humanoids.'), t('来源  IFR《World Robotics 2026》执行摘要', 'Source: IFR, World Robotics 2026, executive summary')], 'class="muted small"');
  figures['robot-installations.svg'] = frame(t('中美工业机器人新增安装量', 'New industrial robot installations'), t(`${data.robotInstallations.year} 年中国新增安装 ${data.robotInstallations.China} 台工业机器人，美国 ${data.robotInstallations.US} 台。按安装地统计。`, `${data.robotInstallations.year} installations: ${data.robotInstallations.China} in China and ${data.robotInstallations.US} in the US.`), 490, body);

  const trials = data.robotTrials;
  body = text(28, 48, t('GPT-Policy 的接触任务实验', 'GPT-Policy on two contact tasks'), 'class="title"');
  body += text(28, 88, t('GPT-6 Astra · 每个条件 3 次试验', 'GPT-6 Astra · Three attempts per condition'), 'class="muted"');
  body += text(452, 135, t('成功 / 试验', 'Successes / trials'), 'class="small"');
  trials.tasks.forEach((task, taskIndex) => {
    const top = 174 + taskIndex * 218;
    body += text(28, top, translate(task.name), 'class="strong"');
    trials.contextConditions.forEach((condition, i) => {
      const row = top + 44 + i * 47;
      body += text(28, row, translate(condition));
      for (let j = 0; j < task.trials[i]; j++) body += `<circle cx="${391 + j * 35}" cy="${row - 8}" r="9" fill="${j < task.successes[i] ? colors.US : '#fafbfc'}" stroke="${j < task.successes[i] ? colors.US : '#a5b1b8'}" stroke-width="2"/>`;
      body += text(511, row, `${task.successes[i]} / ${task.trials[i]}`, 'class="strong"');
    });
  });
  body += lineText(28, 600, [t('实心圆表示成功；空心圆表示未成功。', 'Filled circles mark successes. Open circles mark failures.'), t('来源：GPT-Policy，表 1，2026-09-16。', 'Source: GPT-Policy, Table 1, September 16, 2026.'), t('小样本结果；不能推断长期运行可靠性。', 'Small samples tell us little about long-term reliability.')], 'class="muted small"');
  figures['astra-robot-trials.svg'] = frame(t('GPT-Policy 的接触任务实验', 'GPT-Policy on two contact tasks'), t('无示范、机器人视频、视频与动作记录三个条件下，拧瓶盖成功0、2、3次；插头任务成功0、0、2次。每条件三次试验。', 'With no demo, video only and video plus action logs, Astra succeeded 0, 2 and 3 times on the bottle cap and 0, 0 and 2 times on the plug, out of three attempts per condition.'), 690, body);
  return figures;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const data = JSON.parse(await readFile(dataUrl, 'utf8'));
  for (const locale of ['zh', 'en']) {
    const dir = locale === 'en' ? new URL('en/', outputUrl) : outputUrl;
    await mkdir(dir, { recursive: true });
    for (const [name, svg] of Object.entries(renderFigures(data, locale))) {
      await writeFile(new URL(name, dir), svg);
      console.log(`Rendered ${locale}/${name}`);
    }
  }
}
