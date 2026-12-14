# 肝内胆管癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-14。iCCA；肝门部/远端胆管癌、胆囊癌及混合肝细胞–胆管癌另列。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 样本来源优先于平台名称
[TCGA-CHOL](https://portal.gdc.cancer.gov/projects/TCGA-CHOL) 建立整体分子背景，但阅读时分开部位和切片。IDH1/2 与 FGFR2 的发现队列体现亚型富集，不是普通人群的检测性能。[IDH](https://pubmed.ncbi.nlm.nih.gov/22180306/) · [FGFR2](https://pubmed.ncbi.nlm.nih.gov/24122810/)

|原始研究|数据和设计|不能推出什么|
|---|---|---|
|[Zhang 2020](https://pubmed.ncbi.nlm.nih.gov/32505533/)|肝内肿瘤单细胞区分恶性上皮、成纤维细胞及免疫生态|配受体和旁分泌候选不能单独作病人用药依据|
|[Liu 2025](https://pubmed.ncbi.nlm.nih.gov/40551145/)|8 iCCA、9 肝门、4 远端、7 炎性对照；109,071 细胞，附组织 RNA 原位等验证。HRA010272 开放状态待核|不同病种/炎性状态不能简单并入“正常”；原位不是全转录组 Visium|
|[2026 空间多组学](https://pubmed.ncbi.nlm.nih.gov/41709577/)|成像质谱流式的单细胞蛋白、分区蛋白质组和另行整合的 scRNA；蛋白组存档 IPX0011444000|空间蛋白不是空间 RNA；与先前 IMC 队列有无交叠未核，不能算独立空间复现|

### 比较次序
先按患者、组织学和治疗时点做可追溯标本表；把同人肿瘤和邻近肝组织作为配对而非额外患者；空间分区的数量和蛋白面板与 scRNA 的基因数分开。按人做验证集切分，防止同一患者不同切片落入训练及验证两边。模型预后关联不是筛查、分子选药或治疗反应的已验证用途。
