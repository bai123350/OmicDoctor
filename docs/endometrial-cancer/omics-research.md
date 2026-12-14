# 子宫内膜癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-14。成人子宫内膜上皮性肿瘤；子宫肉瘤、宫颈癌另列。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从 TCGA 到单细胞与空间的证据链

2013 年的 [TCGA 队列](https://pubmed.ncbi.nlm.nih.gov/23636398/) 以 373 例肿瘤的基因组、转录和蛋白等测量建立分子区分。总体样本量不等于每个组学都有同样数量；群体信号也不能定位表达来自哪种细胞。复查可从 [GDC TCGA-UCEC](https://portal.gdc.cancer.gov/projects/TCGA-UCEC) 按患者、样本和检测平台重建对应，不能把多次测量当独立患者。

## 人体单细胞及空间原始数据

| 年及来源 | 可作专题时间横轴节点 | 限制 |
|---|---|---|
| 2021 [Regner 原文 Table 1](https://doi.org/10.1016/j.molcel.2021.10.013) / [表格全文](https://unclineberger.org/peroulab/wp-content/uploads/sites/1008/2022/01/Gyneologic-single-cell-landscape-Regner-MOCELL-2021.pdf) / [GSE173682](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE173682) | 11 名、RNA/ATAC 22 GSM、两模态来自同一肿瘤而非同一细胞。作者总体 QC 75,523 scRNA / 74,621 scATAC。内膜原发类型 6 人：5 个原发部位内膜样（Table 1 患者 1–5，IA）；1 个子宫浆液性癌卵巢转移（患者 6）。 | 另有 4 个卵巢原发、1 个胃 GIST 卵巢转移，不能混成子宫内膜癌。peak-to-gene 推断不等于实验验证，也不是空间转录组；原始读段 dbGaP phs002340.v1.p1、处理结果 GEO。 |
| 2022 [Ren](https://doi.org/10.1038/s41467-022-33982-7) | 正常内膜、非典型增生及内膜样腺癌 15 份，构建分化与肿瘤生态的单细胞对照；LCN2⁺/SAA1/2⁺ 是候选细胞状态。 | 横断面组织分级不是同一患者纵向追踪；轨迹支持来源假说，不等于人类谱系证明或诊断标志物。 |
| 2022 [Barkley](https://doi.org/10.1038/s41588-022-01141-9) / [GSE203612](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203612) | UCEC1/2/3 三份 inDrop（GSM6177620–22）、仅 UCEC3 配对一张 Visium（GSM6177623）。可作为与 Chen 2024 分开的技术及空间组织参考。 | “15 癌种”是整合泛癌范围，不是内膜癌样本数。单张 UCEC 空间切片不能复现两例 PD-1 响应差异。 |
| 2024 [Chen 原研究](https://pubmed.ncbi.nlm.nih.gov/38649737/) / [GSE251923](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE251923) | 2 人：A 响应/B 不响应，各自 scRNA 与 ST，一共 4 GSM。可读免疫细胞状态和空间邻近例子。 | 治疗反应与个体完全重合，不能验证通用预测标志物。 |
| 2026 [CD101 复分析](https://doi.org/10.3389/fmed.2026.2021372) / [腹腔细胞学复分析](https://pubmed.ncbi.nlm.nih.gov/42871041/) | CD101 使用 GSE251923 两例的 scRNA，空间的是 GSE287278 的 3 张非恶性参考；腹腔细胞学研究再用 Regner ATAC/RNA 和 Barkley UCEC3 Visium。 | 分开列为再分析节点，标明借用同一批样本；前者不证明肿瘤内 CD101 空间分布，后者的一张 UCEC3 不等于独立空间验证。 |


### 从数据到可复现结论的边界
先保留组织学、分型、分期、治疗暴露和取样部位。病例才是人群比较的独立单位；同人两组织、同切片多个 spot 和同一数据二次分析都不可增加独立验证样本量。多模态对齐能提出调控候选、空间邻近能提出细胞协作假说；仍需独立患者、正交测量，以及特定临床问题的外部验证。当前公开空间样本不足以估计免疫治疗个体获益。
