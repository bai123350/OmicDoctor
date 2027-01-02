# 多组学：不要把不同部位和不同病程拼成一条“进化轨迹”

[专题首页](README.md) · [完整临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [来源与版本](sources.md) · [肿瘤总目录](../oncology/README.md)

## 从染色体臂到单个基因

早期比较基因组杂交在两条病因路线看到不同增益偏好，同时也看到共享缺失。随后整合核型、阵列比较基因组杂交、表达芯片和定量PCR，观察到3p14/9p23局部丢失与FHIT、PTPRD对应。一条染色体臂常包含许多基因，单个基因表达下降也可能来自细胞组成变化。需要同一标本的拷贝数、纯度、等位基因及表达支持，才有把现象细化到候选机制的依据。原论文15例并非15人都有每一平台：GSE38229记录14个aCGH病例，GSE38228的归一化表达实为13个癌和5个正常材料。[PMID 11953825](https://pubmed.ncbi.nlm.nih.gov/11953825/) · [PMID 23404381](https://pubmed.ncbi.nlm.nih.gov/23404381/) · [GSE38228](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE38228) · [GSE38229](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE38229)

2017年的研究先用17基因面板分析36例癌和82个癌前灶，再单独分析236例随访中的三个亚组。2020年280位临床送检者的面板覆盖最高406个癌相关基因，102/280检出高危HPV，HPV阳性组PIK3CA改变31%（阴性组16%）；阴性组TP53改变83%（阳性组6%）。2026年48例原发癌的整合队列里有6例HPV非相关且未检出TP53突变。这里相同的“HPV−”是不同队列、方法和入组条件下的标签，不能把三篇患者数相加做总体发生率。即便多次看到同一通路，也不能从DNA变异推出该药对个体有疗效。[PMID 28899974](https://pubmed.ncbi.nlm.nih.gov/28899974/) · [PMID 32923875](https://pubmed.ncbi.nlm.nih.gov/32923875/) · [PMID 42113264](https://pubmed.ncbi.nlm.nih.gov/42113264/)

## 同样叫“RNA数据”，实际问题不同

**浸润癌按病因比较：** 36例入组，肿瘤内高危HPV RNA原位与DNA PCR一致阳性才定为阳性，其中20例阳性；23份FFPE材料RNA质量满足测序。实际公开计数为12阳性、11阴性，67,071行Ensembl条目另加5行比对质量汇总。转录层的细胞周期、炎症和免疫差别同时受肿瘤细胞、基质比例和固定质量影响。总队列未见生存显著差异不能解读为两组生存等效，单份表达也不能作为患者免疫应答预测。[PMID 34756880](https://pubmed.ncbi.nlm.nih.gov/34756880/) · [GSE183454](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183454)

**相邻上皮是否真是“正常”？** 一种芯片设计将同份11例癌旁组织的混合物用作17个肿瘤的共同参考；得到的是相对同一池的信号，并不是17对癌及独立正常样本。另一数据集混有宫颈、子宫内膜和外阴材料，外阴仅6癌与7正常。若以全部35列做“外阴癌差异”，解剖部位本身就成为主要差异。研究方自报“正常”“癌旁”“炎症”“非皮损区”不是同一种对照。[GSE86970](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE86970) · [PMID 27170308](https://pubmed.ncbi.nlm.nih.gov/27170308/) · [GSE63678](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE63678) · [PMID 26559525](https://pubmed.ncbi.nlm.nih.gov/26559525/)

## 空间研究里，一块组织通常不止一种状态

**浸润癌Visium**：四例早期癌（HPV相关2例、非依赖2例），分别圈出鳞癌、炎症及同一组织中可见的癌前/皮肤病区域。28,183个spot每点估计20–50个细胞；HPV相关组见IL-17通路上调，CIBERSORTx在非依赖组推断有更多CD45阳性细胞。一个算法推断的T细胞亚群与在单细胞分辨率实测蛋白不是同一证据。一次切除时相邻的组织，不是连续时间点，不能由邻近推断癌的实际演化方向。4个人也无法充分分开病因与个体/切片效应。原始FASTQ在受控EGA，图片另需审批后提供。[PMID 39787746](https://pubmed.ncbi.nlm.nih.gov/39787746/) · [EGA](https://ega-archive.org/datasets/EGAD00001015461)

**癌前CosMx**：GSE311892用约1,000靶标的成像空间面板，在HPV16阳性vHSIL及健康外阴组织分析逾41.5万细胞。文中描述靠近基底膜、病灶周围及较远处的不同细胞邻域。元数据实读为20个治疗前、11个治疗后、5个健康标本；不能称31例独立确诊浸润癌，也不能用靶标面板中未测的基因判断“低表达”。想做纵向应查清同一供者实际配对及治疗、区分时间与应答分层。细胞分割误差和相邻视野重复覆盖也应做敏感性分析。[PMID 41438752](https://pubmed.ncbi.nlm.nih.gov/41438752/) · [GSE311892](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE311892)

**炎症皮肤的单细胞**：GSE274837是硬化性苔藓患者皮损/非皮损配对的scRNA子系列（8条GSM）；正式论文还用空间资料、健康参照和体外实验。整个项目的全部模态不能自动归到这8个GSM上，预印本与正式论文也不是两批患者。成纤维细胞、角化细胞应激和免疫细胞状态提示病理背景，不是肿瘤发生的直接证据。若想知道“哪些人后来变成dVIN/浸润癌”，必须再取得长期临床结局，而不是把LS、vHSIL、浸润癌三个不同人的图谱沿伪时间排列。[PMID 40886965](https://pubmed.ncbi.nlm.nih.gov/40886965/) · [GSE274837](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE274837)

## 研究该怎样设计，信息才真正有用？

一条可复核路线是按病因、患者、组织区域和采样时间建表，保留未能分类的罕见染色情形；先对同一人不同区域做配对，再在患者层面估计组间差异。切片/spot或细胞级模型必须处理同一患者相关性；训练/验证按供者与中心拆开。空间邻近回答的是“哪里同时出现”，不能独立证明配体与受体结合或谁影响谁。最后用独立队列和正交检测检验与淋巴结或复发的关联，再谈是否比病理分期增加预测价值。这里是研究建议，非上述队列已完成的实验。[PMID 39787746](https://pubmed.ncbi.nlm.nih.gov/39787746/) · [PMID 41438752](https://pubmed.ncbi.nlm.nih.gov/41438752/) · [PMID 42699521](https://pubmed.ncbi.nlm.nih.gov/42699521/)


## 可用数据集与研究空白（正文核验明细）

## 按问题选数据，而不是把含有“vulvar”的结果全部合并

|研究入口 / 病例范围|实际可用单位与访问方式|可做与不可做|
|---|---|---|
|[GSE38228](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE38228) · [PMID 23404381](https://pubmed.ncbi.nlm.nih.gov/23404381/)：浸润鳞癌/正常外阴，Illumina HumanHT-12 v4|下载并逐行核对归一化series matrix：47,323探针×18列，13列鳞癌+5列正常；设计段写14癌，另注明增生样本不进入归一化数据。以实际分析文件为准。|可用同一平台探索癌与正常的表达；探针数不等于基因数。另一关联子库[GSE38229](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE38229)为14个病例的aCGH，二者属于同研究GSE38230，不得作为独立验证队列。|
|[GSE183454](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183454) · [PMID 34756880](https://pubmed.ncbi.nlm.nih.gov/34756880/)：浸润鳞癌，FFPE bulk RNA-seq|36例临床队列中23份RNA达标；实读补充原始基因计数及series metadata。23列均与元数据样本代码唯一匹配，但顺序不同。12列HPV阳性、11列阴性。|可按两种病因比较表达；不能用论文36例做23列数据的分母，不能按列位置贴标签。series matrix本身只载元数据，表达在补充文件。|
|[GSE63678](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE63678) · [PMID 26559525](https://pubmed.ncbi.nlm.nih.gov/26559525/)：混合三种妇科癌的Affymetrix芯片|整张处理后矩阵22,277探针×35列；按组织和疾病状态两行特征联合筛选，外阴组织只有6癌、7正常。|可作小规模外阴表达方向核验，余下宫颈/子宫内膜材料不能当外阴健康对照。系列标签“carcinoma”没有逐例证明HPV类别。|
|[GSE86970](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE86970) · [PMID 27170308](https://pubmed.ncbi.nlm.nih.gov/27170308/)：双通道表达芯片|查过GEO系列清单：17份未治疗鳞癌分别与11份癌旁正常组织混合而成的同一个参照池杂交。核元数据，未重跑原始芯片。|不是17癌加11份独立正常表达列，也不是17对；平台的对数比与独立RNA计数不在同一尺度。|
|[EGA](https://ega-archive.org/datasets/EGAD00001015461) · [PMID 39787746](https://pubmed.ncbi.nlm.nih.gov/39787746/)：4例早期浸润鳞癌Visium|研究EGAS00001007981，数据集EGAD00001015461。同一组4人（2+2）的paired-end FASTQ，受控；组织图像需签署批准后另发。本轮只核公共说明，不声称取得文件。|病灶边界分区和免疫构成可提出假说。不能用组织学图上的像素数、Visium点数或fastq对数增加独立患者数。|
|[GSE311892](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE311892) · [PMID 41438752](https://pubmed.ncbi.nlm.nih.gov/41438752/)：癌前vHSIL及健康组织|CosMx SMI 1k；下载series matrix核对36条样本与timepoint：20 Pre、11 Post、5 Healthy；该文件零表达行，另列RData及Raw_counts两个压缩补充文件，未下载大矩阵。|可研究癌前病灶的空间组织，不能称为浸润癌单细胞验证。正常标本没有治疗前后概念，不能为了平衡组别擅自配对。|
|[GSE274837](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE274837) · [PMID 40886965](https://pubmed.ncbi.nlm.nih.gov/40886965/)：硬化性苔藓皮损与非皮损|患者配对的10x scRNA子库，系列列8条GSM和原始打包文件；本轮核清单，未下载大包。|用于疾病背景而非已入组癌患者。并行的体外干预子系列不能计入临床样本数。|

### 一次真实下载揭示了两种错标风险

GSE183454 的表达压缩文件1,242,132字节。逐行计数：67,076个不同的行标签；67,071个以ENSG开头，保留版本号，另5行是HTSeq比对汇总（如 `__ambiguous`、`__no_feature`），不是基因。整表所有样本格均是非负整数。矩阵列名是论文样本代码，元数据标题给出同一编码，元数据排列按HPV状态分组，而计数表并非如此。两列清单作为集合完全相同，按位置比较则不相同。应先按编码连接，再按新顺序核对12/11，最后移出5个计数器。零个表达行的series matrix不等于作者没公开基因计数。此处只做文件核验，未进行差异表达、结局拟合或原始reads重算。[GSE183454](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183454)

三个矩阵及两份元数据的**官方下载地址、字节数、SHA-256、维度、分组**见[文件级核验单](public-verification.json)。下载过程不公开原始个人记录，只报告聚合检查。若后续版本的哈希变化，应重新核列定义与分组，不能只改更新时间。

## 研究空白：哪类观测才能改变结论？

1. **罕见p16/p53组合怎样分类？** 30例“刻意富集”的异常组合说明两种染色可以冲突，不能说明其总体频率；缺少未筛选连续病例的分母。应在多个中心统一形态、全片染色和内对照，必要时用肿瘤内高危HPV RNA及TP53测序复核，预先设“不确定”类别，报告复核前后临床结局与一致性。[PMID 43072554](https://pubmed.ncbi.nlm.nih.gov/43072554/) · [PMID 36828360](https://pubmed.ncbi.nlm.nih.gov/36828360/) · [PMID 39641228](https://pubmed.ncbi.nlm.nih.gov/39641228/)
2. **甲基化能否安全地减少治疗？** 现有578例HSIL、46例dVIN的观察数据存在治疗选择差异，HSIL风险比的95% CI为1.20–21.45。需要锁定阈值、独立队列和实际管理研究，同时评估漏诊同期浸润癌、迟发现浸润癌和减轻手术/性功能代价，不能拿生物标志物关联取代干预验证。[PMID 40713748](https://pubmed.ncbi.nlm.nih.gov/40713748/) · [PMID 35483400](https://pubmed.ncbi.nlm.nih.gov/35483400/)
3. **空间免疫图谱能否预测免疫应答？** 4例早期未按免疫治疗应答入组的Visium，与经治晚期KEYNOTE-158患者并非同一群体。应采集足量的治疗前与早期治疗中配对标本，确认病理及病因、节点与线别，按人留出验证；多重原位蛋白或成像验证推断的细胞类型，再与独立盲评应答及毒性关联。不能把4例研究的IL-17信号称作选药靶标。[PMID 39787746](https://pubmed.ncbi.nlm.nih.gov/39787746/) · [PMID 35361487](https://pubmed.ncbi.nlm.nih.gov/35361487/) · [PMID 39561273](https://pubmed.ncbi.nlm.nih.gov/39561273/)
4. **前哨大转移能否免清扫？** GROINSS-V II的普通区域放疗对>2 mm转移表现不足。GROINSS-V III单臂前瞻研究关注强化放化疗后2年腹股沟复发及生活质量，方案论文是设计，不是结果。未来要同时核实包膜外侵犯、转移灶大小、后续救治和下肢淋巴水肿，不用示踪检出率代替肿瘤学安全。[GROIN2](https://doi.org/10.1200/JCO.21.00006) · [PMID 36653060](https://pubmed.ncbi.nlm.nih.gov/36653060/) · [GROIN3](https://clinicaltrials.gov/study/NCT05076942) · [PMID 42275791](https://pubmed.ncbi.nlm.nih.gov/42275791/)
5. **哪些局部事件属于复发，哪些是新原发？** 阴性前哨后长期外阴复发仍不少。理想研究整合带方向的切缘、邻近dVIN/LS、原发与再次病灶的组织克隆关系，按时间和原发区域区分；高龄群体要考虑其他原因死亡这一竞争风险。未取样的新皮损不能仅据空间接近判为同一癌克隆。[PMID 26428940](https://pubmed.ncbi.nlm.nih.gov/26428940/) · [PMID 42961571](https://pubmed.ncbi.nlm.nih.gov/42961571/) · [PMID 19701032](https://pubmed.ncbi.nlm.nih.gov/19701032/)
6. **治疗方案能否真正改善患者日常生活？** 病理完全缓解、保留器官、维持排尿/性功能与长期总生存不是同一终点。需要同线别比较、记录脱落/未手术、病人报告疼痛及淋巴水肿，并在较大口径医院以外验证。APOLLO方案计划40人研究术前免疫治疗，计划样本数不是40人已经获益。[PMID 38574312](https://pubmed.ncbi.nlm.nih.gov/38574312/) · [PMID 38909994](https://pubmed.ncbi.nlm.nih.gov/38909994/) · [PMID 42592522](https://pubmed.ncbi.nlm.nih.gov/42592522/)
