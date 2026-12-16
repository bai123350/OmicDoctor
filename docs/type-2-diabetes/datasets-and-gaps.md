# 2 型糖尿病｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 数据集 | 文件与人群 | 适用范围 |
| --- | --- | --- |
| [GSE221156](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221156) · [原文](https://pubmed.ncbi.nlm.nih.gov/41986506/) | 人胰岛 48 名死后供体（17 T2D、14 糖尿病前期、17 非糖尿病），245,878 细胞；54 个 GSM 不是人。公开约 2.9 GB MTX/TSV 和 SRA 索引 | 按供体及细胞类型 pseudobulk；相对细胞比例不等于整胰绝对细胞数或病程 |
| [GSE81608](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE81608) | 人胰岛单细胞；公开 RPKM 表约 35.5 MB，并非原始 UMI | 可描述表达，不将 RPKM 输入依赖整数计数的模型 |
| [E-MTAB-5061](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-5061) · [原文](https://pubmed.ncbi.nlm.nih.gov/27667667/) | 胰岛 scRNA 处理数据与 SDRF 样本/供体表，验证文件入口，不保证整包实测 | 用于跨平台候选复核；先去重并核供体、建库和病程来源，不假设每条记录独立 |

## 当前研究空白与可检验问题

1. **横断面供体不能分离病程、药物和死亡/取材效应。** 在 GSE221156 分层核对 HbA1c、BMI/年龄与治疗缺失；按供体及技术批次分析 β 细胞候选，使用来源独立的队列与组织形态量化，不把某细胞比例解释为绝对增减。[原文](https://pubmed.ncbi.nlm.nih.gov/41986506/)
2. **分子关联尚未证明增益。** 需要用早期、独立前瞻人群预先固定模型，比较 HbA1c 等临床基线的校准及决策增益，把胰岛取材与临床血液检测分开。[胰岛对照研究](https://pubmed.ncbi.nlm.nih.gov/27667667/) · [血浆代谢风险原始研究](https://pubmed.ncbi.nlm.nih.gov/43040099/)
