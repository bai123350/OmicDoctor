# 阿尔茨海默病｜论文研究流程图

先看研究设计，再看效果和风险。每张图按研究问题、筛选、随机分组、随访与分析、临床结果、安全性和适用边界阅读。图是根据原文自绘的教学图，不是原论文截图；没有重算个体数据。

诊断类研究见 [血检论文流程图](blood-test-lumipulse.md)，区分阳性预测值和敏感度。

## Clarity AD：lecanemab

van Dyck 等 · NEJM · 2022 年在线发表／2023 年卷期 · DOI `10.1056/NEJMoa2212948` · [正文、图表与方法](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2212948.pdf) · [PubMed · 36449413](https://pubmed.ncbi.nlm.nih.gov/36449413/) · [试验注册 · NCT03887455](https://clinicaltrials.gov/study/NCT03887455)

![Clarity AD 的筛选、分组、随访、结果、风险和结论边界](images/flow-clarity.svg)

### 01–02｜对象怎样选

235 个研究点，纳入 50–90 岁、有 AD 所致轻度认知障碍或轻度痴呆者，且有客观情景记忆受损。5,967 人中 4,172 未进入随机分组，不等于都是病理阴性。

核对位置：[原文 Eligibility Criteria、图 1、表 1](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2212948.pdf)。

### 03–04｜分组之后，哪些人进入分析

按临床亚组、基线是否用对症药、APOE ε4 携带状态和地区分层。两组按试验方案每两周静脉输注。主要疗效人群要求至少接受一次试验干预且有基线和至少一次用药后 CDR-SB 测量；不是只用完成试验的受试者。模型使用重复测量混合模型（MMRM），调整基线及分层变量；主分析未填补缺失，另做敏感性分析。

核对位置：[原文图 1、Statistical Analysis、图 2A](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2212948.pdf)。

### 05｜量表获益与 PET 信号分开读

CDR-SB 涵盖认知与生活功能，0–18 分，越高越差。18 个月调整后组间差 −0.45 分（药物减安慰剂），95% CI −0.67 至 −0.23，P<0.001。698 人 PET 子研究的淀粉样负荷组间变化差为 −59.1 Centiloids（95% CI −62.6 至 −55.6）；这是影像指标，不是量表分数。

核对位置：[原文图 2A、图 2B、表 2](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2212948.pdf)。

### 06–07｜风险与外推

ARIA-E 是水肿或积液型淀粉样蛋白相关影像异常；有症状 ARIA-E 为 25/898（2.8%）对 0/897。ARIA-H（含微出血等）为 155/898（17.3%）对 81/897（9.0%）；两类可重叠，不能相加。18 个月随机试验不能单独回答更长时间、无症状者或中重度患者的结局。

核对位置：[原文表 3、Discussion](https://mediacenteratypon.nejmgroup-production.org/NEJMoa2212948.pdf)。

## TRAILBLAZER-ALZ 2：donanemab

Sims 等 · JAMA · 2023 · DOI `10.1001/jama.2023.13239` · [正文、图表与方法](https://jamanetwork.com/journals/jama/fullarticle/2807533) · [PubMed · 37459141](https://pubmed.ncbi.nlm.nih.gov/37459141/) · [试验注册 · NCT04437511](https://clinicaltrials.gov/study/NCT04437511)

![TRAILBLAZER-ALZ 2 的筛选、分组、随访、结果、风险和结论边界](images/flow-trailblazer.svg)

### 01–02｜入组比「早期 AD」更具体

8 个国家的 277 个研究点，纳入 60–85 岁、早期有症状且筛查 MMSE 20–28 分者。淀粉样 PET 要求 ≥37 Centiloids，并要求 tau PET 病理证据。基线 MRI 用于排除部分较高风险发现，如超过 4 处脑微出血。这些是研究纳入条件，不是自诊或用药阈值。

核对位置：[原文 Methods、图 1 及图注](https://jamanetwork.com/journals/jama/fullarticle/2807533)。

### 03–04｜盲态换药不等于失访

按基线 tau 分类与研究点分层随机，原方案每四周静脉输注。第 24、52 周用 PET 核对试验预设的斑块阈值；达标者在不知道分组的情况下换为安慰剂，仍按方案随访。总计 1,320/1,736（76%）完成试验；不能把完成输注、完成随访和进入某项统计模型当作同一件事。

核对位置：[原文 Randomization and Intervention、图 1、Results](https://jamanetwork.com/journals/jama/fullarticle/2807533)。

### 05｜两个分析人群不能混读

iADRS 综合认知和工具性日常活动，0–144 分，越低越差。76 周低/中 tau 人群 −6.02 对 −9.27，差 +3.25（95% CI 1.88 至 4.62）；预设合并人群 −10.19 对 −13.11，差 +2.92（95% CI 1.51 至 4.33），两项 P<0.001。iADRS 主分析采用两自由度自然三次样条（NCS2）拟合纵向变化；论文也给出 MMRM 结果。

核对位置：[原文 Statistical Analyses、图 2、表 2](https://jamanetwork.com/journals/jama/fullarticle/2807533)。

### 06–07｜怎么读风险和百分比

ARIA-E 使用表 3 的 MRI 监测汇总口径；安全性分母 853/874，不是随机分母 860/876。低/中 tau 人群的 35.1% 是相对安慰剂组平均下降幅度的比值（3.25÷9.27，四舍五入），不是 35.1% 的人改善；不能与另一试验直接比。

核对位置：[原文表 2、表 3（Overview of ARIA）、Discussion](https://jamanetwork.com/journals/jama/fullarticle/2807533)。

## 对照读法

不能根据这两篇试验断言哪种药更有效或更安全。入组条件、随访安排、分析人群和终点不同；相对减缓和绝对分数分别读。这里是原试验解读，不是现行药品标签或个体治疗建议。

## 自测

- **−0.45 分是不是脑功能好转？** 不是。Clarity AD 两组 CDR-SB 均上升，药物组平均上升较少。
- **为什么同一研究会出现 860 和 853 两个样本数？** 前者是 TRAILBLAZER-ALZ 2 的药物组随机分母，后者是安全性分母。先查清这个数字在回答哪一个问题。
- **PET 变化能代替患者的生活功能吗？** 不能。PET 测病理负荷，临床量表测不同结局，应分别报告。
