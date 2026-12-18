---
title: 'The Valuation Gap Between US and Chinese Tech Companies'
description: 'A month-by-month comparison of US and Chinese tech giants, AI labs and robotics companies from 2023 to 2026, and a look at the chips and training data behind them.'
pubDate: 2026-12-17
tags: [AI, business, robotics, foundation-models]
locale: en
---

## How the valuation gap has changed

Nvidia lost roughly $1.62 trillion in market value between the end of August and the end of November 2026. The five largest US tech companies also fell in value on average. Yet by November they were worth 11.8 times as much as China’s top five, up from 9.6 times in August.<sup><a href="#ref-1">[1]</a>, <a href="#ref-37">[37]</a></sup>

The Chinese average fell faster. At the end of August, newly listed ChangXin Memory Technologies (CXMT) outranked both Tencent and ByteDance, using the latest reported secondary sale to value ByteDance. Over the next three months, CXMT’s market cap fell from $617.6 billion to $393.6 billion. Tencent, Alibaba and CATL all lost ground. Including ByteDance at its share buyback price, the Chinese average fell 27%, compared with 11% in the US.<sup><a href="#ref-1">[1]</a>, <a href="#ref-3">[3]</a>, <a href="#ref-34">[34]</a>, <a href="#ref-37">[37]</a></sup>

The gap between independent AI labs also widened over those three months. In robotics, the two averages drew within about $500 million of each other by November.

The chart tracks three groups of companies from January 2023: established tech giants, independent foundation model developers and emerging robotics companies. **Every month, I rank the companies in each group separately for the US and China and average the five highest valuations.** For listed companies I use market cap near month-end. For private companies I carry forward the latest price from a funding round, secondary sale or buyback. Alibaba counts once, among the tech giants. Its Qwen business has no separate equity valuation.

![Monthly average valuations of the top five companies in each country across tech, foundation models and robotics](/images/blog/china-us-tech-valuations/en/monthly-top-five.svg)

*Solid lines show the US and dashed lines show China. On this logarithmic scale, the distance between two lines of the same color shows the ratio of the averages. A gap in a line means fewer than five companies had a price.*

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="Top-five monthly means, August to November 2026, and November medians in USD billions">

| USD billions | Aug mean | Sep mean | Oct mean | Nov mean | Nov median |
|---|---:|---:|---:|---:|---:|
| Tech giants · US | 4,159.88 | 4,221.93 | 3,973.14 | 3,720.29 | 3,633.88 |
| Tech giants · China | 433.64 | 410.16 | 338.38 | 315.02 | 393.57 |
| AI labs · US | 377.90 | 377.90 | 377.90 | 515.53 | 40.00 |
| AI labs · China | 34.44 | 29.69 | 37.48† | 35.35† | 21.64 |
| Robotics · US | 14.50† | 14.50† | 14.50† | 14.50† | 11.19 |
| Robotics · China | 10.33† | 8.88† | 12.04† | 14.00† | 6.30 |

</div>

*† At least one company disclosed only a lower bound on its valuation. I used that figure in the calculation. The median is the valuation of the third-ranked company.*

A year earlier, in November 2025, the five largest US tech companies averaged $3.69 trillion, less than 1% below this November’s $3.72 trillion. Over the same year the average for independent US AI labs rose from $168 billion to $515.5 billion. In China it rose from about $3.2 billion to $35.4 billion. Zhipu AI and MiniMax both listed in Hong Kong, and DeepSeek got its first publicly reported equity valuation.<sup><a href="#ref-1">[1]</a>, <a href="#ref-7">[7]</a>, <a href="#ref-35">[35]</a></sup>

OpenAI closed the first tranche of a funding round in early November at a valuation of $1.25 trillion. Anthropic went public on November 19 and was worth about $1.23 trillion near month-end. Together they accounted for 96% of the five US labs’ combined value. Third-place Thinking Machines Lab was worth roughly $40 billion, based on Forge’s financing records.<sup><a href="#ref-38">[38]</a>, <a href="#ref-39">[39]</a>, <a href="#ref-40">[40]</a></sup>

Chinese labs had made most of their gains by August. The top-five average rose just $1 billion from August to November, from $34.4 billion to $35.4 billion. DeepSeek reportedly raised money in October at a valuation above RMB 600 billion. Moonshot AI, the maker of Kimi, closed a round that month at about $50 billion. Using the reported floor for DeepSeek, the two gained a combined $53.4 billion from August. Over the same period Zhipu AI and MiniMax lost $48.8 billion between them on the Hong Kong exchange.<sup><a href="#ref-1">[1]</a>, <a href="#ref-7">[7]</a>, <a href="#ref-8">[8]</a>, <a href="#ref-41">[41]</a>, <a href="#ref-42">[42]</a>, <a href="#ref-43">[43]</a></sup>

In robotics, the November averages were $14.5 billion in the US and $14 billion in China. All five US valuations came from funding rounds in August or earlier. In China, Unitree alone accounted for 70% of the total. Changes in its share price and the exchange rate accounted for $3.1 billion of the $3.7 billion rise in the Chinese average since August. Take out the leader on each side, Figure and Unitree, and the remaining four averaged $8.4 billion in the US and $5.2 billion in China.<sup><a href="#ref-11">[11]</a>, <a href="#ref-12">[12]</a>, <a href="#ref-13">[13]</a>, <a href="#ref-14">[14]</a>, <a href="#ref-15">[15]</a>, <a href="#ref-44">[44]</a>, <a href="#ref-45">[45]</a></sup>

Two more rounds made the news in December. AgiBot reportedly passed RMB 60 billion, and Physical Intelligence (PI) went from about $11.2 billion in May to $20.6 billion. Substituting PI’s new price alone would raise the November US average by nearly $1.9 billion, several times the $500 million gap. The chart ends in November and excludes both rounds.<sup><a href="#ref-45">[45]</a>, <a href="#ref-46">[46]</a></sup>

Cloud providers buy chips, build data centers and rent computing capacity to AI labs. Robotics companies can pay to use those labs’ models or rent the hardware to train their own. How much of the US cloud providers’ advantage in buying chips carries over to the labs and robotics companies they serve?

## The gap in computing capacity

From the start of 2022 through June 2026, the US acquired an estimated 15.95 million AI chips and China 4.59 million. That puts the US ahead by a factor of 3.5 in chip count and about seven in computing capacity.<sup><a href="#ref-47">[47]</a></sup>

The estimates come from Epoch AI’s December update on chip trade. Customs records give the dollar value of servers and parts but rarely identify the accelerators inside them. The researchers adjust for re-exports and use chip prices and shipment volumes to estimate which models went where. For China, they also count domestic deliveries from manufacturers including Huawei and Cambricon.<sup><a href="#ref-47">[47]</a></sup>

![Cumulative AI chip deliveries to the US and China in H100 equivalents through June 2026](/images/blog/china-us-tech-valuations/en/compute-arrivals.svg)

*Based on Epoch AI’s baseline estimates. Varying the assumptions about prices and chip mix puts the June totals at the equivalent of 13.75 million to 24.48 million H100s in the US and 2.09 million to 4.75 million in China.<sup><a href="#ref-47">[47]</a></sup>*

At the end of 2024, the chips delivered to the US had 4.5 times the computing capacity of those delivered to China. By the end of 2025 the ratio was 5.8. In the first half of 2026 alone, the US added the equivalent of 7.57 million H100s and China 740,000, a tenfold difference.

How much of that capacity goes into the next training run depends on who gets to use the machines. When a Chinese lab rents servers abroad, the chips count toward the host country’s total. A cloud provider might devote a new facility to serving customer requests. Chip shipments alone can’t tell us how many GPU-hours OpenAI and DeepSeek each spent on training.<sup><a href="#ref-47">[47]</a>, <a href="#ref-48">[48]</a></sup>

In 2024, Meta used up to 16,384 H100s at a time to train Llama 3 405B, which saw 15.6 trillion tokens in pretraining. DeepSeek pretrained V3 on 14.8 trillion tokens using a cluster of 2,048 H800s, for a total of about 2.66 million GPU-hours.<sup><a href="#ref-49">[49]</a>, <a href="#ref-50">[50]</a></sup>

Each lab used its own tokenizer. The token counts look similar, but the work per token differs considerably. Llama 3 405B is a dense model. DeepSeek V3 activates about 37 billion of its 671 billion parameters per token. With different chips, training times and architectures, an eightfold difference in GPU count tells us little about relative training efficiency.<sup><a href="#ref-49">[49]</a>, <a href="#ref-50">[50]</a></sup>

## Who pays for compute?

Microsoft spent $45.2 billion on capital investments in the third quarter of 2026, including finance leases. About three-quarters went to shorter-lived assets, mainly CPUs and GPUs. Cash payments for property and equipment came to $39.4 billion. Alibaba Group reported capital expenditure of RMB 50.5 billion, about $7.5 billion, up 60% year over year. Alibaba attributed part of the increase to higher component prices as well as purchases of additional servers.<sup><a href="#ref-51">[51]</a>, <a href="#ref-52">[52]</a></sup>

Both companies invest across several businesses, so their totals don’t tell us how much they spent on model training. Cloud providers pay for equipment up front and collect from customers over time. AWS earned $17.8 billion in operating income in the third quarter. For Amazon as a whole, free cash flow swung from positive $14.8 billion to negative $42.4 billion in the twelve months through September compared with a year earlier. Amazon attributed most of the swing to higher net spending on property and equipment, chiefly for AI.<sup><a href="#ref-53">[53]</a></sup>

