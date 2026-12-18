# Wilms 瘤（肾母细胞瘤）｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿 · 核对 2026-12-18。限教育与科研阅读，不替代专科评估。

## 可用数据集与访问状态
| 入口 | 可用证据与起步文件 | 限制 |
| --- | --- | --- |
| [TARGET-WT 原文数据页](https://gdc.cancer.gov/about-data/publications/TARGET-WT-2017) | 2017 分析为 117 高危发现病例与 651 靶向验证病例；发现组其中 112 mRNA-seq、114 miRNA-seq、115 甲基化、80 WGS/37 WXS，模态分母不同。先下载开放文件清单，按病例×样本类型×标本匹配；受控文件经 dbGaP Authorized Access。 | 发现为以后出现复发的有利组织学或弥漫间变高危，不能把 117 直接称为 117 份复发组织，也不能将 GDC 计划页总体数、验证数和各模态相加当人数。 |
| [MP2PRT-WT](https://gdc.cancer.gov/about-data/publications/MP2PRT-WT-2022) · [Gadd 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9244995/) | AREN03B2 复发研究；51 人复发样本 WGS，其中 45 人有配对诊断样本，另 31 人的复发标本做靶向验证。可先查文章补表的片段级拷贝数、样本 QC 与项目文件访问标签；原始序列不能一概宣称免授权。 | 38/51 复发标本、21/45 可获得原发标本有 1q 增益，不是 45 对逐例转换比例。不是 TARGET-WT 全部病例，也不自动保证不同研究无重叠。 |
| [GSE273662](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE273662) · [Adam 2026](https://insight.jci.org/articles/view/188078) | 9 份初治且有利组织学肿瘤（71,098 核），5 份组织学正常外观的癌旁肾（4 配对、1 另外）；另用公开 17 周胎肾 4 个重复建参照。作者给 GEO 和补充标志物/病理表；未实测矩阵下载。 | 胎肾重复不报成四个独立供体；癌旁非健康儿童取样；9 份不是复发、间变或化疗后队列。 |
| [GSE200256](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE200256) 及 [ScPCA SCPCP000006](https://scpca.alexslemonade.org/projects/SCPCP000006) | GEO 有 40 条冻存肿瘤单核样本记录；ScPCA 本轮列 43 条可下载样本，含单核和 Visium，可选处理对象，样本标题须核对同病例的不同区/技术重复。 | 两个入口有重用，不能相加或当互为外部验证；门户记录数非患儿数，未全量下载和逐文件对齐。 |
| [GSE178349](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178349) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10369255/) | 3 个传统 Visium 条目 GSM5388190–92，其中两份 Wilms 肿瘤标本及一份正常人胎肾参照；从 GEO 先选单标本，核表达、组织图和坐标同源再分析。 | spot 不是细胞、胎肾不是年龄匹配对照；两份肿瘤不能验证人群预后或给药反应。 |

## 当前研究空白与可检验问题
1. **原发到复发：** 用 MP2PRT-WT 相同患儿配对、仅 WGS 一致测定和净度敏感性，检验 1q 增益与治疗/复发位置关系。无匹配样本不得补零；原发单块阴性不能排除既存小克隆。随后在连续入组独立队列测试术前/术中/随访 ctDNA 能否提前、可重复检测且减少临床负担，不能用 DNA 关联替代前瞻结局。
2. **耐药究竟是病人差异还是克隆改变：** 以独立患儿为统计单元，比较治疗前/后带病理定位的母细胞区；snRNA 注释用参考、病理和免疫染色交叉核验。胎肾前体相似和伪时间不证明真正起源；不能从蛋白或 RNA 标志物表达推出有可治疗的 NTRK 融合或任何药物获益。
3. **标志物能否改变方案：** 在 COG 先期诊断材料与 SIOP 化疗后材料中分别锁定阈值、测定纯度、模型和外部验证，比较 EFS/OS、心肾迟发毒性及加疗带来的真实净益。仅与复发相关不足以判定会从某种药获益。
