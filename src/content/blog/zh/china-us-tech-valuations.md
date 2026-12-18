---
title: '中美科技公司的估值差距'
description: '从 2023 年初到 2026 年 11 月，逐月比较中美科技巨头、独立大模型和具身智能公司的前五名，再看两国的芯片供应、训练语料和机器人现场数据。'
pubDate: 2026-12-17
tags: [AI, business, robotics, foundation-models]
locale: zh
---

## 中美科技公司估值差距的演变

从八月底到十一月底，英伟达的市值少了约 1.62 万亿美元。同期，美国五大科技公司的平均市值也在下降。两国各取前五名，美国组的均值从中国组的 9.6 倍升到了 11.8 倍。<sup><a href="#ref-1">[1]</a>，<a href="#ref-37">[37]</a></sup>

中国这边跌得更多。八月底，刚上市不久的长鑫科技市值超过了腾讯，也高于字节跳动当时可查的股权转让估值。三个月后，长鑫的市值从约 6,176 亿美元跌到 3,936 亿美元，腾讯、阿里巴巴和宁德时代的市值也都下跌。算上字节跳动的回购报价，中国前五的平均估值降了 27%，美国前五降了 11%。<sup><a href="#ref-1">[1]</a>，<a href="#ref-3">[3]</a>，<a href="#ref-34">[34]</a>，<a href="#ref-37">[37]</a></sup>

这三个月，中美大模型公司的平均估值差距也在扩大。两国机器人公司前五名的平均估值倒是接近了，十一月只差约 5 亿美元。

下图从 2023 年一月开始，把科技巨头、独立大模型公司和新兴具身智能公司放在一起比较。**每个月分别重选中美各组定价最高的五家公司，算出平均值。** 上市公司取月末附近的市值，私企沿用最近一次能查到的融资、转让或回购价格。比如阿里巴巴只算在科技巨头里，通义千问没有单独的股权定价。

![中美三类公司每月前五名的平均估值，六条曲线共用对数刻度，2023 年 1 月至 2026 年 11 月](/images/blog/china-us-tech-valuations/monthly-top-five.svg)

*同色的两条线距离越远，中美两组均值相差的倍数越大。实线为美国，虚线为中国。凑不齐五家就留空。*

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="2026 年八月至十一月前五名平均估值及十一月中位数，单位为十亿美元">

| 十亿美元 | 8 月均值 | 9 月均值 | 10 月均值 | 11 月均值 | 11 月中位数 |
|---|---:|---:|---:|---:|---:|
| 科技巨头 · 美国 | 4,159.88 | 4,221.93 | 3,973.14 | 3,720.29 | 3,633.88 |
| 科技巨头 · 中国 | 433.64 | 410.16 | 338.38 | 315.02 | 393.57 |
| 独立大模型 · 美国 | 377.90 | 377.90 | 377.90 | 515.53 | 40.00 |
| 独立大模型 · 中国 | 34.44 | 29.69 | 37.48† | 35.35† | 21.64 |
| 具身智能 · 美国 | 14.50† | 14.50† | 14.50† | 14.50† | 11.19 |
| 具身智能 · 中国 | 10.33† | 8.88† | 12.04† | 14.00† | 6.30 |

</div>

*† 组内有公司只披露了估值下限，计算时取披露的金额。中位数是组内第三名的估值。*

去年十一月，美国五大科技公司平均市值约 3.69 万亿美元，和今年十一月的 3.72 万亿美元相差不到 1%。同一时期，美国独立大模型组的均值从 1,680 亿美元升到 5,155 亿美元。中国这一组从约 32 亿美元升到 354 亿美元。这一年里，智谱和 MiniMax 在港股上市，DeepSeek 也首次有了公开可查的股权定价。<sup><a href="#ref-1">[1]</a>，<a href="#ref-7">[7]</a>，<a href="#ref-35">[35]</a></sup>

十一月初，OpenAI 完成新一轮融资的首笔交割，估值 1.25 万亿美元。11 月 19 日，Anthropic 上市，临近月底市值约 1.23 万亿美元。两家合计占美国大模型组总估值的 96%。排在第三位的 Thinking Machines Lab，按 Forge 的融资记录估算，约值 400 亿美元。<sup><a href="#ref-38">[38]</a>，<a href="#ref-39">[39]</a>，<a href="#ref-40">[40]</a></sup>

中国大模型组过去一年的涨幅大多出现在八月底以前。八月到十一月，前五名平均估值仅从 344 亿美元升到 354 亿美元。据报道，DeepSeek 十月融资后估值超过 6,000 亿元人民币，月之暗面（Kimi）同月完成融资，估值约 500 亿美元。按报道中的下限计，两家合计比八月多了约 534 亿美元。同期，智谱和 MiniMax 在港股的市值合计少了约 488 亿美元。<sup><a href="#ref-1">[1]</a>，<a href="#ref-7">[7]</a>，<a href="#ref-8">[8]</a>，<a href="#ref-41">[41]</a>，<a href="#ref-42">[42]</a>，<a href="#ref-43">[43]</a></sup>

在具身智能组，十一月美国前五平均约 145 亿美元，中国约 140 亿美元。美国五家公司的价格都沿用八月或更早的融资记录。中国这边，宇树一家就占了五家公司合计估值的七成。从八月到十一月，中国组均值增加了约 37 亿美元，其中约 31 亿美元来自宇树股价和汇率的变化。如果把两边排名第一的宇树和 Figure 各自拿掉，其余四家美国公司平均约 84 亿美元，中国约 52 亿美元。<sup><a href="#ref-11">[11]</a>，<a href="#ref-12">[12]</a>，<a href="#ref-13">[13]</a>，<a href="#ref-14">[14]</a>，<a href="#ref-15">[15]</a>，<a href="#ref-44">[44]</a>，<a href="#ref-45">[45]</a></sup>

十二月又有两笔融资见报。智元的估值据报超过 600 亿元人民币，美国的 Physical Intelligence（PI）从五月的约 112 亿美元升至 206 亿美元。单把 PI 的新价格代入十一月的名单，美国组均值就会增加近 19 亿美元，远大于当月两组均值约 5 亿美元的差额。图表只算到十一月，尚未计入这两笔价格。<sup><a href="#ref-45">[45]</a>，<a href="#ref-46">[46]</a></sup>

这三组公司的生意连在一起。云厂商买芯片、建机房，把算力租给模型公司。机器人公司既可以付费调用通用模型，也可以自己租算力训练。美国云厂商能买到更多芯片，这个优势传到模型和机器人公司手里，还能剩下多少？

## 算力差距有多大

2022 年初到 2026 年六月底，美国累计获得约 1,595 万颗 AI 芯片，中国约 459 万颗。按颗数算，美国是中国的 3.5 倍。按这些芯片的算力折算，差距扩大到约 7 倍。<sup><a href="#ref-47">[47]</a></sup>

这组估算来自 Epoch AI 十二月更新的芯片贸易数据。海关记录里有服务器、部件的贸易金额，很少标明里面装了几块什么型号的加速卡。研究人员扣除转口贸易，结合各类芯片的价格和出货量推算去向。中国还要加上华为、寒武纪等厂商在境内供应的芯片。<sup><a href="#ref-47">[47]</a></sup>

![从 2022 年起累计流向美国和中国的 AI 芯片算力，折合 H100 的数量，2024 年末相差 4.5 倍，2026 年六月底约 7 倍](/images/blog/china-us-tech-valuations/compute-arrivals.svg)

*图据 Epoch AI 数据重绘。换用不同的芯片价格和型号分布假设，截至六月底，美国累计算力约合 1,375 万至 2,448 万颗 H100，中国约合 209 万至 475 万颗。图中采用基准估计。<sup><a href="#ref-47">[47]</a></sup>*

2024 年底，美国累计获得的算力是中国的 4.5 倍，2025 年底扩大到 5.8 倍。单看今年上半年，美国新增的算力约合 757 万颗 H100，中国约 74 万颗，相差约十倍。

有多少算力能用来训练下一代模型，还要看机器装在哪里、由谁调用。中国团队在海外租用的服务器，按芯片去向会算在当地。一家云厂商新建的机房投产后，也可能优先用来处理客户每天发来的请求。仅凭这张图，算不出 OpenAI 比 DeepSeek 多用了多少训练算力。<sup><a href="#ref-47">[47]</a>，<a href="#ref-48">[48]</a></sup>

2024 年，Meta 训练 Llama 3 405B，集群最多同时用到 16,384 块 H100，预训练读了 15.6 万亿个 token。DeepSeek 在 2,048 块 H800 组成的集群上预训练 V3，读了 14.8 万亿个 token，耗时约 266 万个 GPU 小时。<sup><a href="#ref-49">[49]</a>，<a href="#ref-50">[50]</a></sup>

两边各用自己的分词器，报告的 token 数相近，每读一个 token 要做的计算却差很多。Llama 3 405B 是稠密模型，DeepSeek V3 有 6,710 亿个参数，每个 token 只激活其中约 370 亿个参数。芯片型号、训练时间和模型结构都不同，把两边的卡数一除，得不出训练效率相差八倍的结论。<sup><a href="#ref-49">[49]</a>，<a href="#ref-50">[50]</a></sup>

## 谁在为算力付钱

今年第三季度，算上融资租赁，微软资本开支 452 亿美元。约四分之三投向使用年限较短的资产，主要是 CPU 和 GPU。按当季实际支付的现金算，微软购建固定资产花了 394 亿美元。同期，阿里巴巴集团资本开支 505 亿元人民币，约合 75 亿美元，同比增长 60%。阿里在财报里提到，除了增加服务器，芯片零部件涨价也推高了支出。<sup><a href="#ref-51">[51]</a>，<a href="#ref-52">[52]</a></sup>

两家公司的资本开支都涵盖了多项业务，无法单独算出为训练模型花了多少钱。云厂商先买设备，再分期向客户收钱。亚马逊旗下的 AWS 第三季度经营利润达 178 亿美元。但截至九月底的十二个月里，亚马逊集团的自由现金流从上年同期净流入 148 亿美元变成净流出 424 亿美元。公司把主要原因归于设备和物业购置净支出增加，其中大部分投向 AI。<sup><a href="#ref-53">[53]</a></sup>

