# 强直性脊柱炎：数据与证据空白直达

[专题首页](README.md) · [临床与影像](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md)

## 可用数据集：先分清病人、标本、测序批次和细胞

核查日期：2026-12-31。以下是**独立归档号，不是独立验证次数**。标为实测的文件已下载、解压并直接核表头、列或分组；没有重新计算差异基因、疗效或AUC。没有复制患者级记录或原始测序数据到知识库。

|数据与原始来源|组织、技术和真实分母|可取得的内容、实测范围与限制|
|---|---|---|
|[GSE25101](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE25101) · [论文](https://pubmed.ncbi.nlm.nih.gov/21470430/)|人全血，Illumina HT-12 v3芯片；18例活动性AS+18性别年龄匹配对照起始，每组2份芯片杂交干燥、异常荧光剔除，分析为16+16。|[Series Matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE25nnn/GSE25101/matrix/GSE25101_series_matrix.txt.gz)实解18,168探针行×32列。VST与robust spline归一化后的强度，不是RNA-seq原始counts。记录一字段为“cell type: PBMC”，但取样/提取及原论文明确PAXgene全血；保留冲突，不将其当分选PBMC。qPCR验证组不是这32列。|
|[GSE73754](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73754) · [Gracey等](https://pubmed.ncbi.nlm.nih.gov/26473967/)|人全血RNA，Illumina HT-12 v4；52 AS（27男25女）+20健康（10男10女），72样本列。|[Series Matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE73nnn/GSE73754/matrix/GSE73754_series_matrix.txt.gz)实解47,323探针×72列，分位数归一化。病例HLA-B27阳39、阴13；所有20名健康人该项均是unknown，不能编码为阴性。不能把同论文流式数据当独立的芯片验证队列。|
|[GSE194315](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194315) · [系列关联论文：PsA为焦点](https://pubmed.ncbi.nlm.nih.gov/35309349/)|人PBMC，RNA+CITE-seq表面抗体；整个系列描述AS 10、健康29、PsA 28、皮肤银屑病24、关节诊断不清14，共105人；48个GSM不是48人。|实测[AS命名的细胞表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE194nnn/GSE194315/suppl/GSE194315_CellMetadata-AS_TotalCiteseq_20220711.tsv.gz)与[工作簿](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE194nnn/GSE194315/suppl/GSE194315_StudyInfo_20220124.xlsx)，详见下方。只是细胞表与分组核查，未解整套表达矩阵；论文的PsA分类效果不是AS诊断效果。|
|[GSE288581](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288581) · [原始论文](https://pubmed.ncbi.nlm.nih.gov/40687839/)|人外周血/滑液，流式富集记忆CD8 T细胞；另有3名患者更严格分选亚群，含5′表达及VDJ；30个GSM为系列条目，不能当30名独立患者。|公开处理档及SRA入口；此轮核了系列设计、GSM数，没有逐人重建所有血/滑液配对，也未下载大矩阵。外周滑液不是骶髂/脊柱组织；作为特定细胞群状态的研究，不估算整个关节细胞比例。|
|[GSE271475](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE271475) / [GSE271473](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE271473) / [GSE271474](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE271474) · [同一研究](https://pubmed.ncbi.nlm.nih.gov/41637585/)|先后为SKG小鼠跟腱附着点负重/卸载scRNA（2 GSM，正式论文报告23,628个细胞：非悬吊10,312、悬吊13,316）、小鼠附着点成纤维细胞bulk（6 GSM）、**人**来源培养细胞CUT&Tag（4 GSM，SOX5条件与两种组蛋白标记）。|小鼠[bulk处理表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE271nnn/GSE271473/suppl/GSE271473_processed_data.txt.gz)实解17,419行，有6个样本Read Count列，另含注释、组均值与统计量，不能把整表当表达矩阵。小鼠单细胞和人CUT&Tag只核了记录；GSM数不当独立动物或供体数，不能称三套人体单细胞数据。|

### 可复核的单细胞取数示例：文件名为什么会误导？

GSE194315的AS命名表有804,968行。按公开工作簿，`IncludedInStudy`是**是否通过用于聚类/差异分析的QC**，不是AS患者开关。只取TRUE仍有282,705个唯一CellName，分五组，全部标为SNG。然后取`Status=AXI`得到20,394个细胞、10个Subject；`Status=Healthy`得到84,001个细胞、29个Subject。因此这一步两组共104,395个细胞，不是104,395名患者，也不能把其余三组默认为健康。AS命名表内的这29个健康Subject是共享资源，不可与同系列其他论文的健康者再加一遍。

进一步看批次：AXI出现于PBMC-02、03、04、05、07，Healthy出现于PBMC-01、02、03、04、05；01只有健康、07无健康，不能完全依赖批次校正解决混杂。在02–05共同批次及每个细胞类型内先检查各供体可用细胞数；以供体汇总估计组间差异，另作剔除单个供体的敏感性分析。和表达矩阵对齐须使用保留样本前缀的CellName，不把不同测序泳道的相同barcode误合。检测基因和表面蛋白是两种量纲，不相加。公开文件的SHA-256前16位：GSE25101 `3a8ce45fd38ea636`；GSE73754 `5408dbe38cfed334`；单细胞元数据 `11bfe0500f372a10`；工作簿 `0fff8e1d8b62a8f8`；小鼠bulk `8d12406d3d03d03e`。哈希对应下载的压缩文件/工作簿，不是差异分析的证明。

## 当前研究空白：哪些结论还不能写进诊疗路径？

1. **外周信号能否在目标就诊人群排除混淆？** 上述两组全血芯片主要是活动性AS对健康；区分钝挫伤、椎间盘退变、产后应力变化和早期nr-axSpA的能力没有在这些矩阵验证。应以独立医院的连续腰痛就诊者作对照，用盲法风湿科综合评定，同时报告误诊、漏诊、校准和相对常规指标的增益；按患者而非探针或细胞抽样。[对照MRI研究](https://pubmed.ncbi.nlm.nih.gov/29513924/)；[芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE25101)。
2. **免疫变化来自数量还是状态？** GSE194315适合比较同类细胞内表达和供体层级的相对组成；取样及细胞处理不能给出骨髓/附着点绝对细胞数。用新的治疗前后配对人群、同一分析流程、流式绝对计数与独立组织学锚定，才能讨论变化与药物的关系。[GEO原始设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194315)；[滑液研究](https://pubmed.ncbi.nlm.nih.gov/40687839/)。
3. **细胞通讯是否定位在人的活动病灶？** 培养人细胞的组蛋白标记或小鼠模型并不证明患者骶髂内的细胞接触。适合比较解剖部位及负荷状态匹配、带独立供体的活动与非炎性对照组织，测同切片的蛋白/空间位置，并区分每位供体多个视野。此次没有实测可进行这项空间验证的人体配对表达和坐标包，不宣称所有公共空间数据不存在。[机制研究](https://pubmed.ncbi.nlm.nih.gov/41637585/)；[人体组织报告](https://pubmed.ncbi.nlm.nih.gov/41537924/)。
4. **短期炎症应答是否改变长期结构轨迹？** 16周ASAS40、104周X线mSASSS、5年是否跨过骶髂X线分类阈值衡量三件事。比较治疗路径须用同一临床人群、起点、阅片方式，考虑基线已有骨桥、吸烟、择药和失访；观察性比较不能替代治疗随机化。前瞻验证应以患者为单位检验外部校准和功能，而不是仅报告内部AUC。[BE MOBILE](https://pubmed.ncbi.nlm.nih.gov/36649967/)；[SURPASS](https://pubmed.ncbi.nlm.nih.gov/38556921/)；[中国队列](https://pubmed.ncbi.nlm.nih.gov/42087224/)。
