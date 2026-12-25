# 乳腺癌｜多组学：从遗传改变、RNA 分型到组织空间

[疾病指南](complete-guide.md) · [标志物](biomarker-research.md) · [论文时间线](paper-discovery-timeline.md)

## 01｜同一张病例表里，不是所有人都有六种数据

Perou 等用整体组织的 RNA 表达显示乳腺肿瘤的分子异质性。TCGA 2012 年将拷贝数、甲基化、外显子、RNA、miRNA 和蛋白信号放到相同问题下：825 名患者提供肿瘤及胚系 DNA，但五种平台齐全的是 463 名患者的 466 个肿瘤，不是 825×6 完整表。HER2-enriched、basal-like 是表达定义，不自动等于 IHC/ISH 诊断或三阴性。做多组学首先建病例与标本交叉表，分清按人的数量、按肿瘤的数量、平台缺失，避免遇到缺失就把队列混成一个。[Perou](https://pubmed.ncbi.nlm.nih.gov/10963602/) · [TCGA 原始研究](https://www.nature.com/articles/nature11412) · [GDC 下载入口](https://gdc.cancer.gov/about-data/publications/brca_2012)

CPTAC 的 122 份未经治疗原发肿瘤补上定量蛋白质及磷酸化/乙酰化信息。DNA 改变、蛋白总量和位点磷酸化不总对应同一件事；如果想说「信号被激活」，至少要知道读到的是总蛋白变化还是特定修饰，检查抗磷酸化位点并经功能确认。队列是研究性样本，不能给个人做药物排序。[CPTAC 原始论文](https://pubmed.ncbi.nlm.nih.gov/33212010/) · [GDC 数据](https://gdc.cancer.gov/about-data/publications/CPTAC-3_2020_1)

## 02｜单细胞回答「谁在表达」，空间回答「在哪」

Pal 的 GSE161529 横跨正常、癌前、原发和淋巴结样本；全库分母不是某一篇文章的乳腺 CAF 分析分母。Wu 的 GSE176078 含 26 份原发乳腺肿瘤（11 ER阳性、5 HER2阳性、10 三阴性）；其空间资料包含 6 份原发癌，可以配对坐标、计数和病理斑点标签。不同命名的两个队列仍要查是否重叠。乳腺间质的纤维细胞、周细胞和血管平滑肌分辨不清时，不能用 ACTA2 单基因定性；在混合 Visium 斑点上测到信号也不能直接指定来源细胞。[Pal 数据与处理代码](https://www.nature.com/articles/s41597-022-01236-2) · [Wu 原始研究](https://pubmed.ncbi.nlm.nih.gov/34493872/) · [Wu processed Visium](https://zenodo.org/records/4739739)

Xu 图7用膀胱 MMP11⁺ mCAF 程序对乳腺 FN1⁺ CAF 等亚群做跨癌种排序富集。能说的是表达程序相似，不是证明相同细胞谱系、相同血管功能或临床预测。同页提供作者原图及 Table S3 代理 63 基因，明确精确图7输入仍未确认。用代理查稳健性须报告去掉亚群命名基因和按人汇总的结果。[Xu 原始论文](https://pubmed.ncbi.nlm.nih.gov/40552583/) · [Figure 7 详细复核](mmp11-mcaf-cross-cancer.md)

## 03｜治疗组织中的免疫：TCR/BCR、TLS 和 CD8 不是同一个量

内分泌治疗前后分别取样、同一组织的 TCR/BCR 和表达、独立队列的空间结构，各回答不同问题：克隆增减不是目标抗原已鉴定；三级淋巴结构的分子信号不是所有局部 B/T 淋巴细胞聚集均为成熟 TLS。应核对同一人、同一组织位置及测量时点，不能把不同来源拼成纵向变化证明。[组库与 TLS 原始证据深读](endocrine-repertoire-tls-evidence.md)

TAILORx 衍生的空间 CD8 分析与原先化疗随机不是两次独立随机验证。Kinsella 论文各模态包括空间蛋白 n=440、空间转录 n=359，候选信号又涉及其他可测分母与内部全切片复核；不要相加为总人数或把内部样本改称独立外部队列。拟验证时应该冻结取样、区域和阈值，在独立人群评估治疗交互。[Kinsella 原文](https://pubmed.ncbi.nlm.nih.gov/42337235/) · [分母、图和限制](tailorx-spatial-cd8-evidence.md)

## 04｜癌前空间图谱：疾病组之间差异不等于一位患者将要进展

2026 年 Thennavan 等用正常乳腺、DCIS 和浸润癌的组织绘制 ER 阳性 DCIS 相关图谱：159 名患者的 854,911 个单细胞及 39 份空间样本。其报告发现导管周围成纤维、血管和基底细胞的组织重塑；不能将横断面所见解释为每个 DCIS 病人的进展轨迹，或据细胞数断言经临床预测验证。会议若再报告相近内容，先核对是否同队列、不同筛选或更新版本，不先算成外部验证。[Science 原文记录](https://pubmed.ncbi.nlm.nih.gov/43019391/)

## 05｜项目化复核：留一组真正未参与建模的患者

批量组学可按病例分训练/验证，单细胞按患者成组聚合，空间按患者→区域→切片保留层级，并标注模态交集、处理前后以及是否同一病灶。不把同一个患者的相邻切片分到模型训练和验证两边，不把区块数、点位数和细胞数当患者数。表达、蛋白、位置和疗效要用明确同源匹配或独立预设验证来连接。本文核对期刊和数据入口，未下载重跑相关矩阵；蛋白磷酸化机制、甲基化、代谢、胚系与更多空间研究按后续深读继续扩。

## 可用数据集与访问状态

| 入口 | 病例与可取得的内容 | 复用边界 |
|---|---|---|
| [Wu GSE176078](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176078) · [原文](https://pubmed.ncbi.nlm.nih.gov/34493872/) | 人原发乳腺肿瘤；26 份 scRNA，24 份配有 bulk。GEO 先看标本表与 5.3 MB bulk 计数，再选约 532.9 MB 的处理版 scRNA 归档；[原始序列 EGA](https://ega-archive.org/studies/EGAS00001005173) 单独按规定申请。 | 双模态是同一研究匹配标本，不是新增 24 名独立对照；bulk 与单细胞的基因级变化不能直接等同。 |
| [Wu Zenodo Visium](https://zenodo.org/records/4739739) | 六份原发肿瘤空间资料，含组织图、计数和斑点标注；先看约 217.5 kB 的元数据。 | 至少 CID4535、CID4465、CID44971 与 GEO 中标识相同；CID4290 与 CID4290A 是否同源待核。斑点包含多个细胞，切片不能当独立患者。 |
| [TCGA-BRCA](https://portal.gdc.cancer.gov/projects/TCGA-BRCA) · [原文和各平台](https://gdc.cancer.gov/about-data/publications/brca_2012) | 分子分型和多模态参考；文件是否开放或受控看 GDC 项目筛选。 | 同队列多次发表不算重复验证；不是 abemaciclib 随机对照，也不是治疗前后配对。 |
| [GSE196096](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196096) · [GSE194040 表达子系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194040) · [GSE196093 RPPA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196093) | I-SPY2 十个治疗组，高危早期乳腺癌的治疗前 Agilent 44K 芯片；整体资源描述 987 名患者，芯片平台记录合计 988。表达文件为 ComBat 调整的基因水平强度（可先查 geneLevel_n988 文件）；RPPA 另有 736 人。 | 同一母队列，不将两个模态人数相加。先按 HR/HER2、治疗组、病理完全缓解（pCR）和病例键筛选；987 或 988 都不是 CTHRC1 原文的 TNBC 比较分母，本次未核原文子集或下载矩阵。 |
| [GSE76250](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE76250) | 人 TNBC Affymetrix HTA 2.0 表达芯片；165 肿瘤及其中 33 份配对癌旁标本（198 条记录）；GEO 有处理后 RMA 强度和 CEL 原始芯片文件。 | 仅 33 对可直接做配对比较，芯片强度不是测序 read counts；适用于表达比较，不是抗 PD-1 干预验证。 |
| [Bassez BioKey 作者数据页](https://apps.lambrechtslab.sites.vib.be/en/single-cell#data-availability) · [EGAD00001006608](https://ega-archive.org/datasets/EGAD00001006608) | 原研究两类治疗队列（29 人抗 PD-1；11 人先化疗再抗 PD-1）；作者提供处理后单细胞计数及治疗前/中、患者、受体状态和 T 细胞扩增等元数据入口；EGA 的 scRNA/VDJ 84 样本另需受控申请。 | 仅用发布的元数据患者键作内部分组，其公开患者号与原论文附表不对应；不要直接跨表按编号拼接。T 细胞克隆扩增不等于 pCR。未核实际矩阵字节与 Feng 的 TNBC 子集分母，不视为临床药物预测验证。 |

本轮核查原文、归档和标识复用，未重新下载或分析矩阵。

## 当前研究空白与可检验问题

1. **能否用分子异常预测某种药物的额外收益？** [monarchE 生物标志物报告](https://www.nature.com/articles/s41591-026-04841-5) 的早期高危 HR 阳性、HER2 阴性亚组信号不能直接变成 RB1、MYC 的选药规则；与基因组结果联结的个体结局不随公开阅读页提供。复验需要未经模型训练的独立随机治疗队列，固定检测方法和门槛，报告治疗×标志物交互、事件数、不确定性、组织缺失和多重比较。[PaperExp 解读](https://www.omic.asia/#/paper/s41591-026-04841-5)
2. **空间纤维细胞程序是细胞多了，还是同种细胞变了？** 同一切片内按肿瘤/间质区比较，患者为统计单位；用独立病例，结合蛋白定位与按患者汇总的表达检验，并分开评估细胞比例和同类型差异。Wu 的匹配标本适合跨模态核对，但不能两用作发现及外部验证。[原始研究](https://pubmed.ncbi.nlm.nih.gov/34493872/)
3. **癌前状态能否预测未来进展？** 从确诊时的 DCIS 建立独立纵向队列，冻结病理区域与空间候选，对照年龄、分级、临床治疗和随访长度。横断面的正常/癌前/浸润比较不等于同一个体的自然病程。[Thennavan 原文](https://pubmed.ncbi.nlm.nih.gov/43019391/)
4. **CTHRC1 的治疗关联能否独立复现？** [Feng 等原文方法](https://pmc.ncbi.nlm.nih.gov/articles/PMC13876563/pdf/#page=19)将 GSE76250、GSE196096 称作 bulk RNA-seq，并报告使用 DESeq2 比较 pCR；但 GEO 登记为 HTA 2.0 和 Agilent/RPPA 芯片。标准化连续强度不能直接当 [DESeq2 计数输入](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html)，也不能四舍五入伪造计数。原文具体输入及亚组分母待核；若用适配芯片的模型重分析只能称独立敏感性分析。CTHRC1 在肿瘤与 CAF 均有表达，不能专以此基因界定 CAF；按人、类型、治疗组和时点独立验证，并区分治疗交互、TCR 扩增、pCR 与长期结局。细胞/动物干预不是人体药物疗效。

核对：2026-12-20；I-SPY2、HTA 与 BioKey 资料补充核对 2026-12-26。集中复查人源单细胞/Visium、原发标本复用和治疗预测，非系统综述。