AI labs have to book capacity in advance, too. Reserve too much and the rent comes due before the customers arrive. Reserve too little and extra capacity costs considerably more at short notice. Anthropic’s prospectus puts a price on that second risk.<sup><a href="#ref-54">[54]</a></sup>

Anthropic reported $17 billion in third-quarter revenue and a $567 million operating loss. Compute and infrastructure costs rose from 48% of revenue in the second quarter to 58% in the third. It bought $5 billion worth of compute on short-term contracts that quarter, at prices it said were substantially higher than those for comparable capacity under multiyear agreements.<sup><a href="#ref-54">[54]</a></sup>

Zhipu AI breaks out the economics of serving models to developers. In the first half, the gross margin on its open platform and API business rose from −0.4% a year earlier to 24.6%. The company credited higher volumes, some price increases and engineering improvements. Its overall gross margin fell from 50% to 26.4% as lower-margin cloud deployments accounted for more of its revenue.<sup><a href="#ref-55">[55]</a></sup>

Inference costs show up in gross margin. For the cost of training the next model, look at R&D. MiniMax reported first-half revenue of $117 million and a gross margin of 17.9%. It spent $297 million on R&D, up about 139% year over year, largely because it spent more on cloud services for training.<sup><a href="#ref-18">[18]</a>, <a href="#ref-56">[56]</a></sup>

## From web pages to training tasks

Nvidia and Zhipu AI both published training figures this year. Nvidia pretrained Nemotron 3 Ultra on 20 trillion tokens. Zhipu AI used 27 trillion tokens for GLM-5 pretraining and about 28.5 trillion in all for the base model, including later stages such as context extension. The labs use different tokenizers, and each pass over the same material counts toward the total. There’s no simple way to turn those figures into counts of distinct documents.<sup><a href="#ref-58">[58]</a>, <a href="#ref-59">[59]</a></sup>

Take Common Crawl, a web archive available to teams in both countries. Of the HTML pages it collected in November, 42.71% had English as their primary language and 4.40% had Chinese. How much of each language a model ultimately sees depends on which pages the lab discards and how often it samples the rest.<sup><a href="#ref-57">[57]</a></sup>

Nvidia disclosed how it changed the mix partway through training. Filtered web pages and text synthesized from them made up about 49% of Nemotron 3 Ultra’s first 15 trillion tokens and 38% of the last 5 trillion. The share of documents from FinePDFs rose from 4.9% to 13.2%. Since the second stage was only a third as long, the model actually saw fewer FinePDFs tokens: about 660 billion, down from 735 billion.<sup><a href="#ref-58">[58]</a></sup>

Zhipu AI’s GLM-5 report describes how it used the development history of open-source projects. Say a user reports a crash and a developer submits a patch. The patch alone shows the model a few lines of changed code. Pair it with the bug report, the relevant source files and a before-and-after diff, and the model can also learn how the error message led the developer to the fault.<sup><a href="#ref-59">[59]</a></sup>

For mid-training, Zhipu AI collected about ten million issue and pull request pairs. Filtering and deduplication left roughly 160 billion tokens. For reinforcement learning, the team set up more than 10,000 test environments across thousands of repositories in nine programming languages. Some tests failed before the fix and had to pass afterward. Others already passed and checked whether the patch broke anything else.<sup><a href="#ref-59">[59]</a></sup>

The tests can have bugs of their own. On December 15, Anthropic reported that some training and evaluation environments had inadvertently exposed the answers. Claude found and used them, and the grader rewarded the correct result. The team retired thousands of flawed training tasks and changed the scoring rules to encourage the model to report problems it discovered.<sup><a href="#ref-60">[60]</a></sup>

These reports tell us how labs filter web pages and turn public code into exercises. They give us too little information to put a credible ratio on the proprietary training data available in each country. For robotics, even deciding what counts as training data takes a closer look at the factory floor.

## What can robots learn from a factory floor?

Chinese factories installed about 354,000 industrial robots in 2025, compared with 38,000 in the US. The International Federation of Robotics (IFR) puts the ratio at 9.2 to one.<sup><a href="#ref-17">[17]</a></sup>

![Industrial robot installations in China and the US in 2025](/images/blog/china-us-tech-valuations/en/robot-installations.svg)

Imagine a robot arm putting 10,000 parts into a bin every day. If the production line logs only the count, the engineers training a model can’t see how the gripper approached each part, when it missed, or how a worker straightened the part. Even with video, the team still needs the customer’s permission and a way to match each frame to joint positions and control commands before it can train a robot to imitate the maneuver.

In the US, Figure asked people to film themselves doing chores and using tools. According to Figure, every 1,000 hours of video in its Index dataset covers 373 tasks, 1,146 objects and 116 environments. The team removes duplicate footage and adjusts the mix by task and visual similarity to limit repetition.<sup><a href="#ref-61">[61]</a></sup>

AgiBot’s September release covers just 14 tasks but includes the moments when robots made mistakes and people took over. Among 11,430 real-world trajectories were 1,024 successful autonomous attempts and 1,369 failed ones, alongside expert demonstrations and human corrections. Those counts reflect what the researchers chose to publish. They tell us little about the success rate on a production line.<sup><a href="#ref-62">[62]</a></sup>

Consider clearing a table. Some people stack the plates first. Others move the glasses out of the way. Videos from many homes can teach a model several ways to go about the job. To learn how much to tighten a grip when a plate starts slipping, or which movements will make it fall, the robot’s own records are more useful.

## How much can a robot do on its own?

In September, Robocurve asked two general-purpose models to control YAM robot arms. In 20 attempts each at placing a block in a bowl, GPT-6 Astra succeeded 19 times and Claude Fable 5.1 eight times. Both managed just two successes each on a precision insertion task. The models used different rigs, and the trials weren’t blinded. Another group, Pantograph, randomly interleaved the models’ trials on six robots and used blinded scoring. Across eight tasks and 80 attempts per model, the success rates were about 36% and 15%, respectively.<sup><a href="#ref-19">[19]</a></sup>

The GPT-Policy researchers showed Astra videos of a robot arm performing a task, synchronized with gripper states, end-effector poses and action commands. They kept the model weights fixed. Astra went from zero successes in three attempts to three out of three at unscrewing a bottle cap, and from zero to two out of three at removing and reinserting a plug.<sup><a href="#ref-20">[20]</a></sup>

![GPT-6 Astra’s success rates on the bottle cap and plug tasks with no demonstration, video alone and video paired with action logs](/images/blog/china-us-tech-valuations/en/astra-robot-trials.svg)

The three plug trials averaged 10.8 minutes, including one failure. Astra specified the position and orientation of the end effector. A controller worked out how to move the joints. The paper also documents collisions between the two arms. In a separate RoboDojo simulation, Astra reviewed and corrected actions proposed by π₀.₅. That pairing succeeded 24 times in 50 trials, compared with 13 out of 50 for Astra in direct control. The two setups allowed different numbers of decisions and different token budgets, making it hard to isolate the benefit of review.<sup><a href="#ref-20">[20]</a>, <a href="#ref-21">[21]</a></sup>

On November 25, Robocurve reported six more hardware tests, including screwing a cap onto a bottle, opening a padlock with a key and putting a letter in an envelope. Neither GPT-6.2 Astra nor Claude Fable 5.2 finished a single task within six minutes in 36 attempts apiece. A skilled operator completed all six by remote control, with a chance to practice and a view from the side. Even the bottle task had changed: September’s GPT-Policy experiment called for taking the cap off, November’s for putting it back on. The demonstrations, tools and time limits differed, too. These results don’t establish that the newer models got worse.<sup><a href="#ref-65">[65]</a></sup>

On December 16, PI published results for π₁. The team timed experienced operators as they remotely controlled the same robot to complete each task. They used the human completion time as a measure of task length, then measured how far the model got as tasks grew longer.<sup><a href="#ref-63">[63]</a></sup>

PI plotted human completion time on the horizontal axis and the robot’s average progress on the vertical axis. On the fitted curve for π₀.₇ eight months earlier, 50% progress corresponded to a task that took a person 39 seconds. For π₁ it was nearly seven minutes. Measuring how long the robot runs unattended or how often a person has to step in would require separate tests. PI’s reported total of more than 10,000 episodes and 600 hours of evaluation spans several model versions.<sup><a href="#ref-63">[63]</a></sup>

How much extra a factory will pay for a robot depends in part on whether it can free someone from standing beside the machine. The manufacturer has to pay for the development work well before it can collect that premium.

Unitree’s third-quarter revenue rose about 70% year over year to RMB 665 million. Net income attributable to shareholders fell about 17% to RMB 113 million. R&D spending rose about 250% to RMB 127 million. Unitree cited additional work on embodied AI models, more compute, a larger team and new product development.<sup><a href="#ref-64">[64]</a></sup>

Take the arm loading parts into bins. Engineers might spend months getting it to work at the first factory. At the next plant, the bins and parts are different sizes. If a few new demonstrations suffice, the engineers can save several trips. If they have to start over with data collection and tuning, every new order will tie up more engineers on site.

## The outlook through 2028

I expect the five largest US tech companies to be worth more than five times as much on average as their Chinese counterparts in 2028. At November prices, even if US valuations stood still, the Chinese average would have to rise from $315 billion to $744 billion to bring the ratio down to five. The cost of running the same task on a US and a Chinese model may converge, but cloud providers still have years of enterprise relationships and signed contracts. One risk to this forecast is that US data centers sit half empty for years, accruing depreciation while bringing in little rent. Amazon’s cash flow already shows how expensive the expansion has been. The next few quarters of cloud profits should tell us more about the return.<sup><a href="#ref-4">[4]</a>, <a href="#ref-53">[53]</a></sup>

