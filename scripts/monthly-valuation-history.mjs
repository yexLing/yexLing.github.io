// Supplemental dated equity prices. USD/CNY values are billions, not funding amounts.
const round = (date, value, source, basis = 'reported post-money equity valuation', extra = {}) => ({ date, value, source, basis, ...extra });
const cny = (date, valueCny, source, basis, extra = {}) => ({ date, valueCny, source, basis, ...extra });
const company = (name, group, category, events, extra = {}) => ({ name, group, category, events, ...extra });
const forge = slug => `https://forgeglobal.com/${slug}_stock/`;

export const supplements = [
  company('ByteDance', 'CN', 'tech', [
    round('2026-10-13', 400, 'https://finance.sina.com.cn/roll/2026-10-13/doc-inivasec7245492.shtml', 'Employee buyback offer at $241.35/share; implied value from the November shareholder offer at the same price, not a completed secondary sale', { relation: 'approximate', corroboratingSource: 'https://finance.sina.com.cn/stock/usstock/c/2026-11-13/doc-iniypzqc1112600.shtml' }),
    round('2023-03-15', 220, 'https://www.investing.com/news/stock-market-news/firm-backed-by-uae-spymaster-buys-bytedance-stake-at-220bn-valuation--bloomberg-3031444', 'reported completed G42 secondary share transaction'),
    round('2023-10-02', 223.5, 'https://finance.yahoo.com/news/1-bytedances-valuation-slumps-223-200853758.html', 'employee buyback reference'),
    round('2025-03-31', 315, 'https://stockanalysis.com/private/bytedance/valuation/', 'March employee buyback; day unspecified, assigned month-end'),
    round('2025-08-27', 330, 'https://www.investing.com/news/stock-market-news/exclusivetiktok-owner-bytedance-sets-valuation-at-over-330-billion-as-revenue-grows-sources-say-4212987', 'announced employee buyback reference', { relation: 'greaterThan' }),
  ]),
  company('OpenAI', 'US', 'llm', [
    round('2026-11-06', 1250, 'https://www.investing.com/news/stock-market-news/openai-secures-11-billion-funding-at-125-trillion-valuation-bloomberg-news-reports-5009182', 'Reported November financing valuation, first tranche', { corroboratingSource: forge('openai') }),
    round('2023-04-17', 28, forge('openai'), 'Forge historical financing post-money estimate'),
    round('2024-02-16', 80, 'https://www.investing.com/news/stock-market-news/openai-valued-at-80-billion-after-deal-nyt-reports-3306784', 'reported completed employee secondary tender valuation floor', { relation: 'greaterThan' }),
    round('2024-04-10', 87, forge('openai'), 'Forge historical financing post-money estimate'),
    round('2025-03-31', 300, forge('openai'), 'Series A-3 post-money'),
    round('2026-02-27', 840, 'https://apnews.com/article/a0a915c32b85337d799fe2f9525a932a', 'implied post-money: 730 pre-money plus 110 announced capital commitments; conditional funding'),
  ]),
  company('Anthropic', 'US', 'llm', [
    ...[['2023-02-03', 4.02], ['2023-05-23', 4.55], ['2023-10-27', 14.55], ['2024-03-27', 18.4], ['2024-11-22', 41.07]].map(([date, value]) => round(date, value, forge('anthropic'), 'Forge historical financing post-money estimate')),
    round('2026-02-12', 380, 'https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation', 'announced Series G post-money'),
  ], { publicFrom: '2026-11-19', listingSource: 'https://www.anthropic.com/news/anthropic-prices-initial-public-offering' }),
  company('Thinking Machines Lab', 'US', 'llm', [
    round('2026-11-12', 40, forge('thinking-machines-lab'), 'Forge Series A estimated post-money, multiple share classes for the same financing', { relation: 'approximate' }),
  ]),
  company('DeepSeek', 'CN', 'llm', [
    cny('2026-10-31', 600, 'https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482', 'Reuters December report on October round, day unspecified. Excludes proposed IPO price.', { relation: 'greaterThan' }),
  ]),
  company('Inflection AI', 'US', 'llm', [
    round('2023-06-29', 4, 'https://www.forbes.com/sites/alexkonrad/2023/06/29/inflection-ai-raises-1-billion-for-chatbot-pi/'),
  ], { note: 'Old equity price. The 2024 Microsoft licensing/team deal was not a new priced equity round; no claim that the old price remained realizable.' }),
  company('Character.AI', 'US', 'llm', [
    round('2023-03-23', 1, 'https://www.investing.com/news/stock-market-news/ai-chatbot-characterai-with-no-revenue-raises-150-million-led-by-andreessen-horowitz-3037548'),
  ], { activeUntil: '2024-08-02', exitReason: 'Founders and research team joined Google; exclude from independent model-development comparison thereafter, not a legal dissolution.', exitSource: 'https://techcrunch.com/2024/08/02/character-ai-ceo-noam-shazeer-returns-to-google/' }),
  company('Adept', 'US', 'llm', [
    round('2023-03-15', 1, 'https://techcrunch.com/2023/03/15/adept-a-startup-training-ai-to-use-existing-software-and-apis-raises-350m/', 'reported financing valuation floor', { relation: 'atLeast' }),
  ], { activeUntil: '2024-06-28', exitReason: 'Founder/research team transfer to Amazon and shift toward agent products; no longer counted in independent model-development group.', exitSource: 'https://www.adept.ai/blog/adept-update/' }),
  company('xAI', 'US', 'llm', [
    round('2024-05-26', 24, 'https://apnews.com/article/7552a9b6035af9fde660017a7b8ff785', 'Series B: 18 pre-money plus 6 raised'),
    round('2024-12-23', 50, 'https://research.contrary.com/company/xai', 'reported Series C post-money'),
    round('2025-03-28', 113, 'https://apnews.com/article/b245f463076ac9b72c41f92160dc77eb', 'combined equity reference following acquisition of X: 80 xAI plus 33 X; scope expands to include social platform'),
    round('2026-01-06', 230, 'https://www.lemonde.fr/en/economy/article/2026/02/03/spacex-xai-merger-musk-defends-ai-project-in-space-as-analysts-question-viability_6750088_19.html', 'reported January financing valuation floor', { relation: 'greaterThan' }),
  ], { activeUntil: '2026-02-02', exitReason: 'Acquired by SpaceX; no longer separately priced as an independent company.', exitSource: 'https://x.ai/news/xai-joins-spacex' }),
  company('SSI', 'US', 'llm', [
    round('2024-09-04', 5, 'https://www.investing.com/news/stock-market-news/exclusiveopenai-cofounder-sutskevers-new-safetyfocused-ai-startup-ssi-raises-1-billion-3600613'),
  ]),
  company('Poolside', 'US', 'llm', [round('2024-10-02', 3, forge('poolside-ai'))]),
  company('Reflection AI', 'US', 'llm', [
    round('2025-10-10', 8, 'https://www.interfax.ru/business/1051934'),
  ]),
  company('Zhipu', 'CN', 'llm', [
    round('2023-09-20', 1, 'https://www.cls.cn/detail/1468018'),
    round('2024-05-31', 3, 'https://news.pedaily.cn/202408/538219.shtml'),
    cny('2025-12-20', 24.3, 'https://finance.eastmoney.com/a/202512203597208752.html', 'latest pre-IPO valuation reported from prospectus; applied from disclosure date'),
  ], { label: '智谱', publicFrom: '2026-01-08' }),
  company('MiniMax', 'CN', 'llm', [
    round('2024-03-05', 2.5, 'https://siliconangle.com/2024/03/05/report-chinese-ai-startup-minimax-raises-600m-2-5b-valuation-led-alibaba/', 'reported financing valuation floor', { relation: 'greaterThan' }),
    round('2025-07-31', 4, 'https://sacra.com/c/minimax/', 'reported July round; day unspecified, assigned month-end'),
  ], { publicFrom: '2026-01-09' }),
  company('Kimi', 'CN', 'llm', [
    round('2026-10-06', 50, 'https://sg.finance.yahoo.com/news/moonshot-said-eye-early-2027-203443039.html', 'Reported completed round, use disclosure date', { relation: 'approximate' }),
    round('2024-02-21', 2.5, 'https://techcrunch.com/2024/02/21/moonshot-ai-funding-china/?trk=article-ssr-frontend-pulse_little-text-block'),
    round('2026-02-18', 10, 'https://chinabizinsider.com/chinese-ai-startup-kimi-secures-us-700-million-valuation-surpasses-us-10-billion-as-alibaba-and-tencent-double-down/', 'reported completed financing floor', { relation: 'greaterThan' }),
    round('2026-03-15', 18, 'https://www.36kr.com/p/3723888508582534', 'reported completed round; use report date'),
    round('2026-05-07', 20, 'https://techcrunch.com/2026/05/07/chinas-moonshot-ai-raises-2b-at-20b-valuation-as-demand-for-open-source-ai-skyrockets/'),
  ]),
  company('百川智能', 'CN', 'llm', [
    round('2023-10-24', 1, 'https://www.jiemian.com/article/10262748.html', 'reported financing valuation floor', { relation: 'greaterThan' }),
  ]),
  company('01.AI', 'CN', 'llm', [
    round('2023-11-06', 1, 'https://www.businesstimes.com.sg/startups-tech/startups/china-startup-01ai-hits-us1-billion-value-top-ranked-open-source-model', 'reported financing valuation floor', { relation: 'greaterThan' }),
  ], { label: '零一万物' }),
  company('阶跃星辰', 'CN', 'llm', [
    round('2026-05-31', 10, 'https://companies.caixin.com/m/2026-12-03/102511304.html', 'May financing post-money reported retrospectively by Caixin on December 3, day unspecified', { relation: 'approximate' }),
    cny('2025-02-17', 20, 'https://dianzibao.cb.com.cn/images/2025-02/17/23/2590C03B.pdf', 'China Business Journal reported approximate valuation following December financing; stale reference, not verification of 2026 pre-IPO price', { relation: 'approximate' }),
  ]),
  company('Figure', 'US', 'robot', [
    round('2023-05-24', 0.29715, forge('figure-ai'), 'Forge historical financing post-money estimate'),
    round('2024-02-23', 2.6, forge('figure-ai'), 'Series B post-money'),
  ]),
  company('Skild AI', 'US', 'robot', [
    ...[['2023-05-12', 0.0584], ['2024-07-09', 1.5], ['2025-05-15', 4.7]].map(([date, value]) => round(date, value, forge('skild-ai'), 'Forge historical financing post-money estimate')),
  ]),
  company('Physical Intelligence', 'US', 'robot', [
    round('2026-12-16', 20.6, 'https://economictimes.indiatimes.com/tech/artificial-intelligence/physical-intelligence-launches-new-model-after-raising-1-5-billion-in-new-round/articleshow/136809369.cms', 'December round valuation reported by Reuters, outside November series'),
    round('2024-03-12', 0.42499, 'https://forgeglobal.com/physical-intelligence_ipo/', 'Forge seed post-money estimate'),
  ]),
  company('Agility Robotics', 'US', 'robot', [
    ...[['2022-04-22', 0.60693], ['2024-11-14', 0.95724], ['2025-06-25', 2.12]].map(([date, value]) => round(date, value, forge('agility-robotics'), 'Forge historical financing post-money estimate')),
  ], { publicFrom: '2026-11-05', listingSource: 'https://www.sec.gov/Archives/edgar/data/2074973/000121390026116898/ea031120401ex99-2.htm' }),
  company('Apptronik', 'US', 'robot', [
    round('2023-02-28', 0.10167, 'https://forgeglobal.com/insights/how-to-invest-in-apptronik-stock-pre-ipo/', 'Forge February round; day unspecified, assigned month-end'),
    round('2025-03-31', 1.78, 'https://forgeglobal.com/insights/how-to-invest-in-apptronik-stock-pre-ipo/', 'Forge March Series A post-money estimate; assigned month-end'),
  ]),
  company('FieldAI', 'US', 'robot', [
    round('2025-08-25', 2, 'https://www.benzinga.com/news/topics/25/08/47311441/bill-gates-and-jeff-bezos-bet-on-robots-fieldai-hits-2-billion-valuation-after-405-million-raise-backed-by-nvidia'),
  ]),
  company('宇树', 'CN', 'robot', [
    cny('2024-09-30', 3.785, 'https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf', 'prospectus historical post-money; September day unspecified'),
    cny('2025-06-30', 12.7, 'https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf', 'June capital increase: 12 pre-money plus 0.7 primary equity'),
  ], { publicFrom: '2026-08-19' }),
  company('智元', 'CN', 'robot', [
    cny('2026-10-31', 50, 'https://m.21jingji.com/article/20261203/herald/91288a26a1a57de7a6bd14bf616c1c73.html', 'October financing reported December 3, assigned month-end', { relation: 'approximate' }),
    cny('2026-12-01', 60, 'https://finance.sina.com.cn/wm/2026-12-01/doc-inkarhhe3064967.shtml', 'Report date, exact closing date unknown, outside November series', { relation: 'greaterThan' }),
    cny('2024-09-09', 7, 'https://www.ithome.com/0/794/565.htm', 'reported September 3 financing post-money; report date', { relation: 'greaterThan' }),
    cny('2025-05-31', 15, 'https://m.caixin.com/m/2026-07-24/102467796.html', 'reported completed May round; day unspecified'),
  ]),
  company('银河通用', 'CN', 'robot', [
    round('2025-06-23', 1, 'https://companies.caixin.com/m/2025-06-23/102333407.html', 'reported completed financing floor', { relation: 'greaterThan' }),
  ]),
  company('傅利叶', 'CN', 'robot', [
    cny('2025-08-01', 8.3, 'https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=11274242&stockid=300920', 'conservative implied post-money floor: 8 pre-money plus Runyang 0.3 cash; other simultaneous investment may increase total', { relation: 'atLeast', corroboratingSource: 'https://pdf.dfcfw.com/pdf/H2_AN202603301820874284_1.pdf' }),
  ]),
  company('云深处', 'CN', 'robot', [
    cny('2025-12-31', 5.25, 'https://www.jiemian.com/article/14458749.html', 'December financing implied equity value from 13.89 CNY/share and 378 million shares; retrospectively reported'),
  ]),
];

