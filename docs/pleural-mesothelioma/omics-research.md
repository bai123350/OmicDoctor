# 弥漫性胸膜间皮瘤｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿，核对 2026-12-20。聚焦成人原发弥漫性、浸润性胸膜间皮瘤；局限型及原位仅作鉴别。排除腹膜/心包间皮瘤、胸膜转移癌、孤立性纤维性肿瘤及高分化乳头状间皮肿瘤。 不替代面诊、诊断或处方。

## 可用数据集与访问状态

|数据及发表|真正的样本单位和公开文件|适合与不适合的问题|
|---|---|---|
|[GSE327167（Seq‑Well）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE327167)；[多部位研究](https://pubmed.ncbi.nlm.nih.gov/41319863/)|40人、93份多部位切除标本、113个文库（含生物学/技术重复）；包括其他肿瘤的胸膜对照。公开 `GSE327167_initial_scRNA_counts_matrix.mtx.gz`（653.8 MB）及对应cellIDs、geneIDs；初筛266,262细胞。另有严筛的 `GSE327167_stringent_scRNA_counts_matrix.mtx.gz`（93,351细胞）及对应ID；`GSE327167_PM_cell_metadata.tsv.gz`（13.2 MB）。原始序列在[dbGaP phs004285](https://dbgap.ncbi.nlm.nih.gov/beta/study/phs004285.v1.p1/)受控，与GEO不是两个队列。|可研究个体内空间区域差异和克隆内状态；严筛集是初筛集的子集，不可相加。以subject→specimen/site→library映射去重；如[GSM9650425](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9650425)为subject 27608、切除标本193472，不是两个病例。|
|[GSE190597（10x）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE190597)；[作者研究](https://pubmed.ncbi.nlm.nih.gov/38959428/)|13名胸膜间皮瘤患者，肿瘤及外周血，34条GSM含分选/池化及不同测定。公开 `GSE190597_srt_tumor.rds.gz`（3.9 GB）、`GSE190597_srt_pbmc.rds.gz`（3.6 GB）、部分TCR contig CSV；`GSE190597_RAW.tar`（5.4 MB）是CSV包，非FASTQ，序列入口SRP350142。|可对照肿瘤与血免疫组成；需识别CD45分选、池化PBMC和实际配对者，不能以34为患者数，也不能假定每例有完整TCR和各模态。|
|[GSE51024（GPL570芯片）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE51024)|55份切除肿瘤，其中41份有患者内配对的正常**肺实质**，共96条样本记录；`GSE51024_RAW.tar`（541.4 MB）含CEL，另有处理结果。|适合在41对内比较；未配对的14份肿瘤另处理，正常肺不等于正常胸膜，无法直接归因给间皮细胞内在转录改变。|
|[GSE327347（同一研究Xenium）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE327347)|4例、7个先前已有scRNA测定的肿瘤部位，FFPE靶向免疫肿瘤panel另加100个自定义基因；GSE327347_RAW.tar 20.7 GB，含H5、PARQUET与TIFF。以[GSM9654053](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9654053)为例，病例27278、双相型、部位1；细胞×基因矩阵2.8 MB，转录本坐标130 MB、形态图1.7 GB，另有细胞和细胞核分割边界。|可先读取单个部位的表达矩阵定位候选，再结合转录本坐标与分割边界检验空间邻近；探针覆盖外不能当作零表达。7个部位并非7名独立患者，和GSE327167重叠，不是外部验证。|

[作者的数据可用性更正](https://pmc.ncbi.nlm.nih.gov/articles/PMC13335722/)同时给出了上述scRNA、Xenium、同项目bulk计数[GSE327166](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE327166)和原始序列受控入口；不是新增独立队列。

本次核对GEO系列、样本说明与文件清单，未下载大型矩阵/原始序列，未重算细胞数、差异表达或生存结果。

## 当前研究空白与可检验问题

1. **细胞身份随部位变化还是由亚克隆决定？** [多部位研究](https://pubmed.ncbi.nlm.nih.gov/41319863/)提示双相肿瘤富集未定型恶性细胞；先按病人及区域汇总，在独立多区域标本中将状态分数与病理和克隆配对验证。TGFβ、GAS6–AXL只是候选，空间邻近或推断CNV不等于信号致病。
2. **某个免疫状态预测的是额外用药获益，还是总体预后？** 以治疗前样本建立锁定的髓系或NKG2A–HLA‑E指标，按组织型分层，以具备免疫/化疗对照的数据检验治疗×指标交互，再外部验证。缺少对照的单臂生存或细胞分数不能回答该问题。[GSE190597原文](https://pubmed.ncbi.nlm.nih.gov/38959428/)｜[CheckMate 743后续更正](https://pubmed.ncbi.nlm.nih.gov/42715515/)
3. **小活检漏掉多少肉瘤样区域？** 独立病理医师盲评取材前后的多区域活检和可得的切除配对；报告病人级别的亚型一致率、灵敏度和不确定区间，分层标本深度与间隔治疗，同时说明只纳入手术患者的选择偏倚。[WHO分类工作组](https://pubmed.ncbi.nlm.nih.gov/35026477/)
4. **所谓肿瘤差异能否由组织构成解释？** [GSE51024](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE51024)的肺实质对照不能回答正常胸膜问题。补充无肿瘤/反应性胸膜，按患者和细胞构成调整，对同种细胞验证候选表达方向，再考虑示踪或蛋白层验证。
