# 哮喘｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人哮喘诊疗为主，明确与慢阻肺以及儿童阈值的边界。 本页不替代诊断、处方或急诊评估。

- **人气道 scRNA：**Alladina 等的过敏原挑战研究含过敏性哮喘 4 人和过敏但无哮喘 4 人，21 份支气管刷取文库，52,152 个细胞。报告 IL9 表达的 Th2 细胞等差异，适用于这一小型挑战设计，不代表所有哮喘内型。先下载 [LungMAP](https://www.lungmap.net/dataset/?dataset_id=LMEX0000004410&view=downloads) 的 donor/library TSV，核对供体×采集条件是否配对：三个可能条件×8 人不等于实际 21 份。按供体和细胞类型进行 pseudobulk，重复条件做配对/供体阻断；记录非配对样本、各群有效供体数、低细胞数敏感性，勿把细胞当独立人。LungMAP H5AD 的 .X 为每 10 万 counts 后 log1p，网页浏览器为每万 counts 后 log2，二者均不是原始 counts；计数模型应用 [GEO GSE193816](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE193816) 原始计数矩阵，测序 reads 位于受控 dbGaP phs003101.v1.p1。本次并未下载矩阵或重跑。
- **外部与独立性：**Vieira Braga 等的独立下气道稳态单细胞图谱可检验细胞状态与标志物是否可迁移，不能直接复现过敏原挑战效应。2026 CD97/ADGRE5 论文复用 GSE193816，其额外实验不能把同组人体单细胞数据算成外部验证。应保留采样组织（刷取/活检/痰）、暴露、用药、批次与供体字段，避免当成同质样本合并。
- **遗传与整合：**Pividori 等用 UK Biobank 比较发病年龄，组别共用对照，病例基于自报医生诊断，祖源受限；同批 UKB 再分析不算独立复现。可选独立 GWAS，与气道上皮/免疫细胞表达、eQTL 或染色质可及性做共定位，输出共享位点证据及 LD、组织匹配限制。TWAS/共表达/通讯推断不是因果，单细胞探索结果不能替代临床检查。

> 数据入口与研究空白核对：2026-12-18。

## 可用的数据集

| 数据与证据 | 下载入口与独立样本 | 适用问题与限制 |
| --- | --- | --- |
| 痰液 scRNA-seq：[GSE270863](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270863)、[Yan 等，bioRxiv 2025，PMID 40236103](https://pubmed.ncbi.nlm.nih.gov/40236103/) | 16 名哮喘、8 名非哮喘参与者；官方 SOFT 有 24 条 GSM，论文报告 37,565 个细胞转录组。GEO [Seurat V5 RDS.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE270nnn/GSE270863/suppl/GSE270863_genexSC_all_cells_seurat.RDS.gz)，GEO 列约 170.1 MB；原始测序另走 [PRJNA1128660](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1128660)。 | 可复现痰液巨噬细胞等细胞状态。先核对供体键、基因 ID、RNA assay/layer、保存方式和用药等字段；协议提及新鲜和冻存，但不能据此给单个样本补冻存标签。未下载 RDS 或验证 counts layer。重复使用同一队列不能算外部复现；痰液不是空间定位。 |
| 支气管刷取 scRNA-seq：[GSE193816](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE193816)、[Alladina 等，Sci Immunol 2023](https://pubmed.ncbi.nlm.nih.gov/37146132/) | 4 名过敏性哮喘、4 名过敏但未患哮喘者，21 条刷取文库。GEO 的 `all_data_raw_counts.h5ad.gz` 是计数文件，不是 FASTQ；用 [LungMAP](https://www.lungmap.net/dataset/?dataset_id=LMEX0000004410&view=downloads) 核对供体和条件，原始 reads 为受控 [dbGaP phs003101.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs003101.v1.p1)。 | 用于验证过敏原挑战情境，先查缺失的供体×条件组合；不能将 21 个文库当成 21 人，也不是未挑战痰液病例对照。 |
| 稳态人气道参考：[Vieira Braga 等，Nat Med 2019](https://www.nature.com/articles/s41591-019-0468-5) | [HCA 处理后数据入口](https://explore.data.humancellatlas.org/projects/c0518445-3b3b-49c6-b8fc-c41daa4eacba)；[EGA EGAS00001001755](https://ega-archive.org/studies/EGAS00001001755) 为受控入口。 | 可核对下气道细胞身份、标志物方向和组织背景；不要把鼻部或肺实质当作通用对照，不是独立痰液验证。 |
| 供体肺/脾免疫调控参考：[GSE319044](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE319044)、[Gu 等预印本](https://doi.org/10.64898/2026.02.05.26345013) | 10x 联合 snRNA/snATAC；官方 [供体映射](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE319nnn/GSE319044/suppl/GSE319044_SampleTitles_and_Donors_metadata.txt.gz) 有 9 个肺、7 个脾的供体－组织组合，7 名供体在映射中拥有两种组织；GEO 的 32 条 GSM 按组织和测定拆开。目录另列各组织聚合矩阵、ATAC fragments、聚合 CSV。 | 肺两种测定的样本标题与映射一致；脾 GEX 的 SMO-9 在映射中实际是肺标签，而脾 ATAC 为 COB-9。脾仅 6 个标题可跨测定按映射无歧义地对齐，实际条形码级配对未查；不要自动改名或报告完整配对。这两张聚合 CSV 只列 6 个肺和 3 个脾的条目，不能作为全部供体清单。用于候选 GWAS 调控背景，不是哮喘病例对照、病程或空间数据。 |

## 当前研究空白

1. **痰液巨噬细胞状态是否在独立队列重现？** 先冻结亚群定义和标志物方向，在独立、可追溯供体级的痰液队列，分别检验亚群丰度和群内表达。用供体×状态伪 bulk，注明有效供体数、缺失状态和最低细胞数敏感性；若数据支持，按糖皮质激素暴露、病情、吸烟、采样保存及深度分层。不要用同一 GEO 派生对象、气道刷取或肺供体图谱作为独立痰液验证。
2. **候选状态出现在哪里，推定的信号是否真的发生？** 痰液没有原位坐标。使用与哮喘表型、组织部位匹配的完整组织空间测量或原位染色；将近邻、配体/受体转录表达和蛋白/功能证据分级。候选调控元件需另验证疾病相关性，不能从肺/脾参考或染色质可及性直接推断因果。
3. **能否帮助预测未来发作？** 横断面痰液和小型挑战研究回答的是当下状态或短期反应。若声称预测价值，需要独立、纵向队列，在随访前固定阈值，比较与临床变量及常用指标组合后的校准和增量；尚不能据这些资源定义诊断或用药阈值。
