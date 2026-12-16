# 皮肤黑色素瘤｜多组学：从组织到细胞和空间

**[可用数据集与研究空白](datasets-and-gaps.md)**

[返回疾病指南](complete-guide.md) · [重大论文时间线](paper-discovery-timeline.md)

## 01｜TCGA：分子驱动类和免疫表达类不是一回事

研究整合来自 331 名患者的 333 个样本，使用 DNA、RNA 与蛋白信息，将肿瘤按 BRAF、RAS、NF1 等分型。研究未发现基因组分类显著对应结局，但观察到富含免疫基因表达的转录类与病理淋巴细胞浸润等有关。不能由此把 NF1 类直接指定为免疫疗效获益组；样本含原发与转移灶，也要区分取材差异。[TCGA 原文](https://pubmed.ncbi.nlm.nih.gov/26091043/)

## 02｜Tirosh 等：为什么一个 bulk 平均值看不到少数耐药相关状态

19 名患者提供 4,645 个单细胞。分析先区分恶性、免疫、基质等，再在恶性细胞中对照 MITF 和 AXL 相关程序。在平均表达以 MITF 为主的肿瘤里，也能观察到较低 MITF、较高 AXL 的少数群体。状态共存不证明这群细胞一定使某位患者耐药，且不同组织、治疗背景及解离存活偏差都会影响少数群体的检测。[原文 Fig. 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC4944528/)

## 03｜NF1 Xenium：真正的重复是患者而不是百万细胞

正式研究中 32 人提供 42 个组织芯，39 个进入保留分析。空间邻域设定只界定坐标上的邻近，不证明细胞直接接触或免疫杀伤。论文代码中的组织芯编号与供体编号须先核对；一个患者贡献多个芯时，分析应考虑同一供体内相关。GEO 原始芯数据与论文最终保留细胞数也不可混用。[论文和图](https://doi.org/10.1186/s12943-026-02781-9) · [GSE316387](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316387) · [详细复核](melanoma-nf1-spatial-evidence.md)

## 04｜CCN1：从 CAF 亚群到组织代理分

六基因代理分不包含 CCN1；人组织来源、小鼠功能与血清预后要分开。查看[CCN1 组织与血清证据](ccn1-tissue-serum-evidence.md)。

**证据边界：** 研究关联、独立验证、临床适用性分开标注；未重跑原始数据。

## 2026-12-15｜跨平台基因覆盖补核

[打开四张切片的原始计数与外部数据边界](melanoma-nf1-spatial-evidence.md)。在两个 Visium 原发切片和两个 Visium HD 转移切片里，之前两套 Xenium 面板均未测的五个候选全部检出；这是 spot/bin 层的观察，不是内皮、CAF 或髓系的来源结论。原发的 GSE316760 在另一论文重用，不新增同样本的证据人数。外部治疗队列的示范文件只有处理后信号，留作设计参照。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE316760](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316760) · [原文](https://pubmed.ncbi.nlm.nih.gov/41735308/) | 原发皮肤黑色素瘤，mel2/mel3 两张 FFPE Visium 计数 H5 与坐标已逐片核对；免疫热/冷与 GEO 标签未做一一复核 | 做候选点位或区域级检出；两切片不作为独立人群验证，后续研究若重用切片需去重 |
| [GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041) | 转移病例 WU1457 [GSM9532659](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532659) 与 WU2109 [GSM9532661](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532661) 已核 Visium HD H5 与坐标；同名 WU2109 [GSM9532651](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532651) scRNA 4,898 细胞 | 分别核对空间检出与作者细胞标签；WU2109 两模态不算两个独立病例，不能靠 scRNA 把每个 bin 分配到细胞 |
| [Ciervo 纵向数据](https://zenodo.org/records/18671124) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13450225/) | 9 份治疗纵向 Visium HD 活检来自 4 人；另有 13 单核活检/5 人。已核的一个处理对象不是整数原始计数 | 先核样本时间、患者与文件名冲突；保留同人配对，不用治疗时点作为独立人 |

## 当前研究空白与可检验问题

1. **候选细胞来源及血管关联尚未独立验证。** WU2109 PARVA 在肿瘤和成纤维均可见，内皮也检出。先以供体为单位对比独立病例、对抗深度及壁细胞归类偏差，核 panel 是否测 B4GALT1 等；靶向面板未测不是阴性。[本专题实测](melanoma-nf1-spatial-evidence.md)
2. **邻近与血管功能需分开。** 同片实测内皮标志与候选，按坏死、肿瘤边缘、分割溢出和检测平台分层，以供体汇总，再做独立功能与临床验证。[GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041)
