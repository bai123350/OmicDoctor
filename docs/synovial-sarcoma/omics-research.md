# 滑膜肉瘤｜融合如何改写染色质，单细胞如何连到空间

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

![从融合、细胞状态、空间到伴随诊断的证据层级](images/evidence-chain.svg)

## 为什么同一个融合能长出不同形态

SS18 是染色质重塑复合体的组成部分，DNA 缠绕在核小体上；改变复合体定位，就能改变某些基因区域由抑制转为可利用。2013 年的模型观察到融合蛋白竞争进入 BAF、影响 BAF47 组装；2018 年染色质定位和表达研究把它连到 Polycomb 抑制区及双价基因，2020 年结构与生化研究提示核小体酸性区域与 H2AK119 单泛素化影响定位。这些层次分别是复合体组成、基因组占位、分子识别；并非测到一个 H2A 修饰就可确诊或开药。较新的研究进一步区分 CBAF 与 GBAF，在特定模型中提出后者激活 Polycomb 靶区而前者的增强子程序受损；不能把所有 BAF 亚复合体的功能视为同一件事。[2013 年 BAF 复合体研究](https://pubmed.ncbi.nlm.nih.gov/23540691/) · [2018 年 BAF 定位研究](https://pubmed.ncbi.nlm.nih.gov/29861296/) · [2020 年核小体识别研究](https://pubmed.ncbi.nlm.nih.gov/32747783/) · [2025 年 GBAF / CBAF 原始研究](https://doi.org/10.1038/s41467-025-67841-y)

## 三个设计放在一起，更能看清证据范围

**一、单细胞隔开谁在表达什么；空间问它们是不是处在一起。** 2021 年研究联合全长 SMART-seq2 和液滴技术，12 份人肿瘤、16,872 个细胞，识别到与免疫浸润低、分化状态有关的恶性细胞程序。9 份肿瘤进一步作 GeoMx（1,412 转录本）分区，CD45 阴性区域肿瘤程序较高的部位，周围免疫细胞相对较少。不是每个点一个细胞的全转录组；局部负相关不能证明肿瘤主动驱赶免疫细胞。作者在模型中进一步检验细胞因子和药物组合，结论限于实验体系，不是人体联合药物有效。[Nature Medicine 原文及补充表/图](https://www.nature.com/articles/s41591-020-01212-6) · [Jerby-Arnon 等，单细胞与空间图谱](https://pubmed.ncbi.nlm.nih.gov/33495604/)

**二、患者对照与细胞对照不是同一个分母。** 2024 年 55 人、91 份肿瘤的 bulk RNA/靶向 DNA 工作加上蛋白质组与已有单细胞支持，识别三类表达特征，如增殖与免疫逃逸偏高、上皮分化偏高等；高增殖与不良结局有关。2026 年另一项固定探针单细胞研究以 16 名患者的优势细胞群提出四类：NKD2（6）、HOXD11（3）、DCN（3）、EPCAM（4）。这不是“三类学说被推翻”，而是样本、测量技术、命名单位和聚类标准都不同。尤其 DCN 阳性也可能见于成纤维细胞，应联合 CNV、肿瘤程序、组织位置或其他正交证据，不以单一 marker 定恶性。CellChat 所谓配体–受体通路是表达推断而非直接结合。[2024 年 55 人多组学原始研究](https://pubmed.ncbi.nlm.nih.gov/39257029/) · [2026 年 16 人单细胞原文](https://doi.org/10.1038/s41540-026-00711-5)

**三、空间个案可以提出耐药机制，却很难估人群比例。** 一位接受 **NY-ESO-1** 定向 T 细胞者有原发、转移和进展三个取材点。bulk 平均会稀释局部信号；空间分区指出某些 CTNNB1 高表达区域 T 细胞及抗原呈递标志较低。观察单位仍是一人三病灶/时点，部位和时间共同变化。这个结果不能自动转为 MAGE-A4 细胞治疗的通用耐药预测器。[NY-ESO-1 治疗前后空间研究](https://pubmed.ncbi.nlm.nih.gov/35264439/) · [dbGaP/EGA phs002762 空间研究出处](https://ega-archive.org/studies/phs002762)

## 从表观依赖走到人体验证：负结果同样重要

BRD9 作为染色质重塑参与者，在临床前模型中有生物学依据；FHD-609 一期中可见肿瘤内 BRD9 下降，但混合病种 55 人仅 1 例部分缓解。2026 年另一种降解剂 CFT8634 一期因临床疗效不足提前终止，仍观察到靶标下降；亦见心电 QTc 改变。近年的复合体生化工作讨论 BRD9 下降后某些 GBAF 重塑活性反而增强。一个蛋白减少与肿瘤缩小之间需用人体终点验证，不能只凭组学富集推荐药物。[FHD-609 一期研究](https://pubmed.ncbi.nlm.nih.gov/39660994/) · [CFT8634 一期研究](https://pubmed.ncbi.nlm.nih.gov/43199478/) · [2026 年 BRD9 降解与 GBAF 活性研究](https://doi.org/10.1158/0008-5472.CAN-25-5405)

## 可用数据集：从研究问题选文件

|入口、层级与适用的问题|真实分母、可获得的文件|使用前必须处理的限制|
|---|---|---|
|[GSE131309](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE131309)；SMART-seq2 与液滴单细胞；识别肿瘤/间质/免疫状态|原始论文 12 份人体肿瘤、16,872 个细胞；GEO 四个 GSM 分别打包肿瘤全长、肿瘤液滴、培养物干预、细胞系干预。人体全长见 [SMART-seq2 counts CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM3770nnn/GSM3770931/suppl/GSM3770931_SyS.tumors_counts.csv.gz) 和 [单细胞注释 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM3770nnn/GSM3770931/suppl/GSM3770931_SyS.tumors_cell.annotations.csv.gz)。|四 GSM ≠ 四名供者；两种平台并非两个独立队列，培养物不能并入人体临床对照。GEO 的 RAW.tar 是处理后 CSV 归档；原始序列在记录中说明受控，不能称开放 FASTQ。[提交者处理说明 README](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE131nnn/GSE131309/suppl/GSE131309_README.txt) · [Nature Medicine 原文及补充表/图](https://www.nature.com/articles/s41591-020-01212-6)|
|[BioStudies / ArrayExpress E-MTAB-15748](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-15748)，固定组织单细胞；独立验证恶性细胞状态|16 名患者（13 单相、3 双相，初发/复发及是否既往新辅助混合）。公开清单中 16 组矩阵/条码/特征，另有 IDF、[E-MTAB-15748.sdrf.txt](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/E-MTAB-15748.sdrf.txt)。例：[S6_matrix.mtx.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_matrix.mtx.gz)、[S6_features.tsv.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_features.tsv.gz)、[S6_barcodes.tsv.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_barcodes.tsv.gz)。|探针对预定基因组集合计数，不是全长融合转录本；GSE271517 55 人 bulk 是此论文的外部参照，不是本项目另测的患者。[2026 年 16 人单细胞原文](https://doi.org/10.1038/s41540-026-00711-5)|
|[GSE271517](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE271517)；bulk、融合、分型|91 份标本来自 55 人；分别用 [标本级矩阵 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE271nnn/GSE271517/suppl/GSE271517_Sample_Counts.csv.gz) 或 [患者级矩阵 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE271nnn/GSE271517/suppl/GSE271517_Patient_Counts.csv.gz)。文章还列蛋白质组 [PRIDE PXD053789 蛋白质组](https://www.ebi.ac.uk/pride/archive/projects/PXD053789) 与靶向 DNA 序列项目 [EGA EGAS50000000522（访问审批）](https://ega-archive.org/studies/EGAS50000000522)。|跨模态不能把材料数相加；EGA 受控、此处未调取个体数据。GSE131309、GSE40021 等是本研究重分析的既有数据，不是新队列。[2024 年 55 人多组学原始研究](https://pubmed.ncbi.nlm.nih.gov/39257029/)|
|[GSE40021](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE40021)，历史芯片转录/拷贝数研究|可用于复核细胞周期与转移相关信号；按该研究系列、子系列、平台核对标本，保留技术批次。|既与上述论文验证重叠，同家族系列不能再计独立样本；探针信号不能与 RNA-seq 整数 count 直接拼接训练。|
|[GSE114487](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE114487) 的 ATAC；[GSE205954](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE205954) 的染色质定位|前者为细胞系，后者含不同融合或对照条件的染色质定位样本。如看融合相关可及性与 H2AK119ub1 位置，应先按抗体、模型、重复分层。|ATAC 是开放性而不是直接表达。GSE114487 部分处理轨道合并生物重复，rep1 附件不等于很少独立实验；细胞系结果不代表治疗前患者。[2018 年 BAF 定位研究](https://pubmed.ncbi.nlm.nih.gov/29861296/) · [2020 年核小体识别研究](https://pubmed.ncbi.nlm.nih.gov/32747783/)|
|空间/治疗纵向：[Nature Medicine 原文及补充表/图](https://www.nature.com/articles/s41591-020-01212-6)、[dbGaP/EGA phs002762 空间研究出处](https://ega-archive.org/studies/phs002762)；另见 [GSE202978](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202978)|前者论文图 4 及补充材料为 GeoMx 分区，9 份肿瘤、1,412 转录本；phs002762 关联 1 名 NY-ESO-1 治疗患者 3 次取材及空间 RNA/蛋白研究。单独的 GSE202978 是免疫面板 23 份治疗前或后标本。|GeoMx 分区/AOI 不是 10x Visium 或独立患者，GSE131309 也不是空间坐标下载包；phs002762 不代表空间矩阵可无审批自由下载。面板 23 份也不是 23 对匹配样本。[NY-ESO-1 治疗前后空间研究](https://pubmed.ncbi.nlm.nih.gov/35264439/)|

## 文件实测：资源页面“存在”与矩阵“能读”分开记录

检查仅限公共去标识处理文件，未索取或下载受控原始读段。以下均为本次完整下载、解压并读取，压缩文件 SHA-256 及尺寸在 [数据核查清单](dataset-audit.json)；未做差异检验、模型训练或临床验证。

- **全长单细胞：** [GSM3770931](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3770931) 的 [SMART-seq2 counts CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM3770nnn/GSM3770931/suppl/GSM3770931_SyS.tumors_counts.csv.gz) 读取到 **23,686 行 × 7,109 个唯一细胞列名**，首行基因标识为 C9orf152；[单细胞注释 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM3770nnn/GSM3770931/suppl/GSM3770931_SyS.tumors_cell.annotations.csv.gz) 只有 **6,951 个唯一 title**，全部能匹配但 **158 个矩阵列名无这张表的注释**。先按显式 ID 内连接，保留未匹配清单；不按顺序硬贴标签，不替作者猜测 158 列被排除的原因。注释中 12 个不同 sample 字段也不是 12 个可假定独立的患者。TPM、作者变换 E=log2(TPM/10+1) 与 count 不能混作原始 UMI；全长法没有液滴法的 UMI 语义。[提交者处理说明 README](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE131nnn/GSE131309/suppl/GSE131309_README.txt)
- **bulk 的双分母：** 两个压缩矩阵的首列均为 ID，第一行基因是 ENSG00000000003；[标本级矩阵 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE271nnn/GSE271517/suppl/GSE271517_Sample_Counts.csv.gz) 实读 **63,677×91**、[患者级矩阵 CSV.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE271nnn/GSE271517/suppl/GSE271517_Patient_Counts.csv.gz) 实读 **63,677×55**。同一项研究的两种组织方式，不是 146 名患者。按研究的病人映射确认原发/复发/转移的取样时点，再做配对或按患者分组验证，不把 91 列随机分进训练测试。[2024 年 55 人多组学原始研究](https://pubmed.ncbi.nlm.nih.gov/39257029/)
- **2026 年独立单细胞复查：** S6 的 Matrix Market 文件为整数坐标稀疏矩阵：**18,082 个特征 × 3,136 个条码，5,988,955 个存储项**；feature 与 barcode 文件行数分别与两个维度一致。首个特征为 ENSG00000187634 / SAMD11。仅核实了 S6 三件套完整性，不能把这 3,136 个条码当成 3,136 名患者或所有 16 份标本的细胞总数。[S6_matrix.mtx.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_matrix.mtx.gz) · [S6_features.tsv.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_features.tsv.gz) · [S6_barcodes.tsv.gz](https://ftp.ebi.ac.uk/biostudies/fire/E-MTAB-/748/E-MTAB-15748/Files/S6_barcodes.tsv.gz)

## 当前研究空白：已有资料能回答到哪里

1. **三类还是四类？** 55 人 bulk 分群强调标本整体和组织学，16 人单细胞分群按优势恶性细胞群命名，还可能混入基质。同一病例可含多个状态。应用同一套融合确认、病理复核、患者级留出和外部验证，检验这些标签在已有分级之上能否改善校准，而不是用细胞数放大显著性。[2024 年 55 人多组学原始研究](https://pubmed.ncbi.nlm.nih.gov/39257029/) · [2026 年 16 人单细胞原文](https://doi.org/10.1038/s41540-026-00711-5)
2. **核心程序是免疫排斥的原因还是结果？** 9 份肿瘤的空间结果是局部共变，1 名 NY-ESO-1 治疗者的纵向资料是个案。需要成对的治疗前后、匹配原发/转移部位、区分抗原丢失/HLA 呈递与细胞邻近；先在患者内聚合区域，再跨患者检验。不应把一个病例的 CTNNB1 关联外推到所有 afami-cel 耐药。[Jerby-Arnon 等，单细胞与空间图谱](https://pubmed.ncbi.nlm.nih.gov/33495604/) · [NY-ESO-1 治疗前后空间研究](https://pubmed.ncbi.nlm.nih.gov/35264439/)
3. **HLA 与抗原筛选之后还剩多大可及性偏差？** FDA 研究 137 名回输者中 93% 为 HLA-A*02:01P，6 名儿科受试者不足以分别估计罕见 HLA 组疗效。真实世界需从筛查、单采到回输完整计数，记录等待期进展、脱落、治疗后生活质量；要区分无法匹配、未能回输、回输后未响应。说明书第 14 节的单采、未回输和回输人数存在一人的算术差异（详见[临床页](complete-guide.md)），暂不能自行用正文脱落数修正表 4。[现行说明书 HTML／表 4](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ab24631f-3364-46e1-8074-7244863bcbab)
4. **为什么药物击中 BRD9 而肿瘤不缩？** 一期混合瘤种研究见靶蛋白下降，但应答罕见；下一步需把实际药效标志、基因组复杂度、毒性和临床终点分层检验。体外“必需”不等于人体有足够治疗窗，不能据模型发表即开药。[FHD-609 一期研究](https://pubmed.ncbi.nlm.nih.gov/39660994/) · [CFT8634 一期研究](https://pubmed.ncbi.nlm.nih.gov/43199478/) · [2026 年 BRD9 降解与 GBAF 活性研究](https://doi.org/10.1158/0008-5472.CAN-25-5405)
5. **怎样预测真正晚复发？** 旧队列随访够长却治疗年代早，现代多组学样本少、转移灶和重复取材比例不一。应先锁定初诊局限队列、相同起算点和无转移终点，预设复发部位及竞争死亡，再寻求独立、长期随访的校准数据。[62 人长期随访](https://pubmed.ncbi.nlm.nih.gov/20716627/) · [191 例局限期长期随访](https://pubmed.ncbi.nlm.nih.gov/30786036/) · [2024 年 55 人多组学原始研究](https://pubmed.ncbi.nlm.nih.gov/39257029/)

最近核查：2026-12-29。本文用于理解研究与报告，不替代肉瘤专科面诊。
