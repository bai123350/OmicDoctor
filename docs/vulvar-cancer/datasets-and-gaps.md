# 可用数据集与尚未解决的问题

[专题首页](README.md) · [完整临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [来源与版本](sources.md) · [肿瘤总目录](../oncology/README.md)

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
