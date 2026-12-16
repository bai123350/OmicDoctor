# Graves 病｜多组学

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-16。以甲亢为主线，眼眶病与特殊人群分开。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 从遗传到甲状腺原位图谱

- 中国 GWAS 发现 1,536 例、1,516 对照，报告 6q27、4p14 等信号；2018 精细定位重用既有 GWAS 资料，非独立病例累计。eQTL/mQTL/pQTL 整合提出 MMP9、TSHR、BACH2 等候选，不能把血液 QTL 定位为甲状腺致病细胞。[GWAS](https://pubmed.ncbi.nlm.nih.gov/21841780/) · [MHC](https://pubmed.ncbi.nlm.nih.gov/29987165/) · [QTL](https://pubmed.ncbi.nlm.nih.gov/41162548/)
- 2023 单细胞 5 例对 4 对照研究见滤泡 IFN、抗原处理程序，不能证明滤泡细胞在人内启动抗原呈递。2025 单细胞与 TCR 为 12 例患者（8 位 >10 年、4 位 <3 年）与 10 位非自身免疫甲状腺病对照，共 136,596 细胞；截面不能当纵向。原始文件权限未实测。[2023](https://pubmed.ncbi.nlm.nih.gov/37336012/) · [2025](https://doi.org/10.1002/advs.202508449) · [HRA010993](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA010993)
- GSE285196 是另一项 8 位手术 GD 患者的体外抗原刺激 BCR，未设甲功正常对照；体外克隆变化不等同致病 TRAb。2026 甲状腺空间研究提示 SPP1⁺ 巨噬与 CXCL13⁺ Tfh 候选 SPP1–CD44 路径；供体和切片分母、可下载原始计数与坐标尚未核实，不列为临床标志物。[GSE285196](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE285196) · [空间研究](https://pubmed.ncbi.nlm.nih.gov/42128213/)

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [HRA010993](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA010993) · [原文](https://doi.org/10.1002/advs.202508449) | 12 位 Graves、10 位非自身免疫甲状腺病对照，136,596 个细胞，组织 scRNA/TCR；登记而非已核实开放原始文件 | 核病程、组织和克隆 ID，病例为截面，不按短/长病程拼成时间序列 |
| [GSE285196](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE285196) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12293664/) | 8 位人手术病例，外周及甲状腺内血，离体抗原刺激、单细胞及免疫组库；有 GEO 入口，无非病病例对照 | 适合核配对组织与刺激结果；克隆序列或扩增不直接等同致病抗体 |
| [Ma 等组织空间论文](https://pubmed.ncbi.nlm.nih.gov/42128213/) | 论文报告人甲状腺 scRNA 与空间；可用于取证，未核供体/切片分母和原始矩阵坐标，不列为可直接下载 | SPP1 附近的 Tfh 信号是候选，不与已可获取的组库混为同一数据 |

## 当前研究空白与可检验问题

1. **有无可追踪的同人病程？** 组织手术快照不能说明哪类细胞先变；配对甲功、TRAb、治疗史，用患者层检验预先定义 TCR/BCR 变化并独立验证。[组织图谱](https://doi.org/10.1002/advs.202508449)
2. **空间候选是否有受体功能？** 先要多位患者可重算的同密度同组织坐标、免疫蛋白及对照，才讨论 SPP1–CD44；空间邻近不足以证明因果。[空间原文](https://pubmed.ncbi.nlm.nih.gov/42128213/)
