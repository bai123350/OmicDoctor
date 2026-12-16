# 分化型甲状腺癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-15。成人乳头状癌、滤泡癌与分化嗜酸细胞癌；髓样、未分化另列。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从患者到空间点，核对分母后再谈细胞互作

| 来源 | 设计和切片 | 能与不能读出的结论 |
| --- | --- | --- |
| [TCGA 2014](https://pubmed.ncbi.nlm.nih.gov/25417114/) | 496 个 PTC，多组学描述 BRAF-like/RAS-like 等轴 | PTC 不等于所有 DTC；表达亚群不是个别检测的自动分期 |
| [Liao 2025](https://pubmed.ncbi.nlm.nih.gov/40157360/) · [GSE250521](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250521) | 文章为 13 人、16 份新鲜标本；分析 17 个空间样本、57,997 spot。PTC-5 是混合 ATC-4 中单独分析的乳头状区域。GEO 描述 12 人，列 16 Visium、9 scRNA；人数口径不一致，原因未定 | 253,822 是整合单细胞数，含外部 ATC；17 不等于独立供体；ATC 邻域仅作比较，不归为 DTC |
| [PTC-3 Visium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980866) · [同标识 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980880) | 双模态共享 PTC-3，逐项查原始人/标本/section 元数据 | 跨模态同例而非新供体。ATC-4 中的 PTC-5 必须取得并验证实际 spot/组织区域掩膜 |
| [2026 SERPINA1/SOX4/FN1](https://doi.org/10.3389/fcell.2026.1929991) | 复用 GSE250521 的 13 个分析区域，RCTD/ISCHIA 和通讯推断 | 同队列，不作第二次独立空间验证；组内显著与否不能代替正式组间差异 |

**最小可复核路线：** 原始条目中记录 donor → specimen → section/region → barcode；选同一方案的标本，先看技术覆盖和形态，再按人合成表达或分层估计。正常邻近组织不是健康供体。若报告组织邻域，区分观测的 spot 邻接、去卷积细胞比例和预测配体受体；需要独立原位或扰动才能升级证据。不称 已跑矩阵或复现原结论。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GSE250521](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250521) · [原文](https://pubmed.ncbi.nlm.nih.gov/40157360/) | GEO 列 16 Visium 文库、9 scRNA 文库；论文的 17 个空间分析样本不等同文库，PTC-5 是混合 ATC-4 的 PTC 区。原文 13 人而 GEO 设计 12 人，暂未厘清。先试 [PTC-3 Visium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980866) 和[同标签 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980880)，按文件清单核计数及坐标 | 适合单样本探索上皮和间质；同标签不自动证明跨模态材料匹配，不能增加供体 |
| [TCGA-THCA](https://portal.gdc.cancer.gov/projects/TCGA-THCA) · [原文](https://pubmed.ncbi.nlm.nih.gov/25417114/) | 论文 496 例 PTC 的基因组特征；按 GDC 查各文件开放/受控、组织及病理，不当滤泡癌或全部 DTC 样本 | 检验分子亚型及总体 RNA 关联；bulk 无法定位单细胞或组织邻域 |

## 当前研究空白与可检验问题

- **FN1 等空间候选是否独立复现？** 2026 分析仍用 GSE250521，不是第二批人。先独立病例、分病理区/组织型核定位，再以供体为重复；不能把 ATC 中的 PTC 区当新病例。[复用研究](https://doi.org/10.3389/fcell.2026.1929991)
- **图谱能不能实际改善复发判断？** 对手术方式、碘治疗、Tg/TgAb 随访和预设复发终点分层，再比较病理基线与候选的外部校准；手术图谱与 TCGA 的相关性不证明临床增益。[2025 ATA](https://journals.sagepub.com/doi/full/10.1177/10507256251363120)