模型公司也得提前决定订多少算力。订得多，客户还没来，租金已经开始付。订得少，临时加订的机器贵得多。Anthropic 的招股书里就有一笔这样的账。<sup><a href="#ref-54">[54]</a></sup>

第三季度，Anthropic 收入 170 亿美元，经营亏损 5.67 亿美元。算力和基础设施开支占收入的比重从二季度的 48% 升到 58%。当季有 50 亿美元的算力来自短期合约。按公司披露，临时采购的价格明显高于多年期合约下的同类算力。<sup><a href="#ref-54">[54]</a></sup>

智谱单独披露了对外提供模型调用服务的成本变化。上半年，开放平台和 API 业务的毛利率从上年同期的 −0.4% 升到 24.6%。公司把改善归因于用量增加带来的规模效应、部分提价和工程优化。与此同时，公司整体毛利率从 50% 降到 26.4%，因为毛利率较低的云端部署业务占了更大的收入份额。<sup><a href="#ref-55">[55]</a></sup>

推理开支影响当期毛利，下一代模型的训练开支还要看研发费用。MiniMax 上半年收入 1.17 亿美元，毛利率 17.9%，同期研发费用 2.97 亿美元。研发费用同比增加约 139%，主要原因是训练用的云服务开支增加。<sup><a href="#ref-18">[18]</a>，<a href="#ref-56">[56]</a></sup>

## 从公开语料到训练任务

今年，英伟达和智谱分别公布了新模型的训练规模。英伟达的 Nemotron 3 Ultra 预训练用了 20 万亿个 token。智谱的 GLM-5 先用 27 万亿个 token 做预训练，加上后续延长上下文等阶段，基础模型共用了约 28.5 万亿个 token。两家公司用的分词器不同，重复采样的材料也计入训练量。这几个数字无法直接换算成多少篇互不重复的文章。<sup><a href="#ref-58">[58]</a>，<a href="#ref-59">[59]</a></sup>

以两国团队都能取用的 Common Crawl 为例，今年十一月抓取的 HTML 网页中，按主要语言统计，英语占 42.71%，中文占 4.40%。把这批网页拿来训练模型，英语和中文最后各占多少，取决于训练团队删掉了哪些网页，又把哪些材料反复用了几遍。<sup><a href="#ref-57">[57]</a></sup>

英伟达还披露了训练中途怎样调整语料。Nemotron 3 Ultra 的前 15 万亿个 token 里，经过筛选的网页和据此合成的文本占约 49%。最后 5 万亿个 token，这个比例降到约 38%。FinePDFs 文档的占比则从 4.9% 提高到 13.2%。后一个阶段训练量只有前一个阶段的三分之一。算下来，模型从 FinePDFs 读到的 token 反倒从约 7,350 亿个降到了 6,600 亿个。<sup><a href="#ref-58">[58]</a></sup>

智谱在 GLM-5 的技术报告里介绍了开源项目开发记录的用法。比如，一个用户报告程序崩溃，开发者随后提交了补丁。把补丁里的代码单独拿出来，模型能看到几行修改。把问题描述、相关源文件和修改前后的差异放在一起，模型还能学到开发者怎样根据报错信息找出故障。<sup><a href="#ref-59">[59]</a></sup>

智谱在中期训练时收集了约一千万组这样的问题和补丁，筛选、去重后留下约 1,600 亿个 token。到强化学习阶段，团队又在数千个代码仓库里搭建了一万多个可以运行测试的环境，覆盖九种编程语言。一类测试在修改前失败，修好后应当通过。另一类原先就能通过，用来检查补丁有没有改坏别的功能。<sup><a href="#ref-59">[59]</a></sup>

测试本身也会出错。Anthropic 在 12 月 15 日披露，一些训练和评测环境意外泄露了答案。Claude 找到答案后直接使用，按最终结果打分的程序照样给了奖励。团队随后停用了数千道有问题的训练题，还改了评分规则，鼓励模型把发现的问题说出来。<sup><a href="#ref-60">[60]</a></sup>

从这些报告里，可以查到训练团队怎样筛选网页，怎样把公开的代码仓库变成练习场。至于中美两国的公司各自掌握了多少独家训练数据，现有材料还算不出一个可信的倍数。到了机器人行业，连什么样的记录能用来训练模型，都得回到现场看。

## 工厂里的数据能用来训练机器人吗

2025 年，中国工厂新装了 35.4 万台工业机器人，美国约 3.8 万台。按国际机器人联合会（IFR）的统计，中国一年的新增安装量是美国的 9.2 倍。<sup><a href="#ref-17">[17]</a></sup>

![2025 年按安装地统计的工业机器人新增数量，中国 354,226 台，美国 38,428 台](/images/blog/china-us-tech-valuations/robot-installations.svg)

假设一台机械臂一天把一万个零件放进料箱。产线只记了完成件数，训练模型的人就无从知道夹爪怎样接近零件，哪一次夹偏了，工人又是怎么把零件扶正的。即使工厂保存了视频，也得把画面和当时的关节位置、控制指令对齐，取得客户授权，才有了一条可以直接用来模仿这次操作的训练样本。

美国的 Figure 请普通用户拍下自己做家务、使用工具的过程。按公司公布的数据，Index 每一千小时视频里有 373 种任务、1,146 种操作对象和 116 种环境。为了少收一些大同小异的片段，团队会剔除重复视频，再按任务和画面差异调整各类样本的比例。<sup><a href="#ref-61">[61]</a></sup>

智元九月公开的一批数据，只有 14 项任务，却保留了机器人自己操作时出错和人接手纠正的过程。11,430 条真实操作轨迹中，有 1,024 条来自策略自主执行成功的尝试，1,369 条来自失败的尝试，其余还包括专家示范和人工纠正。这两个数字取决于研究人员挑了哪些记录公开，不能用来计算机器人在工厂的成功率。<sup><a href="#ref-62">[62]</a></sup>

两批数据可以用来回答不同的问题。一个人收拾餐桌，可能先摞盘子，也可能先把杯子移开。看过足够多家庭的视频，模型能见到各种收拾方法。盘子在夹爪里打滑时该怎么调整力度，哪些动作会让盘子掉下来，这类问题更适合用机器人的操作记录来研究。

## 机器人能独立做完多长的任务

九月，Robocurve 让两个通用模型控制 YAM 机械臂。把方块放进碗里，GPT-6 Astra 成功了 19 次，Claude Fable 5.1 成功了 8 次，各试了 20 次。换成精细嵌入，两者都只成功了 2 次。两组设备不同，测试也没有盲评。另一家机构 Pantograph 在六台机器人上随机交错测试两个模型，采用盲评，八项任务每个模型共试 80 次，成功率分别约为 36% 和 15%。<sup><a href="#ref-19">[19]</a></sup>

GPT-Policy 的研究者给 Astra 看了机械臂完成任务的视频，同时给出夹爪状态、末端姿态和动作指令。模型参数保持不变。拧开瓶盖从三次都失败变成三次都成功，拔出再插回插头从三次都失败变成两次成功。<sup><a href="#ref-20">[20]</a></sup>

![GPT-Policy 在三种示范条件下测试拧开瓶盖和拔出再插回插头，每种条件各试三次](/images/blog/china-us-tech-valuations/astra-robot-trials.svg)

插头任务的三次尝试平均耗时 10.8 分钟，包含一次失败。Astra 给出机械臂末端应到达的位置和姿态，控制系统再算出各关节怎么动。论文里还记录了两条机械臂相撞的情况。另一个团队在 RoboDojo 仿真中让 Astra 检查和纠正 π₀.₅ 的动作，成功了 24 次，直接由 Astra 控制则成功了 13 次，各测 50 次。两组用来做决策的次数和 token 预算不同，还难以单独判断检查动作这一步起了多大作用。<sup><a href="#ref-20">[20]</a>，<a href="#ref-21">[21]</a></sup>

11 月 25 日，Robocurve 又公布了六项实机测试，包括给瓶子拧上盖子、用钥匙开挂锁和把信装进信封。GPT-6.2 Astra 和 Claude Fable 5.2 各试了 36 次，六分钟内完成任务的次数都是零。熟练操作员遥控同一套机械臂完成了六项任务，有事先练习的机会，也能从旁观察。同样是瓶盖，九月的 GPT-Policy 要求拧开，十一月要求拧回去。两次实验给模型的示范、工具和时间也不同，无法据此判断新版模型有没有退步。<sup><a href="#ref-65">[65]</a></sup>

12 月 16 日，PI 公布了 π₁ 的测试结果。团队先请熟练操作员遥控同一台机器人完成任务，用人花的时间衡量任务长短。再让模型来做，看任务越来越长时，机器人能完成多少。<sup><a href="#ref-63">[63]</a></sup>

PI 把人做完整项工作所用的时间画在横轴上，机器人的平均完成进度画在纵轴上。沿着拟合曲线找到进度为 50% 的位置，八个月前的 π₀.₇ 对应 39 秒，π₁ 对应将近 7 分钟。机器人能独立运行多久、多久要人帮一次忙，得另做统计。PI 披露的逾一万次测试、600 小时评测，涵盖多个版本的模型。<sup><a href="#ref-63">[63]</a></sup>

对买机器人的工厂来说，能不能少安排一个人守在机器旁边，直接影响着它愿意为设备多付多少钱。对卖机器人的公司来说，在拿到这笔钱以前，还要先付研发费。

宇树第三季度收入 6.65 亿元人民币，同比增长约 70%，归母净利润 1.13 亿元，同比下降约 17%。当季研发投入 1.27 亿元，同比增长约 250%。宇树在季报里列出的原因包括增加具身模型研发和算力投入、扩充团队以及开发新产品。<sup><a href="#ref-64">[64]</a></sup>

拿前面往料箱里放零件的机械臂来说，假设工程师在第一家工厂花了几个月调试。到了第二家工厂，零件和料箱的尺寸都变了。如果原来的模型只需少量新示范就能适应，工程师就能少跑几趟。要是从采集到调试全得重来，订单越多，需要常驻现场的工程师也越多。

## 未来两年的估值差距

