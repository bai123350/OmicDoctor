# 2 型糖尿病｜多组学与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md)

> 证据草稿 · 更新日期 2026-12-09。成人非妊娠 2 型糖尿病；1 型、妊娠期、单基因和胰腺疾病相关糖尿病另列。本文不替代医生诊断、个体化治疗或急诊评估。

## 从人胰岛到遗传
人胰岛单细胞原始研究提供不同供者、α/β 细胞的表达数据，[E-MTAB-5061](https://www.ebi.ac.uk/gxa/sc/experiments/E-MTAB-5061/Results)是资料入口。解离后比例不能代替组织学比例，供者是生物重复。[原始研究](https://pubmed.ncbi.nlm.nih.gov/27667667/)
2023 研究整合 34 名不同代谢状态供者的胰岛开放染色质等数据，提出两种 β 细胞亚型及丰度差异；这是横断面，不是追踪同一人由前期变成糖尿病。2024 多祖源逾 250 万人 GWAS 荟萃定位 611 个位点中 1,289 个独立关联信号。优先定位可连接细胞开放染色质、eQTL、表达与功能实验，而不能用遗传评分取代实验室血糖。比较时核对供者、BMI、药物、批次和独立验证；首版不声称重跑数据。[胰岛染色质](https://doi.org/10.1038/s41588-023-01397-9) · [多祖源原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10937372/)

## 2026｜胰岛 β 细胞：按供体计算，而不是按细胞计算

Bandesh 等用已故供体胰岛建图谱：48 位供体（已诊断 2 型 17、按 HbA1c 界定糖尿病前期 14、无糖尿病 17），质控通过的 245,878 个细胞不是独立受试者。按供体汇总的比较在 2 型和无糖尿病组之间发现 β 细胞 746 个 FDR <5% 的差异基因；其中 511 个另达到论文设定的效应大小（图 2A、EV7，316 上调、195 下调）。图中点是基因；样本构成、胰岛分离、批次与临床共病都可能影响结果。解离后捕获的相对比例不能估算整胰 β 细胞绝对数；部分候选基因的细胞实验也不能把表达变动直接变成临床标志物。[EMBO J 正式版及图表](https://doi.org/10.1038/s44318-026-00744-w) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41986506/) · [GSE221156](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221156)

早期 Segerstolpe 胰岛研究入口为 E-MTAB-5061；[GSE81608](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE81608) 则对应 [Xin 等](https://pubmed.ncbi.nlm.nih.gov/27667665/) 的另一项研究。后者的 RPKM 表不能作为原始 UMI counts 输入。比较目录时先对齐供体、文库、组织和矩阵类型。
