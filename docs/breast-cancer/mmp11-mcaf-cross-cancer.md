# 乳腺癌组学｜MMP11⁺ mCAF 程序如何在另一癌种比较

[乳腺癌入口](README.md) · [膀胱癌组学](../bladder-urothelial-carcinoma/omics-research.md) · [PubMed 40552583](https://pubmed.ncbi.nlm.nih.gov/40552583/) · [Google Scholar 检索](https://scholar.google.com/scholar?q=10.1002%2Fadvs.202502774)

## 01｜图 7B、D、F、H 究竟算了什么？

Xu 等用膀胱癌中 MMP11⁺ 肌成纤维样癌相关成纤维细胞（mCAF）的一个基因集，分别考察它在乳腺、胃、结直肠和肺腺癌里的转录组相似性。**每个癌种各自比较某个成纤维细胞亚群 vs 同一癌种其他成纤维细胞**，按表达 log₂FC 排全基因，再做 GSEA（基因集富集分析）。不要用目标群对所有细胞，也不是把输入改成显著差异基因后再做过度富集。图的横轴为 NES（归一化富集分数），点大小是 −log₁₀(FDR)。NES 大于零表示这个基因集偏向该亚群排名前端，不等于该亚群由膀胱 mCAF 分化而来。[原文 2.7 节、图7及方法](https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/advs.202502774)

![Xu 等原图7：四个癌种成纤维细胞分群和GSEA、TCGA生存及分期比较](xu-2025-figure-7.jpg)

图为作者原图、文件未修改。来源：Xu et al., Advanced Science (2025), Fig. 7, DOI 10.1002/advs.202502774，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。小图中的文字可在[出版 PDF 第11页](https://rcastoragev2.blob.core.windows.net/828d34a5d42ec501ebc0bf59ba90c2a0/ADVS-12-e02774.pdf#page=11)放大查看。

| 面板 | 原文 Methods 数据入口 | 原图报告的最强正向亚群 |
| --- | --- | --- |
| 7B · 乳腺癌 | [Pal GSE161529](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE161529) | FN1_CAF |
| 7D · 胃癌 | [GSE163558](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE163558) | 图中是 COL11A1_CAF；CXCL5_CAF 也呈正向，正文把前者简写为 COL11A⁺ |
| 7F · 结直肠癌 | [GSE188711](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE188711) | COL11A1_CAF |
| 7H · 肺腺癌 | [原文 Methods 所列 Code Ocean 数据 DOI](https://doi.org/10.24433/CO.0121060.v1) | CTHRC1_CAF |

乳腺的 GEO 条目列 69 份谱、52 名患者，Pal 团队后续数据论文列 69 份手术组织、55 名患者。这里保留两个出处各自的数字，不选一个当 Xu 图7的分母。全库混有正常、癌前、原发癌及淋巴结标本；应从公开样本与细胞元数据按组织来源、GSM、患者和治疗状态核对，不能用全库清单直接充当图7队列。Pal 原团队提供[质控、Seurat 对象及 R 代码索引](https://www.nature.com/articles/s41597-022-01236-2)和[代码仓库](https://github.com/yunshun/HumanBreast10X)，这些材料也不是 Xu 的图7脚本。[GEO 原始条目](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE161529)

## 02｜哪些输入已拿到，哪些不能冒充原图输入？

已核对[补充 PDF](https://rcastoragev2.blob.core.windows.net/828d34a5d42ec501ebc0bf59ba90c2a0/ADVS-12-e02774-s001.pdf#page=12)的文件校验值，并检查补充材料与原表。Table S3 是膀胱成纤维细胞亚群 signature，PDF 第12–13页的 **C3_MMP11_mCAF** 一列有 63 个不重复基因。[下载原表该列转录 TSV](table-s3-c3-mmp11-mcaf-proxy.tsv)。论文 2.4 节将 Table S3 与 TCGA-BLCA 分层联系起来；图7和其方法只说采用 MMP11⁺ mCAF signature，没有提供逐项成员、精确样本清单、图7专用基因过滤/并列名次处理和随机参数。**Table S3 是有出处的候选代理集合，不是已核实的图7原始基因集**。图1的 59 个膀胱癌高风险基因、图2的几个示例 marker 也都不能替代。补充 PDF 的 MD5 为 `8cee504873d48b805e1506e8bb24f6ea`。[原文 2.4、2.7、代码可用性](https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/advs.202502774) · [补充表](https://rcastoragev2.blob.core.windows.net/828d34a5d42ec501ebc0bf59ba90c2a0/ADVS-12-e02774-s001.pdf#page=12)

Table S3 的代理集合本身含 FN1、COL11A1、CTHRC1。由于这些基因也用于叙述亚群身份，得到富集不能只靠命名基因来解释。用代理跑探索时，报告保留和剔除各亚群命名基因两种结果，输出 leading-edge（主要驱动富集的基因）并报告实际检出基因交集，不能把代理组计算值转述为论文值。

## 03｜复核路线：图形复现、生物学稳健性、空间核对分开

1. **论文口径的数值复现**：等图7专用基因集与实际分析样本确定后，固定每个亚群及同癌种其余成纤维细胞、基因 ID/别名和筛选规则；按有符号 log₂FC 排序，记录 ClusterProfiler 版本、并列处理、可检测基因数、基因集交集、NES、FDR 与 leading-edge。论文通用方法报告 FindMarkers 和 ClusterProfiler 3.18.1，不能推定图7所有默认设置未改。先跑代理时显式标记「Table S3 代理」，不称复现。
2. **患者层面稳健性**：每个患者分别汇总目标亚群和其余成纤维细胞的原始计数，只在两侧都有足量细胞的患者配对比较；报告保留/排除的患者数和各组细胞数。这与逐细胞排名是互补分析，不替代论文口径。先冻结代理和比较方案，再做亚型与组织来源敏感性；多个亚群比较一并记录校正范围。
3. **空间定位**：Wu 等是另一套以乳腺为主的单细胞/空间数据。其单细胞图谱有 26 个原发肿瘤，包括 11 ER 阳性、5 HER2 阳性、10 三阴性；官方 Zenodo 六个原发癌的计数＋坐标/缩放因子＋斑点病理标签合计约 210 MB，用三个压缩包可开始，不必先下载原始计数重处理或大型病理 PDF。先核对切片/患者与条码，按病理区域比较 MMP11、FN1 与集合信号；Visium 斑点混合多个细胞，不能把富集直接叫作 FN1⁺ mCAF 的单细胞定位或血管因果。如果用于独立验证，先检查患者是否重叠。[Wu 单细胞与空间原文](https://www.nature.com/articles/s41588-021-00911-1) · [GSE176078](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176078) · [Zenodo 数据与文件说明](https://zenodo.org/records/4739739)

图7I–M 的 TCGA 结果另用 bulk 去卷积估计比例，再用数据选择的分割值做生存比较。不是组织直接计数、复发预测的外部验证，也不是膀胱的血管生成实验在乳腺重复成功。本文没有运行任何表达矩阵或原图富集数值，不把候选程序写成临床标志物。核对日期 2026-12-05。