export const publicSupplements = [
  { name: 'Agility Robotics', group: 'US', category: 'robot', source: 'https://stockanalysis.com/stocks/aglt/market-cap/', observations: [
    { month: '2026-11-30', date: '2026-11-30', value: 1.97, basis: 'November month-end market cap after business combination, rounded to USD 0.01 billion' },
  ] },
  { name: 'CXMT', label: '长鑫科技', group: 'CN', category: 'tech', source: 'https://www.chinanews.com/cj/2026/07-31/10669951.shtml', observations: [
    { month: '2026-07-31', date: '2026-07-31', valueCny: 3610, basis: 'reported closing market cap, rounded to 0.01 trillion CNY' },
  ] },
  { name: '宇树', group: 'CN', category: 'robot', source: 'https://finance.sina.com.cn/wm/2026-08-31/doc-iniqfqsq4907058.shtml', observations: [
    { month: '2026-08-31', date: '2026-08-31', valueCny: 228.5, basis: 'reported closing market cap, approximate' },
    ...[['2026-09-30', '2026-09-30', 450.40], ['2026-10-31', '2026-10-30', 647.05], ['2026-11-30', '2026-11-30', 810.90]].map(([month, date, close]) => ({
      month, date, close, shares: 404464340, valueCny: close * 404464340 / 1e9,
      source: 'https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh688836,day,2026-09-01,2026-12-16,100,',
      sharesSource: 'https://static.cninfo.com.cn/finalpage/2026-08-18/1225478658.PDF',
      basis: 'Unadjusted last trading day closing price times 404,464,340 post-IPO shares',
    })),
  ] },
];
