# 多组学：能从哪些数据回答什么问题？

[专题首页](README.md) · [临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [组学与数据](omics-research.md) · [数据索引](datasets-and-gaps.md) · [时间线](paper-discovery-timeline.md)

APL 的融合靶点已经进入标准临床诊断；**单细胞的干样状态、表观修饰和去卷积比例**则主要属于研究。先问生物材料、取样时点和独立单位，再问显著性。下面列能追溯的数据，而不是把检索结果数当作病例数。核查：2026-12-26。

## 可用数据集与访问状态

|数据与原始依据|材料 / 供体、样本与对照|实际入口、能做与不能做|
|---|---|---|
|人骨髓单细胞： [HRA003777](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA003777)；[原文及 Data availability](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/)；[分析代码](https://doi.org/10.5281/zenodo.10437695)|16 名初诊 APL、16 份起病单细胞数据，合计136,497个细胞；其中4人30天内死亡。用外部23份健康骨髓单细胞样本作参考，共102,792个细胞。另有3人初诊与 ATRA 第2天配对单细胞、2人靶向 scTarget 验证、10人干预前后 bulk；属于论文中不同分析层，不相加为独立人群。|病例原始序列须由 GSA-Human 数据访问委员会批准；作者提到 NODE 的 OEP003829，是同一研究入口，不据此声称所有矩阵可匿名下载。可按患者估计细胞比例与不确定性，不能从16人训练未经外部验证的临床早死评分。|
|正常造血参考：[GSE120221](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE120221)、[GSE130116](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130116)；[图谱重用说明](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/)|人健康骨髓参考为原研究挑选的23份样本，非与16名患者同一个体配对；两个系列各自可能还含其他样本，不能整系列任意标为健康。|先核原论文入选样本、处理批次与细胞采集富集方式。本轮核元数据和引用关系，未下载两套全量计数；外部正常参考不充当治疗后“恢复正常”的纵向验证。|
|患者 bulk 表达/基因组：[GSE172057](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE172057) / [PRJNA721935](https://www.ncbi.nlm.nih.gov/bioproject/721935)；[Lin 原始论文](https://pubmed.ncbi.nlm.nih.gov/33893160/)|人初诊 APL 骨髓；总体348人（304人为 APL2012、44人为历史病例），323人有表达资料，用于构建 APL9。后续单细胞研究从该 323 人队列估算细胞组成（含22例早死），非另外323名独立复制患者。|GEO 列 TPM 压缩表约23.2 MB、VST 表约66.5 MB；读段另见 SRA。TPM/VST 不是可取整重新喂给 DESeq2 的原始计数。编号如 APL379 是标识符，不是论文分母。可回溯评分而非据此更换疗程。|
|患者染色质图谱：[Zhong 原题](https://doi.org/10.1186/s13073-025-01565-y) · [Zenodo 处理数据](https://doi.org/10.5281/zenodo.17296520)|人原代标本来自5名 APL、9名核型正常非 APL AML、5名健康骨髓 CD34+ 供者；研究整合8类染色质标记及表达，不意味着每名受试者每模态完整。|作者明确患者原始 Hi-C/ChIP-seq/RNA-seq 须经机构间数据协议；Zenodo 提供处理物/细胞系资料。可据样本表分层比染色质状态；不从一个 GEM/GSM 计数反推原代人数。本轮无受控数据下载。|
|同论文不同材料：[GSE305480](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305480)；[样本说明](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9177844)；[1.3 MB 表达表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE305nnn/GSE305480/suppl/GSE305480_NB4_ATRA_72hr_RNAseq.csv.gz)|人源 NB4 细胞系，72小时 ATRA 与溶剂对照各3个重复，共6个文库，**0位患者**。不是上行原代队列的病例-对照 RNA 表，也不是单细胞矩阵。|本轮已完整读取公开压缩 CSV（1,340,445字节），解压检查表头、63,357条特征记录与各行最后6列非负整数；不是63,357个细胞。可以用这一小表演练细胞系处理对比，不能评估不同患者的疗效。|

**最小可复现入口（无需下载患者数据）。** GEO 文件扩展名为 CSV，但实际分隔符为分号；按逗号读取只会得到一整列。压缩文件 SHA-256：`be89f6da6d7212c35839bd783e63e023c1152584f87cf73ee9908080c2d233cf`。以下是本轮实读文件对应的 R 导入方式；未在 R 中重新拟合差异模型。

```r
# 先从上表保存GEO压缩文件至当前目录
d <- read.delim(gzfile("GSE305480_NB4_ATRA_72hr_RNAseq.csv.gz"),
                sep = ";", check.names = FALSE)
cn <- c(paste0("NB4_ATRA_", 1:3), paste0("NB4_UN_", 1:3))
stopifnot(nrow(d) == 63357L, ncol(d) == 12L, all(cn %in% names(d)))
cts <- as.matrix(d[, cn, drop = FALSE])
stopifnot(!anyNA(cts), all(cts >= 0), all(cts == floor(cts)))
```

前6列为 Geneid、Chr、Start、End、Strand、Length；不要把它们和样本列一起建模。保留原 Geneid（含版本/后缀）和物种参考；若需映射 symbol，应存映射表并处理一对多。患者原代的 chromatin 差异、NB4 细胞系 ATRA 反应、临床研究的分子缓解是三个问题，各自需要相应的分母。[样本元数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9177844) · [作者阐明原始数据的访问限制](https://doi.org/10.1186/s13073-025-01565-y)

## 从表达空间到证据链

**初诊异质性**：单细胞原文先用健康骨髓参考标记分化状态，随后识别肿瘤干样、祖细胞样等转录簇，用靶向融合/突变检测辅助验证。UMAP 两团靠近不是谱系追踪；scTarget 的少数人直接检测也不保证其余所有细胞的基因型。细胞读数嵌套于患者，治疗前后比较应优先患者内配对，而非令细胞数量代替样本量。[图谱 Fig. 1–3](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/)

**与早死的联系**：干样比例来自混合样本中由模型估计的组成，早死可涉及出血、感染或分化综合征。起病单细胞来自能取得合格标本的人，最早死亡且没机会采样者可能被漏掉。治疗和支持体系（如 EA9131 的专家网络）也是结局的决定因素。表达相关并不等于“消除这一簇就能避免死亡”。[细胞图谱](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/) · [早期支持研究](https://jamanetwork.com/journals/jamaoncology/fullarticle/2830628)

**ATRA 后的变化**：在人样本观察到的构成变化，可能由状态转化、细胞死亡、采样位置或回收效率共同产生。NB4 的 scRNA 与 scATAC 指向 SPI1、CEBPE 相关调控，提供机制候选；只用细胞系板上的72小时结果无法证明临床某个患者的细胞命运。应把群体表达（bulk）、直接单细胞标记和模型推断的靶调控逐列标明。[人骨髓研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/) · [NB4 单细胞多组学](https://doi.org/10.1038/s41388-025-03309-z) · [NB4 处理矩阵](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305480)

## 当前研究空白：下一项可信研究应怎样设计？

1. **能否在治疗前识别早死高危并真的帮到患者？** 比较同一中心/历年入组会把流程差异错当模型能力。建议连续登记入院或转诊时达到疑似标准者，用预先确定的30日早死定义；记录院前出血、首次 ATRA 与支持治疗时间，外院病例单独验证。基线 WBC 和凝血指标作为基础模型，比较是否增加患者层面校准和有用决策；不能重用 GSE172057 当作全新外部测试。[Lin](https://pubmed.ncbi.nlm.nih.gov/33893160/) · [图谱](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/) · [EA9131](https://jamanetwork.com/journals/jamaoncology/fullarticle/2830628)
2. **干样细胞是耐药源头，还是入院时的状态标识？** 理想材料为同一患者初诊、治疗早期、巩固末及复发的基因型-转录联合标本；以患者而非细胞为统计单位，分离克隆存留与短暂分化状态。3名配对单细胞、10名配对 bulk 不能变成大样本长期结局；可先固定签名，再到未参与建模的人群检验。[原始人样本研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC10873341/) · [初诊与复发变异谱](https://pubmed.ncbi.nlm.nih.gov/27063598/)
3. **病例组织染色质差异是不是分化阶段差异？** 健康 CD34+ 细胞并不等同正常早幼粒细胞。加上同阶段正常髓系细胞和按治疗前融合、取材部位、原代细胞纯度匹配的验证队列。每名供者是统计单位，细胞系重复用于技术对照；加入独立位点验证后也不能直接声称某通路为临床靶点。[染色质原文](https://doi.org/10.1186/s13073-025-01565-y)
4. **分化综合征的可预测性及空间定位**。2026 研究含34名真实世界患者、18名既有试验来源患者与体外人内皮模型。不能用后续输血袋数反推入院风险；可预设治疗前预测与随时间变化的预警两种分析，独立队列对照感染、液体超负荷及基线出血。若验证骨髓/肺微环境作用，需同一病例明确部位和时点的组织证据。本轮未定位带充分患者配对和公开坐标的 APL 原发空间转录研究，不把正常骨髓图谱或体外内皮当作患者空间验证。[DS 研究](https://doi.org/10.1007/s00277-026-07180-0)
5. **MRD 检测能否跨实验室比较**。疑问不是“哪个细胞簇表达更高”，而是在相同融合靶点、组织、内参和灵敏度下复测是否一致、能否提前发现有医学意义的复发。以患者层面追踪，按基线风险和 ATO/化疗路径分组，计算假阳性与额外检查代价，和当前指南筛选随访策略对照。[前瞻性分子监测](https://pubmed.ncbi.nlm.nih.gov/19506161/) · [ELN-DAVID](https://doi.org/10.1182/blood.2025031480)

上述问题是本专题基于所引研究提出的验证路线，不是已经完成的实验。没有运行患者级表达模型，没有将临床试验药效投射成个人结局。
