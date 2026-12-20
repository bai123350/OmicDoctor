# 常规型软骨肉瘤｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-19。骨原发、以中央型及继发周围型为主；不将去分化型软骨肉瘤、间叶型软骨肉瘤或软骨母细胞型骨肉瘤算作常规型。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 可用数据集与访问状态

| 队列与直接入口 | 能回答什么 | 最小进入点与陷阱 |
|---|---|---|
| [GSE184118](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE184118)；[Su 等原文](https://pubmed.ncbi.nlm.nih.gov/38267611/) | 人手术标本 10x 单细胞，11 个条目：8 个软骨肉瘤（含去分化、周围型）及各 1 个内生软骨瘤、软骨母细胞型骨肉瘤、胎儿股骨；这些对照不可合成“健康成人”。 | [GSM5578185](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5578185) 是高级别中央型股骨，公开页面列出 39.7 MB 的过滤基因×细胞矩阵压缩包；系列 517.7 MB TAR 为处理矩阵集合，原始读段另指向 SRA。先给各标本登记亚型、分级，再按人汇总。 |
| [Nicolle 多组学原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6789144/)；[E-MTAB-7264](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-7264) | 102 份软骨肿瘤的整合系列；mRNA 芯片 E-MTAB-7264、miRNA E-MTAB-7265、甲基化 E-MTAB-7263、SNP 芯片 E-MTAB-8213 来自同一研究，不是四个独立队列。 | 先与论文补表按标本与模态取交集；不能把 bulk 亚型还原成单一细胞状态。Su 等复用了公开 bulk，Wang 等也引用 E-MTAB-7264；引用次数不增加患者数。 |
| [GSE299759](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE299759)；[Meijer 等原文](https://pubmed.ncbi.nlm.nih.gov/40976495/) | 人骨病灶 bulk RNA；GEO 54 位患者，包含 ACT、2/3 级和去分化型。论文整合 116 个肿瘤，不是这张 RNA 表的样本数。 | 公开列出 GSE299759_raw_counts.tsv.gz（2.7 MB；基因读数，不是 FASTQ）；示例 [GSM9045683](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9045683) 标为中央型 2 级。先对齐样本表；不能用整体组织数据直接判断某基因来自肿瘤或内皮。 |
| HRA009334（[作者数据声明及方法](https://link.springer.com/article/10.1007/s10565-026-10188-x)） | 人单细胞 10 位未接受术前抗肿瘤治疗的供者：2 份内生软骨瘤、3 份低级别肿瘤、3 份高级别肿瘤；另 2 人为低级别病变旁组织。不是 8 对肿瘤/癌旁，也未确认所有高级别均属同一亚型。 | 人数据编号由作者列出；本次未核实该档案的实际文件权限或下载。[GSE289237](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289237) 是 SW1353 细胞系转录组，不是这 10 人。 |

以上为原文和公开目录核查，未重新下载矩阵或重跑模型。先以一个样本及其表型文件检查物种、单位、基因标识和是否确属常规型；队列之间找不到可核对的供体映射，不应宣称完全独立。

## 当前研究空白与可检验问题

1. **能否真正改善低级别病灶判断？** 与其把不同患者的细胞随机分折，不如按医院和患者留出验证，固定 DDIT3/CHOP 评分，再比较“影像＋专科病理”和“原方法＋标志物”的盲判表现。把穿刺与最终切除诊断的差异单列，同时纳入良性、ACT 和更高级别，不能只挑极端病例。现有图谱与 8 份良性、13 份恶性肿瘤的免疫染色不是前瞻性临床应用验证。[Su 图 4](https://pubmed.ncbi.nlm.nih.gov/38267611/)；[46 例长骨阅片](https://pubmed.ncbi.nlm.nih.gov/17908885/)。
2. **细胞间联系是否真在肿瘤中发生？** 小样本发现以 SPP1/HBEGF 等为线索；在独立、多区域且有病理标注的常规型病例内，检验肿瘤细胞与血管内皮的邻近是否超出考虑血管密度和等级后的背景，再做蛋白定位。统计单位是患者，不是切片数或细胞数；邻近仍不证明单向因果。所列 GEO 单细胞和 bulk 文件不是带坐标的整张空间切片，本轮未核实合适的公开病理配准空间矩阵。[Wang 原文及局限](https://link.springer.com/article/10.1007/s10565-026-10188-x)。
3. **分子分型增加的是什么？** 在新中心以患者为单位冻结分层、排除去分化型或独立成层；比较在等级、部位与大小之外能否提高复发预测，并报告校准。若问题是预测**药物**获益，则要检验与治疗分组的交互，而不是以同一治疗组内的生存相关代替。CHONQUER 仅针对特定 IDH1 人群；ChonDRAgon 的 PFS、总生存和毒性又是不同终点。[整合分型](https://pubmed.ncbi.nlm.nih.gov/40976495/)；[CHONQUER](https://clinicaltrials.gov/study/NCT06127407)；[ChonDRAgon](https://www.asco.org/abstracts-presentations/259373)。

核查范围（2026-12-19）：常规型/中央型/周围型软骨肉瘤、conventional/central/peripheral chondrosarcoma 与 IDH、DDIT3、单细胞/空间研究。优先中国专科学会、欧洲及英国原指南、研究原文、GEO/ArrayExpress 和试验登记；不等同于穷尽所有病理实体或已完成临床审核。
