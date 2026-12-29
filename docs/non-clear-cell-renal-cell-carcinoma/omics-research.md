# 多组学如何拆开一个“非透明”的标签

[专题首页](README.md) · [病程与临床](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md)

## 1．乳头状癌：先重建病理背景，再解释转录组

TCGA 的 161 个原发乳头状肿瘤有外显子、拷贝数、mRNA、miRNA、甲基化及蛋白层信息。旧一型与 MET 改变有关；旧二型内部出现 CDKN2A 沉默、SETD2 变异、TFE3 融合、NRF2 抗氧化反应活跃，以及一小组与 FH 改变相关的高甲基化 CIMP 表型。**这些特征并不在每例中同时发生**。高甲基化是组学现象，FH 缺陷是病理/分子实体；不能仅凭聚类颜色给个人补诊断。重新分析可逐样本记录历史诊断、病理复核证据、是否有 FH/TFE3 等信息、随访与批次；没有条件复核者保留“旧标签未定”。[PMID 26536169](https://pubmed.ncbi.nlm.nih.gov/26536169/) [WHO](https://pubmed.ncbi.nlm.nih.gov/35596618/) [PMID 42235464](https://pubmed.ncbi.nlm.nih.gov/42235464/)

GSE2748 是较早的 Affymetrix 表达芯片而非 RNA-seq；已有处理后的连续数值、同基因多个探针和历史 1/2B 等说明。可对照原论文的生物学分类是否稳健，而不能把已规范化信号当原始 UMI、把 54,675 个探针当不同基因，或把 2005 年定义的亚群强制当新 WHO 金标准。RNA、DNA 拷贝数、蛋白三层可分别呈不同模式；跨平台应先说明测量单位再比较方向。[PMID 15994935](https://pubmed.ncbi.nlm.nih.gov/15994935/) [GSE2748](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE2748) [PMID 26536169](https://pubmed.ncbi.nlm.nih.gov/26536169/)

## 2．嫌色癌：为何这不是透明细胞癌减去一个标志物

在 66 个原发嫌色癌中，核基因组、线粒体基因组与表达联读提示远端肾单位相关状态和线粒体功能重塑；部分样本有 TERT 启动子区域结构断点并伴高表达。若仅处理常规编码区点突变既看不到多条染色体丢失，也可能漏掉这类 TERT 事件。其后转移富集队列显示发生远处转移与 TP53/PTEN 改变及不均衡多染色体复制有关，提示在“普遍丢失”的底图上又出现了克隆选择。两研究的取样策略不同，不能拿病例富集组去校准一般人群转移发生率。[PMID 25155756](https://pubmed.ncbi.nlm.nih.gov/25155756/) [PMID 28614790](https://pubmed.ncbi.nlm.nih.gov/28614790/)

将 TCGA-KICH 的手术标本用作发现阶段、外部病理认定的病例作验证，比直接与 TCGA-KIRC 混在一起更有意义。透明细胞和嫌色本就有组织起源与能量程序差异；一个能分开两种组织的高 AUC 面板，未必能分开“嫌色癌中谁会复发”。研究上要分清病例－对照分类、时间至复发以及接受不同药物的相对获益三种终点。[TCGA-KICH](https://portal.gdc.cancer.gov/projects/TCGA-KICH) [PMID 25155756](https://pubmed.ncbi.nlm.nih.gov/25155756/) [PMID 28614790](https://pubmed.ncbi.nlm.nih.gov/28614790/) [PMID 39106067](https://pubmed.ncbi.nlm.nih.gov/39106067/)

## 3．单细胞：谁在表达，谁又是独立观察单位？

GSE152938 的 4 名患者提供 4 份肿瘤和 1 份非肿瘤肾；其中 2 份透明、1 份乳头状、1 份嫌色。原论文观察到上皮、免疫、间质等状态，并把新候选标志或药靶活性留待验证。GEO 摘要写 30,263 个，同时分列肿瘤三类为 10,132、12,915、7,216，三者恰为 30,263，另列正常 585；不能把这 30,263 既当肿瘤小计又当所有样本合计。每种罕见亚型在此只有 1 名患者，不能用细胞级 P 值来宣称有群体病因或预测药效。[PMID 34722263](https://pubmed.ncbi.nlm.nih.gov/34722263/) [GSE152938](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152938)

选用健康肾小管细胞参照比较转录/染色质状态，是接近细胞起源的一种途径。单细胞肾图谱提示部分乳头状肿瘤接近近端小管样程序；另一项研究结合正常肾单细胞 ATAC、肿瘤开放染色质和独立 50 例组织染色，提出部分病例可表现集合管主细胞样状态。不同参照、去分化与取样均会影响最近邻，因此“与某细胞最相似”不能写成该患者一定由该细胞转化而来。[PMID 30093597](https://pubmed.ncbi.nlm.nih.gov/30093597/) [PMID 35013217](https://pubmed.ncbi.nlm.nih.gov/35013217/)

## 4．空间：从坐标回到切片，不把点当人

原始 Decoder-seq 研究同时含小鼠脑与人肾癌材料。GSM7585151 与 GSM7585152 分别是标签所指**同一嫌色患者**的边缘与核心；应当作为同一人内两处取材。边缘计数表和位置表在本站已做条码交集实核：2,499 个表达条码都有位置；位置表的 2,500 行同时含标志为 0 和 1 的格点。分析前验证空间坐标与 H&E 的配准/旋转、是否在组织内，再比较肿瘤上皮、血管或基质的表达梯度。组织下的点可混多类细胞。两个区域的表达差异可能是细胞组成差别或由相邻正常肾引起，不等于上皮细胞随时间发生转化，更不是证明配体受体物理结合。[PMID 38228777](https://pubmed.ncbi.nlm.nih.gov/38228777/) [GSE235896](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235896) [GSM7585151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585151) [GSM7585152](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585152)

## 5．蛋白、磷酸化与代谢：机制证据往哪一步止住？

PXD000672 用配对肿瘤和非肿瘤组织作 SWATH 质谱；原发 9 人中只有 2 名乳头状、1 名嫌色，技术重复提高定量精度，不会扩大罕见亚型样本量。集合管癌的另一套 PXD056385/IPX0008041000 同时有蛋白与磷酸化研究，作者据蛋白模式区分 3 群，核糖体生成活跃的 GP1 显示较差行为。应区分蛋白总量和位点磷酸化；观察到通路与分组关联，不等于有用于选择抗血管治疗的合格伴随诊断。[PMID 25730263](https://pubmed.ncbi.nlm.nih.gov/25730263/) [PXD再分析](https://www.nature.com/articles/s41597-022-01380-9) [PMID 40917497](https://pubmed.ncbi.nlm.nih.gov/40917497/) [PXD056385](https://proteomecentral.proteomexchange.org/cgi/GetDataset?ID=PXD056385)

FH、SDH 同在三羧酸循环，但作用的底物、积累的代谢物及组织证据不同。FH 缺陷的组织蛋白修饰、血浆代谢物、肿瘤负荷可对应；单臂干预研究记录的是治疗期间变化，病灶大小、肾清除、采样时点和测定平台都可能影响读数，不要把变化直接解释为免疫细胞杀伤所致。[代谢论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9464266/) [PMID 37053010](https://pubmed.ncbi.nlm.nih.gov/37053010/) [PMID 42844281](https://pubmed.ncbi.nlm.nih.gov/42844281/)

## 可用数据与研究空白

最小可行组合是：GSE2748（历史乳头状群体表达）→ TCGA-KIRP/KICH（复核病理与多层改变）→ GSE152938（候选细胞类型）→ GSE235896（特定区域空间验证）→ 合适的蛋白组或组织染色（不同层是否一致）。这不是同一批人，也不是同一人体内的连续时间序列。当前最缺的是新分类下多中心、供者级重复的嫌色及分子实体样本，治疗前后同一病人的组织－血浆－影像配对，以及可独立验证、可与对照药正式检验的预测标志。[GSE2748](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE2748) [TCGA-KIRP](https://portal.gdc.cancer.gov/projects/TCGA-KIRP) [TCGA-KICH](https://portal.gdc.cancer.gov/projects/TCGA-KICH) [GSE152938](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152938) [GSE235896](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235896) [PXD000672](https://www.ebi.ac.uk/pride/archive/projects/PXD000672) [PMID 41861260](https://pubmed.ncbi.nlm.nih.gov/41861260/) [数据、实测表头与研究设计边界](datasets-and-gaps.md)。
