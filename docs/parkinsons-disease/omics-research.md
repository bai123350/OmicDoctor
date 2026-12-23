# 帕金森病｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-12。成人帕金森病：临床诊治、标志物、多组学与转化证据 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 四条原始数据路线及复现入口

| 证据路线 | 设计 / 主要结果 | 数据和不能回答的问题 |
|---|---|---|
| **SNpc 单核 + 空间 + 原位验证（Kamath 2022）** | 全研究共 387,483 个细胞核，其中 22,048 个多巴胺神经元核；单核病理比较含 10 位 PD/路易体病供体和 8 位神经系统健康对照。将人源转录亚型投射至猕猴 Slide-seq 中脑并辅以人黑质 smFISH，支持 SOX6/AGTR1 亚群的腹侧定位；人体 PD/路易体病理病例中该亚群相对减少 | [原文](https://pubmed.ncbi.nlm.nih.gov/35513515/)；[GSE178265](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178265)；[作者代码](https://github.com/tkamath1/Kamathetal2022)。GEO 含不同物种/区域，先筛人源 SNpc，病理病例不能统称纯 PD。AGTR1 是此语境的细胞亚群标记，不是已验证的血液诊断标志 |
| **多脑区单核 + 全基因组（Prashant、Fullard 等 2024）** | 来自 100 位死后供体（病例和对照）的五脑区 snRNA 与 WGS；组织涵盖不同病理阶段，支持按区域及细胞类型研究病理与遗传的关系 | [原文](https://pubmed.ncbi.nlm.nih.gov/39580497/)；[AMP PD 平台](https://www.amp-pd.org/)；[研究代码](https://github.com/DiseaseNeuroGenomics/AMP-PD_SciData)。逐个供体核对脑区/数据可用性，同一人不同部位不是独立受试者；病理阶段横截面不能当纵向演变 |
| **前额叶单核 + 蛋白组（2024）** | 晚期 PD 6 人，与年龄匹配对照 6 人；单核 RNA 区分来源，组织蛋白组提供正交信息。组织匀浆的蛋白信号无法直接证明来自某一 RNA 细胞群 | [原文](https://pubmed.ncbi.nlm.nih.gov/39475571/)；[GSE202210](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202210) 是转录测序入口，不是蛋白矩阵；后者查原文 Data availability。病例数是 6 而不是单核数，不外推到早期/诊断 |
| **东亚中脑单核 + 空间 + GWAS（Yoo 等 2026）** | 跨正常、偶发路易体病理（iLBD）、PD 比较尸检中脑，结合 10x Visium 与 MAGMA 研究区域、细胞状态及祖源关联。每组空间结果只来自 1 位供体，6 张切片不是 6 位供体 | [原文](https://pubmed.ncbi.nlm.nih.gov/42928249/)；[K-BDS KAP240761](https://kbds.re.kr/KAP240761)。将 iLBD 视作研究用病理代理而非同一人的早期测量，微胶质拟时序不能证明因果；空间 spot 不是单细胞，解卷积提示邻域但不能直接验证相互作用 |

## GWAS、单核与体液标志物该怎样接起来

[Nalls 等 GWAS](https://pubmed.ncbi.nlm.nih.gov/31701892/) 纳入 37,688 个病例、18,618 个英国生物银行代理病例和约 140 万对照，得到 78 个区域中的 90 个独立风险信号。代理病例是有一级亲属患病而本人没有 PD 的人，不是确诊病例；祖源间 LD、等位基因频率和效应可不同。GWAS 位点与相关表达的同向性、eQTL 共定位、表观调控定位和细胞类型富集可缩小候选范围，但都不证明某基因在人类可干预。将 SNpc 亚群结果与区域、病理、药物暴露和遗传分型核对；外部验证优先区分非典型综合征及独立祖源，避免重复使用同一批病理组织或共享的对照。

[PPMI 数据获取](https://bank.ppmi-info.org/access-data-specimens/download-data)为符合条件的研究者提供临床、影像、组学、遗传、传感器和标志物等个人层面数据；[GP2 浏览器](https://gp2.broadinstitute.org/)可按祖源查变异参考。下载或申请前先核对数据字典、访视/采集时间、授权版本和缺失模式；对齐 SAA、DAT 和运动量表时不能用可疑的「最近访视」代替预先指定的测量窗口。

## 分析时把供体而不是核、spot 或图当成独立单位

先做样本表（供体 → 脑区 → 切片/文库 → 细胞核或 spot），标明 PD/DLB、病理阶段及合并 Alzheimer 病理、年龄、性别、死亡后间隔、脑库/批次和可知的用药。细胞相对丰度解释与同一亚群内部表达解释要分离；做表达差异可在供体×脑区×细胞类群按原始计数聚合、在模型中处理同一供体相关性，报告每组供体数并做敏感性分析。空间层面需要独立供体及原位或正交验证；跨区伪时序、解卷积邻近及推测的配体受体仅用于形成假设，不能画成已证实的病理因果链。

**图像阅读入口：** [Kamath 原文 Fig. 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC9076534/#Fig3) 将按供体比较的细胞比例与 smFISH 图像并列；不能从单张组织图判断群体大小。[Yoo 原文](https://www.nature.com/articles/s41392-026-02794-2) 的 Visium 及解卷积分布要对照供体与切片编号，不把同一供体两张切片算作复制。
相关专题：[缺血性卒中（脑梗死）](../ischemic-stroke/README.md) · [成人抑郁障碍](../major-depressive-disorder/README.md)。

## 可用数据集与访问状态

2026-12-23 重查人/非人单核、病理与纵向临床入口，补充下载到的文件边界。

| 入口 | 独立单位及适用问题 | 可访问内容 / 复核结果 |
|---|---|---|
| [GSE178265](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178265)，[Kamath](https://pubmed.ncbi.nlm.nih.gov/35513515/) | 人 SNpc 病例 10（含 PD/LBD）与 8 对照，另有人尾状核及鼠、猕猴、树鼩；101 条 GSM 并非 101 个病人。 | 系列列每物种合并的 DGE 稀疏矩阵、基因、条形码（Homo、Macaca、Rattus、Tupaia），人原始读段拟交 dbGaP（GEO 明示隐私限制）。样本级 [GSM5386650](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5386650) 是 SNpc、status=LBD、hg19、FACS Positive；[GSM5386624](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5386624) 是树鼩、tupBel1。两者不可拼到相同参考的病例组；单样本补充栏 NONE 不是系列没有文件。未下载整套人矩阵。 |
| [GSE202210](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202210)，[原文](https://pubmed.ncbi.nlm.nih.gov/39475571/) | 12 位人死后前额叶（晚期 PD 6、对照 6），单核 RNA、另有组织蛋白组。 | GEO 12 个测序记录，公开过滤计数文件。实取对照 [GSM6106340](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6106340) 的 genes 与 barcodes：33,538 个特征行、4,813 个条形码行，参考为 GRCh38-premRNA，不是蛋白质；矩阵文件已列出但此轮未完成计数核验。 |
| [AMP-PD](https://www.amp-pd.org/) · [五脑区 WGS/snRNA 原文](https://pubmed.ncbi.nlm.nih.gov/39580497/) | 100 位死后供体跨脑区，适于比较区域选择性、遗传与表达。 | 平台访问/申请层级按项目文件核实，[研究代码](https://github.com/DiseaseNeuroGenomics/AMP-PD_SciData) 公开；不能默认 WGS 与五区均完整配对，未实际申请下载。 |
| [PPMI](https://bank.ppmi-info.org/access-data-specimens/download-data) · [GP2](https://gp2.broadinstitute.org/) | 纵向临床/影像/体液，GP2 为遗传研究平台；按入组人及访视追踪，二者可能存在共享队列，不能直接合并人数。 | PPMI 需注册/协议、按数据字典核查访视与样本；GP2 的公共汇总与个人数据权限不同。本轮只核对入口，不宣称所有模态均齐备。 |

## 当前研究空白

- **易感神经元因果/绝对变化。** SOX6/AGTR1 亚群的人黑质比例下降可能受病理、捕获、死亡后间隔影响；同批跨物种空间投射不是独立人体病例。需在独立病理分层 SNpc 供体中，以组织学绝对密度和分层 RNA 双重核实；供体级模型处理合并 LBD/AD、年龄、死亡后间隔。[Kamath](https://pubmed.ncbi.nlm.nih.gov/35513515/)。
- **脑区信号是否解释临床进展。** 死后多脑区数据是不同人的横截面，不可把病理分期作同一人随访。将锁定的脑区细胞状态评分与独立 PPMI 访视中的 SAA/DAT/运动轨迹联系前，须明确可测的体液代理、采集时点和外部验证；区分临床预测与诊断增益。[五脑区研究](https://pubmed.ncbi.nlm.nih.gov/39580497/)；[PPMI](https://bank.ppmi-info.org/access-data-specimens/download-data)。
- **细胞 RNA 与组织蛋白差异。** GSE202210 仅 6+6 晚期供体，蛋白组织匀浆信号不归属于单核亚群。需独立早期与非典型帕金森症供体，在既定脑区做细胞定位和蛋白/病理的正交检测，按供体分析，不能直接推到早诊或药物靶点。[原文](https://pubmed.ncbi.nlm.nih.gov/39475571/)。