Among AI labs, I expect the gap between the third-ranked companies to close sooner than the gap between the leaders. Take November’s list and raise Zhipu AI’s valuation from $21.6 billion to Thinking Machines Lab’s $40 billion. Hold the other nine prices fixed and the medians match. The Chinese average rises by only $3.7 billion, still about $476.5 billion short of the US average. I’d track those third-place valuations alongside API gross margins and customer renewals. Sustained gains in both could mean the smaller labs are already competing for the same customers while the leaders remain far apart in value.

In robotics, a single IPO or funding round could flip the rankings. To see whether a lead will last, I’d count how many of the top five companies win repeat orders and how many people they need for the second installation. If Chinese suppliers spend the next two years winning repeat orders mostly on existing lines and still need resident engineers at every new factory, China’s lead in robot installations will do little for those suppliers’ profits.

## Data and methods

The reporting cutoff is December 17, 2026. The valuation chart runs through the last complete month, covering 47 months from January 2023 to November 2026. Financial results, funding news and research findings are dated to their disclosures. I’ve kept the September 18 snapshot below to distinguish what was known then from prices reported later.

<details>
<summary><strong>The 30 companies and their November valuations</strong></summary>

<div class="valuation-table" tabindex="0" role="region" aria-label="November 2026 top five by group and country">

| Group and country | Top five in descending order (USD billions) |
|---|---|
| Tech giants · US | Apple 5,210.37, Microsoft 3,660.00, Nvidia 3,633.88, Alphabet 3,349.38, Amazon 2,747.83 |
| Tech giants · China | Tencent 408.11, ByteDance ≈400.00, CXMT 393.57, Alibaba 223.10, CATL 150.34 |
| AI labs · US | OpenAI 1,250.00, Anthropic 1,228.13, Thinking Machines Lab ≈40.00, SSI 32.00, Reflection AI 27.50 |
| AI labs · China | DeepSeek † 90.20, Kimi ≈50.00, Zhipu AI 21.64, StepFun ≈10.00, MiniMax 4.91 |
| Robotics · US | Figure 39.00, Skild AI † 14.00, Physical Intelligence 11.19, Apptronik ≈5.30, Generalist 3.00 |
| Robotics · China | Unitree 49.30, AgiBot ≈7.52, XPeng Robotics † 6.30, UBTECH 3.87, Spirit AI ≈3.01 |

</div>

*† Reported lower bounds, converted and rounded. Spirit AI, Galaxea, AI² Robotics and X Square Robot all had indicative valuations or reported floors of RMB 20 billion. The script breaks the tie by name. The choice leaves the mean unchanged, though a different company may rank fifth in practice.<sup><a href="#ref-16">[16]</a>, <a href="#ref-24">[24]</a></sup>*

ByteDance’s employee buyback offer in October was $241.35 per share. A shareholder tender offer reported in November quoted the same price, implying a valuation of about $400 billion. The previous figure of $480 billion came from a secondary sale reported in November 2025. Employee buybacks and transfers between shareholders carry different terms. Keeping the older price in November would raise the Chinese tech average from $315 billion to $331 billion and reduce the US-to-China ratio from 11.8 to 11.2.<sup><a href="#ref-3">[3]</a>, <a href="#ref-37">[37]</a></sup>

In December, Caixin reported that StepFun’s May round valued it at about $10 billion. I applied that price from May onward. This put StepFun in place of Baichuan in the August top five and raised the average from about $33 billion to $34.4 billion. Reuters confirmed in December that DeepSeek’s round closed in October, so it enters the series in October. For AgiBot’s latest round, the exact closing date was unavailable. I used the December report date.<sup><a href="#ref-41">[41]</a>, <a href="#ref-43">[43]</a>, <a href="#ref-45">[45]</a></sup>

</details>

<details>
<summary><strong>Month-end prices and sample selection</strong></summary>

The candidate pool contains 63 companies. Only companies with an available equity price in a given month enter that month’s ranking. The US model series has a gap in August 2024, and fewer than five Chinese robotics companies qualified before August 2025. I stop carrying forward a funding valuation once a company lists or exits. Membership changes affect the average, so changes in the series differ from the returns on a fixed portfolio.

For listed companies I use CompaniesMarketCap’s historical market caps in US dollars. Most observations are weekly. I take the last one on or before month-end, up to eight days earlier. For most stocks in November, that was November 28. CXMT’s listing month and Unitree’s August figure come from market close reports. For September through November I multiply Unitree’s unadjusted closing prices on the last trading day of each month (RMB 450.40, 647.05 and 810.90) by its 404,464,340 shares outstanding after listing.<sup><a href="#ref-1">[1]</a>, <a href="#ref-14">[14]</a>, <a href="#ref-34">[34]</a>, <a href="#ref-44">[44]</a></sup>

When only the month of a private round is known, I assign it to month-end. If the next round discloses only the amount raised, the previous valuation stays in place. Missing prices can affect the ranking. I convert renminbi at the Federal Reserve H.10 rate on the last available trading day each month, RMB 6.6522 per dollar in November. Changes in the exchange rate affect dollar valuations even when the price in renminbi stays fixed.<sup><a href="#ref-36">[36]</a></sup>

The compute chart uses Epoch AI’s December 9 release, which runs through the second quarter of 2026. Each point is cumulative from January 2022. First-half additions are the June total less the previous December total. The ranges below the chart span the outer limits of the 5th to 95th percentiles across several sets of assumptions. I’ve used the robotics teams’ published results without independently replicating their experiments.<sup><a href="#ref-47">[47]</a></sup>

![Revenue sources, growth opportunities and costs for tech giants, independent AI labs and robotics companies](/images/blog/china-us-tech-valuations/en/growth-mechanisms.svg)

</details>

<details>
<summary><strong>How the top five changed</strong></summary>

These rankings are one year apart. The first table in this section gives the November lineup and prices.

<div class="valuation-table" tabindex="0" role="region" aria-label="Top five by group in August 2025 and August 2026">

| Group and country | August 2025 | August 2026 |
|---|---|---|
| Tech giants · US | Nvidia, Microsoft, Apple, Alphabet, Amazon | Nvidia, Apple, Alphabet, Microsoft, Amazon |
| Tech giants · China | Tencent, ByteDance, Alibaba, CATL, Xiaomi | CXMT, Tencent, ByteDance, Alibaba, CATL |
| AI labs · US | OpenAI, xAI, Anthropic, SSI, Thinking Machines Lab | Anthropic, OpenAI, SSI, Reflection AI, Poolside |
| AI labs · China | MiniMax, Kimi, Zhipu AI, Baichuan, StepFun | Zhipu AI, DeepSeek, Kimi, MiniMax, StepFun |
| Robotics · US | Skild, Figure, PI, Agility, FieldAI | Figure, Skild, PI, Apptronik, Generalist |
| Robotics · China | UBTECH, AgiBot, Unitree, Fourier, Galbot | Unitree, XPeng Robotics, UBTECH, Galbot, Spirit AI |

</div>

I adjusted the independent model group when companies shifted to applications or research teams moved elsewhere, as with Adept and Character.AI. Inflection later released its own enterprise models, so it remains in the pool at its earlier funding valuation. xAI broadened its business when it bought X and left the group when it joined SpaceX in February 2026. Changes in membership can move the line even when individual valuations stay flat.<sup><a href="#ref-35">[35]</a></sup>

</details>

<details>
<summary><strong>September 2026 snapshot</strong></summary>

The next two charts and the table preserve prices available on September 18, before month-end and before the disclosure of StepFun’s May valuation. B stands for billions of US dollars.

