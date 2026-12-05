# 膀胱尿路上皮癌｜多组学：从分子地图到空间组织

[专题入口](README.md) · [标志物](biomarker-research.md) · [长时间线](paper-discovery-timeline.md)

## 01｜为什么临床病理分层之外还要做组学？

病理先回答组织学和浸润深度。全基因组拷贝数、体细胞变异、RNA 表达、甲基化分别读出不同层面的信息。1997 年比较基因组杂交已经在 pTa 与 pT1 乳头状病变中看到染色体失衡差异，不能把不同病人的切片排成某一个人必经的时间顺序。2017 年 TCGA 的多平台研究纳入 412 个浸润性高级别尿路上皮肿瘤样本（原文有 1 个 T1 例外）；基因组、转录组、表观和临床注释可以联合提问，但高频变异不等于每个变异都有可用药物。[1997 原始研究](https://pubmed.ncbi.nlm.nih.gov/9230190/) · [TCGA 正文与样本口径](https://pmc.ncbi.nlm.nih.gov/articles/PMC5687509/) · [NCI GDC 数据入口](https://gdc.cancer.gov/about-data/publications/blca_2017)

## 02｜从混合组织读分型：为什么「富基质型」不是一群肿瘤细胞？

Kamoun 等整合 16 个既往数据集与 2 个额外队列，共 1,750 份 MIBC 表达谱，归纳六种共识类别：luminal papillary、luminal nonspecified、luminal unstable、stroma-rich、basal/squamous、neuroendocrine-like。在线发表时间为 2019 年、卷期为 2020 年。混合组织 RNA 既含上皮癌细胞，也含免疫、成纤维和肌层成分，取材深度会影响结果。用共识分类器做复现时记录分类不确定性和同一患者多标本；需将纳入共识训练的 TCGA 数据标为复用，不能把它当独立验证。神经内分泌样 RNA 类别不自动等同于小细胞病理；分型目前不作为这一疾病通用选药规则。[原始研究：图1与补充材料](https://pmc.ncbi.nlm.nih.gov/articles/PMC7690647/) · [EAU 对临床证据的判断](https://uroweb.org/guidelines/muscle-invasive-and-metastatic-bladder-cancer/chapter/pathology-and-classification-systems)

## 03｜单细胞看来源，但要区分「分泌候选」与「因果证实」

Chen 等在 8 份肿瘤和 3 份癌旁样本中做单细胞 RNA 测序，注释出 19 种细胞类型，包括炎症型癌相关成纤维细胞（iCAF）。外部混合组织关联支持研究假设，不会把 11 份切取组织变成独立大队列，也不能将各份标本的取材关系一概视为配对。2026 年另一项工作重用了其 GSE135337 单细胞数据。该文六基因 myCAF 分数在 TCGA 中未校正生存有统计关联，但校正年龄和分期后不显著（HR 1.03，p=0.748），在 GSE31684（n=93）也未复现对生存的分层。两篇不应算为两个独立单细胞验证队列，不能把体外模型、配体受体计算结果或 bulk 生存相关当成患者体内因果机制。[Chen 原始研究](https://pubmed.ncbi.nlm.nih.gov/33033240/) · [GSE135337 数据入口](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135337) · [2026 重分析和阴性复核](https://pubmed.ncbi.nlm.nih.gov/42729537/)

**跨癌种案例。** Xu 等整合膀胱数据（Methods 指出复用 GSE135337），并以膀胱 MMP11⁺ mCAF 程序比较乳腺、胃、结直肠和肺腺癌成纤维亚群。研究不是每个癌种的独立功能验证，富集也不能作为临床选药。见[原图7、补表代理与复核路径](../breast-cancer/mmp11-mcaf-cross-cancer.md)。

## 04｜从组织评分到空间邻域：DUTRENEO 的阴性结果后面还有信息

DUTRENEO 对术前 TURBT 组织报告 WES 44、bulk RNA 66、Xenium 20，不能相加为 130 个独立患者。377 靶基因面板读到约 540 万细胞，这是测量量，不是临床队列样本量。原文在主试验选人未达预期后，探索 CD8 与恶性上皮的空间距离，并以病理降期分析空间应答，区别于主试验病理完全缓解；缩减面板、取样直径、距离阈值都是数据集内探索。分析时保留患者、区块、切片和区域 ID，先按病人聚合，按主要组织成分和取样量检查结果，留出独立患者而不是随机拆分细胞。[原始论文，图1、图4与图6](https://pmc.ncbi.nlm.nih.gov/articles/PMC13400163/) · [临床与空间结果逐图详读](perioperative-biomarker-evidence.md)

## 05｜可复核的资源及限制

| 数据 | 到哪里找 | 对照检查 |
| --- | --- | --- |
| TCGA 2017 | [NCI GDC 论文关联数据](https://gdc.cancer.gov/about-data/publications/blca_2017) | 核对不同组学同一病例与标本的配对，不默认所有 412 名参与者均有同一模态；控制访问数据走官方流程。 |
| Chen 2020 | [GSE135337](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135337) | 核对癌旁组织是否与肿瘤同人，筛细胞后按人汇总，保留基质与周细胞/平滑肌的标记差异。 |
| DUTRENEO | [WES PRJNA1458521](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1458521) · [bulk GSE328930](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE328930) · [空间 Zenodo](https://doi.org/10.5281/zenodo.19693316) · [空间脚本](https://doi.org/10.5281/zenodo.19608038) | 先用论文图1组学交集梳理人和标本，再对照图6的区域与终点。不要把代表性样本的细胞数当人群样本量。 |

以上列的是原文与数据资源入口，未下载重跑原始组学。蛋白组、代谢组、表观单细胞和独立空间验证后续继续补，未把候选信号写成临床检测。核对日期 2026-12-05。
