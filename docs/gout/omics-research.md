# 成人痛风｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-13。成人尿酸单钠晶体性关节炎：急性发作、间歇期、痛风石与共病；单列无症状高尿酸血症鉴别 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 遗传图：分清尿酸水平与从沉积走向发作

[URAT1 功能研究](https://pubmed.ncbi.nlm.nih.gov/12024214/) 将 SLC22A12 连到肾小管尿酸重吸收；[SLC2A9 原始研究](https://pubmed.ncbi.nlm.nih.gov/18327257/) 结合人群 GWAS 与转运实验。2024 年 [Nature Genetics GWAS](https://www.nature.com/articles/s41588-024-01921-5) 涉及约 260 万人、120,295 例已患痛风者，结合 eQTL 等证据为尿酸转运和炎症过程优先排序候选基因。重读时区分痛风 vs 普通对照、痛风 vs 高尿酸但无临床痛风，以及只用血尿酸作连续性状；这些设计不回答同一问题。以祖源分层、共定位和组织特异性复核，不把最近的基因或同方向表达当作因果。

## 细胞与代谢：从血中线索到关节局部

| 一手研究/数据 | 在哪些样本看到什么 | 二次分析重点 |
|---|---|---|
| [急性期血液与滑液，PMID 36550178](https://pubmed.ncbi.nlm.nih.gov/36550178/)；[PRJNA861849](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA861849) | 血液为 5 名健康者与 7 名急性患者，另分析 3 份急性患者滑液；局部检测到富集的 Th1/Th17、巨噬细胞等 | 病人级配对关系应以元数据核对；血与滑液的差别并非痛风特异性证据，缺少感染与 CPPD 滑液对照 |
| [间歇及进展期缓解，PMID 37756161](https://pubmed.ncbi.nlm.nih.gov/37756161/)；[GSE217561](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE217561) | GEO 列 9 份 PBMC 样本，三个组各 3 份；论文结合流式与 LC–MS/MS，报告 HLA-DQA1 高表达经典单核细胞及花生四烯酸相关变化 | 用 donor 而非细胞做统计单位；不要把花生四烯酸水平或体外结果当成个体治疗指标 |
| [发作—缓解，PMID 38329132](https://pubmed.ncbi.nlm.nih.gov/38329132/)；[GSE211783](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE211783) | PBMC 单细胞，报告 HLA-DQA1 阳性的非经典单核细胞及 Treg 状态变化 | 与 GSE217561 的经典单核细胞并不是同一个亚型/对照，不能直接宣称独立复制 |
| [circMAN1A2，PMID 42273075](https://pubmed.ncbi.nlm.nih.gov/42273075/)；[GSE178825](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178825) | 用 PBMC 芯片作发现，再比较各 30 人的急性发作、无症状高尿酸、健康对照 | 小规模样本，没有证明真实门诊对感染性关节炎、CPPD 等的鉴别效能 |

复用路线：核对招募批次、治疗前后、患者编号与是否重复入组 → 分开 PBMC、全血、滑液和痛风石组织 → 按供体和细胞类型做 pseudobulk，组成差异在患者层面评价 → 加入发作时点、药物、肾功能、性别、祖源等混杂因素 → 独立队列用流式/蛋白或组织定位验证。PBMC 制备不能代表关节全部免疫生态；通讯分析预测不是直接实验验证，细胞丰度变化也不等于单个细胞表达上调。人体痛风石的空间论文可用于追溯，但尚未验到该研究可直接重跑的空间矩阵；不能用血液或滑液数据代替。

## 人体痛风石：看空间区域，不把单细胞数当人数

[Xu 等原始研究](https://doi.org/10.1016/j.ard.2025.09.003)（2025-10-17 在线）在间歇期无痛风石组及痛风石组各收集 5 人滑膜，每组选活性最高的 3 份样本测 scRNA，共 44,221 个细胞，不是 44,221 名患者。再结合空间转录组和组织验证解析痛风石。在靠近沉积的冠层出现 SPP1⁺ 巨噬细胞及 MMP9、CHI3L1 相关信号，支持局部基质重塑的研究线索；组织部位和发作阶段不同不能直接外推，也没有验证这些标志能指导患者选药。公开 [PRJNA861849](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA861849)是既有急性滑液等资料，不是 Xu 痛风石空间矩阵。原文说明数据可按合理请求获取，不应标为公开可直接下载。另有[通讯](https://pubmed.ncbi.nlm.nih.gov/41276454/)与[作者回复](https://pubmed.ncbi.nlm.nih.gov/41314908/)，不是独立复制。复用其单细胞的后续化学成像研究不计作新空间转录组供体。

相关专题：[慢性肾脏病](../chronic-kidney-disease/README.md) · [高血压](../hypertension/README.md) · [2 型糖尿病](../type-2-diabetes/README.md) · [成人肥胖症](../adult-obesity/README.md)。