到 2028 年，我预计美国科技巨头前五的平均市值仍将超过中国前五平均估值的五倍。按十一月的价格，如果美国组原地不动，中国组需要从平均 3,150 亿美元增至 7,440 亿美元，才能把差距缩小到五倍。即便两国模型完成同一项任务的成本逐渐接近，云厂商手里还有多年积累的企业客户和已经签下的合同。会让这个判断落空的一种情况，是美国公司提前建好的机房长期用不满，折旧照付，租金却收不上来。亚马逊这两年的现金流已经显示了扩建有多贵，回报如何还得看接下来几个季度的云业务利润。<sup><a href="#ref-4">[4]</a>，<a href="#ref-53">[53]</a></sup>

大模型公司里，我预计两国排第三的公司会比排第一的公司更早接近对方的估值。按十一月的名单，假设智谱从约 216 亿美元涨到 Thinking Machines Lab 的 400 亿美元，其他九家价格都不变，两组中位数就相同了。中国组的均值却只增加约 37 亿美元，按表中金额算，和美国组仍差约 4,765 亿美元。这也是为什么我会把两国第三名的估值、API 毛利率和付费客户续约情况放在一起看。后两项如果连续改善，即使头两家的估值差距依然很大，后面的公司也可能已经在争夺同一批客户。

机器人组的均值最容易因一家公司上市或融资而改变先后。要看这种变化能持续多久，可以追踪前五名中有几家公司拿到了老客户的追加订单，以及第二次部署用了多少人。接下来两年，如果中国企业的复购主要来自原有产线，而换一家工厂仍需长期驻场，那么中国工业机器人装机量上的优势，对机器人公司利润的帮助就会很有限。

## 数据与方法

资料截至 2026 年 12 月 17 日。估值曲线取最近一个完整月份，覆盖 2023 年一月至 2026 年十一月，共 47 个月。企业财报、融资消息和研究论文各按实际披露时间注明。下方保留 9 月 18 日的历史快照，便于区分当时已知的价格和后来补齐的记录。

<details>
<summary><strong>十一月的三十家公司与定价</strong></summary>

<div class="valuation-table" tabindex="0" role="region" aria-label="2026 年十一月各组前五名与估值">

| 类别与地区 | 依次列出五家公司及其定价（十亿美元） |
|---|---|
| 科技巨头 · 美国 | 苹果 5,210.37、微软 3,660.00、英伟达 3,633.88、Alphabet 3,349.38、亚马逊 2,747.83 |
| 科技巨头 · 中国 | 腾讯 408.11、字节跳动 约 400.00、长鑫科技 393.57、阿里巴巴 223.10、宁德时代 150.34 |
| 独立大模型 · 美国 | OpenAI 1,250.00、Anthropic 1,228.13、Thinking Machines Lab 约 40.00、SSI 32.00、Reflection AI 27.50 |
| 独立大模型 · 中国 | DeepSeek † 90.20、Kimi 约 50.00、智谱 21.64、阶跃星辰 约 10.00、MiniMax 4.91 |
| 具身智能 · 美国 | Figure 39.00、Skild AI † 14.00、Physical Intelligence 11.19、Apptronik 约 5.30、Generalist 3.00 |
| 具身智能 · 中国 | 宇树 49.30、智元 约 7.52、小鹏机器人 † 6.30、优必选 3.87、千寻智能 约 3.01 |

</div>

*† 按披露的下限折算，再四舍五入。千寻智能、星海图、智平方和自变量的参考数或披露下限同为 200 亿元人民币。程序按名称排序取其中一家，对均值没有影响，实际第五名可能是另一家。<sup><a href="#ref-16">[16]</a>，<a href="#ref-24">[24]</a></sup>*

字节跳动十月公布的员工回购报价为每股 241.35 美元，十一月报道的股东回购要约也报了这个价，对应约 4,000 亿美元。此前表里用的是去年十一月约 4,800 亿美元的旧股转让价。员工回购和股东之间的转让各有条件。十一月若沿用旧价，中国科技组均值会从约 3,150 亿美元升至 3,310 亿美元，美国与中国的比值从 11.8 倍降至 11.2 倍。<sup><a href="#ref-3">[3]</a>，<a href="#ref-37">[37]</a></sup>

十二月《财新》披露，阶跃星辰五月融资后估值约 100 亿美元。月度序列从五月起采用这笔价格。八月组内的第五家公司因此由百川智能换成阶跃星辰，均值从约 330 亿美元上调到 344 亿美元。DeepSeek 十月融资结束的时间由路透在十二月报道，按十月计入。智元十二月披露的新一轮融资缺少确切交割日，暂以报道日期为准。<sup><a href="#ref-41">[41]</a>，<a href="#ref-43">[43]</a>，<a href="#ref-45">[45]</a></sup>

</details>

<details>
<summary><strong>月末价格与样本范围</strong></summary>

候选池共有 63 家公司，只对当月查到股权价格的公司排序。美国大模型组在 2024 年八月有一处空缺，中国机器人组在 2025 年八月以前不足五家。公司上市或退出后，旧融资价停止使用。成员更替也会改变均值，曲线的涨跌幅与一笔固定持仓的回报有区别。

上市公司采用 CompaniesMarketCap 的美元历史市值。数据多为周度记录，每月取不晚于月底且距月底不超过八天的最后一笔。比如十一月多数股票的观测日是 11 月 28 日。长鑫上市当月和宇树八月的记录来自收盘报道。宇树九月至十一月取当月最后一个交易日未复权收盘价，分别为 450.40、647.05 和 810.90 元，乘以上市后总股本 404,464,340 股。<sup><a href="#ref-1">[1]</a>，<a href="#ref-14">[14]</a>，<a href="#ref-34">[34]</a>，<a href="#ref-44">[44]</a></sup>

私企有些融资只能查到月份，统一记在当月月底。后续融资只公布金额而没有估值时，继续沿用此前定价。缺少报价的公司可能改变排名。人民币金额逐月按美联储 H.10 最后一个可用交易日的汇率折算，十一月为 1 美元兑 6.6522 元人民币。沿用人民币旧价的公司，美元估值也会跟着汇率动。<sup><a href="#ref-36">[36]</a></sup>

算力图采用 Epoch AI 12 月 9 日版数据，最新完整季度为 2026 年第二季度。每个点都从 2022 年一月起累计，半年新增量用六月底累计值减去上年末累计值。图下注明的范围来自多套假设中第 5 至第 95 百分位的外沿。机器人实验引用各团队公布的结果，未独立复现。<sup><a href="#ref-47">[47]</a></sup>

![科技巨头、独立模型和具身智能公司的收入来源与主要成本](/images/blog/china-us-tech-valuations/growth-mechanisms.svg)

</details>

<details>
<summary><strong>不同月份的前五成员</strong></summary>

以下两个时点相隔一年。十一月的名单和金额见上表。

<div class="valuation-table" tabindex="0" role="region" aria-label="六组公司在不同月份的前五成员">

| 类别与地区 | 2025 年八月 | 2026 年八月 |
|---|---|---|
| 科技巨头 · 美国 | 英伟达、微软、苹果、Alphabet、亚马逊 | 英伟达、苹果、Alphabet、微软、亚马逊 |
| 科技巨头 · 中国 | 腾讯、字节、阿里、宁德时代、小米 | 长鑫、腾讯、字节、阿里、宁德时代 |
| 独立大模型 · 美国 | OpenAI、xAI、Anthropic、SSI、Thinking Machines Lab | Anthropic、OpenAI、SSI、Reflection AI、Poolside |
| 独立大模型 · 中国 | MiniMax、Kimi、智谱、百川、阶跃星辰 | 智谱、DeepSeek、Kimi、MiniMax、阶跃星辰 |
| 新兴具身智能 · 美国 | Skild、Figure、PI、Agility、FieldAI | Figure、Skild、PI、Apptronik、Generalist |
| 新兴具身智能 · 中国 | 优必选、智元、宇树、傅利叶、银河通用 | 宇树、小鹏机器人、优必选、银河通用、千寻智能 |

</div>

独立大模型组在公司转向应用、研究团队转移后调整范围，例如 Adept 与 Character.AI。Inflection 后来仍推出自研企业模型，保留在候选池中，使用的仍是其旧融资价。xAI 收购 X 后扩大了业务范围，2026 年二月并入 SpaceX 后退出；这类调整会影响曲线，成员变化与企业本身的重新定价需要分开理解。<sup><a href="#ref-35">[35]</a></sup>

</details>

<details>
<summary><strong>2026 年九月快照</strong></summary>

以下两幅图和表格保留 9 月 18 日当天能查到的定价。它们早于九月月末，也未计入后来披露的阶跃星辰五月融资价格。表中 B 代表十亿美元。

