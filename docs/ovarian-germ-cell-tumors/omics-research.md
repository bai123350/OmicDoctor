# 多组学｜相同的发育谱系，不同的证据单位

[专题概览](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [研究时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)


## 分区DNA：看“同一祖先”，不是预测谁会复发

普通测序若从整块畸胎瘤提取DNA，不同组织会混在一起。Heskett等把10位患者的病灶拆成52个病理明确的区块做外显子测序。结果显示，同一侧卵巢内的不同成分往往共享一套杂合性丢失（LOH）图谱；即使拷贝总数接近正常的两份，两份也可能来自同一亲本等位基因。相反，4对可分析的双侧病灶左右模式不同。**病理不同的区块可以来自同一克隆，两侧同时有瘤也不必然代表从一边转移到另一边。** 这项研究解释起源，样本选择和小分母不支持人群筛查。[原文表2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7286805/)

## 卵黄囊瘤：Figure 1 和 Figure 6 不是同一个分母

图1总图含30人（20敏感、10耐药）、41份肿瘤；突变驱动分析限制为24份性腺正常发育的原发病灶。图6的表达只覆盖12份组织。作者将敏感原发与复发组织比较，提出OVOL2候选，并结合癌细胞系数据与体外实验建立耐药假设；不能反过来声称在患者治疗前按OVOL2选择药物可以延长生存。[原文图1、3、6](https://www.nature.com/articles/s41467-021-23681-0)

**真实矩阵的一个复核：** 在GEO公开的hg19 FPKM中，3个原发列来自3名患者；9个复发列只有7个患者前缀。将每名复发者多次标本的OVOL2先取算术平均，再用每患者一个值算组中位数：原发 **2.4615** 对复发 **12.381** FPKM；这是对已公开处理表的描述统计，不是复现原文差异表达模型，也未调整取样时间或治疗方案。两组前缀不交叉，不能误作配对检验。若从WES肿瘤–正常配对出发，匹配的是DNA对照，不会因此产生配对的RNA样本。[GEO样本处理说明](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5213140)

## 单细胞：先数病人，再解释通路

对三份Ⅲ级IT，作者取得22,153个质控后细胞，按转录标志分为28簇。SOX2、DCX标记的神经细胞状态，MPZ/PLP1标记的施旺细胞样群以及免疫和基质细胞反映畸胎瘤内部可同时出现多个组织谱系。拟时序是表达近似的排序，不是连续观测一个细胞的命运；配体/受体表达推算不是直接测量的接触。个体之间细胞比例差异可能源于手术取材、消化与区域差异。7名另取的病理验证病例不是7个额外RNA测序重复。[原文表1与图1–4](https://pmc.ncbi.nlm.nih.gov/articles/PMC10020330/)

**与靶向面板如何互补？** 另一研究对17名儿童的不同类型肿瘤及4份对照组织作NanoString检测。无性细胞瘤相对较强的免疫信号提示可进一步做细胞定位，但这并不是在上述3人的IT细胞上观察到同一个信号，更不是免疫药治疗对照试验。美国2026年帕博利珠单抗联合方案针对特定既往治疗和PD-L1条件的**上皮性**卵巢/输卵管/原发腹膜癌，不能用这个批准解释生殖细胞肿瘤免疫面板。[研究](https://pubmed.ncbi.nlm.nih.gov/40621458/) · [FDA适应证原文](https://www.fda.gov/drugs/cancer-approvals/fda-approves-pembrolizumab-paclitaxel-platinum-resistant-epithelial-ovarian-fallopian-tube-or)

## 可用数据集｜同一个研究不要数三遍

|资源、模态、组织|真实分母与对照|本轮核验的访问层级|
|---|---|---|
|[GSE169733](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE169733)；人卵黄囊瘤组织bulk RNA，hg19|[同篇WES/RNA研究](https://www.nature.com/articles/s41467-021-23681-0)总体30人41瘤样本；RNA文件仅12个样本列、10个患者前缀：3名敏感原发，7名复发者贡献9份。**没有同人原发-复发RNA配对**。|已从NCBI[下载矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE169nnn/GSE169733/suppl/GSE169733_YST.gene_expression_hg19.txt.gz)，解压27,785个不重名基因×12列。样本说明为Cufflinks FPKM，不能作为原始整数counts。GEO此条不托管FASTQ。|
|[HRA000131](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA000131)与[PRJEB44264](https://www.ebi.ac.uk/ena/browser/view/PRJEB44264)；同一YST论文的序列/变异入口|30人研究的其他数据层，原发/复发及匹配正常的WES和RNA子集不完全相同。论文图1的化疗敏感20人、耐药10人；图6的RNA不是这30人全部。|论文给出归档号；本轮未取得原始人源reads，也未以逐文件权限确认可匿名下载。不能将三处数据库算作三次验证。|
|[GSE229343](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE229343)；人卵巢未成熟畸胎瘤scRNA|3名患者各1份G3肿瘤，22,153个论文QC后细胞、28簇。另7人的不同级别病理材料作验证，不能增加测序供体数；细胞系畸胎瘤也非新患者。[原文表1/图1](https://pmc.ncbi.nlm.nih.gov/articles/PMC10020330/)|公开[Seurat RDS压缩包](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE229nnn/GSE229343/suppl/GSE229343_seurat_for_geo.Rds.gz)；范围请求206，文件2,153,125,006字节，gzip标识正确；未全量下载、未反序列化，未核单细胞QC重现。GEO未放原始人源reads。|
|[GSE297926](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE297926)；人儿童FFPE免疫基因面板|[17名肿瘤患者](https://pubmed.ncbi.nlm.nih.gov/40621458/)：11卵巢、3睾丸、3中枢；另4份非肿瘤组织为2卵巢、2睾丸。不能假定4位独立健康供体或全部与肿瘤配对；按器官和组织型分层。|实下载[处理表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE297nnn/GSE297926/suppl/GSE297926_processed_data.txt.gz)（去说明和表头后669行×21样本，log2信号）；另核[原始计数XLSX](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE297nnn/GSE297926/suppl/GSE297926_rawCounts.xlsx)含工作表。这不是全转录组或单细胞数据。|
|[GSE98536](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE98536)；人卵巢小RNA测序|12个文库：7份良性生殖细胞瘤、2恶性、3性索间质肿瘤；不是7份正常卵巢或12位已确认独立患者。[原始论文](https://pubmed.ncbi.nlm.nih.gov/29138809/)|GEO列汇总[压缩包](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE98nnn/GSE98536/suppl/GSE98536_RAW.tar)与[SRA SRP106440](https://www.ncbi.nlm.nih.gov/sra?term=SRP106440)，本轮未逐文库下载复现。组织miRNA不能当作血清检测。|

全表仅给公开记录及聚合统计，不镜像人源原始序列。GSE169733压缩矩阵SHA256：`f9f8936501073c42279f5503fbbd8d3b8d7bc3ac80fd2e69414a69ef5dfb7fd3`；GSE297926处理表：`020be6bf180cff76731dfeb58549ab14febaeb80eba18dddb373ede41bc69f04`，原计数工作簿：`7fad0a89db3b96166a221a3cdd4c391e42ca26d215339df7c55aefe018846f87`。

## 当前研究空白｜下一步该怎样验证

1. **OVOL2是否能在治疗前预测反应，而不只是标记已经历治疗的复发组织？** 图6对比的是敏感原发和复发样本，暴露时点与结局缠在一起。应收集多个中心治疗前YST活检，统一方案与反应终点；先在独立患者中将固定检测值与分期、初诊AFP和残留等基础模型比较，再看校准和选择偏倚，不能光复现两组均值。[原文图6](https://www.nature.com/articles/s41467-021-23681-0)
2. **畸胎瘤里的神经状态与免疫邻域是否可重复？** 已有3位G3供体的解离RNA，按细胞做检验会制造虚假的样本量；而解离抹去了距离。可用独立患者、分级一致的多区域切片，记录坏死/神经结构比例，以病理盲评、原位蛋白和位置置换对照检验空间邻近；切片嵌套于患者。本轮未定位到有原始坐标、配套表达、病理区注释都可核验的**本病**公开空间队列，不用上皮性卵巢癌冒充。[GSE229343](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE229343) · [多区域外显子研究](https://pubmed.ncbi.nlm.nih.gov/31911616/)
3. **免疫表达能选择免疫治疗吗？** 669行面板显示的是多细胞混合信号。病理类别、部位、年龄、肿瘤纯度均可驱动差异；靶点转录不代表蛋白定位和反应。需独立、病理复核的YST/DG病例，预设免疫染色、治疗暴露和评估时间；比较同亚型患者，并在有治疗比较的设计中检验交互。[巴西原始研究](https://pubmed.ncbi.nlm.nih.gov/40621458/)
4. **哪些严格分期患者可免术后化疗而不牺牲结局？** 尤其Ⅰ期高级别纯IT与带YST成分的混合瘤不可混写；儿童与成人、监测可及性及挽救治疗也要分层。预先登记分期质量、首次复发、后续化疗、听/肾功能和总生存；同时记录有生育意愿且实际试孕人群的活产，不用恢复月经替代。北京协和两项队列时段交叠，不能算作独立验证。AGCT1531注册在2027-01-01核查为Recruiting，最近登记更新2026-08-25，尚未张贴结果。[协和研究](https://pubmed.ncbi.nlm.nih.gov/37981770/) · [国际协作组](https://www.sciencedirect.com/science/article/pii/S2589537024000324) · [试验登记](https://clinicaltrials.gov/study/NCT03067181)
5. **跨性腺的候选基因签名能否给卵巢病人增加信息？** 开发队列72人并非卵巢72人，统计不确定性较大；应锁定基因集/阈值，在外部年龄和病理分布不同的卵巢队列，以人而非突变数作分母，检查对常规分期以外的增益。不以一次显著关联作为加药规则。[89基因面板研究](https://pubmed.ncbi.nlm.nih.gov/42592012/)

**检索界限（2027-01-01）：** 以中文“卵巢恶性生殖细胞肿瘤、无性细胞瘤、卵黄囊瘤、未成熟畸胎瘤”和英文 *malignant ovarian germ cell tumor/tumour, ovarian yolk sac tumor, dysgerminoma, ovarian immature teratoma* 组合检索 PubMed/Europe PMC、GEO、ClinicalTrials.gov 和各专业机构。核查2026年新增发表及登记更新，筛除仅睾丸、仅上皮性卵巢癌的替代证据；病例报告不作疗效依据。全文可核者标章节/图，另一些原始队列按PubMed摘要；本专题不是系统综述，也未独立复现实验、所有论文更正历史或临床结局。

核对日期：2027-01-01。公开证据编辑草稿，非个体诊疗意见。
