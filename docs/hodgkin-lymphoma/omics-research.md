# 经典型霍奇金淋巴瘤｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-19。重点是经典型霍奇金淋巴瘤（cHL）的病理、分期、疗效评价及真实证据；结节性淋巴细胞为主型及其他淋巴瘤不共用本路径。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 可用数据集与访问状态

| 数据与原文 | 研究设计、可得材料 | 合理用途与限制 |
|---|---|---|
| [Aoki：EGA EGAS00001004085](https://ega-archive.org/studies/EGAS00001004085)；[原始论文](https://pubmed.ncbi.nlm.nih.gov/31857391/) | 人淋巴组织 22 份肿瘤、5 份反应性淋巴结对照，10x 3′ scRNA，分析超过 12.7 万个细胞；[EGAD00001005739](https://ega-archive.org/datasets/EGAD00001005739) 为 BAM；RLN-1 有技术重复，登记 28 个单位不是 28 名独立受试者。[EGAD00001006221](https://ega-archive.org/datasets/EGAD00001006221) 是同批样本合并的计数及簇分配。 | EGA 可公开查目录，下载受 DAC 审批，未下载重算。可研究 LAG3 阳性 T 细胞的标本间差异；反应性结节并非未受刺激的健康对照，两个 accession 不是两个验证队列。 |
| [多重成像：Zenodo 14659459](https://zenodo.org/records/14659459)；[论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11369618/) | 人 cHL，30 位患者、587 个视野、29 种蛋白的 Cell DIVE 多重免疫荧光；另列 32 人的 NanoString IO360 靶向表达，勿合计为 62 人。公开记录中可先取 HodgkinLymphoma_Samples.xlsx、HodgkinLymphoma_FOVs.xlsx、面板表与按患者组织的 HL_ 文件。 | 是空间蛋白、不是空间转录组。先核对病例及视野映射，再以患者为统计单位比较 HRS 周围的邻域；不同版本非独立验证。核了仓库清单，未下载或复分割图片。 |
| [初诊与复发 GSE125651](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE125651)；[原文](https://doi.org/10.1007/s12308-019-00350-2) | 人 FFPE 组织 NanoString 594 基因免疫面板；GEO 有 26 个 GSM、约 320 KB 的 RCC 打包与处理表。论文质控后有 13 位患者可做表达配对，其中一人有两次复发，形成 14 对比较；并非 14 个独立患者。示例 [GSM3579623](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3579623) 可查复发与 pair9 标签、约 6.6 KB RCC 及处理值。 | 初步可拉取配对索引、小 RCC 和处理表；先对患者、病程和 QC，不能从 26 个标签自动推为 13 个一一配对。其历史治疗情境不代表今天免疫联合治疗后复发。本轮核验页面/清单，未重跑。 |

## 当前研究空白与可检验问题

1. **HRS 周围的 T 细胞状态是否可迁移？** Aoki 研究发现在部分 MHC-II 缺失的 HRS 邻近有较多 LAG3 阳性 T 细胞。用另一批诊断前组织，先核实成像面板是否实际覆盖每一指标，再按同一患者内部组织区室比较 HRS 近邻与远区，同时控制局部细胞密度、EBV 与取样视野。报告患者数和跨患者区间，而非把几十万个细胞当重复；原论文有空间和功能证据，单靠共定位仍不能推导药物能改善生存。[Aoki](https://pubmed.ncbi.nlm.nih.gov/31857391/) · [空间观察队列](https://pmc.ncbi.nlm.nih.gov/articles/PMC11369618/)
2. **ctDNA 能否在 PET 之外安全改变治疗？** 事先固定检测平台、采血时点、阳性阈值，先在独立患者中比较 PET/临床分层与增加 ctDNA 后的校准、漏诊和额外复查；如要证明治疗用途，则需前瞻比较按标志物调整与标准路径的复发、毒性和长期生活质量。现有队列支持动态风险预测，不是已验证的独立处方依据。[366 人研究](https://pubmed.ncbi.nlm.nih.gov/38081297/)
3. **两种新的进展期方案，能否少毒而不损失长期控制？** ASH 2026 将 HD21 的 BrECADD 臂与 S1826 的 N-AVD 臂做加权跨试验比较：在限制为 18–60 岁、HIV 阴性、Ⅲ/Ⅳ期患者后分别为 620 与 310 人。三年 PFS 估计 94.9% 与 90.6%，但放疗比例 14% 与 1%，毒性记录与随访也不同。不能称为随机头对头试验。另一个 N-BRAVE 报告的是随机非劣效试验**设计**（计划 370 人，主要终点为疗程结束的完全代谢缓解，并非生存），本轮未从该摘要获得疗效结果。[会议比较](https://onlineprogram.hematology.org/paper-details.aspx?pid=688980) · [试验设计摘要](https://onlineprogram.hematology.org/paper-details.aspx?pid=688849)

**核查范围：2026-12-19。** 以中文和英文病名检索中国共识期刊原文、EHA、FDA、PubMed、GEO、EGA、作者数据仓库及 ASH。指南、监管决定、原始队列、同一试验随访和会议摘要不互当独立证据；未获取原始数据，不代表全面系统综述或临床审核。