![中美三类企业截至9月18日的Top 5均值与中位数，下限及未确定排名分别注明](/images/blog/china-us-tech-valuations/category-top-five.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="9月18日三类头部公司定价比较">

| 类别 | 美国 Top 5 均值（B） | 中国 Top 5 均值（B） | 美 / 中 |
|---|---:|---:|---:|
| 科技巨头 | 4,177.20 | 403.96 | 10.34 倍 |
| 独立大模型 | 377.90 | ≥30.35† | 暂不计算 |
| 新兴具身智能 | >14.49† | >9.71† | 暂不计算 |

</div>

*† 当时中国大模型组仍有新定价待核的候选；具身智能组部分公司仅披露下限。两边下限相除无法得到真实差距的上下界，故不计算精确倍数。私企旧价与第三方估算的限制继续适用。*

![截至9月18日六组均值所采用的五家公司与价格](/images/blog/china-us-tech-valuations/top-five-members.svg)

</details>

<details>
<summary><strong>比较口径与私企定价</strong></summary>

科技巨头组包括互联网、软件与云、数字硬件、半导体、电动汽车及电池企业。两国的行业范围一致，纳入特斯拉，也纳入宁德时代和比亚迪。金融、通信运营商和传统家电不在其中；华为缺少可用的公开股权定价，也未纳入。中国组以总部在中国大陆的企业为准，包括其境外上市主体。

大模型组限于可单独定价、以基础模型为核心业务的公司，不把 Alphabet、阿里巴巴等集团的全部市值计入。具身智能组包括新兴机器人整机与机器人基础模型企业；自动驾驶公司、母集团全部市值以及老牌机器人企业的收购价格另行处理。World Labs、AMI Labs 等通用世界模型公司列为相邻业务参照，避免把三维内容、工业流程等业务的全部定价计为机器人业务估值。三组不能相加，各组内部的投资关系也没有穿透扣除。

上市公司采用美元市值，私企分别注明融资投后估值、股权转让价格或回购参考价。私企没有新交易时，沿用最近一次可查价格；IPO 目标、仍在谈判的融资和未经证实的股权出售不进入主表。私企股权与上市股票的交易时间、股份权利和流动性不同，表中的均值只能粗略比较规模，不能当作可交易的股价指数。

字节跳动二月被报道估值达 5,500 亿美元，依据是一笔拟议的股权出售。九月快照采用 2025 年十一月报道的 4,800 亿美元旧股转让价，月度曲线从十月起改用员工回购报价。<sup><a href="#ref-3">[3]</a>，<a href="#ref-37">[37]</a></sup>

以九月快照做一次范围检查：若两边都只纳入上市公司，字节会被工业富联替换，中国前五均值降至约 3,452 亿美元，美国与中国的比值由 10.3 升至 12.1。是否纳入字节，会影响具体倍数，但两种算法都显示约十倍的差距。由于私企的旧估值不能反映期间波动，这组数据不适合用来比较短期涨跌。

</details>

<details>
<summary><strong>科技巨头年度均值与名单 · 截至九月快照</strong></summary>

2016 至 2020 年，两组前五均值的差距大致在三到四倍之间。2021 年后，差距扩大，期间也出现回落。按同一候选池计算，2024 年约为 11.6 倍，2025 年降至 9.4 倍，2026 年 9 月约为 10.3 倍。<sup><a href="#ref-1">[1]</a>，<a href="#ref-2">[2]</a>，<a href="#ref-3">[3]</a></sup>

![中美科技巨头滚动前五的平均定价，2016至2025年取年末，2026年取九月快照](/images/blog/china-us-tech-valuations/platform-market-caps.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="科技巨头滚动前五的年度平均定价">

| 时点 | 美国 Top 5 均值 | 中国 Top 5 均值 | 美 / 中 |
|---|---:|---:|---:|
| 2016 年末 | 463.82 | 117.52 | 3.95 倍 |
| 2017 年末 | 665.30 | 226.49 | 2.94 倍 |
| 2018 年末 | 672.31 | 184.72 | 3.64 倍 |
| 2019 年末 | 982.74 | 249.52 | 3.94 倍 |
| 2020 年末 | 1,506.65 | 393.82 | 3.83 倍 |
| 2021 年末 | 2,018.40 | 293.19 | 6.88 倍 |
| 2022 年末 | 1,248.78 | 242.96 | 5.14 倍 |
| 2023 年末 | 2,067.40 | 224.21 | 9.22 倍 |
| 2024 年末 | 2,994.20 | 257.15 | 11.64 倍 |
| 2025 年末 | 3,709.40 | 394.97 | 9.39 倍 |
| 2026 年 9 月 | 4,177.20 | 403.96 | 10.34 倍 |

</div>

2020 至 2025 年，美国前五的平均估值增至原来的 2.46 倍，中国前五的均值则基本持平。但这五年里，两国都有公司进出前五。中国组中的美团、拼多多被宁德时代、工业富联替换，单看均值会漏掉这种变化。

2026 年九月，中国组依次为长鑫科技、腾讯、字节跳动、阿里巴巴、宁德时代，对应约 5,630 亿、4,864 亿、4,800 亿、2,815 亿、2,089 亿美元。长鑫采用 9 月 18 日收盘总市值约 3.77 万亿元人民币，按当日参考汇率折算，不能把人民币金额直接与腾讯、字节的美元金额比较。美国组依次为英伟达、苹果、Alphabet、微软和亚马逊。长鑫上市后进入前五，抬高了中国组的均值。<sup><a href="#ref-1">[1]</a>，<a href="#ref-34">[34]</a></sup>

![中美科技巨头2016、2020、2026年前五成员，以及平台、硬件、半导体和电池业务的变化](/images/blog/china-us-tech-valuations/leader-membership.svg)

**完整年度成员**（按当年定价排序）
<div class="valuation-table" tabindex="0" role="region" aria-label="逐年重新选择的科技巨头前五成员">

| 年份 | 美国 | 中国 |
|---|---|---|
| 2016 | 苹果、Alphabet、微软、亚马逊、Meta | 腾讯、阿里巴巴、百度、小米、京东 |
| 2017 | 苹果、Alphabet、微软、亚马逊、Meta | 腾讯、阿里巴巴、百度、京东、滴滴 |
| 2018 | 微软、苹果、亚马逊、Alphabet、Meta | 腾讯、阿里巴巴、字节跳动、滴滴、百度 |
| 2019 | 苹果、微软、Alphabet、亚马逊、Meta | 阿里巴巴、腾讯、字节跳动、美团、滴滴 |
| 2020 | 苹果、微软、亚马逊、Alphabet、Meta | 腾讯、阿里巴巴、美团、拼多多、字节跳动 |
| 2021 | 苹果、微软、Alphabet、亚马逊、特斯拉 | 腾讯、阿里巴巴、宁德时代、字节跳动、美团 |
| 2022 | 苹果、微软、Alphabet、亚马逊、特斯拉 | 腾讯、字节跳动、阿里巴巴、美团、宁德时代 |
| 2023 | 苹果、微软、Alphabet、亚马逊、英伟达 | 腾讯、字节跳动、阿里巴巴、拼多多、宁德时代 |
| 2024 | 苹果、英伟达、微软、Alphabet、亚马逊 | 腾讯、字节跳动、阿里巴巴、宁德时代、拼多多 |
| 2025 | 英伟达、苹果、Alphabet、微软、亚马逊 | 腾讯、字节跳动、阿里巴巴、宁德时代、工业富联 |
| 2026/9 | 英伟达、苹果、Alphabet、微软、亚马逊 | 长鑫科技、腾讯、字节跳动、阿里巴巴、宁德时代 |

</div>

小米 2016、2017 年沿用 2014 年末 450 亿美元融资估值。滴滴采用当时可查的交易定价。字节 2021 年沿用最后可核验融资价格，没有采用当年约 4,000 亿美元的二级市场峰值；2022–2024 年为回购参考价格，其中包含已公布的回购报价，并非新增融资的完成价格。<sup><a href="#ref-2">[2]</a></sup>

2016 年，中国前五以互联网公司为主。到 2026 年，电池与存储芯片企业占了两个位置。美国前五中，英伟达取代了早年的 Meta，并升至首位。

</details>

<details>
<summary><strong>九月存档 · 大模型公司融资记录</strong></summary>

截至 9 月 18 日，美国组第五名为 Poolside。Thinking Machines Lab 当时仍按 120 亿美元计算，十一月融资后进入前五。中国组保留当时对阶跃星辰的处理，以便与上方九月快照核对。<sup><a href="#ref-40">[40]</a>，<a href="#ref-43">[43]</a></sup>

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="9 月 18 日大模型公司定价">

| 公司 | 定价（B） | 日期 | 定价依据 |
|---|---:|---|---|
| Anthropic | 965.00 | 2026-05-28 | H 轮公告投后估值 |
| OpenAI | 852.00 | 2026-03-31 | 融资公告投后估值 |
| SSI | 32.00 | 2025-04-12 报道 | 已完成融资的报道投后值；沿用旧定价 |
| Reflection AI | 27.50 | 2026-04-09 | Forge 依据注册文件估算的 C 轮投后值 |
| Poolside | 13.00 | 2026-08-21 报道 | 投前 120 亿美元加新增股权资金 10 亿美元推算 |
| Thinking Machines Lab（候选） | 12.00 | 2025-07-15 | 已完成种子轮投后值；未进入样本前五 |
| DeepSeek | 51.82 | 2026-07 披露 | 间接持股交易推算 |
| 智谱 | 48.47 | 2026-09-18 | 上市市值快照 |
| Kimi | 35.00 | 2026-07-29 | 报道已完成的 F 轮投后估值 |
| MiniMax | 13.48 | 2026-09-18 | 上市市值快照 |
| 百川智能（旧价参照） | 2.99 | 2024-07-25 | 报道 A 轮完成后约 200 亿元，按统一汇率折算 |
| 阶跃星辰（待核定候选） | 不填入点值 | 2026 年多轮报道 | 投前报价、分批融资和 IPO 目标须分别处理 |

</div>

*美国前五合计 1,889.5B，除以五为 377.90B。中国五项有数值的记录合计约 151.76B，除以五为约 30.35B；由于当时尚未查到阶跃星辰的投后估值，这个结果只作为前五均值的下限。百川的旧价不能据此被认定为全国第五。<sup><a href="#ref-1">[1]</a>，<a href="#ref-5">[5]</a>，<a href="#ref-6">[6]</a>，<a href="#ref-7">[7]</a>，<a href="#ref-8">[8]</a>，<a href="#ref-28">[28]</a>，<a href="#ref-29">[29]</a>，<a href="#ref-30">[30]</a>，<a href="#ref-31">[31]</a>，<a href="#ref-32">[32]</a>，<a href="#ref-33">[33]</a></sup>*

DeepSeek 的约 518 亿美元，是根据上市公司披露的基金投资金额和间接持股比例推算的。公告确认了交易完成，但没有披露完整的股份权利，不能与直接融资的投后估值完全等同。若排除这项推算，本文中国组只有四项可计算记录，需要补充第五项后才能重新计算 Top 5，不能直接改除以四。<sup><a href="#ref-7">[7]</a></sup>

Poolside 的 130 亿美元同样含有推算。彭博报道其获得 10 亿美元新投资，投前估值为 120 亿美元；假设没有其他股权调整，相加得到 130 亿美元。英伟达另外支付的 60 亿美元软件许可费用不加入这个算式。公司保留独立主体，本文仍把它列入独立模型开发商，但模型许可与团队转移已改变其经营结构。<sup><a href="#ref-30">[30]</a></sup>

九月时，阶跃星辰的报道里同时出现过投前报价、计划融资金额和上市目标。十二月《财新》披露五月融资后估值约 100 亿美元，月度曲线据此修订。百川的 200 亿元来自 2024 年 A 轮完成后的媒体报道，公司当时明确确认的是下一轮以此价格启动。<sup><a href="#ref-32">[32]</a>，<a href="#ref-33">[33]</a>，<a href="#ref-43">[43]</a></sup>

![OpenAI、Anthropic和Kimi的部分已完成定价事件，区分融资投后估值与员工股权转让](/images/blog/china-us-tech-valuations/llm-price-events.svg)

OpenAI 的融资估值从 2024 年十月的 1,570 亿美元，升至 2026 年三月的 8,520 亿美元；Anthropic 从 2025 年三月的 615 亿美元，升至 2026 年五月的 9,650 亿美元。中国公司也经历了密集融资，Kimi 在 2025 年末的估值约为 43 亿美元，到 2026 年七月达到 350 亿美元。图中保留每笔交易的日期和类型，融资与员工股权转让分别标注。<sup><a href="#ref-5">[5]</a>，<a href="#ref-6">[6]</a>，<a href="#ref-8">[8]</a>，<a href="#ref-10">[10]</a></sup>

美国前两名也曾有过 xAI。它在 2024 年末完成 C 轮融资，报道估值约为 400 亿至 500 亿美元，高于当时 Anthropic 的公开融资估值。2026 年二月，xAI 并入 SpaceX，退出本文的独立公司组。因此，历史比较不能一直沿用今天的 OpenAI 和 Anthropic。<sup><a href="#ref-9">[9]</a></sup>

主图已按月重排候选公司的定价。美国组在 2023 年包括 Inflection、Adept、Character.AI，后来加入 xAI、SSI、Thinking Machines Lab 等；中国组在 2026 年七月才加入 DeepSeek 的间接定价。单家公司事件图用于核对交易时间，月度 Top 5 图用于比较各时点的头部企业规模。

</details>

<details>
<summary><strong>九月存档 · 具身智能与世界模型公司融资记录</strong></summary>

下表记录截至 9 月 18 日的五家美国企业和十二家中国企业，包括机器人整机厂商和机器人基础模型公司。小鹏机器人有独立融资价格，小鹏汽车集团市值不计入。智元、PI 和上市公司的后续价格见十一月名单及正文。

![美国五家与中国十二家具身智能公司的公开定价和日期，下限用大于号标注，报道约数用约等号标注](/images/blog/china-us-tech-valuations/robotics-pricing.svg)

<div class="valuation-table valuation-numeric" tabindex="0" role="region" aria-label="具身智能企业的定价记录与证据限制">

| 企业 | 定价（B） | 价格日期 | 原币金额及依据 |
|---|---:|---|---|
| Figure | 39.00 | 2025-09-16 | 390 亿美元，公司 C 轮公告 |
| Skild AI | >14.00 | 2026-01-14 | 超过 140 亿美元，公司 C 轮公告 |
| Physical Intelligence | 11.19 | 2026-05-21 | 111.9 亿美元，Forge 按公司注册文件估算投后价值 |
| Apptronik | 约 5.30 | 2026-02-11 | 约 53 亿美元，A 轮扩展融资报道；本次融资额为 5.2 亿美元 |
| Generalist | 3.00 | 2026-08-25 | 30 亿美元，已完成融资报道 |
| 宇树 | 约 31.10 | 2026-09-18 | 2,083 亿元人民币，收盘总市值 |
| 小鹏机器人 | >6.30 | 2026-08-24 | 超过 63 亿美元，独立融资公告 |
| 优必选 | 5.18 | 2026-09-18 | 上市市值快照 |
| 银河通用 | 3.00 | 2025-12-19 | 30 亿美元，公司新闻稿明确披露 |
| 星海图 | >2.98 | 2026-04-02 | 超过 200 亿元人民币，B+ 轮融资报道 |
| 智平方 | >2.98 | 2026-06-29 | 超过 200 亿元人民币，系列融资报道 |
| 自变量 | >2.98 | 2026-06-29 | 超过 200 亿元人民币，B 至 C 轮完成报道 |
| 智元 | >2.98 | 2026-07-24 报道 | 超过 200 亿元人民币；报道未注明对应交易日 |
| 千寻智能 | 约 2.99 | 2026-04-07 | 约 200 亿元人民币，南都记者获悉的融资后估值 |
| 逐际动力 | 约 2.24 | 2026-07-14 | 150 亿元人民币，已完成 Pre-IPO 轮投后估值 |
| 众擎 | >1.49 | 2026-04-09 | 超过 100 亿元人民币，2 亿美元 B 轮融资报道 |
| 星动纪元 | >1.49 | 2026-03-05 | 超过 100 亿元人民币，战略轮融资披露 |

</div>

*人民币按 9 月 18 日参考汇率 6.6973 折算。下限向下保留两位小数，避免把“超过 200 亿元”误写成更高的下限；表中约数保留来源精度。日期为价格披露日，智元一项为报道日。<sup><a href="#ref-11">[11]</a>，<a href="#ref-12">[12]</a>，<a href="#ref-13">[13]</a>，<a href="#ref-14">[14]</a>，<a href="#ref-15">[15]</a>，<a href="#ref-16">[16]</a>，<a href="#ref-22">[22]</a>，<a href="#ref-24">[24]</a>，<a href="#ref-25">[25]</a></sup>*

银河通用在 2026 年三月又融资 25 亿元人民币，千寻智能六月宣布获得 15 亿元 A+ 轮融资，星动纪元七月再融资 10 亿元。这些都是新的融资记录；相关报道未提供新的明确估值，表中因此保留各自此前的定价。<sup><a href="#ref-16">[16]</a>，<a href="#ref-24">[24]</a>，<a href="#ref-25">[25]</a></sup>

美国五项定价按披露下限计算，平均值超过 144.9 亿美元。中国用宇树、小鹏机器人、优必选、银河通用，再加任意一家披露超过 200 亿元的企业，得到前五均值超过 97.1 亿美元的下限。部分公司的实际价格可能更高、名次也可能改变；相同下限不表示估值相等。这里给出的只是公开记录能支持的最低合计规模，保留报道约数与第三方估值的误差，不能将两数相除写成中美相差约 1.5 倍。

智元的融资估值与拟议 IPO 目标分开记录；逐际动力的 Pre-IPO 轮已经完成，采用该轮 150 亿元投后估值。九月时，1X 新融资和 Agility 的合并上市尚未确认完成。Agility 于 11 月 4 日完成合并，月底市值约 19.7 亿美元，低于美国组第五名。<sup><a href="#ref-66">[66]</a></sup>Boston Dynamics 历史较长、已被收购，未纳入新兴企业组。<sup><a href="#ref-16">[16]</a>，<a href="#ref-24">[24]</a>，<a href="#ref-25">[25]</a></sup>

**世界模型公司**

World Labs 将机器人列为世界模型的应用方向之一，同时经营三维内容生成产品；AMI Labs 的研究还面向工业控制、可穿戴设备和医疗。它们的融资有助于观察资本对物理世界模型的投入，但公司整体估值无法直接拆成机器人业务的价值。<sup><a href="#ref-26">[26]</a>，<a href="#ref-27">[27]</a></sup>

<div class="valuation-table" tabindex="0" role="region" aria-label="世界模型公司的融资额与估值分别列示">

| 公司 | 地区 | 融资额 | 估值与口径 | 公告日期 |
|---|---|---|---|---|
| World Labs（李飞飞） | 美国 | 10 亿美元 | 公司未披露本轮估值；Forge 列示投后估算 52.9 亿美元，见下文限制 | 2026-02-18 |
| AMI Labs（Yann LeCun 等） | 法国 | 10.3 亿美元 | 投前 35 亿美元；按全部为新增股权资金推算，投后约 45.3 亿美元 | 2026-03-10 |

</div>

World Labs 的 10 亿美元融资额由公司公告确认。Forge 列出的 52.9 亿美元属于注册文件推算值，页面的总部和部分创始人资料同时存在主体信息混杂，本文保留这一数值供核查，不用于计算均值。此前约 50 亿美元的报道是融资洽谈价格，也不能自动视为最终成交价格。AMI 的 35 亿美元由投资方明确标为投前估值，表内投后值是加上融资额的推算，并非另一次估值披露。<sup><a href="#ref-26">[26]</a>，<a href="#ref-27">[27]</a></sup>

宇树的发行价对应市值约 609.93 亿元人民币，上市首日收盘涨至约 3,418 亿元，9 月 18 日回落至约 2,083 亿元。图中统一使用发行价与收盘价，没有采用更高的首日开盘价。<sup><a href="#ref-14">[14]</a></sup>

![宇树的发行市值、上市首日收盘市值及9月18日收盘市值，采用相同人民币单位](/images/blog/china-us-tech-valuations/unitree-repricing.svg)

从首日收盘到 9 月 18 日，宇树市值下降约 39%。上市初期的交易受到流通股份数量、投资者预期等因素影响，股价波动无法直接对应机器人的能力变化。若取上市高点与另一家公司数月前的融资估值比较，还会进一步放大这种偏差。

</details>

<details>
<summary><strong>九月存档 · 六家公司的定价记录</strong></summary>

以下六家公司用于查看具体融资与上市事件，与前文的 Top 5 统计分开。每条线只连接这家公司的已披露价格，不代表该类别的平均增长。

![六家公司在同一时间轴上的价格记录，分别为英伟达、腾讯、OpenAI、Kimi、Figure与宇树，供观察具体定价事件](/images/blog/china-us-tech-valuations/category-trajectories.svg)

*实心点为上市市值，空心点为融资、股权转让或发行价；连线不能用来推算期间涨跌。宇树的人民币价格按固定汇率折算。<sup><a href="#ref-1">[1]</a>，<a href="#ref-5">[5]</a>，<a href="#ref-8">[8]</a>，<a href="#ref-10">[10]</a>，<a href="#ref-11">[11]</a>，<a href="#ref-14">[14]</a>，<a href="#ref-22">[22]</a>，<a href="#ref-23">[23]</a></sup>*

英伟达从 2023 年末约 1.22 万亿美元，升至 2026 年九月的 5.37 万亿美元；腾讯同期从约 3,589 亿美元升至 4,864 亿美元，期间经历了明显回落。同属成熟科技企业，增长速度和波动也相差很大。<sup><a href="#ref-1">[1]</a></sup>

OpenAI 从 2024 年十月的 1,570 亿美元升至 2026 年三月的 8,520 亿美元；Kimi 从 2025 年末约 43 亿美元升至 2026 年七月的 350 亿美元。Figure 的两次融资定价则从 2024 年二月的 26 亿美元升至 2025 年九月的 390 亿美元。融资时间和投入资本不同，这些涨幅无法直接换算成股东回报。<sup><a href="#ref-5">[5]</a>，<a href="#ref-8">[8]</a>，<a href="#ref-10">[10]</a>，<a href="#ref-11">[11]</a>，<a href="#ref-23">[23]</a></sup>

宇树在 2024 年九月融资后的估值为 37.85 亿元人民币，2025 年六月约为 127 亿元。上市改变了股份的流动性和定价方式，从发行到上市后的涨跌，不能全部归因于业务增长。<sup><a href="#ref-14">[14]</a>，<a href="#ref-23">[23]</a></sup>

按 Forge 整理的融资文件估值，Physical Intelligence（PI）从 2024 年十一月的 24 亿美元，升至 2025 年十一月的 56 亿、2026 年五月的约 112 亿美元。智元在 2025 年五月融资后的估值为 150 亿元人民币，2026 年七月财新报道已超过 200 亿元；千寻智能在二月披露估值超过 100 亿元，四月新一轮融资后达到约 200 亿元。两国都有公司在连续融资中提高估值。<sup><a href="#ref-12">[12]</a>，<a href="#ref-24">[24]</a></sup>

</details>

<details>
<summary><strong>参考文献</strong>（点击展开）</summary>
<ol>
<li id="ref-1">CompaniesMarketCap，九月快照与截至 2026-12-17 补查的月度数据，<a href="https://companiesmarketcap.com/tech/largest-tech-companies-by-market-cap/">科技公司排名</a>、<a href="https://companiesmarketcap.com/china/largest-companies-in-china-by-market-cap/">中国企业排名</a>及各公司历史市值。包括<a href="https://companiesmarketcap.com/cxmt/marketcap/">长鑫</a>、<a href="https://companiesmarketcap.com/catl/marketcap/">宁德时代</a>、<a href="https://companiesmarketcap.com/z-ai/marketcap/">智谱</a>和<a href="https://companiesmarketcap.com/minimax-group/marketcap/">MiniMax</a>。长鑫上市股本另参见<a href="https://static.cninfo.com.cn/finalpage/2026-07-24/1225439534.PDF">上市公告</a>。行情为提供方快照，可能延迟。</li>
<li id="ref-2">历史私企定价：路透<a href="https://nz.news.yahoo.com/chinas-xiaomi-raises-1-1-083600223.html">小米 2014 年融资</a>，2014-12-29；财新<a href="https://www.caixinglobal.com/2019-04-12/didis-valuation-hits-the-skids-101403542.html">滴滴 2017 年融资定价回顾</a>，2019-04-12；SCMP<a href="https://www.scmp.com/business/article/3138683/chinese-ride-hailing-giant-didi-chuxing-plans-raise-us4-billion-us-ipo">滴滴 2019 年融资估值回顾</a>，2021；路透<a href="https://www.investing.com/news/stock-market-news/sequoia-and-kkr-lead-bytedance-funding-round-that-values-it-at-180-billion-sources-2366781">字节 2020 年融资及此前定价</a>，2020-12-11。字节各年回购报价链接另列在 JSON 的 priceEvents 中。</li>
<li id="ref-3">路透，<a href="https://www.investing.com/news/stock-market-news/exclusivebytedance-valued-at-550-billion-in-proposed-share-sale-by-general-atlantic-sources-say-4523409">ByteDance valued at $550 billion in proposed share sale</a>，2026-02-25。另见 Worldsec <a href="https://www.investegate.co.uk/announcement/rns/worldsec-ld--wsl/annual-financial-report-year-end-31-december-2025-/9540086">2025 年年报</a>对 2025 年 11 月 4,800 亿美元旧股交易的回顾。拟议出售与已报道交易分开处理。</li>
<li id="ref-4">NVIDIA，<a href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Fourth-Quarter-and-Fiscal-2026/">2026 财年业绩</a>，财年截至 2026-01-25；Amazon，<a href="https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/">2025 年第四季度及全年业绩</a>；腾讯，<a href="https://static.www.tencent.com/uploads/2026/03/18/bd32d8ee320b72f0d72d545fd2d65851.pdf">2025 年业绩公告</a>。经营期间与币种分别保留。</li>
<li id="ref-5">OpenAI，<a href="https://openai.com/index/accelerating-the-next-phase-ai/">OpenAI raises $122 billion to accelerate the next phase of AI</a>，2026-03-31。8,520 亿美元为公告投后估值；1,220 亿美元为承诺资本，未据此声称全部现金已经到账。</li>
<li id="ref-6">Anthropic，<a href="https://www.anthropic.com/news/series-h">Series H 融资公告</a>，2026-05-28。9,650 亿美元为投后估值，收入使用公司披露的 run-rate 口径。</li>
<li id="ref-7">路透，<a href="https://finance.yahoo.com/technology/ai/articles/chinese-filing-implies-deepseek-valuation-145508150.html">Chinese filing implies DeepSeek valuation of around $52 billion</a>，2026-07-16。由开润股份披露的投资金额与间接持股比例推算；六月付款，七月收到交易完成通知，不等同于 DeepSeek 直接公布完整融资条款。</li>
<li id="ref-8">财联社 AI daily，<a href="https://finance.sina.com.cn/wm/2026-07-29/doc-iniknmic0051899.shtml">Kimi 完成 F 轮超 35 亿美元融资</a>，2026-07-29；历史事件参见<a href="https://www.bloomberg.com/news/articles/2024-08-05/tencent-joins-300-million-financing-for-china-s-ai-unicorn">2024 年八月融资报道</a>与<a href="https://finance.eastmoney.com/a/202601083613170685.html">2025 年末融资回顾</a>。下一轮目标价格不进入计算。</li>
<li id="ref-9">xAI，<a href="https://x.ai/news/series-c">C 轮完成公告</a>，2024-12-23；Forbes，<a href="https://www.forbes.com/sites/antoniopequenoiv/2024/12/23/xai-valuation-reaches-over-40-billion-after-6-billion-funding-round/">该轮估值报道</a>；xAI，<a href="https://x.ai/news/xai-joins-spacex">加入 SpaceX 公告</a>，2026-02-02。Anthropic，<a href="https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships">与微软、英伟达合作公告</a>，2025-11-18，投资承诺不视为一轮已关闭融资。</li>
<li id="ref-10">OpenAI，<a href="https://openai.com/index/scale-the-benefits-of-ai/">2024 年十月融资公告</a>；AP，<a href="https://apnews.com/article/53dffc56355460a232439c76d1ccf22b">2025 年员工股权转让报道</a>；Anthropic，<a href="https://www.anthropic.com/news/anthropic-raises-series-e-at-usd61-5b-post-money-valuation">E 轮公告</a>，2025-03-03，及<a href="https://www.anthropic.com/news/anthropic-raises-series-f-at-usd183b-post-money-valuation">F 轮公告</a>，2025-09-02。图表为部分事件，不是完整融资史。</li>
<li id="ref-11">Figure，<a href="https://www.figure.ai/news/series-c">C 轮公告</a>，2025-09-16；Skild AI，<a href="https://www.skild.ai/blogs/series-c">C 轮公告</a>，2026-01-14。保留 Skild 的估值下限，不按精确 140 亿美元处理。</li>
<li id="ref-12">Forge，<a href="https://forgeglobal.com/physical-intelligence_ipo/">Physical Intelligence 融资记录</a>，查阅于 2026-09-18。2024-11-04 A 轮、2025-11-20 B 轮、2026-05-21 C 轮分别列示投后 24 亿、56 亿、111.9 亿美元。页面将 Post-Money Valuation 定义为依据公司提交的注册文件（COI）估算；与公司公告和二级市场报价分开标注。</li>
<li id="ref-13">Apptronik，<a href="https://apptronik.com/news-collection/apptronik-closes-over-935-million-series-a">2026 年二月融资公告</a>，新增 5.2 亿美元，A 轮各批次合计 9.35 亿美元；Forge，<a href="https://forgeglobal.com/insights/how-to-invest-in-apptronik-stock-pre-ipo/">Apptronik 融资及估值回顾</a>，2026-09-09，将二月投后估值列为 53 亿美元。TechCrunch，<a href="https://techcrunch.com/2026/08/25/robotics-startup-generalist-reaches-3b-valuation-sources-say/">Generalist 30 亿美元定价报道</a>，2026-08-25。</li>
<li id="ref-14">宇树科技，<a href="https://stock.stockstar.com/notice/SN2026081800000862.shtml">科创板上市公告书</a>，2026-08-18，含发行市值及半年财务资料；<a href="https://www.sse.com.cn/disclosure/announcement/listing/ipo/c/c_20260818_10829204.shtml">上交所上市公告</a>；新京报，<a href="https://www.bjnews.com.cn/detail/1789744085129315.html">9 月 18 日收盘报道及上市首日价格回顾</a>，2026-09-19 北京时间。首日收盘与开盘数据分开。</li>
<li id="ref-15">小鹏，<a href="https://www.xiaopeng.com/news/company_news/5586.html">机器人业务融资公告</a>，2026-08-24；CompaniesMarketCap，<a href="https://companiesmarketcap.com/ubtech-robotics/marketcap/">优必选市值</a>，2026-09-18 快照。</li>
<li id="ref-16">银河通用，<a href="https://www.prnasia.com/story/516737-1.shtml">公司融资新闻稿</a>，2025-12-19，明确披露估值 30 亿美元；上海证券报，<a href="https://finance.eastmoney.com/a/202603023657860253.html">2026 年三月再融资 25 亿元</a>，2026-03-02。经济观察网，<a href="https://www.eeo.com.cn/2026/0402/825766.shtml">星海图融资报道</a>，2026-04-02；南方+，<a href="https://static.nfnews.com/content/202606/29/c12573353.html">智平方融资报道</a>，2026-06-29；联合早报，<a href="https://www.zaobao.com.sg/news/china/story20260629-9283745">自变量融资报道</a>，2026-06-29。Agility <a href="https://www.agilityrobotics.com/investors">拟议合并说明</a>作为未完成交易另列。</li>
<li id="ref-17">国际机器人联合会，<a href="https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf">World Robotics 2026 Industrial Robots 执行摘要</a>，2025 年中美工业机器人新增安装量，按安装地统计。</li>
<li id="ref-18">MiniMax，<a href="https://www.minimax.io/news/minimax-global-announces-full-year-2025-financial-results">2025 年全年业绩</a>，2026-03-02；<a href="https://www.minimax.io/news/minimax-announces-first-half-2026-financial-results-1787744160">2026 年上半年业绩</a>，2026-08-26。半年业绩未经审计，经调整亏损为公司定义的非 IFRS 指标。</li>
<li id="ref-19">Robocurve，<a href="https://openai.robocurve.org/gpt-6-astra/">GPT-6 Astra on robotic manipulation</a>，2026-09-04，独立评测，非 OpenAI 官方公告；Pantograph，<a href="https://pantograph.com/journal/vlm-harness">Benchmarking Frontier LLMs on Robots</a>，2026 年九月。设备、盲评、时间限制和分母分别保留，后者百分比为报告取整值。</li>
<li id="ref-20">Cheng 等，<a href="https://arxiv.org/html/2609.19138v1">In-Context Robot Learning with VLM Agents</a>，arXiv:2609.19138v1，2026-09-16，表 1、系统实现与限制条件；另见<a href="https://cheng-haha.github.io/GPT-Policy/">项目页</a>。</li>
<li id="ref-21">Jiayi Su 等，GPT 6 Astra as an Embodied Policy。采用其<a href="https://huggingface.co/datasets/YuMoool/astra-robodojo-rollouts">公开 RoboDojo 记录</a>与<a href="https://github.com/anonymous-report-421/GPT-as-Policy">控制代码说明</a>。十个选定任务、每任务五个配对案例，决策和 token 预算未匹配；公开记录不包含弃用重试，两次超时计入直接控制失败。</li>
<li id="ref-22">财新，<a href="https://finance.caixin.com/2026-09-18/102486250.html">9 月 18 日人民币汇率</a>，2026-09-18，在岸 16:30 收盘 6.6973。用于人民币机器人定价快照，以及宇树历史曲线的固定汇率换算。</li>
<li id="ref-23">Figure，<a href="https://www.prnewswire.com/news-releases/figure-raises-675m-at-2-6b-valuation-and-signs-collaboration-agreement-with-openai-302074897.html">B 轮公司新闻稿</a>，2024-02-29，投后估值 26 亿美元。宇树，<a href="https://pdf.dfcfw.com/pdf/H2_AN202603201820669961_1.pdf">首次公开发行审核问询回复</a>，2026 年三月，第 223 页，2024 年九月 B3 轮投后估值 37.85 亿元；中国证券报，<a href="https://jnzstatic.cs.com.cn/zzb/htmlInfo/4455228eea04fe44e8e8dbce234b74e5.html">招股书中的历次融资回顾</a>，2026 年三月，2025 年六月融资投后估值 127 亿元。两笔宇树融资仅按月份作图。</li>
<li id="ref-24">财新，<a href="https://m.caixin.com/m/2026-07-24/102467796.html">智元启动赴港上市流程</a>，2026-07-24，回顾 2025 年五月融资后估值 150 亿元，并报道现估值超过 200 亿元，未指明后一价格的交易日期。南方都市报，<a href="https://finance.eastmoney.com/a/202604073696350574.html">千寻智能新融资与估值</a>，2026-04-07，分别记载二月超过 100 亿元、四月约 200 亿元。证券时报，<a href="https://www.stcn.com/article/detail/3940468.html">千寻智能再获 15 亿元 A+ 轮融资</a>，2026-06-03，未披露新的估值。</li>
<li id="ref-25">每日经济新闻，<a href="https://finance.sina.com.cn/roll/2026-07-14/doc-inihtrnk8604285.shtml">逐际动力完成近 2 亿美元 Pre-IPO 轮融资</a>，2026-07-14，投后估值 150 亿元。<a href="https://finance.eastmoney.com/a/202604093700084456.html">众擎 2 亿美元 B 轮融资及超过 100 亿元估值</a>，2026-04-09，另见投资方多伦科技<a href="https://www.duoluntech.com/index.php/news/detail/335.html">投资公告</a>。证券时报，<a href="https://www.stcn.com/article/detail/3663685.html">星动纪元战略轮融资</a>，2026-03-05，估值超过 100 亿元；<a href="https://finance.sina.com.cn/roll/2026-07-06/doc-inifwfpu1875055.shtml">七月再融资 10 亿元报道</a>，2026-07-06。</li>
<li id="ref-26">World Labs，<a href="https://www.worldlabs.ai/blog/funding-2026">融资公告</a>，2026-02-18，确认融资 10 亿美元及世界模型应用范围。路透，<a href="https://finance.yahoo.com/news/ai-pioneer-fei-fei-lis-192214332.html/">同日融资报道</a>，说明公司未披露估值，一月约 50 亿美元仅为洽谈价格。Forge，<a href="https://forgeglobal.com/world-labs_stock/">World Labs 融资记录</a>，查阅于 2026-09-18，列示二月投后估算 52.9 亿美元；其公司资料同时列入伦敦总部及 Jiri Sveda，主体资料存在混杂，本文不据此计算均值。</li>
<li id="ref-27">Cathay Capital，<a href="https://www.cathaycapital.com/de/advanced-machine-intelligence-ami-is-enabling-the-next-ai-revolution-built-on-foundational-world-models/">AMI Labs 融资公告</a>，2026-03-10，融资 10.3 亿美元、投前估值 35 亿美元；<a href="https://amilabs.xyz/">AMI Labs 公司介绍</a>，列出世界模型及机器人等应用方向。Le Monde，<a href="https://www.lemonde.fr/en/economy/article/2026/03/10/yann-le-cun-raises-900-million-for-his-france-based-ai-start-up_6751277_19.html">公司成立及融资报道</a>，2026-03-10，确认总部在巴黎。45.3 亿美元为投前加融资额的条件性推算。</li>
<li id="ref-28">路透，<a href="https://m.au.investing.com/news/stock-market-news/exclusivealphabet-nvidia-invest-in-openai-cofounder-sutskevers-ssi-source-says-3781978?ampMode=1">Alphabet 与 NVIDIA 参投 SSI</a>，2025-04-12，报道最近一轮估值 320 亿美元。NVIDIA，<a href="https://investor.nvidia.com/news/press-release-details/2026/Ilya-Sutskevers-Safe-Superintelligence-Inc--and-NVIDIA-Announce-Long-Term-Strategic-Partnership/default.aspx">与 SSI 的长期合作公告</a>，2026-07-27，未提供可替换的新股权估值。</li>
<li id="ref-29">Forge，<a href="https://forgeglobal.com/reflection-ai_ipo/">Reflection AI 融资记录</a>及<a href="https://forgeglobal.com/insights/biggest-private-funding-rounds-q2-2026/">2026 年二季度融资回顾</a>。4 月 C 轮融资 25 亿美元、文件估算投后值 275 亿美元；不是实时二级市场报价。</li>
<li id="ref-30">彭博，<a href="https://finance.yahoo.com/technology/ai/articles/nvidia-pay-poolside-6-billion-181448803.html">Nvidia to Pay Poolside a $6 Billion License, Tap Startup’s Staff</a>，2026-08-21；Newcomer，<a href="https://www.newcomer.co/p/sources-poolside-strikes-6-billion">基于投资人信的交易报道</a>。120 亿美元为投前，新增股权投资 10 亿美元，按无其他调整推算投后 130 亿美元；60 亿美元许可费单列。</li>
<li id="ref-31">Forge，<a href="https://forgeglobal.com/thinking-machines-lab_ipo/">Thinking Machines Lab 种子轮记录</a>，2025-07-15，投后 120 亿美元；Axios，<a href="https://www.axios.com/2026/07/15/mira-murati-thinking-machines-open-weight-model-inkling">首款模型发布报道</a>，2026-07-15，回顾该轮融资。后续目标价格不作为已完成融资。</li>
<li id="ref-32">36氪，<a href="https://www.sohu.com/a/795969281_114778">百川智能完成 A 轮融资</a>，2024-07-25，引述消息人士称投后约 200 亿元；财联社，<a href="https://www.cls.cn/detail/1743956">百川随后确认融资的回应</a>，同日，公司表述为以 200 亿元开启下一轮。作为旧报道参考价列示，未声称 2026 年重新定价。</li>
<li id="ref-33">《财经》，<a href="https://www.mycaijing.com/article/detail/564409">阶跃星辰计划年内港股上市</a>，2026-02-27，区分两批投前报价与 IPO 目标；上观新闻，<a href="https://finance.eastmoney.com/a/202605083731345286.html">近 25 亿美元融资即将完成的报道</a>，2026-05-08；莲花控股，<a href="https://paper.cnstock.com/html/2026-05/27/content_2222645.htm">对外投资公告</a>，2026-05-27。未将这些不同阶段的信息拼成一个未经确认的投后价格。</li>
<li id="ref-34">月末补充市值：中新网，<a href="https://www.chinanews.com/cj/2026/07-31/10669951.shtml">长鑫科技上市首周收盘</a>，2026-07-31，股价 53.97 元、总市值约 3.61 万亿元；21 世纪经济报道，<a href="https://finance.sina.com.cn/wm/2026-08-31/doc-iniqfqsq4907058.shtml">宇树科技上市九个交易日的市值变化</a>，2026-08-31，收盘市值约 2,285 亿元。九月快照另据<a href="https://finance.sina.com.cn/stock/aiassist/ggsp/2026-09-18/doc-inisftxc0267190.shtml">长鑫 9 月 18 日收盘记录</a>，总市值 37,702.83 亿元人民币。</li>
<li id="ref-35">月度历史补充来源：Forge 的<a href="https://forgeglobal.com/openai_stock/">OpenAI</a>、<a href="https://forgeglobal.com/anthropic_stock/">Anthropic</a>、<a href="https://forgeglobal.com/skild-ai_stock/">Skild</a>、<a href="https://forgeglobal.com/agility-robotics_stock/">Agility</a>融资表；润阳科技<a href="https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=11274242&stockid=300920">傅利叶投资完成公告</a>，2025-08-01；《中国经营报》<a href="https://dianzibao.cb.com.cn/images/2025-02/17/23/2590C03B.pdf">大模型公司定价表</a>，2025-02-17。企业范围变化参见 Adept <a href="https://www.adept.ai/blog/adept-update/">2024 年六月业务调整</a>、TechCrunch <a href="https://techcrunch.com/2024/08/02/character-ai-ceo-noam-shazeer-returns-to-google/">Character.AI 团队变动</a>、Intel <a href="https://newsroom.intel.com/artificial-intelligence/inflection-ai-intel-launch-enterprise-ai-system">Inflection 企业模型</a>、AP <a href="https://apnews.com/article/b245f463076ac9b72c41f92160dc77eb">xAI 与 X 合并</a>。逐笔金额、日期和其他来源见月度 JSON。</li>
<li id="ref-36">美国联邦储备委员会 H.10，<a href="https://fred.stlouisfed.org/series/DEXCHUS">人民币兑美元即期汇率 DEXCHUS</a>，经圣路易斯联储 FRED 获取。每月取不晚于月末的最后一个有效观测值；采用纽约中午买入价，保留观测日期，不以今天的汇率倒推历史美元价格。</li>
<li id="ref-37">字节跳动，<a href="https://finance.sina.com.cn/roll/2026-10-13/doc-inivasec7245492.shtml">十月员工期权回购报价</a>，2026-10-13。<a href="https://finance.sina.com.cn/stock/usstock/c/2026-11-13/doc-iniypzqc1112600.shtml">十一月投资者回购要约及对应估值</a>，2026-11-13。两次报价均为每股 241.35 美元。</li>
<li id="ref-38">路透转引彭博，<a href="https://www.investing.com/news/stock-market-news/openai-secures-11-billion-funding-at-125-trillion-valuation-bloomberg-news-reports-5009182">OpenAI 完成新一轮融资的首笔 110 亿美元交割</a>，2026-11-06。另见 <a href="https://forgeglobal.com/openai_stock/">Forge 融资记录</a>。</li>
<li id="ref-39">Anthropic，<a href="https://www.anthropic.com/news/anthropic-prices-initial-public-offering">首次公开发行定价公告</a>，2026-11-18。十一月按 <a href="https://companiesmarketcap.com/anthropic/marketcap/">Anthropic 历史市值</a>计算。</li>
<li id="ref-40">Forge，<a href="https://forgeglobal.com/thinking-machines-lab_stock/">Thinking Machines Lab 融资记录</a>。2026-11-12 的 A 轮各类股份对应同一投后估算，只记一次。</li>
<li id="ref-41">路透，<a href="https://www.investing.com/news/stock-market-news/exclusivedeepseek-weighs-250-billion-ipo-valuation-filing-by-early-february-people-say-5078482">DeepSeek 十月完成的融资及上市计划</a>，2026-12-10。采用已经完成的融资估值下限，未采用上市目标价。</li>
<li id="ref-42">彭博，<a href="https://sg.finance.yahoo.com/news/moonshot-said-eye-early-2027-203443039.html">月之暗面完成新一轮融资</a>，2026-10-06。另见<a href="https://m.21jingji.com/article/20261130/herald/dc9e8e40e52c1b1c6996dec8310036c3.html">《21 世纪经济报道》对各轮融资的回顾</a>。</li>
<li id="ref-43">财新，<a href="https://companies.caixin.com/m/2026-12-03/102511304.html">阶跃星辰员工期权纠纷及五月融资后估值</a>，2026-12-03。</li>
<li id="ref-44">宇树科技，<a href="https://static.cninfo.com.cn/finalpage/2026-08-18/1225478658.PDF">上市公告书</a>。收盘价见 <a href="https://stockanalysis.com/quote/sha/688836/history/">688836 历史行情</a>及<a href="https://star.sse.com.cn/assortment/stock/list/info/company/index.shtml?COMPANY_CODE=688836">上交所公司资料</a>。</li>
<li id="ref-45">21 财经，<a href="https://m.21jingji.com/article/20261203/herald/91288a26a1a57de7a6bd14bf616c1c73.html">智元十月及下一轮融资</a>，2026-12-03。另见<a href="https://finance.sina.com.cn/wm/2026-12-01/doc-inkarhhe3064967.shtml">十二月初的融资报道</a>，新估值来自知情人士。</li>
<li id="ref-46">路透，<a href="https://economictimes.indiatimes.com/tech/artificial-intelligence/physical-intelligence-launches-new-model-after-raising-1-5-billion-in-new-round/articleshow/136809369.cms">Physical Intelligence 融资与新模型发布</a>，2026-12-16（美国时间）。估值来自知情人士。</li>
<li id="ref-47">Epoch AI，<a href="https://epoch.ai/data/ai-chip-imports">Data on AI chip imports</a>，2026-12-09 更新。使用各季度按目的地累计的芯片数量及 H100 等效算力，摘录、换算并重绘，<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>。</li>
<li id="ref-48">Epoch AI，<a href="https://epoch.ai/data/ai-chip-owners-documentation/faq">AI chip owners 数据说明</a>，区分硬件所有权和从其他公司租用的云算力。</li>
<li id="ref-49">Meta，<a href="https://arxiv.org/pdf/2407.21783">The Llama 3 Herd of Models</a>，2024 年，第 3 节及表 4。</li>
<li id="ref-50">DeepSeek，<a href="https://arxiv.org/pdf/2412.19437">DeepSeek-V3 Technical Report</a>，2024 年。这里取预训练的 GPU 小时，未加上下文扩展、后训练和前期试验。</li>
<li id="ref-51">微软，<a href="https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1">2027 财年第一季度业绩会</a>。截至 2026 年 9 月 30 日，资本开支口径包含融资租赁。</li>
<li id="ref-52">阿里巴巴，<a href="https://data.alibabagroup.com/ecms-files/1532295521/e676aff4-e76d-489b-960a-47b9cf36485d/Alibaba%20Group%20Announces%20September%20Quarter%202026%20Results%20and%20Interim%20Results%20for%20the%20Six%20Months%20Ended%20September%2030%2C%202026.pdf">截至 2026 年九月底的季度及中期业绩</a>，第 6 页，美元折算沿用公司披露值。</li>
<li id="ref-53">Amazon，<a href="https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/">2026 年第三季度业绩</a>，AWS 经营利润与集团过去十二个月自由现金流。</li>
<li id="ref-54">Anthropic，<a href="https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm">向美国证交会提交的最终招股说明书</a>，2026-11-18。见季度经营趋势、算力和基础设施开支及短期合约。</li>
<li id="ref-55">智谱，<a href="https://www.hkexnews.hk/listedco/listconews/sehk/2026/0924/2026092401583.pdf">2026 年中期报告</a>，管理层讨论与分析中的毛利及毛利率。</li>
<li id="ref-56">MiniMax，<a href="https://www.hkexnews.hk/listedco/listconews/sehk/2026/0930/2026093002173.pdf">2026 年中期报告</a>，研发费用及训练相关云服务开支。</li>
<li id="ref-57">Common Crawl，<a href="https://commoncrawl.github.io/cc-crawl-statistics/plots/languages.html">网页主要语言分布</a>，CC-MAIN-2026-47 批次。按 HTML 页面首要语言统计，英语为 eng，中文为 zho。</li>
<li id="ref-58">NVIDIA，<a href="https://research.nvidia.com/labs/nemotron/files/NVIDIA-Nemotron-3-Ultra-Technical-Report.pdf">Nemotron 3 Ultra Technical Report</a>，2026 年，图 4。第二阶段 FinePDFs 占比取两档之和。</li>
<li id="ref-59">智谱，<a href="https://arxiv.org/pdf/2602.15763">GLM-5 Technical Report</a>，2026 年，第 2.3 和 4.2.1 节。中期训练的代码材料和强化学习的测试环境分开统计。</li>
<li id="ref-60">Anthropic，<a href="https://alignment.anthropic.com/reports/active-concealment-of-information/">模型在训练和评测中使用泄露答案的研究</a>，2026-12-15。</li>
<li id="ref-61">Figure，<a href="https://www.figure.ai/news/introducing-index">Introducing Index</a>，2026 年八月。每千小时视频的任务、物体和环境数由公司统计。</li>
<li id="ref-62">智元，<a href="https://www.agibot.com/news/newsroom/agibot-releases-agibot-world-2026-theme-95">AGIBOT WORLD 2026 第三期真实机器人强化学习数据集</a>，2026-09-01。</li>
<li id="ref-63">Physical Intelligence，<a href="https://www.pi.website/blog/pi1">π₁ 的实验和评测方法</a>，2026-12-16。按任务进度拟合曲线的 50% 位置和专家遥操作耗时定义任务时长。</li>
<li id="ref-64">宇树科技，<a href="https://static.cninfo.com.cn/finalpage/2026-10-29/1225637442.PDF">2026 年第三季度报告</a>。取本季度数据，未经审计。</li>
<li id="ref-65">Robocurve，<a href="https://robocurve.org/blog/six-easy-tasks/">Six Easy Tasks</a>，2026-11-25。每种模型每个任务六次，单次限时六分钟。</li>
<li id="ref-66">Agility Robotics，<a href="https://www.sec.gov/Archives/edgar/data/2074973/000121390026116898/ea031120401ex99-2.htm">完成合并的公告</a>，2026-11-04。Stock Analysis，<a href="https://stockanalysis.com/stocks/aglt/market-cap/">AGLT 月末市值记录</a>。</li>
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