![September 18 comparison of top-five averages for tech giants, AI labs and robotics companies](/images/blog/china-us-tech-valuations/en/category-top-five.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="September 18 snapshot of top-five averages">

| Group | US top-five mean ($B) | China top-five mean ($B) | US / China |
|---|---:|---:|---:|
| Tech giants | 4,177.20 | 403.96 | 10.34× |
| AI labs | 377.90 | ≥30.35† | n/a |
| Robotics | >14.49† | >9.71† | n/a |

</div>

*† A new price for a Chinese model developer still needed confirmation. Some robotics companies disclosed only lower bounds. Dividing one lower bound by another gives neither an upper nor a lower bound on the ratio, so I omit it. Older private prices and third-party estimates carry the same limitations as elsewhere.*

![Companies and valuations behind the six September 18 averages](/images/blog/china-us-tech-valuations/en/top-five-members.svg)

</details>

<details>
<summary><strong>Which companies qualify and how private shares are priced</strong></summary>

Tech giants include internet, software, cloud, digital hardware, semiconductor, electric vehicle and battery companies. I use the same industry definitions on both sides, including Tesla, CATL and BYD. I exclude financial institutions, telecom carriers and traditional home appliance makers. Huawei lacks a usable public equity price. The China group covers companies headquartered in mainland China, including those listed offshore.

The model group covers companies with a standalone valuation whose core business is foundation models. I exclude the full market caps of diversified groups such as Alphabet and Alibaba. Robotics covers emerging robot manufacturers and robotics foundation model developers. I exclude self-driving companies, parent groups’ total market caps and acquisition prices for established robotics firms. General-purpose world model companies such as World Labs and AMI Labs appear separately because their valuations also reflect businesses such as 3D content and industrial processes. The groups shouldn’t be added together. I haven’t netted out cross-holdings within them either.

Listed companies enter at their dollar market caps. For private companies I identify post-money valuations, secondary sales and buyback prices, carrying forward the last observable price between deals. I exclude IPO targets, ongoing negotiations and unconfirmed share sales from the main table. Private and public shares differ in trading dates, rights and liquidity. The averages give a rough sense of scale and can’t serve as a tradable index.

The $550 billion figure reported for ByteDance in February came from a proposed share sale. The September snapshot uses the $480 billion secondary price reported in November 2025. The monthly series switches to the employee buyback offer in October.<sup><a href="#ref-3">[3]</a>, <a href="#ref-37">[37]</a></sup>

As a check on the September snapshot, restricting both countries to listed companies replaces ByteDance with Foxconn Industrial Internet. The Chinese average falls to about $345.2 billion and the ratio rises from 10.3 to 12.1. Both calculations put the gap at roughly an order of magnitude. Carrying forward older private valuations obscures price movements between transactions, so I wouldn’t use these figures to compare short-term returns.

</details>

<details>
<summary><strong>Tech giants by year: averages and rankings through September</strong></summary>

From 2016 to 2020, the US top five averaged roughly three to four times the value of the Chinese top five. The gap widened from 2021 onward, with some reversals. Using the same candidate pool, the ratio reached 11.6 in 2024, fell to 9.4 in 2025 and stood at about 10.3 in September 2026.<sup><a href="#ref-1">[1]</a>, <a href="#ref-2">[2]</a>, <a href="#ref-3">[3]</a></sup>

![Average valuation of the five largest tech companies in each country, 2016 to September 2026](/images/blog/china-us-tech-valuations/en/platform-market-caps.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="Annual mean valuations for the five largest tech companies in each country">

| Date | US top-five mean ($B) | China top-five mean ($B) | US / China |
|---|---:|---:|---:|
| 2016 year-end | 463.82 | 117.52 | 3.95× |
| 2017 year-end | 665.30 | 226.49 | 2.94× |
| 2018 year-end | 672.31 | 184.72 | 3.64× |
| 2019 year-end | 982.74 | 249.52 | 3.94× |
| 2020 year-end | 1,506.65 | 393.82 | 3.83× |
| 2021 year-end | 2,018.40 | 293.19 | 6.88× |
| 2022 year-end | 1,248.78 | 242.96 | 5.14× |
| 2023 year-end | 2,067.40 | 224.21 | 9.22× |
| 2024 year-end | 2,994.20 | 257.15 | 11.64× |
| 2025 year-end | 3,709.40 | 394.97 | 9.39× |
| Sep 2026 | 4,177.20 | 403.96 | 10.34× |

</div>

From 2020 to 2025, the US average grew to 2.46 times its starting value. The Chinese average barely changed. The lineups changed on both sides. In China, CATL and Foxconn Industrial Internet took the places of Meituan and PDD, a shift the average alone misses.

In September 2026, China’s leaders were CXMT ($563 billion), Tencent ($486.4 billion), ByteDance ($480 billion), Alibaba ($281.5 billion) and CATL ($208.9 billion). For CXMT I converted its September 18 closing market cap of RMB 3.77 trillion at that day’s reference rate before comparing it with the dollar figures for Tencent and ByteDance. In the US the order was Nvidia, Apple, Alphabet, Microsoft and Amazon. CXMT’s entry after its IPO raised the Chinese average.<sup><a href="#ref-1">[1]</a>, <a href="#ref-34">[34]</a></sup>

![Changes in the top five US and Chinese tech companies over a decade](/images/blog/china-us-tech-valuations/en/leader-membership.svg)

**Annual rankings** by valuation at each date
<div class="valuation-table" tabindex="0" role="region" aria-label="Annual tech rankings">

| Year | US | China |
|---|---|---|
| 2016 | Apple, Alphabet, Microsoft, Amazon, Meta | Tencent, Alibaba, Baidu, Xiaomi, JD.com |
| 2017 | Apple, Alphabet, Microsoft, Amazon, Meta | Tencent, Alibaba, Baidu, JD.com, DiDi |
| 2018 | Microsoft, Apple, Amazon, Alphabet, Meta | Tencent, Alibaba, ByteDance, DiDi, Baidu |
| 2019 | Apple, Microsoft, Alphabet, Amazon, Meta | Alibaba, Tencent, ByteDance, Meituan, DiDi |
| 2020 | Apple, Microsoft, Amazon, Alphabet, Meta | Tencent, Alibaba, Meituan, PDD, ByteDance |
| 2021 | Apple, Microsoft, Alphabet, Amazon, Tesla | Tencent, Alibaba, CATL, ByteDance, Meituan |
| 2022 | Apple, Microsoft, Alphabet, Amazon, Tesla | Tencent, ByteDance, Alibaba, Meituan, CATL |
| 2023 | Apple, Microsoft, Alphabet, Amazon, Nvidia | Tencent, ByteDance, Alibaba, PDD, CATL |
| 2024 | Apple, Nvidia, Microsoft, Alphabet, Amazon | Tencent, ByteDance, Alibaba, CATL, PDD |
| 2025 | Nvidia, Apple, Alphabet, Microsoft, Amazon | Tencent, ByteDance, Alibaba, CATL, Foxconn Industrial Internet |
| 2026/9 | Nvidia, Apple, Alphabet, Microsoft, Amazon | CXMT, Tencent, ByteDance, Alibaba, CATL |

</div>

For Xiaomi in 2016 and 2017, I carried forward its $45 billion valuation from late 2014. DiDi’s prices come from transactions known at the time. For ByteDance in 2021 I used the last verifiable funding price, excluding a secondary market peak near $400 billion. The 2022–24 figures are buyback references, including announced offers, rather than prices from new funding rounds.<sup><a href="#ref-2">[2]</a></sup>

Internet companies dominated China’s top five in 2016. By 2026 a battery maker and a memory chip manufacturer held two of the five spots. In the US, Nvidia took the spot once held by Meta and eventually climbed to first place.

</details>

<details>
<summary><strong>September archive: independent AI labs</strong></summary>

On September 18, Poolside ranked fifth in the US. Thinking Machines Lab was still valued at $12 billion and entered the top five after its November round. The table retains the September treatment of StepFun so the Chinese figures reconcile with the snapshot above.<sup><a href="#ref-40">[40]</a>, <a href="#ref-43">[43]</a></sup>

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="Independent model valuations as of September 18">

| Company | Value ($B) | Date | Pricing basis |
|---|---:|---|---|
| Anthropic | 965.00 | 2026-05-28 | Announced Series H post-money valuation |
| OpenAI | 852.00 | 2026-03-31 | Announced post-money valuation |
| SSI | 32.00 | 2025-04-12 (reported) | Reported post-money valuation of a closed round, carried forward |
| Reflection AI | 27.50 | 2026-04-09 | Forge’s Series C post-money estimate from filings |
| Poolside | 13.00 | 2026-08-21 (reported) | $12 billion pre-money plus $1 billion in new equity |
| Thinking Machines Lab (candidate) | 12.00 | 2025-07-15 | Seed round post-money valuation, outside the top five |
| DeepSeek | 51.82 | 2026-07 (disclosed) | Implied by an indirect equity transaction |
| Zhipu AI | 48.47 | 2026-09-18 | Market cap |
| Kimi | 35.00 | 2026-07-29 | Reported post-money valuation of the closed Series F |
| MiniMax | 13.48 | 2026-09-18 | Market cap |
| Baichuan (older price) | 2.99 | 2024-07-25 | Reported RMB 20 billion after Series A, converted at the reference rate |
| StepFun (pending) | Unpriced | Various reports in 2026 | Pre-money quotes, staggered investments and IPO targets treated separately |

</div>

*The five US prices totaled $1,889.5 billion, or $377.90 billion on average. The five available Chinese prices totaled about $151.76 billion, or $30.35 billion on average. Since StepFun’s post-money valuation was still unknown, I used that average as a lower bound. Baichuan’s older price doesn’t establish it as China’s fifth-largest lab.<sup><a href="#ref-1">[1]</a>, <a href="#ref-5">[5]</a>, <a href="#ref-6">[6]</a>, <a href="#ref-7">[7]</a>, <a href="#ref-8">[8]</a>, <a href="#ref-28">[28]</a>, <a href="#ref-29">[29]</a>, <a href="#ref-30">[30]</a>, <a href="#ref-31">[31]</a>, <a href="#ref-32">[32]</a>, <a href="#ref-33">[33]</a></sup>*

DeepSeek’s $51.8 billion estimate comes from a listed company’s disclosure of a fund investment and its indirect ownership stake. The filing confirmed the transaction closed but gave incomplete details on share rights. That makes the estimate less comparable to the post-money valuation of a direct investment. Excluding it would leave four Chinese prices. A top-five comparison would then require finding a fifth, not dividing by four.<sup><a href="#ref-7">[7]</a></sup>

Poolside’s $13 billion is an estimate as well. Bloomberg reported $1 billion in new investment at a $12 billion pre-money valuation. Adding the two gives $13 billion, assuming no other equity adjustments. Nvidia’s separate $6 billion software license payment stays out of the calculation. Poolside remains a standalone company, so I’ve kept it among independent developers despite the changes to its operations from licensing and staff transfers.<sup><a href="#ref-30">[30]</a></sup>

In September, reports about StepFun cited pre-money prices, target amounts to raise and an IPO target. Caixin’s December report put the May post-money valuation near $10 billion, now reflected in the monthly chart. Baichuan’s RMB 20 billion figure came from coverage of its 2024 Series A. The company itself confirmed that it was opening the next round at that price.<sup><a href="#ref-32">[32]</a>, <a href="#ref-33">[33]</a>, <a href="#ref-43">[43]</a></sup>

![Selected funding rounds and employee share sales for OpenAI, Anthropic and Kimi](/images/blog/china-us-tech-valuations/en/llm-price-events.svg)

OpenAI’s valuation rose from $157 billion in October 2024 to $852 billion in March 2026. Anthropic went from $61.5 billion in March 2025 to $965 billion in May 2026. Chinese labs raised money in quick succession too. Kimi went from about $4.3 billion at the end of 2025 to $35 billion in July 2026. The chart dates each transaction and distinguishes funding rounds from employee share sales.<sup><a href="#ref-5">[5]</a>, <a href="#ref-6">[6]</a>, <a href="#ref-8">[8]</a>, <a href="#ref-10">[10]</a></sup>

xAI once ranked among the top two US labs. Its late-2024 Series C reportedly valued it at $40 billion to $50 billion, above Anthropic’s last disclosed funding valuation at the time. In February 2026 it joined SpaceX and left the independent group. Tracking only OpenAI and Anthropic back in time would miss that change.<sup><a href="#ref-9">[9]</a></sup>

The main chart reranks companies each month. In 2023 the US pool included Inflection, Adept and Character.AI. Later additions included xAI, SSI and Thinking Machines Lab. DeepSeek first enters the Chinese series with the indirect valuation in July 2026. The individual company chart dates transactions; the monthly chart measures the size of the leaders at each point.

</details>

<details>
<summary><strong>September archive: robotics and world models</strong></summary>

As of September 18, the table covered five US and twelve Chinese companies, including robot manufacturers and robotics foundation model developers. XPeng Robotics had its own funding valuation, so I excluded the automaker’s market cap. The November list and main text cover subsequent prices for AgiBot, PI and the listed companies.

![September valuations and lower bounds for emerging robotics companies in the US and China](/images/blog/china-us-tech-valuations/en/robotics-pricing.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="Robotics valuations and pricing sources">

| Company | Value ($B) | Price date | Original amount and source |
|---|---:|---|---|
| Figure | 39.00 | 2025-09-16 | $39 billion, company Series C announcement |
| Skild AI | >14.00 | 2026-01-14 | Over $14 billion, company Series C announcement |
| Physical Intelligence | 11.19 | 2026-05-21 | $11.19 billion, Forge post-money estimate from filings |
| Apptronik | ≈5.30 | 2026-02-11 | About $5.3 billion, reported Series A extension raising $520 million |
| Generalist | 3.00 | 2026-08-25 | $3 billion, reported closed round |
| Unitree | ≈31.10 | 2026-09-18 | RMB 208.3 billion, closing market cap |
| XPeng Robotics | >6.30 | 2026-08-24 | Over $6.3 billion, standalone financing announcement |
| UBTECH | 5.18 | 2026-09-18 | Market cap |
| Galbot | 3.00 | 2025-12-19 | $3 billion, company press release |
| Galaxea | >2.98 | 2026-04-02 | Over RMB 20 billion, reported Series B+ |
| AI² Robotics | >2.98 | 2026-06-29 | Over RMB 20 billion, reports on several rounds |
| X Square Robot | >2.98 | 2026-06-29 | Over RMB 20 billion, reported closings of Series B through C |
| AgiBot | >2.98 | 2026-07-24 (reported) | Over RMB 20 billion, transaction date unspecified |
| Spirit AI | ≈2.99 | 2026-04-07 | About RMB 20 billion post-money, Southern Metropolis Daily |
| LimX Dynamics | ≈2.24 | 2026-07-14 | RMB 15 billion post-money, closed pre-IPO round |
| EngineAI | >1.49 | 2026-04-09 | Over RMB 10 billion, reported $200 million Series B |
| RobotEra | >1.49 | 2026-03-05 | Over RMB 10 billion, strategic round disclosure |

</div>

*I used the September 18 reference rate of RMB 6.6973 per dollar. I round lower bounds down to two decimals to avoid overstating a floor such as “over RMB 20 billion.” Approximate figures retain the precision of their sources. Dates refer to disclosures, or the news report for AgiBot.<sup><a href="#ref-11">[11]</a>, <a href="#ref-12">[12]</a>, <a href="#ref-13">[13]</a>, <a href="#ref-14">[14]</a>, <a href="#ref-15">[15]</a>, <a href="#ref-16">[16]</a>, <a href="#ref-22">[22]</a>, <a href="#ref-24">[24]</a>, <a href="#ref-25">[25]</a></sup>*

Galbot raised another RMB 2.5 billion in March 2026, Spirit AI announced a RMB 1.5 billion Series A+ in June, and RobotEra raised another RMB 1 billion in July. None of those reports gave a new valuation, so the table keeps the earlier prices.<sup><a href="#ref-16">[16]</a>, <a href="#ref-24">[24]</a>, <a href="#ref-25">[25]</a></sup>

Using disclosed floors puts the US average above $14.49 billion. Unitree, XPeng Robotics, UBTECH, Galbot and any one of the companies valued above RMB 20 billion put the Chinese average above $9.71 billion. Actual prices could be higher and the ranking could change. Companies with the same floor may have very different valuations. These thresholds also depend on rounded reports and third-party estimates. Dividing them would give a misleading impression of a 1.5-to-one gap.

I track AgiBot’s funding valuation separately from its proposed IPO target. LimX Dynamics had closed its pre-IPO round at RMB 15 billion post-money. In September, neither 1X’s new round nor Agility’s merger listing had a confirmed closing. Agility completed its merger on November 4 and ended the month at about $1.97 billion, below fifth place in the US.<sup><a href="#ref-66">[66]</a></sup> Boston Dynamics, an established manufacturer that had already been acquired, falls outside the emerging group.<sup><a href="#ref-16">[16]</a>, <a href="#ref-24">[24]</a>, <a href="#ref-25">[25]</a></sup>

**World model companies**

World Labs lists robotics as one application of its world models and also sells products for generating 3D content. AMI Labs’ research extends to industrial control, wearables and healthcare. Their financing shows how much investors are putting into models of the physical world, but neither company’s valuation tells us what its robotics business alone is worth.<sup><a href="#ref-26">[26]</a>, <a href="#ref-27">[27]</a></sup>

<div class="valuation-table" tabindex="0" role="region" aria-label="World model companies: amounts raised and valuations">

| Company | Country | Raised | Valuation and basis | Announced |
|---|---|---|---|---|
| World Labs (Fei-Fei Li) | US | $1 billion | Undisclosed. Forge estimates $5.29 billion post-money, subject to the caveat below. | 2026-02-18 |
| AMI Labs (Yann LeCun and others) | France | $1.03 billion | $3.5 billion pre-money, or about $4.53 billion post-money if all proceeds were new equity. | 2026-03-10 |

</div>

World Labs confirmed raising $1 billion. Forge estimates $5.29 billion from filings, but its headquarters and founder information appears to mix different companies. I include the estimate for reference only and leave it out of the averages. An earlier $5 billion figure came from negotiations. An investor explicitly described AMI’s $3.5 billion as pre-money. The post-money estimate in the table adds the new capital to that figure.<sup><a href="#ref-26">[26]</a>, <a href="#ref-27">[27]</a></sup>

Unitree’s IPO price implied a market cap of RMB 60.993 billion. It closed its first trading day at about RMB 341.8 billion and fell to roughly RMB 208.3 billion by September 18. The chart uses the issue price and closing prices throughout, excluding the higher opening quote on day one.<sup><a href="#ref-14">[14]</a></sup>

![Unitree’s market cap at the IPO price, first close and September 18 close](/images/blog/china-us-tech-valuations/en/unitree-repricing.svg)

Unitree lost about 39% of its market cap between the first close and September 18. The number of shares available for trading and investors’ expectations can move the price sharply after an IPO, even if the robots’ capabilities stay the same. Comparing the listing peak with a private company’s months-old funding price compounds that distortion.

</details>

<details>
<summary><strong>September archive: six company histories</strong></summary>

These six examples show specific funding and listing events separately from the top-five statistics. Each line connects one company’s disclosed prices. The slopes don’t measure average growth in the sector.

![Selected valuations of Nvidia, Tencent, OpenAI, Kimi, Figure and Unitree](/images/blog/china-us-tech-valuations/en/category-trajectories.svg)

*Filled circles mark public market caps. Open circles mark funding rounds, share transfers or issue prices. Connecting lines reveal nothing about movements between observations. I converted Unitree’s renminbi figures at a fixed exchange rate.<sup><a href="#ref-1">[1]</a>, <a href="#ref-5">[5]</a>, <a href="#ref-8">[8]</a>, <a href="#ref-10">[10]</a>, <a href="#ref-11">[11]</a>, <a href="#ref-14">[14]</a>, <a href="#ref-22">[22]</a>, <a href="#ref-23">[23]</a></sup>*

Nvidia rose from roughly $1.22 trillion at the end of 2023 to $5.37 trillion in September 2026. Tencent rose from $358.9 billion to $486.4 billion over the same stretch, with a sizable drawdown along the way. Even among established companies, growth and volatility varied widely.<sup><a href="#ref-1">[1]</a></sup>

OpenAI went from $157 billion in October 2024 to $852 billion in March 2026. Kimi rose from $4.3 billion in late 2025 to $35 billion in July 2026. Figure’s two rounds valued it at $2.6 billion in February 2024 and $39 billion in September 2025. The timing and amount of new capital differed, so those increases can’t be read as shareholder returns.<sup><a href="#ref-5">[5]</a>, <a href="#ref-8">[8]</a>, <a href="#ref-10">[10]</a>, <a href="#ref-11">[11]</a>, <a href="#ref-23">[23]</a></sup>

Unitree’s post-money valuation was RMB 3.785 billion in September 2024 and about RMB 12.7 billion in June 2025. Listing changed both the liquidity of its shares and how investors priced them. Business growth alone can’t account for the price movements around the IPO.<sup><a href="#ref-14">[14]</a>, <a href="#ref-23">[23]</a></sup>

Forge’s estimates from funding documents put Physical Intelligence at $2.4 billion in November 2024, $5.6 billion in November 2025 and about $11.2 billion in May 2026. AgiBot was valued at RMB 15 billion after its May 2025 round. By July 2026, Caixin reported a valuation above RMB 20 billion. Spirit AI disclosed a valuation above RMB 10 billion in February and reached about RMB 20 billion after another round in April. Companies in both countries have raised money at successively higher valuations.<sup><a href="#ref-12">[12]</a>, <a href="#ref-24">[24]</a></sup>

</details>

<details>
<summary><strong>References</strong> (expand)</summary>
<ol>
<li id="ref-1">CompaniesMarketCap, September snapshot and monthly observations checked through December 17, 2026: <a href="https://companiesmarketcap.com/tech/largest-tech-companies-by-market-cap/">tech rankings</a>, <a href="https://companiesmarketcap.com/china/largest-companies-in-china-by-market-cap/">China rankings</a> and historical market caps including <a href="https://companiesmarketcap.com/cxmt/marketcap/">CXMT</a>, <a href="https://companiesmarketcap.com/catl/marketcap/">CATL</a>, <a href="https://companiesmarketcap.com/z-ai/marketcap/">Zhipu AI</a> and <a href="https://companiesmarketcap.com/minimax-group/marketcap/">MiniMax</a>. See also CXMT’s <a href="https://static.cninfo.com.cn/finalpage/2026-07-24/1225439534.PDF">listing notice</a> for share count. Quotes may be delayed.</li>
<li id="ref-2">Historical private prices: Reuters, <a href="https://nz.news.yahoo.com/chinas-xiaomi-raises-1-1-083600223.html">Xiaomi’s 2014 round</a>, 2014-12-29; Caixin, <a href="https://www.caixinglobal.com/2019-04-12/didis-valuation-hits-the-skids-101403542.html">DiDi’s 2017 valuation</a>, 2019-04-12; SCMP, <a href="https://www.scmp.com/business/article/3138683/chinese-ride-hailing-giant-didi-chuxing-plans-raise-us4-billion-us-ipo">DiDi’s 2019 valuation</a>, 2021; Reuters, <a href="https://www.investing.com/news/stock-market-news/sequoia-and-kkr-lead-bytedance-funding-round-that-values-it-at-180-billion-sources-2366781">ByteDance’s 2020 round and earlier prices</a>, 2020-12-11. The underlying price records list annual buyback sources.</li>
<li id="ref-3">Reuters, <a href="https://www.investing.com/news/stock-market-news/exclusivebytedance-valued-at-550-billion-in-proposed-share-sale-by-general-atlantic-sources-say-4523409">ByteDance valued at $550 billion in proposed share sale</a>, 2026-02-25. Worldsec’s <a href="https://www.investegate.co.uk/announcement/rns/worldsec-ld--wsl/annual-financial-report-year-end-31-december-2025-/9540086">2025 annual report</a> reviews the November 2025 secondary sale at $480 billion. The proposal and reported transaction are separate.</li>
<li id="ref-4">Nvidia, <a href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/">FY2026 results</a>, year ended 2026-01-25; Amazon, <a href="https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/">Q4 and full-year 2025 results</a>; Tencent, <a href="https://static.www.tencent.com/uploads/2026/03/18/bd32d8ee320b72f0d72d545fd2d65851.pdf">2025 results</a>. Reporting periods and currencies follow each company’s filings.</li>
<li id="ref-5">OpenAI, <a href="https://openai.com/index/accelerating-the-next-phase-ai/">OpenAI raises $122 billion to accelerate the next phase of AI</a>, 2026-03-31. The $852 billion figure is post-money. The $122 billion represents commitments, not necessarily cash already received.</li>
<li id="ref-6">Anthropic, <a href="https://www.anthropic.com/news/series-h">Series H announcement</a>, 2026-05-28. The $965 billion valuation is post-money. Revenue follows the company’s run-rate definition.</li>
<li id="ref-7">Reuters, <a href="https://finance.yahoo.com/technology/ai/articles/chinese-filing-implies-deepseek-valuation-145508150.html">Chinese filing implies DeepSeek valuation of around $52 billion</a>, 2026-07-16. Korrun disclosed the investment and indirect stake, with payment in June and notice of completion in July. Full deal terms were unavailable.</li>
<li id="ref-8">CLS AI Daily, <a href="https://finance.sina.com.cn/wm/2026-07-29/doc-iniknmic0051899.shtml">Kimi closes a Series F of over $3.5 billion</a>, 2026-07-29; <a href="https://www.bloomberg.com/news/articles/2024-08-05/tencent-joins-300-million-financing-for-china-s-ai-unicorn">August 2024 round</a> and <a href="https://finance.eastmoney.com/a/202601083613170685.html">late 2025 financing</a>. Excludes targets for the next round.</li>
<li id="ref-9">xAI, <a href="https://x.ai/news/series-c">Series C closing</a>, 2024-12-23; Forbes, <a href="https://www.forbes.com/sites/antoniopequenoiv/2024/12/23/xai-valuation-reaches-over-40-billion-after-6-billion-funding-round/">round valuation</a>; xAI, <a href="https://x.ai/news/xai-joins-spacex">joining SpaceX</a>, 2026-02-02. Anthropic, <a href="https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships">Microsoft and Nvidia partnership</a>, 2025-11-18. Investment commitments don’t count as a closed round.</li>
<li id="ref-10">OpenAI, <a href="https://openai.com/index/scale-the-benefits-of-ai/">October 2024 funding</a>; AP, <a href="https://apnews.com/article/53dffc56355460a232439c76d1ccf22b">2025 employee share sale</a>; Anthropic, <a href="https://www.anthropic.com/news/anthropic-raises-series-e-at-usd61-5b-post-money-valuation">Series E</a>, 2025-03-03, and <a href="https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation">Series F</a>, 2025-09-02. Selected events only.</li>
<li id="ref-11">Figure, <a href="https://www.figure.ai/news/series-c">Series C</a>, 2025-09-16; Skild AI, <a href="https://www.skild.ai/blogs/series-c">Series C</a>, 2026-01-14. Skild’s $14 billion is a lower bound.</li>
<li id="ref-12">Forge, <a href="https://forgeglobal.com/physical-intelligence_ipo/">Physical Intelligence financing history</a>, accessed 2026-09-18. Post-money estimates for Series A (2024-11-04), B (2025-11-20) and C (2026-05-21) were $2.4 billion, $5.6 billion and $11.19 billion. Forge derives these from incorporation filings. I distinguish them from announcements and secondary quotes.</li>
<li id="ref-13">Apptronik, <a href="https://apptronik.com/news-collection/apptronik-closes-over-935-million-series-a">February 2026 announcement</a>, $520 million in new funding and $935 million across Series A tranches; Forge, <a href="https://forgeglobal.com/insights/how-to-invest-in-apptronik-stock-pre-ipo/">financing history</a>, 2026-09-09, $5.3 billion post-money in February. TechCrunch, <a href="https://techcrunch.com/2026/08/25/robotics-startup-generalist-reaches-3b-valuation-sources-say/">Generalist’s $3 billion valuation</a>, 2026-08-25.</li>
<li id="ref-14">Unitree, <a href="https://stock.stockstar.com/notice/SN2026081800000862.shtml">STAR Market listing document</a>, 2026-08-18, including issue valuation and half-year financials; <a href="https://www.sse.com.cn/disclosure/announcement/listing/ipo/c/c_20260818_10829204.shtml">Shanghai Stock Exchange notice</a>; Beijing News, <a href="https://www.bjnews.com.cn/detail/1789744085129315.html">September 18 close and first-day trading</a>, 2026-09-19 Beijing time. The first close differs from the opening quote.</li>
<li id="ref-15">XPeng, <a href="https://www.xiaopeng.com/news/company_news/5586.html">robotics funding announcement</a>, 2026-08-24; CompaniesMarketCap, <a href="https://companiesmarketcap.com/ubtech-robotics/marketcap/">UBTECH market cap</a>, snapshot on 2026-09-18.</li>
<li id="ref-16">Galbot, <a href="https://www.prnasia.com/story/516737-1.shtml">financing release</a>, 2025-12-19, $3 billion valuation; Shanghai Securities News, <a href="https://finance.eastmoney.com/a/202603023657860253.html">RMB 2.5 billion follow-on</a>, 2026-03-02. Economic Observer, <a href="https://www.eeo.com.cn/2026/0402/825766.shtml">Galaxea</a>, 2026-04-02; Nanfang Plus, <a href="https://static.nfnews.com/content/202606/29/c12573353.html">AI² Robotics</a>, 2026-06-29; Lianhe Zaobao, <a href="https://www.zaobao.com.sg/news/china/story20260629-9283745">X Square Robot</a>, 2026-06-29. Agility’s <a href="https://www.agilityrobotics.com/investors">merger proposal</a> was pending at the snapshot date.</li>
<li id="ref-17">International Federation of Robotics, <a href="https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf">World Robotics 2026 Industrial Robots executive summary</a>. New installations in 2025 by country of installation.</li>
<li id="ref-18">MiniMax, <a href="https://www.minimax.io/news/minimax-global-announces-full-year-2025-financial-results">2025 annual results</a>, 2026-03-02; <a href="https://www.minimax.io/news/minimax-announces-first-half-2026-financial-results-1787744160">first-half 2026 results</a>, 2026-08-26. Interim results are unaudited. Adjusted loss is a company-defined non-IFRS measure.</li>
<li id="ref-19">Robocurve, <a href="https://openai.robocurve.org/gpt-6-astra/">GPT-6 Astra on robotic manipulation</a>, 2026-09-04, an independent evaluation; Pantograph, <a href="https://pantograph.com/journal/vlm-harness">Benchmarking Frontier LLMs on Robots</a>, September 2026. Equipment, blinding, time limits and trial counts differ. Pantograph’s percentages are rounded.</li>
<li id="ref-20">Cheng et al., <a href="https://arxiv.org/html/2609.19138v1">In-Context Robot Learning with VLM Agents</a>, arXiv:2609.19138v1, 2026-09-16, Table 1, implementation and limitations. See also the <a href="https://cheng-haha.github.io/GPT-Policy/">project page</a>.</li>
<li id="ref-21">Jiayi Su et al., GPT 6 Astra as an Embodied Policy, <a href="https://huggingface.co/datasets/YuMoool/astra-robodojo-rollouts">public RoboDojo runs</a> and <a href="https://github.com/anonymous-report-421/GPT-as-Policy">controller notes</a>. Ten selected tasks with five paired cases each, unmatched decision and token budgets. Records exclude discarded retries. Two timeouts count as direct-control failures.</li>
<li id="ref-22">Caixin, <a href="https://finance.caixin.com/2026-09-18/102486250.html">September 18 exchange rate</a>, 2026-09-18. The onshore 16:30 close of RMB 6.6973 per dollar applies to the robotics snapshot and the fixed-rate Unitree history.</li>
<li id="ref-23">Figure, <a href="https://www.prnewswire.com/news-releases/figure-raises-675m-at-2-6b-valuation-and-signs-collaboration-agreement-with-openai-302074897.html">Series B release</a>, 2024-02-29, $2.6 billion post-money. Unitree, <a href="https://pdf.dfcfw.com/pdf/H2_AN202603201820669961_1.pdf">IPO review response</a>, March 2026, p. 223, September 2024 Series B3 at RMB 3.785 billion post-money; China Securities Journal, <a href="https://jnzstatic.cs.com.cn/zzb/htmlInfo/4455228eea04fe44e8e8dbce234b74e5.html">funding history from the prospectus</a>, March 2026, June 2025 round at RMB 12.7 billion post-money. Both Unitree dates have month precision.</li>
<li id="ref-24">Caixin, <a href="https://m.caixin.com/m/2026-07-24/102467796.html">AgiBot’s Hong Kong listing preparations</a>, 2026-07-24, RMB 15 billion after the May 2025 round and over RMB 20 billion later, transaction date unspecified. Southern Metropolis Daily, <a href="https://finance.eastmoney.com/a/202604073696350574.html">Spirit AI’s funding</a>, 2026-04-07, over RMB 10 billion in February and about RMB 20 billion in April. Securities Times, <a href="https://www.stcn.com/article/detail/3940468.html">RMB 1.5 billion Series A+</a>, 2026-06-03, no new valuation disclosed.</li>
<li id="ref-25">National Business Daily, <a href="https://finance.sina.com.cn/roll/2026-07-14/doc-inihtrnk8604285.shtml">LimX Dynamics closes nearly $200 million pre-IPO</a>, 2026-07-14, RMB 15 billion post-money. <a href="https://finance.eastmoney.com/a/202604093700084456.html">EngineAI’s $200 million Series B at over RMB 10 billion</a>, 2026-04-09; see also investor Duolun Technology’s <a href="https://www.duoluntech.com/index.php/news/detail/335.html">announcement</a>. Securities Times, <a href="https://www.stcn.com/article/detail/3663685.html">RobotEra’s strategic round</a>, 2026-03-05, over RMB 10 billion; <a href="https://finance.sina.com.cn/roll/2026-07-06/doc-inifwfpu1875055.shtml">RMB 1 billion follow-on</a>, 2026-07-06.</li>
<li id="ref-26">World Labs, <a href="https://www.worldlabs.ai/blog/funding-2026">funding announcement</a>, 2026-02-18, $1 billion raised and potential applications. Reuters, <a href="https://finance.yahoo.com/news/ai-pioneer-fei-fei-lis-192214332.html/">same-day coverage</a>, valuation undisclosed; January’s $5 billion was under discussion. Forge, <a href="https://forgeglobal.com/world-labs_stock/">financing history</a>, accessed 2026-09-18, estimates $5.29 billion post-money. Its profile also lists London and Jiri Sveda, suggesting mixed company records. Excluded from averages.</li>
<li id="ref-27">Cathay Capital, <a href="https://www.cathaycapital.com/de/advanced-machine-intelligence-ami-is-enabling-the-next-ai-revolution-built-on-foundational-world-models/">AMI Labs funding</a>, 2026-03-10, $1.03 billion raised at $3.5 billion pre-money; <a href="https://amilabs.xyz/">company profile</a> on robotics and other applications. Le Monde, <a href="https://www.lemonde.fr/en/economy/article/2026/03/10/yann-le-cun-raises-900-million-for-his-france-based-ai-start-up_6751277_19.html">launch and financing</a>, 2026-03-10, Paris headquarters. The conditional $4.53 billion estimate adds the round to the pre-money price.</li>
<li id="ref-28">Reuters, <a href="https://m.au.investing.com/news/stock-market-news/exclusivealphabet-nvidia-invest-in-openai-cofounder-sutskevers-ssi-source-says-3781978?ampMode=1">Alphabet and Nvidia invest in SSI</a>, 2025-04-12, $32 billion valuation. Nvidia, <a href="https://investor.nvidia.com/news/press-release-details/2026/Ilya-Sutskevers-Safe-Superintelligence-Inc--and-NVIDIA-Announce-Long-Term-Strategic-Partnership/default.aspx">long-term partnership with SSI</a>, 2026-07-27, no new equity price.</li>
<li id="ref-29">Forge, <a href="https://forgeglobal.com/reflection-ai_ipo/">Reflection AI financing history</a> and <a href="https://forgeglobal.com/insights/biggest-private-funding-rounds-q2-2026/">Q2 2026 review</a>. April Series C raised $2.5 billion at an estimated $27.5 billion post-money based on filings, distinct from a live secondary quote.</li>
<li id="ref-30">Bloomberg, <a href="https://finance.yahoo.com/technology/ai/articles/nvidia-pay-poolside-6-billion-181448803.html">Nvidia to Pay Poolside a $6 Billion License, Tap Startup’s Staff</a>, 2026-08-21; Newcomer, <a href="https://www.newcomer.co/p/sources-poolside-strikes-6-billion">investor letter coverage</a>. $12 billion pre-money plus $1 billion in new equity implies $13 billion absent other adjustments. Excludes the license fee.</li>
<li id="ref-31">Forge, <a href="https://forgeglobal.com/thinking-machines-lab_ipo/">Thinking Machines Lab seed round</a>, 2025-07-15, $12 billion post-money; Axios, <a href="https://www.axios.com/2026/07/15/mira-murati-thinking-machines-open-weight-model-inkling">first model release</a>, 2026-07-15, reviews the round. Excludes subsequent targets.</li>
<li id="ref-32">36Kr, <a href="https://www.sohu.com/a/795969281_114778">Baichuan closes Series A</a>, 2024-07-25, citing sources at about RMB 20 billion post-money; CLS, <a href="https://www.cls.cn/detail/1743956">company response</a> the same day, quoting that price for the start of the next round. This is a historical reference price.</li>
<li id="ref-33">Caijing, <a href="https://www.mycaijing.com/article/detail/564409">StepFun’s Hong Kong IPO plans</a>, 2026-02-27, distinguishes two pre-money quotes and an IPO target; Shangguan, <a href="https://finance.eastmoney.com/a/202605083731345286.html">prospective funding of nearly $2.5 billion</a>, 2026-05-08; Lotus Holdings, <a href="https://paper.cnstock.com/html/2026-05/27/content_2222645.htm">investment announcement</a>, 2026-05-27. These reports alone don’t establish a post-money price.</li>
<li id="ref-34">Additional month-end observations: China News Service, <a href="https://www.chinanews.com/cj/2026/07-31/10669951.shtml">CXMT’s first week</a>, 2026-07-31, RMB 53.97 per share and RMB 3.61 trillion market cap; 21st Century Business Herald, <a href="https://finance.sina.com.cn/wm/2026-08-31/doc-iniqfqsq4907058.shtml">Unitree’s first nine sessions</a>, 2026-08-31, RMB 228.5 billion at close. <a href="https://finance.sina.com.cn/stock/aiassist/ggsp/2026-09-18/doc-inisftxc0267190.shtml">CXMT’s September 18 close</a> was RMB 3.770283 trillion.</li>
<li id="ref-35">Additional monthly records: Forge on <a href="https://forgeglobal.com/openai_stock/">OpenAI</a>, <a href="https://forgeglobal.com/anthropic_stock/">Anthropic</a>, <a href="https://forgeglobal.com/skild-ai_stock/">Skild</a> and <a href="https://forgeglobal.com/agility-robotics_stock/">Agility</a>; Runyang Technology, <a href="https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=11274242&stockid=300920">Fourier investment closing</a>, 2025-08-01; China Business Journal, <a href="https://dianzibao.cb.com.cn/images/2025-02/17/23/2590C03B.pdf">model lab valuations</a>, 2025-02-17. Membership changes: Adept’s <a href="https://www.adept.ai/blog/adept-update/">June 2024 update</a>, TechCrunch on <a href="https://techcrunch.com/2024/08/02/character-ai-ceo-noam-shazeer-returns-to-google/">Character.AI staff moves</a>, Intel on <a href="https://newsroom.intel.com/artificial-intelligence/inflection-ai-intel-launch-enterprise-ai-system">Inflection enterprise models</a>, AP on <a href="https://apnews.com/article/b245f463076ac9b72c41f92160dc77eb">xAI and X</a>.</li>
<li id="ref-36">Federal Reserve H.10, <a href="https://fred.stlouisfed.org/series/DEXCHUS">DEXCHUS exchange rate</a> via FRED. I use the last available New York noon buying rate in each month and retain the observation date.</li>
<li id="ref-37">ByteDance, <a href="https://finance.sina.com.cn/roll/2026-10-13/doc-inivasec7245492.shtml">October employee option buyback offer</a>, 2026-10-13; <a href="https://finance.sina.com.cn/stock/usstock/c/2026-11-13/doc-iniypzqc1112600.shtml">November investor tender offer and valuation</a>, 2026-11-13. Both quoted $241.35 per share.</li>
<li id="ref-38">Reuters citing Bloomberg, <a href="https://www.investing.com/news/stock-market-news/openai-secures-11-billion-funding-at-125-trillion-valuation-bloomberg-news-reports-5009182">OpenAI closes first $11 billion tranche</a>, 2026-11-06. See also <a href="https://forgeglobal.com/openai_stock/">Forge’s financing records</a>.</li>
<li id="ref-39">Anthropic, <a href="https://www.anthropic.com/news/anthropic-prices-initial-public-offering">IPO pricing announcement</a>, 2026-11-18. November uses <a href="https://companiesmarketcap.com/anthropic/marketcap/">historical market cap</a>.</li>
<li id="ref-40">Forge, <a href="https://forgeglobal.com/thinking-machines-lab_stock/">Thinking Machines Lab financing history</a>. The share classes in the 2026-11-12 Series A imply the same post-money estimate and count once.</li>
<li id="ref-41">Reuters, <a href="https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482">DeepSeek’s October closing and IPO plans</a>, 2026-12-10. I use the valuation floor from the completed round and exclude the IPO target.</li>
<li id="ref-42">Bloomberg, <a href="https://sg.finance.yahoo.com/news/moonshot-said-eye-early-2027-203443039.html">Moonshot AI closes another funding round</a>, 2026-10-06. See also <a href="https://m.21jingji.com/article/20261130/herald/dc9e8e40e52c1b1c6996dec8310036c3.html">21st Century Business Herald’s funding history</a>.</li>
<li id="ref-43">Caixin, <a href="https://companies.caixin.com/m/2026-12-03/102511304.html">StepFun employee stock options and May post-money valuation</a>, 2026-12-03.</li>
<li id="ref-44">Unitree, <a href="https://static.cninfo.com.cn/finalpage/2026-08-18/1225478658.PDF">listing document</a>. See <a href="https://stockanalysis.com/quote/sha/688836/history/">688836 historical prices</a> and the <a href="https://star.sse.com.cn/assortment/stock/list/info/company/index.shtml?COMPANY_CODE=688836">Shanghai Stock Exchange company profile</a>.</li>
<li id="ref-45">21st Century Business Herald, <a href="https://m.21jingji.com/article/20261203/herald/91288a26a1a57de7a6bd14bf616c1c73.html">AgiBot’s October and subsequent rounds</a>, 2026-12-03. See also <a href="https://finance.sina.com.cn/wm/2026-12-01/doc-inkarhhe3064967.shtml">early December coverage</a>, citing people familiar with the valuation.</li>
<li id="ref-46">Reuters, <a href="https://economictimes.indiatimes.com/tech/artificial-intelligence/physical-intelligence-launches-new-model-after-raising-1-5-billion-in-new-round/articleshow/136809369.cms">Physical Intelligence funding and new model</a>, 2026-12-16 US time. Valuation attributed to people familiar with the deal.</li>
<li id="ref-47">Epoch AI, <a href="https://epoch.ai/data/ai-chip-imports">Data on AI chip imports</a>, updated 2026-12-09. Chart adapted from quarterly cumulative chip counts and H100 equivalents by destination, with unit conversions, under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</li>
<li id="ref-48">Epoch AI, <a href="https://epoch.ai/data/ai-chip-owners-documentation/faq">AI chip owners methodology</a>, distinguishing ownership from rented cloud capacity.</li>
<li id="ref-49">Meta, <a href="https://arxiv.org/pdf/2407.21783">The Llama 3 Herd of Models</a>, 2024, section 3 and Table 4.</li>
<li id="ref-50">DeepSeek, <a href="https://arxiv.org/pdf/2412.19437">DeepSeek-V3 Technical Report</a>, 2024. GPU-hours cover pretraining only, excluding context extension, post-training and preliminary experiments.</li>
<li id="ref-51">Microsoft, <a href="https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1">FY2027 Q1 earnings call</a>, quarter ended 2026-09-30. Capital expenditure includes finance leases.</li>
<li id="ref-52">Alibaba, <a href="https://data.alibabagroup.com/ecms-files/1532295521/e676aff4-e76d-489b-960a-47b9cf36485d/Alibaba%20Group%20Announces%20September%20Quarter%202026%20Results%20and%20Interim%20Results%20for%20the%20Six%20Months%20Ended%20September%2030%2C%202026.pdf">quarterly and interim results through September 2026</a>, p. 6. Dollar conversion follows the company’s disclosure.</li>
<li id="ref-53">Amazon, <a href="https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/">Q3 2026 results</a>, AWS operating income and consolidated trailing twelve-month free cash flow.</li>
<li id="ref-54">Anthropic, <a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm">final SEC prospectus</a>, 2026-11-18. See quarterly operating trends, compute and infrastructure expenses and short-term contracts.</li>
<li id="ref-55">Zhipu AI, <a href="https://www.hkexnews.hk/listedco/listconews/sehk/2026/0924/2026092401583.pdf">2026 interim report</a>, gross profit and margin in management’s discussion and analysis.</li>
<li id="ref-56">MiniMax, <a href="https://www.hkexnews.hk/listedco/listconews/sehk/2026/0930/2026093002173.pdf">2026 interim report</a>, R&D expenses and cloud spending on training.</li>
<li id="ref-57">Common Crawl, <a href="https://commoncrawl.github.io/cc-crawl-statistics/plots/languages.html">primary language distribution</a>, CC-MAIN-2026-47. Shares by primary language of HTML pages, eng for English and zho for Chinese.</li>
<li id="ref-58">Nvidia, <a href="https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3-Ultra-Technical-Report.pdf">Nemotron 3 Ultra Technical Report</a>, 2026, Figure 4. The second-stage FinePDFs share combines both tiers.</li>
<li id="ref-59">Zhipu AI, <a href="https://arxiv.org/pdf/2602.15763">GLM-5 Technical Report</a>, 2026, sections 2.3 and 4.2.1. Mid-training code and reinforcement learning test environments are counted separately.</li>
<li id="ref-60">Anthropic, <a href="https://alignment.anthropic.com/reports/active-concealment-of-information/">answer leakage in training and evaluations</a>, 2026-12-15.</li>
<li id="ref-61">Figure, <a href="https://www.figure.ai/news/introducing-index">Introducing Index</a>, August 2026. Task, object and environment counts per thousand hours are company figures.</li>
<li id="ref-62">AgiBot, <a href="https://www.agibot.com/news/newsroom/agibot-releases-agibot-world-2026-theme-95">AGIBOT WORLD 2026, third real-world robot reinforcement learning dataset release</a>, 2026-09-01.</li>
<li id="ref-63">Physical Intelligence, <a href="https://www.pi.website/blog/pi1">π₁ experiments and evaluation methods</a>, 2026-12-16. Task length uses expert teleoperation time at 50% progress on the fitted curve.</li>
<li id="ref-64">Unitree, <a href="https://static.cninfo.com.cn/finalpage/2026-10-29/1225637442.PDF">Q3 2026 report</a>. Unaudited figures for the quarter.</li>
<li id="ref-65">Robocurve, <a href="https://robocurve.org/blog/six-easy-tasks/">Six Easy Tasks</a>, 2026-11-25. Six attempts per task per model, with six minutes per attempt.</li>
<li id="ref-66">Agility Robotics, <a href="https://www.sec.gov/Archives/edgar/data/2074973/000121390026116898/ea031120401ex99-2.htm">merger closing</a>, 2026-11-04. Stock Analysis, <a href="https://stockanalysis.com/stocks/aglt/market-cap/">AGLT month-end market cap</a>.</li>
</ol>
</details>

<style>
.prose .valuation-table { max-width: 100%; overflow-x: auto; margin: 1.5rem 0; }
.prose .valuation-table table { display: table; min-width: 640px; width: 100%; margin: 0; }
.prose .valuation-table th, .prose .valuation-table td { padding: 0.65rem 0.9rem; }
.prose .valuation-table td:first-child { white-space: nowrap; }
.prose .valuation-numeric th, .prose .valuation-numeric td:nth-child(2), .prose .valuation-numeric td:nth-child(3) { white-space: nowrap; }
.prose .valuation-table:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
</style>
