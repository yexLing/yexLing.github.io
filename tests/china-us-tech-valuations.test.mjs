import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dataUrl, leadersAt, llmLeaders, mean, renderFigures, trajectorySeries, calendarTime, roboticsPriceRows, roboticsDisclosureFloor, topFiveSummary, categorySnapshots } from '../scripts/render-china-us-tech-valuations.mjs';

const data = JSON.parse(await readFile(dataUrl, 'utf8'));
const articleUrl = new URL('../src/content/blog/zh/china-us-tech-valuations.md', import.meta.url);

test('English edition preserves the sources and renders its own figures', async () => {
  const zh = await readFile(articleUrl, 'utf8');
  const en = await readFile(new URL('../en/china-us-tech-valuations.md', articleUrl), 'utf8');
  const links = article => article.match(/(?:href="[^"]+"|id="ref-\d+")/g);
  assert.deepEqual(links(en), links(zh));
  assert.match(en, /^locale: en$/m);
  assert.doesNotMatch(en, /\p{Script=Han}/u);
  const figures = renderFigures(data, 'en');
  const path = '/images/blog/china-us-tech-valuations/en/';
  const dir = new URL('../public' + path, import.meta.url);
  assert.ok(en.includes(path + 'monthly-top-five.svg'));
  for (const [name, svg] of Object.entries(figures)) {
    assert.ok(en.includes(path + name), name);
    assert.doesNotMatch(svg, /\p{Script=Han}|NaN|undefined/u);
    assert.equal(await readFile(new URL(name, dir), 'utf8'), svg);
  }
});

test('all three categories use regional Top 5', () => {
  assert.deepEqual(data.methodology.framework, { establishedTech: 5, independentLLM: 5, emergingRobotics: 5 });
  assert.equal(data.llmSnapshot.topN, 5);
  assert.equal(data.roboticsSnapshot.topN, 5);
  for (const c of data.historicalMarketCaps.companies) {
    assert.equal(c.values.length, data.historicalMarketCaps.years.length, c.name);
    assert.ok(c.values.every((v) => v === null || (Number.isFinite(v) && v > 0)));
    assert.ok(c.source.startsWith('https://'));
  }
  assert.deepEqual(leadersAt(data.historicalMarketCaps, 'US', 2016).map((c) => c.name), ['Apple', 'Alphabet', 'Microsoft', 'Amazon', 'Meta']);
  assert.deepEqual(leadersAt(data.historicalMarketCaps, 'CN', 2016).map((c) => c.name), ['Tencent', 'Alibaba', 'Baidu', 'Xiaomi', 'JD']);
  assert.deepEqual(leadersAt(data.historicalMarketCaps, 'CN', 2026).map((c) => c.name), ['CXMT', 'Tencent', 'ByteDance', 'Alibaba', 'CATL']);
  assert.ok(leadersAt(data.historicalMarketCaps, 'CN', 2018).some((c) => c.name === 'DiDi'));
  assert.ok(leadersAt(data.historicalMarketCaps, 'CN', 2025).some((c) => c.name === 'FII'));
});

test('missing observations and lower bounds are never treated as exact prices', () => {
  assert.equal(mean([{value: 14, relation: 'greaterThan'}], 1), null);
  assert.equal(mean([{value: null}], 1), null);
  assert.equal(mean([{value: 2}], 2), null);
  assert.equal(data.roboticsSnapshot.aggregate, null);
  assert.match(data.llmSnapshot.historyAggregateStatus, /monthly observed-price/);
  assert.throws(() => leadersAt(data.historicalMarketCaps, 'US', 2015), /Unknown year/);
  const byte = data.historicalMarketCaps.companies.find((c) => c.name === 'ByteDance');
  assert.equal(byte.values[5], 180);
  assert.equal(byte.values.at(-1), 480);
  assert.equal(byte.excludedObservation.value, 550);
  assert.match(byte.priceEvents[3].basis, /offer/);
  assert.match(data.llmSnapshot.companies.find((c) => c.name === 'DeepSeek').basis, /indirect/);
});

test('current mean ratios and scope sensitivity are reproducible', () => {
  const us = mean(leadersAt(data.historicalMarketCaps, 'US', 2026), 5);
  const cn = mean(leadersAt(data.historicalMarketCaps, 'CN', 2026), 5);
  assert.equal(us.toFixed(2), '4177.20');
  assert.equal(cn.toFixed(2), '403.96');
  assert.equal((us / cn).toFixed(2), '10.34');
  assert.equal((us / mean(leadersAt(data.historicalMarketCaps, 'CN', 2026, 5, {listedOnly:true}), 5)).toFixed(1), '12.1');
  const llmUS = mean(llmLeaders(data, 'US'), 5);
  assert.equal(llmUS.toFixed(2), '377.90');
  assert.equal(mean(llmLeaders(data, 'CN'), 5).toFixed(2), '30.35');
  assert.equal(mean(llmLeaders(data, 'CN', {excludeIndirect:true}), 5), null);
  assert.deepEqual(llmLeaders(data, 'US').map((c) => c.name), ['Anthropic', 'OpenAI', 'SSI', 'Reflection AI', 'Poolside']);
  assert.equal((1817 / (llmUS * 5) * 100).toFixed(1), '96.2');
});

test('new LLM observations distinguish post-money calculations and unresolved candidates', () => {
  const poolside = data.llmSnapshot.companies.find((c) => c.name === 'Poolside');
  assert.equal(poolside.value, poolside.preMoneyUsd + poolside.fundingAmountUsd);
  assert.equal(poolside.licensePaymentUsd, 6);
  assert.equal(poolside.confidence, 'derived');
  assert.equal(data.llmSnapshot.companies.find((c) => c.name === 'Reflection AI').value, 27.5);
  assert.equal(data.llmSnapshot.companies.find((c) => c.name === 'Thinking Machines Lab').value, 12);
  const step = data.llmSnapshot.unresolvedCandidates.find((c) => c.name === '阶跃星辰');
  assert.equal(step.value, null);
  assert.equal(step.proposedIpoValueUsd, 10);
  assert.ok(!llmLeaders(data, 'CN').some((c) => c.name === step.name));
  assert.deepEqual(data.llmSnapshot.unresolvedRankingGroups, ['CN']);
  for (const c of [...data.llmSnapshot.companies, ...data.llmSnapshot.unresolvedCandidates]) {
    assert.ok(c.source.startsWith('https://'), c.name);
    assert.ok(c.date <= data.verifiedOn, c.name);
  }
});

test('six category statistics contain five records and retain uncertainty', () => {
  const summaries = categorySnapshots(data);
  for (const category of summaries) {
    for (const [group, summary] of Object.entries(category.groups)) {
      assert.equal(summary.rows.length, 5);
      assert.equal(new Set(summary.rows.map((c) => c.name)).size, 5);
      assert.ok(summary.rows.every((c) => c.group === group));
      assert.equal(summary.value, summary.rows.reduce((a, c) => a + c.value, 0) / 5);
      assert.equal(summary.median, [...summary.rows].sort((a, b) => b.value - a.value)[2].value);
    }
  }
  assert.equal(summaries[0].groups.US.median, 4212);
  assert.equal(summaries[0].groups.CN.median, 480);
  assert.equal(summaries[1].groups.US.median, 32);
  assert.equal(summaries[1].groups.CN.median, 35);
  assert.equal(summaries[1].groups.CN.relation, 'atLeast');
  assert.equal(summaries[1].groups.CN.medianRelation, 'atLeast');
  assert.equal(summaries[2].groups.CN.relation, 'greaterThan');
  assert.equal(topFiveSummary([{ value: 1 }]), null);
  assert.equal(topFiveSummary(Array(5).fill({ value: null })), null);
  assert.equal(topFiveSummary(Array(5).fill({ value: -1 })), null);
});

test('supplemental snapshot is six Top-5 aggregates, with matching thirty-record membership', () => {
  const figures = renderFigures(data);
  const main = figures['category-top-five.svg'];
  const members = figures['top-five-members.svg'];
  assert.equal((main.match(/data-series=/g) || []).length, 6);
  assert.equal((members.match(/data-member=/g) || []).length, 30);
  for (const category of categorySnapshots(data)) {
    for (const [group, summary] of Object.entries(category.groups)) {
      assert.ok(main.includes(`data-series="${category.key}-${group}" data-mean="${summary.value}" data-relation="${summary.relation}"`));
      for (const c of summary.rows) assert.ok(members.includes(`data-member="${category.key}-${group}-${c.name}"`));
    }
  }
  assert.ok(main.includes('≥30.35'));
  assert.ok(main.includes('&gt;14.49'));
  assert.match(main, /阶跃星辰待核定/);
  assert.doesNotMatch(main, /18\.12|908\.50/);
});

test('robotics coverage includes Chinese financing disclosures rather than only IPO targets', () => {
  const companies = data.roboticsSnapshot.companies;
  assert.equal(roboticsPriceRows(data, 'US').length, 5);
  assert.equal(roboticsPriceRows(data, 'CN').length, 12);
  for (const name of ['智元', '千寻智能', '逐际动力', '众擎', '星动纪元']) {
    const c = companies.find((c) => c.name === name);
    assert.ok(c && c.source.startsWith('https://'), name);
    assert.ok(c.valueCny > 0);
  }
  assert.equal(companies.find((c) => c.name === '银河通用').value, 3);
  assert.equal(companies.find((c) => c.name === '银河通用').relation, 'equal');
  assert.equal(companies.find((c) => c.name === '智元').previousPrice.valueCny, 15);
  assert.match(companies.find((c) => c.name === '智元').dateBasis, /report date/);
  assert.equal(companies.find((c) => c.name === '千寻智能').relation, 'approximate');
  for (const c of companies.filter((c) => c.laterFunding)) {
    assert.ok(c.laterFunding.date > c.date);
    assert.equal(c.laterFunding.valuation, null);
    assert.notEqual(c.laterFunding.amountCny, c.valueCny ?? c.value);
  }
});

test('funding, valuations and geography remain distinct for world models', () => {
  const [world, ami] = data.roboticsSnapshot.relatedWorldModels;
  assert.equal(world.fundingAmountUsd, 1);
  assert.equal(world.companyDisclosedValuation, null);
  assert.equal(world.reportedEstimate.value, 5.29);
  assert.match(world.reportedEstimate.basis, /identity metadata/);
  assert.equal(ami.group, 'FR');
  assert.equal(ami.preMoneyUsd, 3.5);
  assert.equal(ami.fundingAmountUsd, 1.03);
  assert.equal(ami.impliedPostMoneyUsd, ami.preMoneyUsd + ami.fundingAmountUsd);
  const apptronik = data.roboticsSnapshot.companies.find((c) => c.name === 'Apptronik');
  assert.equal(apptronik.value, 5.3);
  assert.equal(apptronik.fundingAmountUsd, 0.52);
  assert.equal(apptronik.relation, 'approximate');
  assert.deepEqual(data.roboticsSnapshot.selectedPriceHistory[0].events.map((e) => e.value), [2.4, 5.6, 11.19]);
});

test('Top-5 disclosed floors are reproducible without creating an exact mean ratio', async () => {
  const article = await readFile(articleUrl, 'utf8');
  for (const [group, display] of [['US', '14.49'], ['CN', '9.71']]) {
    const floor = roboticsDisclosureFloor(data, group);
    assert.equal(floor.rows.length, 5);
    assert.equal(floor.relation, 'greaterThan');
    assert.equal((Math.floor(floor.value * 100) / 100).toFixed(2), display);
    assert.ok(article.includes(`>${display}†`));
    assert.ok(floor.rows.every((c) => c.group === group));
  }
  assert.equal(data.roboticsSnapshot.aggregate, null);
  const fewer = structuredClone(data);
  fewer.roboticsSnapshot.companies = fewer.roboticsSnapshot.companies.filter((c) => c.name !== 'Generalist');
  assert.equal(roboticsDisclosureFloor(fewer, 'US'), null);
  const larger = structuredClone(data);
  larger.roboticsSnapshot.companies.find((c) => c.name === '众擎').valueCny = 60;
  assert.ok(roboticsDisclosureFloor(larger, 'CN').value > roboticsDisclosureFloor(data, 'CN').value);
  assert.doesNotMatch(article, /其他企业披露不足|智元因而缺少可用于排名/);
});

test('robotics chart includes each priced company and rounds lower bounds downward', () => {
  const svg = renderFigures(data)['robotics-pricing.svg'];
  for (const c of data.roboticsSnapshot.companies) assert.ok(svg.includes(`data-company="${c.name}"`), c.name);
  assert.equal((svg.match(/data-company=/g) || []).length, 17);
  assert.ok(svg.includes('&gt;2.98'));
  assert.ok(!svg.includes('&gt;2.99'));
  assert.ok(svg.includes('≈5.30'));
});

test('every annual article row matches the computed rolling membership', async () => {
  const article = await readFile(articleUrl, 'utf8');
  const fmt = (n) => n.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
  for (const year of data.historicalMarketCaps.years) {
    const us = leadersAt(data.historicalMarketCaps, 'US', year);
    const cn = leadersAt(data.historicalMarketCaps, 'CN', year);
    const date = year === 2026 ? '2026 年 9 月' : year + ' 年末';
    assert.ok(article.includes('| ' + date + ' | ' + fmt(mean(us,5)) + ' | ' + fmt(mean(cn,5)) + ' | ' + (mean(us,5)/mean(cn,5)).toFixed(2) + ' 倍 |'), String(year));
    assert.ok(article.includes(us.map((c)=>c.label).join('、')), year + ' US members');
    assert.ok(article.includes(cn.map((c)=>c.label).join('、')), year + ' CN members');
  }
});

test('supplementary illustrations are reproducible and all appear in the article', async () => {
  const figures = renderFigures(data);
  assert.equal(Object.keys(figures).length, 12);
  const article = await readFile(articleUrl, 'utf8');
  for (const [name, expected] of Object.entries(figures)) {
    const actual = await readFile(new URL('../public/images/blog/china-us-tech-valuations/' + name, import.meta.url), 'utf8');
    assert.equal(actual, expected, name);
    assert.doesNotMatch(actual, /NaN|undefined/);
    assert.ok(article.includes('/images/blog/china-us-tech-valuations/' + name));
    assert.match(actual, /<title id="title">/);
    assert.match(actual, /<desc id="desc">/);
  }
});

test('combined trajectories contain one named company per country and category', () => {
  const series = trajectorySeries(data);
  assert.deepEqual(series.map((s) => s.name), ['英伟达', '腾讯', 'OpenAI', 'Kimi', 'Figure', '宇树']);
  for (const category of ['tech', 'llm', 'robot']) {
    assert.deepEqual(series.filter((s) => s.category === category).map((s) => s.group), ['US', 'CN']);
  }
  for (const company of series) {
    for (const [i, event] of company.events.entries()) {
      assert.ok(Number.isFinite(event.value) && event.value > 0, company.name);
      assert.ok(event.source.startsWith('https://'));
      assert.ok(calendarTime(event.date) >= calendarTime(data.comparisonTrajectories.start));
      assert.ok(calendarTime(event.date) <= calendarTime(data.comparisonTrajectories.end));
      if (i) assert.ok(calendarTime(event.date) >= calendarTime(company.events[i - 1].date));
    }
  }
  assert.deepEqual(series[0].events.map((e) => e.date), ['2023-12-31', '2024-12-31', '2025-12-31', '2026-09-18']);
  assert.deepEqual(series[4].events.map((e) => e.date), ['2024-02-29', '2025-09-16']);
  assert.match(data.comparisonTrajectories.basis, /not historical Top-N means/);
});

test('trajectory prices retain transaction type, source precision and currency basis', () => {
  const series = trajectorySeries(data);
  assert.equal(series.find((c) => c.name === 'OpenAI').events[1].kind, 'secondary');
  assert.equal(series.find((c) => c.name === 'Kimi').events[1].date, '2025-12');
  assert.equal(calendarTime('2025-12'), calendarTime('2025-12-15'));
  assert.equal(calendarTime('2024-02-01') - calendarTime('2024-01-01'), 31 * 86400000);
  const unitree = series.find((c) => c.name === '宇树');
  assert.equal(unitree.events[0].date, '2024-09');
  assert.equal(unitree.events[0].value, 3.785 / 6.6973);
  assert.equal(unitree.events[1].value, 12.7 / 6.6973);
  const firstDay = unitree.events.filter((e) => e.date === '2026-08-19');
  assert.deepEqual(firstDay.map((e) => e.kind), ['ipo', 'market']);
  assert.deepEqual(firstDay.map((e) => e.valueCny), [60.993, 341.8]);
});

test('combined chart plots every observed point without extending stale prices', () => {
  const svg = renderFigures(data)['category-trajectories.svg'];
  const series = trajectorySeries(data);
  assert.equal((svg.match(/<circle /g) || []).length, series.reduce((sum, c) => sum + c.events.length, 0));
  const lines = [...svg.matchAll(/<polyline data-company="([^"]+)" points="([^"]+)"/g)];
  assert.equal(lines.length, 6);
  for (const [, name, points] of lines) {
    assert.equal(points.split(' ').length, series.find((c) => c.name === name).events.length);
  }
  assert.match(svg, /对数刻度/);
  assert.match(svg, /非 Top N 均值或行业增速/);
});

test('opening is one comparison section and detailed records remain in flat appendices', async () => {
  const article = await readFile(articleUrl, 'utf8');
  const sections = [...article.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  assert.equal(sections[0], '中美科技公司估值差距的演变');
  assert.equal(sections.at(-1), '数据与方法');
  assert.ok(sections[1].includes('算力'));
  const training = sections.findIndex(s => /训练|语料/.test(s));
  const robotics = sections.findIndex(s => s.includes('机器人'));
  assert.ok(training > 1 && robotics > training && robotics < sections.length - 2);
  const first = article.split(/^## /m)[1];
  assert.match(first, /monthly-top-five.svg/);
  assert.doesNotMatch(first, /category-top-five.svg|top-five-members.svg/);
  assert.doesNotMatch(first, /category-trajectories.svg/);
  assert.doesNotMatch(article, /Top 2|18\.12|十八倍|908\.50/);
  assert.match(first, /每个月分别重选中美各组定价最高的五家公司/);
  assert.doesNotMatch(first, /^### /m);
  const details = article.slice(article.indexOf('## 数据与方法'));
  let depth = 0;
  for (const [tag] of details.matchAll(/<details>|<\/details>/g)) {
    depth += tag === '<details>' ? 1 : -1;
    assert.ok(depth === 0 || depth === 1, 'appendices must not nest');
  }
  assert.equal(depth, 0);
  assert.ok(details.includes('platform-market-caps.svg'));
  assert.ok(details.includes('llm-price-events.svg'));
  assert.ok(details.includes('robotics-pricing.svg'));
  assert.ok(details.includes('category-trajectories.svg'));
});

test('trial counts and independent studies retain their conditions', () => {
  assert.deepEqual(data.robotTrials.tasks.map((t) => t.successes), [[0,2,3], [0,0,2]]);
  for (const task of data.robotTrials.tasks) {
    assert.deepEqual(task.trials, [3,3,3]);
    assert.equal(task.minutes.length, 3);
    task.successes.forEach((s,i)=>assert.ok(s >= 0 && s <= task.trials[i]));
  }
  const [robocurve, pantograph, robodojo] = data.robotBenchmarks;
  assert.deepEqual(robocurve.tasks.map((t)=>t.successes), [[19,8], [2,2]]);
  assert.match(robocurve.limitations, /different rigs/);
  assert.deepEqual(pantograph.trialsPerModel, [80,80]);
  assert.equal(pantograph.taskCount * pantograph.trialsPerModelPerTask, 80);
  assert.match(pantograph.rateBasis, /Rounded/);
  assert.deepEqual(robodojo.successes, [24,13]);
  assert.deepEqual(robodojo.adjudicatedTimeoutFailures, [0,2]);
  assert.equal(data.robotInstallations.year, 2025);
  assert.equal(data.robotInstallations.China, 354226);
  assert.equal(data.robotInstallations.US, 38428);
  assert.match(data.robotInstallations.basis, /not vendor nationality/);
});

test('chip delivery estimates compare units and H100 equivalents over identical periods', () => {
  const rows = data.computeArrivals.observations;
  for (const r of rows) assert.ok(r.low <= r.h100e && r.h100e <= r.high);
  const [us, cn] = rows.filter(r => r.quarter === '2026 Q2');
  assert.equal((us.chips / cn.chips).toFixed(1), '3.5');
  assert.equal((us.h100e / cn.h100e).toFixed(1), '7.0');
  const increase = [us, cn].map(r => Math.round((r.h100e - rows.find(p => p.country === r.country && p.quarter === '2025 Q4').h100e) / 10000));
  assert.deepEqual(increase, [757, 74]);
});

test('article references resolve and the original title is retained', async () => {
  const article = await readFile(articleUrl, 'utf8');
  assert.match(article, /title: '中美科技公司的估值差距'/);
  const ids = [...article.matchAll(/<li id="(ref-\d+)"/g)].map((m)=>m[1]);
  assert.deepEqual(ids, Array.from({ length: 66 }, (_, i) => 'ref-' + (i + 1)));
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of article.matchAll(/href="#(ref-\d+)"/g)) assert.ok(ids.includes(id), id);
  for (const study of data.robotBenchmarks) assert.ok(article.includes(study.source));
  assert.ok(article.includes('资料截至 2026 年 12 月 17 日'));
  assert.doesNotMatch(article, /不是[^。\n]*而是|真正.{0,12}的是|TODO/);
});
