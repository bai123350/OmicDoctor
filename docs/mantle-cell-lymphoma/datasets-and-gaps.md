# 套细胞淋巴瘤｜可用数据集与当前研究空白

[专题首页](README.md) · [病程与诊疗](complete-guide.md) · [标志物与读报告](biomarker-research.md) · [组学、数据与空白](omics-research.md) · [论文时间线](paper-discovery-timeline.md)

## 可用数据集｜访问条件、实际单位和抽查结果

|数据库或研究|人、样本与可得层级|可回答什么；本次核验到哪一步|
|---|---|---|
|[GSE303064](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303064)，初诊/复发单细胞研究，与 [PMID 40876452](https://pubmed.ncbi.nlm.nih.gov/40876452/) 对应|20 个 GSM 来自论文 11 人；个体有不同部位、时点。公开处理矩阵，原始资料依 SND 分级申请。|对照 GEO 全部样本标题，有 11 个患者编号前缀，仅 4 个前缀同时出现初诊 P 与复发 R；该核对指公开标题，不是每个人均有配对。抽查 HDF5 见下。[SND受控原始数据](https://doi.org/10.48723/kfy8-5r05)|
|[GSE184031](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE184031)，SUMO 通路相关研究|项目说明明确 4 名患者、4 个样本、无参考/对照组。公开处理后 MTX/条码/特征文件。|[GSM5576228](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5576228) 标记为去除 CD19 阳性细胞的外周血单个核细胞；不能从此例推断肿瘤 B 细胞比例或其他三个样本的处理方式。抽查 MTX 见下。|
|[GSE70926](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE70926)，组织依赖的 BCR/NF-κB 激活|GEO 子系列有 16 个 GSM；母论文以 43 名未经治患者的 55 份肿瘤样本为更大研究背景。|样本 [GSM1821967](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1821967) 是 CD19 富集外周血，附件是 SNP 和 indel 调用表，不是基因×样本表达矩阵。核对了目录/样本元数据，未下载个体变异。不能把 16 GSM 说成 43 人或假定每个个体都有血/结配对。[PMID 27127301](https://pubmed.ncbi.nlm.nih.gov/27127301/)|
|中国 WES / RNA-seq，项目 PRJCA016845|134 人贡献 152 份肿瘤样本；16 位有纵向样本，48 **份样本**有 RNA-seq。|用于研究共现变异、分子群和复发演化；项目号依据作者后补说明。此处只核文献与项目声明，不提供受限样本、未经核验的下载权限或虚构的表达矩阵。[PMID 34882582](https://pubmed.ncbi.nlm.nih.gov/34882582/) [项目补充说明](https://pmc.ncbi.nlm.nih.gov/articles/PMC11093591/) [第二次修订](https://pubmed.ncbi.nlm.nih.gov/40091842/)|
|瑞典 BLISS 空间免疫生态，GeoMx DSP|100 名初诊病例；蛋白组件 502 个选定 ROI、63 个靶蛋白；靶向转录组件 77 名、1,811 个靶转录本，过滤后 1,482 个。|公开论文、方法、图表，数据按合理请求向作者索取，未获患者级数据。T 细胞姊妹论文取自同一生物样本库，102 人、195 个组织芯；不能当作完全独立验证集。[空间蛋白与RNA](https://pmc.ncbi.nlm.nih.gov/articles/PMC11375268/) [BLISS T细胞](https://pmc.ncbi.nlm.nih.gov/articles/PMC11240320/) [作者图像分析代码](https://github.com/Nilsson-D/Image-analysis-GeoMx-DSP)|

**两个确实读入的样本，不是“给了网址就算验证”。** 2026-12-28 从 NCBI 拉取公开处理文件，只做格式/维度与完整性核对；不重发患者级原始基因数据，不声称复现差异表达。

- [GSM9116822](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9116822)：[单细胞过滤 H5（NCBI）](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM9116nnn/GSM9116822/suppl/GSM9116822_S1.filtered_feature_bc_matrix.h5)。13,581,559 bytes，SHA-256 `b7a4a21e6934bb77eb6292d98b33fb3c6ff726f0d32ccbf97d09f9662c945d39`。HDF5 的 `matrix/shape` 为 **36,601 特征 × 3,596 条码**；`indices` 和 `data` 都有 9,487,421 项；`indptr` 有 3,597 个元素。样本是复发时胸水，不代表整套数据均来自淋巴结。条码不等于患者数，也未在此重新质控。
- [GSM5576228](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5576228)：[Matrix Market（NCBI）](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM5576nnn/GSM5576228/suppl/GSM5576228_1_matrix.mtx.gz)。压缩文件 10,790,261 bytes，SHA-256 `0ae38cbf2c8677886fa4e1beae898fb33ca4810cab856742146f5e8680197cf9`。解压后为 **33,538 特征 × 1,569 条码**，2,876,174 个非零三元组；逐行计数与矩阵头、同样本 features 和 barcodes 行数一致。这个测试证明文件可解析，不证明细胞注释或任何候选药物有效。

## 当前研究空白｜每个问题需要哪一种新增证据

1. **是复发演化还是采样部位换了？** 11 人单细胞研究已看到初诊小克隆和复发时的不同演化路径，但同一患者不同组织和用药史会改变谱系比例。需要在同一治疗、同一阶段、尽量同一部位取得真正配对样本，以人为重复做患者内伪 bulk 和克隆追踪；有条件再用匹配正常 DNA 排除胚系。仅做细胞级秩和检验会夸大显著性。[PMID 40876452](https://pubmed.ncbi.nlm.nih.gov/40876452/) [GSE303064](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303064) [PMID 27127301](https://pubmed.ncbi.nlm.nih.gov/27127301/)
2. **空间相邻是否真的发生特定分子通信？** 公开 BLISS 研究说明 CD163 丰富区域内肿瘤/免疫分区有不同的 RNA 和蛋白信号，却不能区分分区混入、共同炎症反应与直接作用。需要来自不同中心的整张切片、患者级独立验证、连续切片上的正交定位及功能证据；以患者为随机效应，不把 502 个 ROI 当成 502 个病人。[空间蛋白与RNA](https://pmc.ncbi.nlm.nih.gov/articles/PMC11375268/) [BLISS T细胞](https://pmc.ncbi.nlm.nih.gov/articles/PMC11240320/)
3. **TP53、MRD 或病理 AI 能否有效指导改变治疗？** 历史预后、对单臂治疗的应答、按变异选择的治疗获益不是一回事。需要预设人群、检出限和阈值，比较依据标志物调整与标准策略对 PFS、OS、不良事件和生活质量的影响。MRD 试验须明确时间起点及不能取骨髓、未达到缓解者的处理，避免幸存者偏倚。[PMID 28819011](https://pubmed.ncbi.nlm.nih.gov/28819011/) [PMID 39437708](https://pubmed.ncbi.nlm.nih.gov/39437708/) [PMID 43147983](https://pubmed.ncbi.nlm.nih.gov/43147983/) [PMID 42414604](https://pubmed.ncbi.nlm.nih.gov/42414604/)
4. **无化疗一线延长 PFS，代价与长期获益怎样？** MANGROVE 对照为 BR 后观察，不能代替与所有现行含维持方案的比较。亚组规模、连续口服暴露、感染、心血管事件、长期 OS 与老年患者功能结局，需要更长随访和不同资源环境的前瞻性数据；不能把“无化疗”直接换算成更低个人代价。[PMID 43183195](https://pubmed.ncbi.nlm.nih.gov/43183195/) [MANGROVE登记](https://clinicaltrials.gov/study/NCT04002297) [PMID 41052510](https://pubmed.ncbi.nlm.nih.gov/41052510/) [PMID 42722392](https://pubmed.ncbi.nlm.nih.gov/42722392/)
5. **BTKi 后新药或 CAR-T 用何种顺序？** 单臂队列的入组门槛、可等待制备的时间和分析分母不同，ORR 数字不能回答排序问题。未来应从“决定转诊/进入下一线”起算，保留制备失败、等待期恶化、未回输等结局，按既往 BTKi 不耐受和药中进展分别分析；这才接近真实决策。[PMID 32242358](https://pubmed.ncbi.nlm.nih.gov/32242358/) [PMID 38072625](https://pubmed.ncbi.nlm.nih.gov/38072625/) [PMID 42983593](https://pubmed.ncbi.nlm.nih.gov/42983593/) [PMID 42385124](https://pubmed.ncbi.nlm.nih.gov/42385124/)
