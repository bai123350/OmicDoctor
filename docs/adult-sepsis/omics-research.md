# 成人脓毒症：用全血、单细胞和多组学读懂宿主反应

### 从混合信号到细胞状态

全血表达是血中多类细胞的混合。比如抗原呈递相关信号下降，至少有两种解释：相关细胞变少，或每个细胞表达变低。SRS1/SRS2来自英国社区获得性肺炎脓毒症队列；MARS从另一发现队列提出四种内型，其中Mars1的不良预后关联在外部队列也出现。它们的临床端点、抽样范围、基因特征和验证设计不同，不是把两类改名为四类。[SRS](https://pubmed.ncbi.nlm.nih.gov/26917434/)；[MARS](https://pubmed.ncbi.nlm.nih.gov/28864056/)。

Reyes等在人外周血发现扩增的CD14阳性MS1单核细胞状态，并探索跨队列预测。这回答“信号来自哪类细胞”，但外部验证若主要依赖bulk，就不等于又在每位病人逐个细胞看到了同一状态。低MHC-II转录表达、HLA-DR蛋白强度和抗原呈递功能也不是同一测量。[原始研究](https://pubmed.ncbi.nlm.nih.gov/32066974/)；[免疫分层临床试验](https://pubmed.ncbi.nlm.nih.gov/41359996/)。

### 同一时点的RNA、蛋白和配对时间序列有什么不同？

成人腹部及肺部感染相关脓毒症的外周血中，某些表达CCL4、CCL3、TNF的淋巴细胞亚群扩大；儿童肺部感染病例则呈不同的增殖性单核细胞特征。CITE-seq补充表面蛋白、T/B细胞受体数据补充克隆信息、血浆蛋白反映循环环境，但不能凭外周血结果把细胞定位到病灶，更不能据此给药。[原始多组学研究](https://pubmed.ncbi.nlm.nih.gov/41339491/)。时间信息也重要：多时间点临床研究说明采样日与免疫状态并非一步一变；另有一份**预印本**分析71位成人脓毒症、27位无菌性炎症及12位健康对照，共305次采样，观察到一些宿主内型在一周内改变。预印本不是已验证分型或同行评审治疗指南。[已发表纵向研究](https://pubmed.ncbi.nlm.nih.gov/42664959/)；[预印本记录](https://pubmed.ncbi.nlm.nih.gov/43134678/)。

## 五组可用数据集：先看人，再看样本与分子

**1. GSE54514｜重复采血的全血微阵列。** [GEO记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE54514)、[论文](https://pubmed.ncbi.nlm.nih.gov/23807251/)、[处理后矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE54nnn/GSE54514/matrix/GSE54514_series_matrix.txt.gz)。完整gzip文件20,344,688字节，解压后有24,840行探针、163列采血样本。第一天为26份生存组、9份非生存组、18份健康组。作者设计描述为26、9、18人，但全时期的分组加个体标签为26、10、18个：后续日期多出一个非生存组标签。不要将163列当163人，亦不要自行将该标签并入现有患者或宣布原作者错了。以基线横断面为主要验证时，应只用一人一次；重复日期应在个体内建模，且后期死亡或出院会选择性造成缺测。探针应按平台注释映射，处理值不是原始测序计数。

**2. GSE65682｜MARS混合ICU样本，全血表达。** [GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE65682)、[矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE65nnn/GSE65682/matrix/GSE65682_series_matrix.txt.gz)、[内型原文](https://pubmed.ncbi.nlm.nih.gov/28864056/)。完整gzip文件107,130,282字节，24,646行探针×802列；按文件的内型队列字段，263列为发现集、216列为验证集、323列没有该分组。只有479列有28日结局标签（365和114两个水平）；不能把802列都当作有结局的脓毒症病例。原文的发现306人、荷兰验证216人和英国肺炎病例265人，属于论文队列口径，不是这个单文件的三段列数。英国部分来自已发表队列，不能不核查重叠就与[英国肺炎转录组原研究](https://pubmed.ncbi.nlm.nih.gov/26917434/)合并当作新的验证患者。

**3. GSE167363｜革兰阴性菌脓毒症患者的早期单细胞配对资料。** [GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE167363)、[原始研究](https://pubmed.ncbi.nlm.nih.gov/34558746/)、[样本处理文件目录](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM5102nnn/GSM5102902/suppl/)。12份外周血样本＝5名患者各在T0、6小时取样，另2名健康对照；患者分3位生存、2位非生存。GEO于2026-09-04修订4份样本的人口学描述，旧缓存应按最新记录复核。[series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE167nnn/GSE167363/matrix/GSE167363_series_matrix.txt.gz)只有元数据和空表达表，不能直接拿它运行表达分析。实测GSM5102902的压缩Matrix Market计数文件14,406,240字节，解压核对33,538行特征、4,106列条码、3,673,307条非零记录；特征表33,538行、条码4,106个且唯一。只证明该样本三件套可打开、内部维度一致，不代表复现论文全部结论；不能将细胞数用于代替患者数，也不能从这5人外推任一结局阈值。

**4. SCP548｜成人细菌性脓毒症的宿主单细胞状态。** [门户](https://singlecell.broadinstitute.org/single_cell/study/SCP548)、[原文](https://pubmed.ncbi.nlm.nih.gov/32066974/)、[作者分析代码及数据说明](https://github.com/reyes-m/sepsis_signature)。三个队列共29名脓毒症患者和36名对照，原文区分106,545个PBMC和19,806个树突细胞；外部比较的18个转录组队列1,467人不是同数目的单细胞患者。适合检验标记是否主要来自某种细胞状态、警惕重症非感染患者也出现该状态；门户可浏览不等于可匿名重跑作者全部笔记本，作者代码对部分对象注明需经DUOS申请。这里未获批或下载受限数据。

**5. HRA008452与配套GEO：同一篇论文的不同组学，不相加。** [作者数据与共享声明](https://www.nature.com/articles/s41590-025-02345-x)、[PubMed](https://pubmed.ncbi.nlm.nih.gov/41339491/)、[分析代码](https://github.com/rnacenter/Human-Sepsis)。研究对281名成人和儿童病例及对照的血液进行多组学研究，并另报164位独立个体确认部分结果；不是每人做每种检测。[单细胞GSE279452](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE279452)的[BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1172727)标133份样本；[CITE-seq GSE279451](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE279451)的[BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1172726)为40名成人（32例脓毒症、5个ICU对照、3个健康对照）；[bulk GSE279448](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE279448)报207份PBMC样本。作者把原始测序归档至GSA-Human的HRA008452；本次核对论文与GEO/BioProject关联，未验证GSA实际下载权限或逐人跨模态映射，不承诺原始文件无需申请。按感染部位分组的外周血不等于在肺或腹部做了空间转录组。

**文件复验记录（压缩原件SHA-256）：** GSE54514表达矩阵 `4154f8daf253495fa5275a850803d79fc7ac793f4f0286c06e0cd6effa453167`；GSE65682表达矩阵 `a4ba01c787235ed47591e97b0ef0de35efe885601f7a63a29cd45dfd24a32b97`；GSE167363中GSM5102902的matrix.mtx.gz `8eb2bab3b6270304873e18469e71067d1a45b008426914d988e6774516e1bc97`。矩阵格式核验不等于复现生存模型或验证诊断效能。

## 当前研究空白：现在具体缺哪几类证据？

|问题|已有证据为什么不够|可信的下一步|
|---|---|---|
|发现的状态能否识别急诊脓毒症？|仅用健康人做对照，会把一般重症反应误认为脓毒症特异；相关性不等于能及时改变诊疗。[Reyes](https://pubmed.ncbi.nlm.nih.gov/32066974/)|纳入连续疑似感染者、无菌重症和最终非感染者；在未知最终诊断时取样，报告校准、假阳性代价和比常规照护多出的净获益|
|是否真有可用药的固定免疫内型？|分型依赖采样时点和管线。四时间点研究的拟时序不等于同一人实测转变；死亡、出院和转院造成非随机缺失。[纵向研究](https://pubmed.ncbi.nlm.nih.gov/42664959/)|用真实采血时刻、独立医院和患者内重复建模；预设治疗×分型交互，患者结局由前瞻随机试验检验，而非在旧数据不断找新切点|
|是某种细胞变多，还是每个细胞改变？|bulk混合二者；PBMC不全面代表全血。ITGAX在人均值与伪汇总下得出不同统计显著性。[方法比较](https://pubmed.ncbi.nlm.nih.gov/43092119/)|按供体、细胞型分别检验组成与表达；加入绝对细胞计数/流式验证、治疗和取样时点，不把同一人几千个细胞当独立样本|
|血液能否代表器官内发生的事？|按肺或腹部感染分组的外周血不是空间定位；成人与儿童也不等价。[多组学原文](https://pubmed.ncbi.nlm.nih.gov/41339491/)|在有临床指征并获同意的情况下，将病灶材料、可用的组织定位及同时间血液配对；结果以供体为统计单位并独立复核|
|减少器官支持能否带来更长、质量更高的生存？|灌注策略的复合终点、免疫分型的SOFA改善、出院后的认知功能不是同一结局。[灌注试验](https://pubmed.ncbi.nlm.nih.gov/41159835/)；[分层试验](https://pubmed.ncbi.nlm.nih.gov/41359996/)；[幸存者研究](https://pubmed.ncbi.nlm.nih.gov/20978258/)|临床终点分项报告，纳入存活院外天数、功能、生活质量及再入院；考虑病前基线、死亡竞争风险与不同资源地区外推|

本表是根据原始研究设计整理的**可验证研究问题**，不是“全球尚无人研究”的断言。临床试验报告、同一队列的组学论文及二次分析按其角色分别列出。

---

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md)
