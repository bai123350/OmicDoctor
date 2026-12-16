# 子宫平滑肌肉瘤｜多组学

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-16。限子宫原发；非子宫平滑肌肉瘤另列待写。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 多组学复核路径

GSE270865 研究 11 个特选 uLMS 与相邻奇异核平滑肌瘤病例，仅 4 例通过空间 RNA 质控。相邻区域共有变化及恶性区改变支持这些切片内的演变假设，不能估计普通肌瘤恶变率；空间点不是病人数，干性表达不是谱系追踪。未逐文件下载原始矩阵和坐标。[原文图 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/) · [GSE270865](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270865)

[dbGaP phs004989.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004989.v1.p1) 登记人类原发、复发和转移组织的滴液 scRNA。登记证明设计，不等同公开供体分母或药敏效应；个体级访问受 dbGaP 管理。复核先按供体、病理亚型与治疗分层，确认是否同人不同病程。功能验证和外部重复是不同证据层；不声称已重跑。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE270865](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270865) · [图 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/) | 人 uLMS 与相邻 LM-BN，11 个特选病例只有 4 个通过空间 RNA 质控；登记入口，原始矩阵及坐标未逐文件试下 | 可核同一病例内区域；不可估普通肌瘤恶变率，不把位置数当人 |
| [phs004989.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004989.v1.p1) | 登记原发、复发和转移的人体滴液 scRNA；个体级按 dbGaP，未核各组供体分母 | 可作为受控分析候选，不将登记当公开矩阵、已验证分型或药敏 |
| [TCGA 肉瘤原文](https://pubmed.ncbi.nlm.nih.gov/29100075/) · [GDC](https://portal.gdc.cancer.gov/projects/TCGA-SARC) | 论文 206 是跨亚型合计；按病理字段筛子宫原发，核每个模态的可下载层以及受控文件 | 支持基因组与拷贝数复核，不能把软组织 LMS 或所有 SARC 合并解读为 uLMS |

## 当前研究空白与可检验问题

1. **邻近区域变化能否代表演变路径？** 空间图谱选择有邻近 LM-BN 的特别病例且只有 4 例通过质控；需要独立人群、谱系或等位基因克隆证据及相似良性组织对照，不能从连续空间表达判断普遍恶变。[原图](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/)
2. **HRD 何时能用作伴随标志？** 22 例单臂的 RAD51/疗效关联需不同治疗对照、固定阈值与独立验证，同时保留子宫与软组织亚型边界。[单臂试验](https://pubmed.ncbi.nlm.nih.gov/37467452/) · [后续随机登记](https://clinicaltrials.gov/study/NCT05432791)
