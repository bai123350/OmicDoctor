# 甲状腺髓样癌｜多组学

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-16。C 细胞恶性肿瘤，RET 胚系与体细胞路线分开。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 组织基因组、bulk 和单细胞分别看

外显子研究中 RET/RAS 为主要驱动且常互斥，不代表绝对互斥。[Agrawal](https://pubmed.ncbi.nlm.nih.gov/23264394/)；Darabi 等队列 160 人（108 RET 突变、52 野生），野生型 HRAS 42.31%、KRAS 15.7%；免疫组成来自 bulk 去卷积，不是实测细胞数，不能据 MAPK 信号保证治疗获益。[Darabi](https://pubmed.ncbi.nlm.nih.gov/38651727/)

2026 单细胞研究对比一位 MTC 和一位乳头状癌供体，作者给出 [GSE318583](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318583) 与 [GSE241184](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241184)。CEBPB、PAX8 与免疫环境是候选差异，疾病和供体完全混杂；不把表达当原位验证，未核实多供体空间图谱，亦未下载确认原始文件。[原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13559564/)

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE318583](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318583) 与 [GSE241184](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241184) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13559564/) | 人 MTC 和 PTC 单细胞对比各一位供体；GEO 入口，未核原始文件可获取或是否含病理坐标 | 只能探索候选表达；病种和供体混杂，不可训练临床分类器 |
| [Agrawal MTC 外显子](https://pubmed.ncbi.nlm.nih.gov/23264394/) · [可读原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3565108/) | 可从原文及补充信息核报告的体细胞改变；不宣称原始 patient-level 测序和临床全字段开放 | 查询 RET/RAS 等报告变异，不能当临床诊断标签 |
| [Darabi 分子队列](https://pubmed.ncbi.nlm.nih.gov/38651727/) | 160 位送检病例（108 RET 突变，52 野生）；只列论文与汇总结果，未核实可下载个体级数据 | 可设计分层验证；bulk 去卷积不是真单细胞 |

## 当前研究空白与可检验问题

1. **分离病种与供体效应。** 靶向 C 细胞谱系候选需要同病种多患者、明确原发/转移及 RET 亚型、邻近正常与独立中心的单核/空间组织验证。两位病人对比不能做供体层有效推断。[单细胞原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13559564/)
2. **RET 野生型的预测标志尚需临床验证。** MAPK 表达或 RAS 频率只提出假设；在有用药及随访的独立病例中分开预测、预后与病理分级，不外推 RET 突变随机结果。[Darabi](https://pubmed.ncbi.nlm.nih.gov/38651727/) · [LIBRETTO-531](https://pubmed.ncbi.nlm.nih.gov/37870969/)
