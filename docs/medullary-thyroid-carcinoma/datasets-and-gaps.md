# 甲状腺髓样癌｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE318583](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318583) 与 [GSE241184](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241184) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13559564/) | 人 MTC 和 PTC 单细胞对比各一位供体；GEO 入口，未核原始文件可获取或是否含病理坐标 | 只能探索候选表达；病种和供体混杂，不可训练临床分类器 |
| [Agrawal MTC 外显子](https://pubmed.ncbi.nlm.nih.gov/23264394/) · [可读原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC3565108/) | 可从原文及补充信息核报告的体细胞改变；不宣称原始 patient-level 测序和临床全字段开放 | 查询 RET/RAS 等报告变异，不能当临床诊断标签 |
| [Darabi 分子队列](https://pubmed.ncbi.nlm.nih.gov/38651727/) | 160 位送检病例（108 RET 突变，52 野生）；只列论文与汇总结果，未核实可下载个体级数据 | 可设计分层验证；bulk 去卷积不是真单细胞 |

## 当前研究空白与可检验问题

1. **分离病种与供体效应。** 靶向 C 细胞谱系候选需要同病种多患者、明确原发/转移及 RET 亚型、邻近正常与独立中心的单核/空间组织验证。两位病人对比不能做供体层有效推断。[单细胞原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13559564/)
2. **RET 野生型的预测标志尚需临床验证。** MAPK 表达或 RAS 频率只提出假设；在有用药及随访的独立病例中分开预测、预后与病理分级，不外推 RET 突变随机结果。[Darabi](https://pubmed.ncbi.nlm.nih.gov/38651727/) · [LIBRETTO-531](https://pubmed.ncbi.nlm.nih.gov/37870969/)
