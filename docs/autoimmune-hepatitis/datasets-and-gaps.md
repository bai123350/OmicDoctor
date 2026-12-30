# 自身免疫性肝炎｜可用数据集与当前研究空白

## 可用数据集：从原始问题决定该取哪一张表

核对日期 **2026-12-30**。以下均为人体公开数据库中的研究资料；这里复核的是已公开矩阵和元数据，未重跑测序、未发布个体记录，也不代表任何原始临床病历可公开访问。GEO 的 RAW 压缩包不一定是 FASTQ。GSM 是归档单元，不是供体人数；按研究设计检查混池、时间点和对照来源。

| 数据入口及原文 | 对象、技术、对照与配对 | 本轮实测与可回答的问题 |
|---|---|---|
| [GSE216064](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE216064)，[处理矩阵 TAR](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE216nnn/GSE216064/suppl/GSE216064_RAW.tar)，[原始来源 · 38340154](https://pubmed.ncbi.nlm.nih.gov/38340154/) | 人PBMC，10x 3′。4名AIH患者混一池，4名健康人混一池，只有2个GSM；非配对，也不是8个可单独识别的表达文库。 | 解开6个gz文件。GSM6658038健康：36,601行×3,690条形码、7,037,191个矩阵非零条目；GSM6658039 AIH：36,601×3,511、7,481,085条目。配套条形码、feature行数均匹配。可查细胞类型和候选通路，但没有3,511位患者，也不能按组估计供体间变异。GEO列有SRA，本轮未下载reads。 |
| [GSE303271](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303271)，[原作者基因计数](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE303nnn/GSE303271/suppl/GSE303271_raw_counts.txt.gz)，[联合研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13460812/) | 儿童自身免疫性肝病诊断时的肝活检，bulk RNA-seq；无健康组。系列概述写PSC 34、AIH 30，但逐份元数据实际标注AIH 30、ASC 17、PSC 17，应保留三个标签。 | 实际解压得41,096个唯一行标识×64个样本列，数值全为非负整数，列名与64个GSM的title集合完全匹配。series matrix本身只有表头，不含表达。可以比较明确区分的胆管型与肝炎型；不把64个样本当64组空间坐标，不推定每个参与者还有配对血浆/空间组学。 |
| [GSE140249](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE140249)，[血清miRNA处理表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE140nnn/GSE140249/matrix/GSE140249_series_matrix.txt.gz)，[原始来源 · 35379653](https://pubmed.ncbi.nlm.nih.gov/35379653/) | 人血清3D-Gene miRNA芯片：AIH治疗前28/后21；PBC前29/后23；重叠前7/后7；健康27。142个标本，前后为纵向取样，不能按142个独立病人训练。 | 完整读出2,565个探针行×142列。按疾病和治疗状态交叉核对。同组前后标题保留受试编号，应先按所属病种与编号配对，再分训练/验证，不能把同一人的后样本用来验证前样本。芯片强度不是测序分子数。发现与测试是同篇研究的分组。 |
| [GSE159676](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE159676)，[肝组织芯片矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE159nnn/GSE159676/matrix/GSE159676_series_matrix.txt.gz)，[原始来源 · 35278227](https://pubmed.ncbi.nlm.nih.gov/35278227/) | 人肝组织 Affymetrix 芯片，多病种瘢痕/间质研究；取材含移植切除肝及诊断活检，“正常”参照来自结直肠癌肝转移切除的无瘤组织。 | 实测17,046行×33列；AIH 3、PSC 12、NASH 7、PBC 3、血色病1、酒精相关1、正常标签6（系列文本写5）。不擅删1列、不假设所有生物个体均独立。少量AIH标本可看信号是否存在，不能单独训练疾病分类器。 |
| [GSE206364](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE206364)，[样本描述](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE206nnn/GSE206364/matrix/GSE206364_series_matrix.txt.gz)，[原始来源 · 36520816](https://pubmed.ncbi.nlm.nih.gov/36520816/) | 人移植阶段的外植肝bulk RNA；儿科AIH仅5份，是该研究的非胆汁淤积疾病对照。还有儿科ALGS/PFIC各5、儿科正常9、成人胆汁淤积3、成人正常7。 | 实测34个GSM资料和分组；series matrix无表达行。整套补充表达、原始reads和个体级配对本轮未实测。可作疾病阶段/组织构成的异质性对照，不用外植肝替代初诊未治疗AIH。 |

### 从文件入手复核，而不是从聚类图倒推分母

以GSE303271为例：先下载上表中的counts，同时读取GEO系列矩阵内的标题、GSM及“sample group”；用样本名做一对一连接，检查重复、未匹配项、ASC误合并等，再做测序深度与批次质控。counts压缩文件3,021,812字节，SHA-256 为 `966be15cf8cd893d0da3ec62d73ee0a56a34932a9d1c990c3d0d58b903a24046`。41,096是该文件唯一的行标识数，不是证实表达的蛋白编码基因数。对外部队列要先统一基因标识、年龄、取材阶段和对照定义，不可先合并所有病人再随机切片验证。

对GSE216064，两份矩阵分别建对象并保留GSM来源，不能把相同的10x条形码当跨池配对；每组只有一个混池，按细胞做显著性检验会把技术/采样差异误作生物重复。没有供体标签时不能“补出”4人各自的pseudobulk。适合复核论文所见细胞标记，不适合给出队列层面的疾病效应P值。

## 当前研究空白：怎样把一个候选结果变成可靠证据

1. **血中免疫状态能否代表肝内活动？** PBMC混池数据看到候选IFN和抗原呈递程序，却没有按人计算的血肝配对或治疗前后关系。需要同一患者同日配对血/肝、记录免疫抑制暴露与病理活动；用供体为统计单位，留出另一中心，比对活检而非用血清分组自证。[原始来源 · 38340154](https://pubmed.ncbi.nlm.nih.gov/38340154/)；[原始来源 · 39880819](https://pubmed.ncbi.nlm.nih.gov/39880819/)
2. **儿童PSC、ASC、AIH的差异是病种还是纤维化阶段？** GSE303271提供三类样本，还要补年龄、分期、组织细胞组成及治疗史。可在同阶段视作分层对照，用独立组织或空间平台确认信号在哪类细胞。原研究的空间测量不能替代所有64份bulk标本的定位；在AIH未确认空间证据前勿命名“AIH致病微环境”。[联合原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13460812/)；[原始来源 · 11230733](https://pubmed.ncbi.nlm.nih.gov/11230733/)
3. **血清miRNA是否增加临床决策价值？** 先指定用途，例如初诊且病因不明、区分AIH和PBC，而非健康筛查。未来按患者和中心隔离训练/验证，加入药物性和病毒性肝炎、ASC及合并代谢性病变，固定阈值，对已有IgG、抗体和肝酶模型报告校准与额外净收益。尤其核对溶血、批次和治疗前采样。现有测试子集小，指标与坏死炎症的相关性不是取代活检的证明。[原始来源 · 35379653](https://pubmed.ncbi.nlm.nih.gov/35379653/)
4. **高危HLA能否跨祖源预测？** 欧洲和中国研究均指向免疫基因区，却有不同强信号；中国精细定位沿用原规模队列。需以未重叠人群做直接分型或验证参考面板准确度，比较临床变量基础上的增量价值，不能拿同一批基因型构造并验证评分。[原始来源 · 24768677](https://pubmed.ncbi.nlm.nih.gov/24768677/)；[原始来源 · 35184318](https://pubmed.ncbi.nlm.nih.gov/35184318/)；[原始来源 · 38089552](https://pubmed.ncbi.nlm.nih.gov/38089552/)
5. **谁能在保持控制时减少激素，且真正少发生失代偿？** PORTOLA为小型IIa；CAMARO长期数据有换药及选择性留在治疗的问题。需要预先定义难治和不耐受、按硬化/基础治疗分层、记录复发/移植/毒性、患者报告结局及失访。只有组学关联或短时生化改善，不足以回答能否长期停药。[原始来源 · 42770396](https://pubmed.ncbi.nlm.nih.gov/42770396/)；[原始来源 · 42880409](https://pubmed.ncbi.nlm.nih.gov/42880409/)；[原始来源 · 34381983](https://pubmed.ncbi.nlm.nih.gov/34381983/)

本次核对覆盖 PubMed/Europe PMC、公开GEO、指南、试验注册及监管标签，关键词包括 autoimmune hepatitis、AIH、autoimmune sclerosing cholangitis、自身免疫性肝炎、transcriptomics、single cell、spatial 与 miRNA。本轮未实测可直接对应到AIH个体治疗反应的纵向空间坐标及完整临床结局包；不等于此类资料在世界上不存在。
