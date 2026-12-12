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
