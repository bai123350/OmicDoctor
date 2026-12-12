# 哮喘｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人哮喘诊疗为主，明确与慢阻肺以及儿童阈值的边界。 本页不替代诊断、处方或急诊评估。

- **人气道 scRNA：**Alladina 等的过敏原挑战研究含过敏性哮喘 4 人和过敏但无哮喘 4 人，21 份支气管刷取文库，52,152 个细胞。报告 IL9 表达的 Th2 细胞等差异，适用于这一小型挑战设计，不代表所有哮喘内型。先下载 [LungMAP](https://www.lungmap.net/dataset/?dataset_id=LMEX0000004410&view=downloads) 的 donor/library TSV，核对供体×采集条件是否配对：三个可能条件×8 人不等于实际 21 份。按供体和细胞类型进行 pseudobulk，重复条件做配对/供体阻断；记录非配对样本、各群有效供体数、低细胞数敏感性，勿把细胞当独立人。LungMAP H5AD 的 .X 为每 10 万 counts 后 log1p，网页浏览器为每万 counts 后 log2，二者均不是原始 counts；计数模型应用 [GEO GSE193816](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE193816) 原始计数矩阵，测序 reads 位于受控 dbGaP phs003101.v1.p1。本次并未下载矩阵或重跑。
- **外部与独立性：**Vieira Braga 等的独立下气道稳态单细胞图谱可检验细胞状态与标志物是否可迁移，不能直接复现过敏原挑战效应。2026 CD97/ADGRE5 论文复用 GSE193816，其额外实验不能把同组人体单细胞数据算成外部验证。应保留采样组织（刷取/活检/痰）、暴露、用药、批次与供体字段，避免当成同质样本合并。
- **遗传与整合：**Pividori 等用 UK Biobank 比较发病年龄，组别共用对照，病例基于自报医生诊断，祖源受限；同批 UKB 再分析不算独立复现。可选独立 GWAS，与气道上皮/免疫细胞表达、eQTL 或染色质可及性做共定位，输出共享位点证据及 LD、组织匹配限制。TWAS/共表达/通讯推断不是因果，单细胞探索结果不能替代临床检查。
