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

## 可用数据集

上文的 DUTRENEO 更适合看肌层浸润性膀胱癌（MIBC）的治疗与空间读数；下面三个补充资源分别用于研究**复发、分型复现和细胞来源**，不是同一试验的三个治疗组。

| 数据与用途 | 标本构成 | 能下载什么，先排查什么 |
| --- | --- | --- |
| [GSE13507](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE13507)：复发与进展；[原始研究](https://pubmed.ncbi.nlm.nih.gov/20059769/) | 膀胱尿路上皮癌表达芯片共 256 条 GSM：165 份原发癌、14 人贡献的 23 份复发非肌层浸润性癌、58 份癌周外观正常黏膜、10 份良性疾病患者膀胱黏膜。 | 列有临床 XLS、基因分类表、Illumina 信号文件。先按人连接原发与复发组织、按分期拆分；膀胱内复发与进展到肌层浸润不是同一终点，癌周黏膜也不是无肿瘤人群对照。 |
| [GSE32894](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE32894)：复制分子类别；[原始研究](https://pubmed.ncbi.nlm.nih.gov/22553347/) | 308 份新鲜冷冻尿路上皮癌切除标本、308 条 GSM，Illumina HumanHT-12 v3 芯片；不能仅凭 GSM 数把每份标本当作一名独立患者。 | 有 308 份肿瘤的背景校正、未进一步归一化的信号矩阵；技术重复及正常样本另有预处理说明和数据。提交者明确与 [GSE32549](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE32549) **部分重叠**。用共享样本名去重，而不是只比不同的杂交记录名；勿用两个系列互作独立验证。 |
| [GSE130001](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130001)：肿瘤与基质基因来自哪些细胞；[原始分解研究](https://pubmed.ncbi.nlm.nih.gov/32111252/) | 两份 MIBC 标本、2 条 GSM。先依 CD45 分选，送单细胞测序的是 **CD45 阴性**组分；公开设计不支持推算总免疫浸润。 | [样本 1](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3729178)有 Cell Ranger 计数 MTX、基因及条形码；基因组版本 hg19；实读该样本 MTX 文件头为 32,738 个特征 × 3,532 个条形码。作者注明原始 FASTQ 在 dbGaP，不能据此宣称免申请下载。这里适合区分上皮/成纤维来源，不宜按细胞数做患者预后分析。 |

## 当前研究空白

1. **尿中的“复发风险”与组织内“侵入肌层”如何分开验证？** GSE13507 是组织数据。先把初发 NMIBC 患者作为队列，复发组织只作后续观测，分别建模首次复发与病理进展；按分期、分级、原位癌和膀胱灌注史核查可用变量。若要推向尿检，需独立前瞻收集同次尿液与膀胱镜/病理并随访，评估感染、血尿等干扰及额外漏诊，而不是直接将组织阈值移植到尿液。[数据设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE13507)
2. **化疗相关 GLUT1 升高：是局部缺氧、残余细胞富集，还是可预测疗效的标志？** [2026-12-18 的原始研究](https://pubmed.ncbi.nlm.nih.gov/43212306/)用离体组织切片与 Visium 观察顺铂/吉西他滨后的局部糖酵解程序；54 名接受新辅助治疗及膀胱切除的 MIBC 患者用于回顾性分析，另一组 38 人混有膀胱及上尿路尿路上皮癌。后者并非纯膀胱癌独立重复。下一步固定 TURBT 取材部位和 IHC 评分，盲评病理反应，分别报告上皮与间质、坏死比例；在新中心验证，并用适当治疗对照检验交互后，才讨论按 GLUT1 选药。
3. **“富基质”能否超越组织成分与切取深度？** 用带病理注释的全切片测量肌层、癌巢和间质占比，结合 CD45 阴性单细胞识别来源，再以另有免疫组分的队列检验免疫关系。测试同一患者不同切块的类别稳定性；训练和检验按人/中心切分并去除重叠 GSM。不能因一个 bulk 分数和生存相关，就称其能预测免疫治疗获益。[分型研究](https://pubmed.ncbi.nlm.nih.gov/22553347/) · [单细胞研究](https://pubmed.ncbi.nlm.nih.gov/32111252/)

核对日期：2026-12-24。已核对 GEO 系列设计、附件清单及所引原始研究的 PubMed 记录；抽查前两项的临床或预处理说明文件可访问，未见相关勘误或撤稿标记；未完整下载或重算芯片及单细胞矩阵。
