# 皮肤黑色素瘤论文深读：NF1、Xenium 空间邻域与复现边界

这是皮肤黑色素瘤专题的研究补充，尚未替代完整疾病正文。NF1、组织芯评分或空间邻域都不能凭下述研究视为临床选药检测。原 Fig. 1–5 核对：2026-12-03；公共矩阵补核：2026-12-15。

[返回肿瘤专题总入口](../oncology/README.md)

![从患者和组织芯到 Xenium 空间邻域与复现边界](images/melanoma-nf1-evidence.svg)

## 01｜Figure 1：32 人、42 枚上机组织芯、39 枚保留组织芯

Ebrahim 等利用来自 32 位患者的两套 FFPE 肿瘤组织微阵列，覆盖 17 位 NF1 变异和 15 位野生型患者。42 枚组织芯做 Xenium 5K 靶向空间 RNA 检测，质控后保留 39 枚：变异 20 枚、野生型 19 枚，合并对象为 1,003,604 个细胞。17 对 15 和 20 对 19 回答的是不同分母。Xenium 5K 是预选基因面板；对任一基因说「没有表达」前，要先确认是否在面板中及检测是否足够。[原文图 1](https://link.springer.com/article/10.1186/s12943-026-02781-9#Fig1) · [GEO 项目](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316387)

## 02｜Figure 3：细胞比例、空间邻近和细胞状态是三层证据

作者把细胞注释及表达程序映射回组织芯，用细胞中心和 40 μm 邻域描述局部结构。这回答的是哪些被注释的细胞在组织中较常相邻，未直接测到细胞接触、信号传递或抗原呈递功能。解读时分开看芯内肿瘤结构、CAF／髓系环境和 CD8 细胞内部表达。关联到免疫逃逸或耐药的解释仍需要功能及独立人群验证，不能由邻域结果直接转成个体治疗决策。[原文 Figure 3 与空间方法](https://link.springer.com/article/10.1186/s12943-026-02781-9#Fig3)

## 03｜复现 Figure 3F–G：字段叫 patient_id，实际按组织芯分析

固定版 v1.0.1 脚本先选指定 CD8 亚群，再把元数据的 **patient_id** 当 **core_id** 聚合原始 RNA 计数；代码明确保留 16-275 和 16-275_2 等后缀不同的芯。DESeq2 模型为 **~ NF1**；Figure 3F 六个标志基因显示的是**芯级双侧 Wilcoxon P 值**，不是 DESeq2 的调整 P 值。复画原图就追溯该版本的设置；如果要做新的患者层推断，先独立核对每枚芯和供体的映射，再做患者聚合或统计处理重复芯相关性，并报告独立患者数，不能只根据字段名称或后缀猜测供体关系。[固定版本 R 脚本](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/scripts/05_spatial_distance/04_cd8_core_pseudobulk_de.R) · [图到代码映射](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/docs/FIGURE_TO_CODE.md)

## 04｜公共文件能走到哪一步

GEO 区分两个对象：39 个单芯对象列表共 1,086,037 个细胞；过滤后的合并对象为 1,003,604 个细胞。不要把两个分母互换。固定版 README 还显示 Figure 5C／S6A 预期另有一个本地治疗应答表；代码和公共处理对象并不能证明这两个面板可完全公开复现。本次核对原文、代码和 GEO 文件说明；未下载或读入分析对象，未取得应答表或供体映射，也未运行原作者分析。[GEO 文件说明](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9451444) · [v1.0.1 README](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/README.md)

## 05｜临床对照：随机治疗策略与术后预后不是同一问题

SWOG S1801 比较术前加术后帕博利珠单抗与单纯术后策略；NADINA 则在可切除宏观 III 期比较术前双免疫、术后按病理应答分流与单纯术后纳武利尤单抗。两项试验各自在规定情境检验事件无生存（EFS），不是两个术前方案的头对头。[SWOG S1801](https://pubmed.ncbi.nlm.nih.gov/36856617/) · [NADINA](https://pubmed.ncbi.nlm.nih.gov/38828984/)

2026 年 INMC 汇集 26 个中心的 1,038 人，959 人有病理应答资料；全队列中位随访 2.6 年，五年数据是生存曲线估计，不是所有人均有五年随访。无复发生存（RFS）只分析已手术者；随机策略的 EFS 可计入术前进展等影响手术的事件，分母与时间起点均不同。应答较深与后续结局较好说明预后关联，不能认为达到应答就可以省略手术或治疗。[INMC 正文和表 2](https://www.nature.com/articles/s41591-026-04677-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42823486/)


## 06｜同一个候选基因：未测、未见计数、检出要分开

本次进行的是公开计数矩阵的覆盖核对，不是复现论文的细胞注释或临床研究。两套靶向 Xenium 数据中，B4GALT1、RNH1、PARVA、NAXE、ITGB1BP1 不在核验的 feature 列表，应记为**未测**。GSM9451441 属于 [GSE316387](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316387) 的 Xenium 组织芯区域，并非早期原发癌 Visium 的 mel3。以下四张切片逐一匹配 H5 的原始 barcode 与 in_tissue 坐标；同名 barcode 不跨片连接。

| 基因 | 原发 mel2（4,084 spots） | 原发 mel3（4,949 spots） | 转移灶 WU1457（52,861 16 μm bins） | 转移灶 WU2109（175,561 16 μm bins） |
| --- | --- | --- | --- | --- |
| B4GALT1 | 1,516 / 2,076 | 2,076 / 2,983 | 8,319 / 9,863 | 5,645 / 6,009 |
| RNH1 | 2,272 / 3,959 | 3,742 / 9,307 | 16,864 / 24,694 | 49,170 / 59,520 |
| PARVA | 2,251 / 4,102 | 3,636 / 9,048 | 5,850 / 6,598 | 17,798 / 18,987 |
| NAXE | 2,005 / 3,283 | 2,453 / 4,061 | 14,824 / 20,838 | 19,103 / 20,489 |
| ITGB1BP1 | 3,340 / 10,523 | 3,834 / 10,320 | 6,117 / 6,863 | 18,249 / 19,583 |

表格为「阳性空间单位数 / 原始 UMI 总数」。mel2、mel3 是 Visium V1 spots，源自 [Dziagwa 2026](https://pubmed.ncbi.nlm.nih.gov/41735308/) 的 [GSE316760](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316760)，访问编号 [GSM9459774](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9459774) / [GSM9459775](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9459775)。[Liu §4.17](https://pmc.ncbi.nlm.nih.gov/articles/PMC13719537/)明确复用这两片，不当独立验证。原文的免疫热／冷编号没有与 GEO 项一一核实。WU 两张是独立编号的转移灶切片 [GSM9532659](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532659) / [GSM9532661](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532661)，16 μm 是边长；未核全临床供体映射，不能用四个切片比较原发与转移表达差异，更不能把空间单位当细胞。一种平台未测且另一平台有检出，只支持**检测覆盖差别**。

另一队列 [Ciervo 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13450225/) 的 9 份治疗过程中 Visium HD 活检来自 4 人；独立测量模态单核 13 份／5 人，不相加。已按 [版本存档](https://zenodo.org/records/18671124)核对最小基线文件（4,187 个核相关聚合行），X 为处理后非整数，无 raw 或 counts layer；五个特征均存在，但不能作为原始 UMI 或用依赖相同基因的标签反证细胞来源。压缩包三个 Pat13 目录与 Pat14 文件名不一致，纵向分析前必须核对。研究需要候选基因不参与判断细胞标签的独立检查、标本层次的检验和真正的功能证据，不构成临床标志物。

## 07｜WU2109 同病例单细胞补查（2026-12-16）

读取 [GSM9532651](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532651) 原始整数计数，36,601 特征 × 4,898 细胞，细胞 ID 与作者八类标签一对一匹配。B4GALT1、RNH1、NAXE、ITGB1BP1 在八类标签均有检出，不能称血管内皮或 CAF 专属。以阳性细胞除以作者同标签细胞总数，PARVA 在成纤维为 115/245（46.9%）、癌细胞 270/642（42.1%）、内皮 98/397（24.7%），免疫各类低于 2%。作者成纤维标签里可见 RGS5/ACTA2，未另设壁细胞类型；癌细胞与内皮的文库深度亦不同。此为同病例描述，不按细胞做病人层推断，与 GSM9532661 的 Visium 属同名 WU2109，不能独立验证或把细胞定位到每个空间 bin。
