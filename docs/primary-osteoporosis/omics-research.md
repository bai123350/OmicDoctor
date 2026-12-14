# 原发性骨质疏松症｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 临床初核 2026-12-11；研究补更 2026-12-14。主要覆盖绝经后女性和年龄 ≥50 岁男性，区分骨密度、骨折与骨周转。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 遗传学：区分跟骨超声、DXA 与骨折

[2019 GWAS 与人鼠图谱](https://www.nature.com/articles/s41588-018-0302-x)以 426,824 人的跟骨超声估算骨密度寻找 518 个关联位点。该表型不等于临床髋部或脊柱 DXA。SOST/WNT 等通路有药物生物学线索，具体位点到因果基因仍要配合精细定位、功能数据、不同祖源及骨折验证。

## 组织与细胞示例：先看供体再看细胞

[GSE147287](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE147287)相关[人股骨头单细胞研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC8221309/)只含两位相关女性供体的骨样本，即 1 骨质疏松与 1 骨关节炎比较。可以查看骨髓/骨谱系与候选表达，不能用单细胞数补足年龄、骨关节炎或个体差异。[GSE156508](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE156508)是体外培养的原代成骨细胞表达芯片（GPL16686），不是 bulk RNA-seq，也不是单细胞。与 scRNA 交叉比较时按供体和组织区记录，避免把样本的培养状态混同原位成骨。

[2026 二次多组学与空间研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13604504/)整合多个公开数据。若使用作者报告的 TTYH3、MPG、SPP1，先标明每张图的物种、组织、平台和样本来源，尤其不把重复使用 GSE147287 说成独立临床验证。[UK Biobank 前瞻性血浆蛋白研究](https://pubmed.ncbi.nlm.nih.gov/42252044/)给出候选高风险亚型，是人群关联，不能直接确定个人何时开始用药。这里没有重新分析各队列。
相关专题：[慢性肾脏病](../chronic-kidney-disease/README.md)。

## 2026 原始研究：特立帕肽如何关联骨髓细胞与新骨

[Chan 等原文，图 3、5–9](https://doi.org/10.1038/s41467-026-79870-2)的鼠实验将两个过程拆开：Ebf3 谱系细胞的分化与成熟，以及破骨细胞、TGF-β 相关的骨小梁表面募集。四鼠合并成每组／时点一库，不按细胞数算独立重复。RNA velocity 是方向推断，不是直接移动测量；显微成像加单细胞转录组不等于无偏空间转录组。

[人体 GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE326234)的 6,530 和 4,560 个细胞分别来自两位治疗约三个月的供体。图 9 比的是外部参考，不是配对治疗试验；归档中的 338 与 1,019 个未标刺激状态细胞不能擅自并入原图对照。该研究不证明相同人体因果机制或可预测个体疗效。

复现鼠图时，图 3 注释的合计 79,816 和[归档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE326205)对齐后 79,341 行不一致，且并非每个组归档都较少，暂不归因于简单过滤；保留每组标签和条形码，报告采用的版本与实际分母。
