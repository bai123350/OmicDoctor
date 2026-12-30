# 多组学研究｜从基因、受体和细胞状态，到病灶的空间异质性

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [发现时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 三种尺度回答三类问题

**DNA：肿瘤带有哪些改变？** 在经病理复核的112例外显子中，TP53变异癌常伴复杂的拷贝数结构，CTNNB1变异群更常局限于早期。另一项26个肿瘤、15份配对正常样本的研究，提示一部分病灶有近似高级别浆液性癌的拷贝数改变，另一些有高突变表型。没有配对正常组织的样本会增加体细胞判定的不确定性；每例的分子构成与某一群体频率不是同一个结论。不能因一个肿瘤含 PIK3CA 变异就借用透明细胞癌药物路径。[Hollis](https://www.nature.com/articles/s41467-020-18819-5) · [Pierson](https://pubmed.ncbi.nlm.nih.gov/32139151/)。

**RNA加表观组：肿瘤现在处在什么状态？** EnOC 和透明细胞癌均可能和内异症有关，也会共享 ARID1A 等异常，但临床和细胞表达不同。研究同时检查了肿瘤表达与甲基化，EnOC 的表达谱更像正常增殖期内膜，而透明细胞癌偏向分泌期并出现 ESR1 启动子甲基化富集。它比较的是**相似程度**，不是在人身上看见一个特定细胞一路演化成癌。先比较同一组织型/病理级别内的差异，再考虑肿瘤纯度、激素环境、间质和取材批次；不要看到 RNA 显著即宣称表观修饰导致转录。[原始研究](https://pubmed.ncbi.nlm.nih.gov/37874327/)。

**组织空间：同一位病人的不同位置是否有同一种变化？** 2026年研究先对39个病例做大块取样，再选出13个有适配热点且切片合格的病例作区域检测。末层139个合格肿瘤区中，92个在卵巢、47个在子宫；它们依然来自13例，而不是139次独立重复。热点缺失不说明整瘤没有相关通路；热点信号出现于间质不能判定突变属于成纤维细胞。应先画“人→器官→区室→检测孔”的层级图，再按患者聚类估计不确定性。[原始方法与Fig. 2](https://doi.org/10.1002/1878-0261.70347)。

**如何把三者接起来？** 先固定一个问题，例如“在相同分级的 EnOC 中，核内 β-catenin 是否伴 Wnt 靶基因表达升高”。GSE6008 可以做有人体DNA注释的初步比较；GSE226870 可看 EnOC 与透明细胞癌表达是否不同，但没有相同基因型注释就不是直接重复。独立队列需要同人切片 IHC、基因型、转录和临床信息，且按患者留出验证；按探针或切面随机拆分会导致训练和验证看到同一人。[Wnt 原始研究](https://pubmed.ncbi.nlm.nih.gov/11943708/) · [表达数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6008)。

## 可用数据集：先找对分母，再决定下载什么

| 项目与材料（均为人源） | 分母、对照与文件核验 | 适合分析 / 不适合外推 |
|---|---|---|
| [GSE6008](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6008)；卵巢肿瘤 GPL96 表达芯片。[使用该系列的研究](https://pubmed.ncbi.nlm.nih.gov/17418409/) | 下载并完整解压 series matrix，22,283探针 × 103个样本：37个 EnOC、41个浆液性、13个黏液性、8个透明细胞、4份正常卵巢。示例 [GSM139417](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM139417) 为G1、I期 EnOC，有 CTNNB1 记录及 CEL 文件入口。 | 可在有明确测定的 EnOC 内区分 Wnt 状态；处理值是归一化后的 log 表达、不是计数。N/A 不作野生型。4份正常卵巢不是同人癌旁内异症。多个分析共用该系列不是独立验证；CEL未逐个复核。 |
| [GSE157153](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE157153)；FFPE 表达与临床配对表。[同系列关联论文](https://pubmed.ncbi.nlm.nih.gov/33331115/) | 完整表达文件20,805行 × 66个组织样本列，首列有20,803个不同取值，不能按行数称唯一基因；66列与临床表66个 sample_title 集合完全一致。17个透明细胞癌、12个 EnOC，另有9份内异症、18份非典型及10份癌旁内异症。 | 癌旁10份分别对应3个 EnOC 与7个透明细胞肿瘤（按配对 GSM 回查目标病理，不按行顺序归组），不是全部29例都有配对；如 [GSM4756724](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4756724) 在临床表配到 [GSM4756747](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4756747)（I期G1 EnOC），后者行的反向字段为空。不能把66组织说成66个独立供体或连续癌变进程。论文重点为透明细胞癌，其 TSPAN1 结果不能直接移给 EnOC。 |
| [GSE226870](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE226870)；同研究的 [GSE226823](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE226823)。[原始研究](https://pubmed.ncbi.nlm.nih.gov/37874327/) | RNA-seq 的作者 log2RPKM 表完整读取：55,476个不同 ENSEMBL 行 × 57个样本列，另有 ENSEMBL 与 SYMBOL 注释；与 GEO series matrix 的样本名称、顺序逐列相同，29个 EnOC、28个透明细胞。450K DNA甲基化记录为127个肿瘤标本（48 EnOC、19透明、60高级别浆液）；未下载完整 IDAT。 | RNA矩阵不是原始计数，不可直接作为 DESeq2 输入。RNA和甲基化来自同一研究，未逐人确认交集，不是两个独立外部验证。与月经周期正常组织的相似性提示状态，不等于沿时间追踪癌变。 |
| [EGAD00001006389](https://ega-archive.org/datasets/EGAD00001006389)，爱丁堡112例 EnOC 肿瘤外显子 FASTQ；[Hollis 原文](https://www.nature.com/articles/s41467-020-18819-5) | 公开可见的是档案和数据访问委员会申请入口，未申请/读取受控原始序列。病理复核后的112例，不是505份历史检索记录全部；应区分有无同人正常参照。90例激素受体加 WES 的研究使用了既有材料。 | 可申请做变异、拷贝数、组织学及结局整合；没有证明治疗诱导的耐药，更不能把112+90相加成验证人数。[90例研究与材料来源](https://www.nature.com/articles/s41698-021-00187-y) |
| [多区室热点研究、Fig. 2与表 S1/S2](https://doi.org/10.1002/1878-0261.70347) | 39例 EnOC（其中8例子宫同期），另有3例子宫原发并内膜增生的比较材料。39中15例有可测热点，2例材料不足，13例进入激光捕获/数字PCR。肿瘤上皮/毗邻间质/远端间质分别取166/66/22个区域，过质控139/32/20；区域并非患者。 | 单区约20–30个细胞，不是 scRNA-seq 或 Visium。S1 提供按区域的PCR数据，S2记录共享变异；原始测序因隐私/机构规定不公开，按作者说明合理请求，不称为公共 FASTQ。 |

**直接文件**：[GSE6008 处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE6nnn/GSE6008/matrix/GSE6008_series_matrix.txt.gz) · [GSE157153 表达](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE157nnn/GSE157153/suppl/GSE157153_endometriosis_associated.txt.gz) / [配对注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE157nnn/GSE157153/suppl/GSE157153_clinical_metadata.txt.gz) · [GSE226870 log2RPKM](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE226nnn/GSE226870/suppl/GSE226870_log2rpkm_N57.tsv.gz) / [样本注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE226nnn/GSE226870/matrix/GSE226870_series_matrix.txt.gz)。本轮检查结构、分组和配对，不代表重算论文差异或预后。公开可读≠无条件再分发；未转存患者条目或原始矩阵。

## 当前研究空白：如何把问题变成可验证的设计

1. **内异症为何偏向两种癌而不是一种？** 在 GSE157153 先按配对字段做三对 EnOC 与各自毗邻组织的差异，再与七对透明细胞癌比较，并以人/配对为统计单位；不能用来自同一个体的两块组织扩充分母。随后的验证应在另一个中心招募，考虑同期卵巢周期、病灶成分和级别；已有横断面样本不提供从内异症到癌的转化率。[组织配对](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE157153) · [细胞状态研究](https://pubmed.ncbi.nlm.nih.gov/37874327/)。
2. **邻近间质检测出热点，究竟是哪些细胞？** 在多区室研究的10例间质评估中，6例的邻近区测得热点信号 VAF≥15%；这是描述性操作阈值，不是判断间质细胞带突变的门槛。单区20–30细胞、微量DNA、局部拷贝数与上皮混入都可改变 VAF。下一步应按患者比较独立切面、远端间质和纯化细胞，在正交技术复核后再判断来源。现有数据不能从邻近细胞推导细胞通讯方向。[日本研究方法、Fig. 4 和局限](https://doi.org/10.1002/1878-0261.70347)。
3. **PR高、CTNNB1变异能否指引减少辅助治疗？** 先在未参与分群的跨中心 EnOC 患者，固定抗体、阈值与算法，比较只用分期/级别/残留与加分子指标后的校准及绝对复发风险，再以治疗策略作对照检验预先设定的效应差异。若 ER/PR 富集在低分级且完全切除的病人，单组长期存活好并不能证明某药有效。[112例WES](https://pubmed.ncbi.nlm.nih.gov/33020491/) · [90例整合](https://pubmed.ncbi.nlm.nih.gov/34079052/) · [MATAO](https://clinicaltrials.gov/study/NCT04111978)。
4. **分期手术能否安全减量？** LEOPARD 中盆腔局限G1组未见结节转移，但选择取样/系统手术并非随机，手术过程和并发症也需要计入净获益。需中央复核、预定义风险与足够随访，报告漏检后复发、生活质量和淋巴水肿等，而非以0/171作临床保证。[LEOPARD](https://pubmed.ncbi.nlm.nih.gov/42090883/)。
5. **真正的单细胞/空间验证缺在哪里？** 本轮按 EnOC、ovarian endometrioid carcinoma、卵巢子宫内膜样癌检索 GEO、PubMed/Europe PMC，并核对以上数据仓库；未在本轮材料中同时验证到“纯 EnOC、单细胞表达、空间坐标、供体配对及结局”的公开成套档案，不等于全世界没有数据。可先对有病理区划的热点数据作区域内质控，再以多供体空间转录组及病理验证同一组基因；良性内异症图谱或 TCGA 卵巢高级别浆液性样本不能替代。[空间研究](https://doi.org/10.1002/1878-0261.70347) · [病理选样](https://www.nature.com/articles/s41467-020-18819-5)。

核查日期：2026-12-30。用于理解研究和检查报告，不替代妇科肿瘤专科评估。
