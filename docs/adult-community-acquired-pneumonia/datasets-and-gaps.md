# 可用数据与研究空白：先确认每一列代表谁

以下四项是**人类宿主**研究，依次回答外周细胞状态、单核细胞恢复轨迹、重症白细胞变化、住院预后。均有可获取的公开处理资料，但并非统一平台、统一病因或统一病例定义。这里记录2027-01-02从GEO实际下载或读取的内容；“核对文件”不等于完成差异分析，不把文件大小、细胞数或GSM数当人数。[核验回执 JSON](dataset-verification.json)

## 1　GSE164948：PBMC单细胞疾病对照，适合找共享及分型线索

[系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE164948) · [供者/混池映射](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE164nnn/GSE164948/suppl/GSE164948_Sample_annotation.xlsx) · [CAP/control细胞元数据](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE164nnn/GSE164948/suppl/GSE164948_cap_control_count_metadata.csv.gz) · [对应RNA计数](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE164nnn/GSE164948/suppl/GSE164948_cap_control_RNA_counts.csv.gz) · 原研究[PMID 34424199](https://pubmed.ncbi.nlm.nih.gov/34424199/)。

- 供者Excel实读20行，8例COVID-19、3例流感A CAP、5例其他CAP及4名非感染对照，分布在4个混池。5例其他CAP中4例没有找到病原，不得把全组标成细菌性肺炎。
- 完整解析CAP/control分号分隔的细胞元数据，并对RNA计数流读取**表头和首行**；表达列条形码与元数据第一列9,630/9,630同序匹配。元数据实计3名流感CAP贡献3,450条，5名其他CAP共3,987条，4名对照共2,193条。仅Flu-2一名供者就有2,436条；按细胞数加权容易把此人的特征误作整组特征。
- 单细胞RNA表头不含显式首列索引名，首个特征行比表头多一个基因名字段。优先保存带后缀的完整条形码。按供者×细胞类型做聚合或供者级别分析，按人而不是条形码拆分数据集。另一路独立复核解析了整张CSV：33,538个基因行 × 9,630列，每行含基因键再加9,630个数值，无列宽异常；本次未重跑聚类或差异分析。系列内其他两套比较数据重复使用供者，不能与本文件堆叠当独立验证。
- 适合问“外周特定细胞群的差异是否一致”；不适合定位病灶肺泡、建立未经过外部验证的分子诊断，或推断肺内的药物效应。

## 2　GSE160329：CD14+单核细胞急性与恢复期，不是166对样本

[系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160329) · [样本元数据](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE160nnn/GSE160329/matrix/GSE160329_series_matrix.txt.gz) · [补充文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE160nnn/GSE160329/suppl/) · [关联超级系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160331) · [PMID 34399830](https://pubmed.ncbi.nlm.nih.gov/34399830/)。

- 实读166个RNA样本：69份入院、56份约一个月恢复期、41份健康对照。依据样本标题供者号，CAP病例两时点并集75人，交集50人，另有19人仅入院、6人仅恢复期。文章的总入组人与实际某模态可用人数不同。
- 系列矩阵只有样本注释，表达特征行是0。GEO补充目录另外列有逐样本归档；**不能**把下载到的series matrix直接当表达矩阵。本次核验的是元数据与配对键，不宣称跑过其完整表达归档或甲基化再分析。
- 合适用途：按配对供者估计恢复期相对急性期变化，再以独立对照定位基线；报告配对与未配对病例差异。分选CD14+细胞不是所有白细胞。此序列出现在多篇相关论文，子系列/超级系列亦不是不同病例队列。[PMID 38385743](https://pubmed.ncbi.nlm.nih.gov/38385743/)

## 3　GSE196399：重症CAP与健康对照，实际计数矩阵可直接复用

[系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196399) · [完整基因计数CSV](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE196nnn/GSE196399/suppl/GSE196399_count_matrix.csv.gz) · [77份样本注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE196nnn/GSE196399/matrix/GSE196399_series_matrix.txt.gz) · [PMID 36466920](https://pubmed.ncbi.nlm.nih.gov/36466920/)。

- 已下载解压整个3,311,588字节的gzip文件，除去第一列标识符，实得**60,664行特征 × 77个样本**；首行特征为ENSG00000000003。GEO标签为56份重症与21份健康对照。样本分两批，第一批32/11、第二批24/10（重症/对照），不是病组与批次完全重合。
- 处理对象为外周血白细胞；它支持研究重症相对健康的宿主应答，不直接区分“轻症将进展成重症”或“细菌与病毒”。不能把基因集富集解释成显微镜下已证实存在组织NET；也不能把分组病例标签当作统一病原、病程或用药暴露。
- 合适用途：检查批次、白细胞比例及病因混杂，比较全血表型与分选细胞研究是否有方向一致的结果。仅从RNA表不能确认药物是否会改善氧合；病例外推需非肺炎危重对照。

## 4　GSE188309：住院死亡结局，198份血样中只有13个事件

[系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE188309) · [完整处理后芯片矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE188nnn/GSE188309/matrix/GSE188309_series_matrix.txt.gz) · [PMID 36830965](https://pubmed.ncbi.nlm.nih.gov/36830965/)。

- 实读24,351个**探针/平台特征行（含控制探针） × 198份样本**；不能将其直接写成24,351个唯一基因，不要把连续的处理后表达值交给要求原始整数计数的模型。
- 参数表中院内死亡13例、存活185例；三个医院各95、75、28份，14个批次，均为CAP病例。任务是住院结局关联，不是病例对健康，也不是28天死亡。
- 建模时先留出医院或供者，预处理/特征选择在训练集内做，评估校准度、不确定性和对PSI加值；只报AUC、把13例平均切进许多折会非常不稳。本库适合有限假设的探索，不足以单独开发可部署的死亡预测器。

## 研究空白与可被推翻的下一步

|尚未回答的问题|现有证据为什么不够|怎样的证据会真正推进|
|---|---|---|
|咳嗽低氧的就诊者，到底是谁患CAP？|用严重病例与健康人对比，模型容易学到“生病了”而非肺炎；影像证据与检出病原不总吻合。[PMID 26172429](https://pubmed.ncbi.nlm.nih.gov/26172429/) [PMID 28802696](https://pubmed.ncbi.nlm.nih.gov/28802696/)|连续纳入有相似症状的人，包含心衰、阻塞性肺病急性发作、栓塞及混合病因；独立盲审结局，报告未定病例与漏诊。|
|血液候选信号是否反映局部组织？|四库均无可对准病变肺叶的空间坐标；PBMC不代表全部粒细胞。[PMID 34424199](https://pubmed.ncbi.nlm.nih.gov/34424199/) [PMID 36466920](https://pubmed.ncbi.nlm.nih.gov/36466920/)|若有合规临床留样，以同一人的血、临床已取得的局部组织或细胞、影像位置和时间对齐；对照非病灶区和非感染病，不把不同人当配对。|
|怎样识别可安全减药或真正响应激素的亚群？|CAPE COD与REMAP-CAP的背景人群、疗程及结局时间不同；高CRP入组或事后分群不能证明治疗交互。[PMID 36942789](https://pubmed.ncbi.nlm.nih.gov/36942789/) [PMID 40261382](https://pubmed.ncbi.nlm.nih.gov/40261382/) [PMID 42892349](https://pubmed.ncbi.nlm.nih.gov/42892349/)|在预定人群按预注册分层指标做随机比较；同时记录死亡、复发、再入院与治疗相关不良反应，而不只看指标变好。|
|患者何时能回到发病前的功能？|队列偏住院或ICU，恢复期只有部分供者返回；临床稳定不是恢复原有体力。[PMID 34399830](https://pubmed.ncbi.nlm.nih.gov/34399830/) [PMID 9600479](https://pubmed.ncbi.nlm.nih.gov/9600479/)|纳入发病前功能资料、症状与活动耐力6周/3个月随访、合并心血管事件；评估失访是改善还是重症无法复诊。|
|在中国不同地区、年龄和合并疾病中能否迁移？|病例谱、诊断资源、疫苗覆盖和抗菌药暴露不同，单中心高精度或单国RCT不等于跨地区有效。[PMID 43144860](https://pubmed.ncbi.nlm.nih.gov/43144860/) [PMID 41159889](https://pubmed.ncbi.nlm.nih.gov/41159889/)|定义统一的起病、治疗时间零点及最少资料集，按医院/季节外部验证，公开不同亚组的灵敏度与校准，而非仅汇总全部人。|

**本次未做的事：** 未重复原作者的统计推断，未下载个人病历或敏感个体记录，未将其他病的图谱当本病空间数据，未认为这四库就是全球所有CAP数据。这里的空白是从已列证据推导出的研究问题，不是声称从未有人研究。

---

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md)
