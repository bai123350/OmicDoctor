# 偏头痛｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md) · [可用数据集与当前研究空白](datasets-and-gaps.md)

> 证据草稿 · 核对 2026-12-10。成人偏头痛，区分先兆、慢性偏头痛、危险信号与用药过度。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 遗传、三叉神经节、表观与表达

- CACNA1A（历史名 CACNL1A4）的家系证据适用罕见家族性偏瘫型；普通偏头痛多基因，不能拿单个位点或 PRS 作常规诊断。2022 Hautakangas 102,084 病例 +771,257 对照识别 123 个位点（86 个未报告）；GWAS 指向包含 CALCA/CALCB、HTR1F 的位点等，不能从附近基因直接断定作用基因。用 GTEx v8、TWAS、共定位和组织富集是优先级证据不是人体机制实验；该 GWAS 以欧洲裔数据为主，不可把效应直接搬到中国人群。汇总数据参见 [IHGC 数据和使用限制](https://www.headachegenetics.org/datasets-cohorts)，不是个体数据库。[主文](https://doi.org/10.1038/s41588-021-00990-0)。

- 2022 Yang 等 [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9338779/) [GSE197289](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE197289)：人类 3 供体的 5 个三叉神经节（供体 1/2 双侧，供体 3 左侧）构成 38,028 核的人 snRNA-seq 图谱；另有人/鼠功能基因组资料和两类小鼠头痛模型。原文区分共享/物种特异表达，并将 GWAS 及模型信号映射到神经元与其他细胞类型；不是偏头痛病例-对照人单细胞图谱，不可将核数当独立人类样本。原始/处理数据可在 GEO 追查；重分析先按物种/模态/供体/侧别做元数据表，分供体报告表达，不能用 38,028 个核做无配对患者差异检验。[2025 再分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC11745026/)明确重用 GSE197289，不算独立病人复制。

- 2026 细定位 [PMID41526330](https://pubmed.ncbi.nlm.nih.gov/41526330/)：98,374 病例，102 个常染色体区域；181 个候选可信集，NGF 与 INPP5A 的错义候选是待功能验证的排序结果，不是已确认致病基因/靶向处方。2026 [甲基化/转录组整合](https://doi.org/10.1186/s10194-026-02469-x)使用同一 2022 欧洲祖源 GWAS 汇总数据、533 名欧洲祖源年轻健康人外周血 meQTL 权重、49 个 GTEx 组织的预测表达；86,518 CpG → Bonferroni 258，177 和 GWAS 共定位 PP4>0.5；meQTL/eQTL 进一步支持 120 CpG、78 基因、40 位点。以统计预测和共定位为主，不能说 102,084 名患者实际做了甲基化，也不能确定甲基化→表达→发病方向或脑/血跨组织一致。可在论文补表核对预测来源和敏感性，未复算。

- 2026 [MVP 研究 PMID43101484](https://pubmed.ncbi.nlm.nih.gov/43101484/) 分祖源和性别做退伍军人 GWAS，不能代作中国一般人群验证；与同年另一 MVP [PMID41420111](https://pubmed.ncbi.nlm.nih.gov/41420111/) 可能有共享参与者，不算独立复制。2026 多祖源 250 万合并 [PMID42922860](https://pubmed.ncbi.nlm.nih.gov/42922860/) 为 medRxiv 预印本，勿把 PubMed 收录当同行评议；不必作为正式轴节点。
相关专题：[缺血性卒中（脑梗死）](../ischemic-stroke/README.md)。

## 可用数据集：把神经节参考、患者外周血和时间点分开

| 数据与原始研究 | 人群、组织和技术 | 可取得的数据与比较边界 |
|---|---|---|
| [GSE197289](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE197289) · [Yang 原文](https://pubmed.ncbi.nlm.nih.gov/35349784/) | 人三叉神经节参考图谱和另外的小鼠实验。人 snRNA 的 3 位供体贡献 5 个神经节（两人双侧、一人左侧）；人 snATAC 登记为供体 1、2、4，而 RNA 为 1、2、3。只有 2 个供体编号重叠，不能把 RNA/ATAC 当作同核配对。 | [处理计数与条码注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE197nnn/GSE197289/suppl/)按物种和模态分别下载。实读人 RNA CSV：38,028 个唯一条码，分供体为 15,233、18,465、4,330，左右侧可区分。人 ATAC CSV 有 5,034 个唯一条码，列为 replicate 等而非 RNA 的 donor/ganglia 字段。适合定位候选基因的正常细胞来源，不是患者发作签名。 |
| [GSE269117：PBMC RNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE269117) · [对应 ATAC GSE269114](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE269114) · [原研究](https://pubmed.ncbi.nlm.nih.gov/39294737/) | 西班牙 24 人：偏头痛（MI）5、前庭性偏头痛（VM）5、梅尼埃病（MD）8、健康 6。实读 RNA 样本表逐组相符。病例/对照非同人纵向。两编号是同研究不同模态，不是 48 位供体。 | RNA 库提供每份标本的过滤 H5，例如 [GSM8306615](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8306615)，本轮试读该例文件头确为 HDF5，未解包全矩阵。另有 SRA 入口。保留 MI/VM/MD/HC 标签，先验证供体、条码和 assay 类型再跨层对照。[后续 CD4 分析](https://pubmed.ncbi.nlm.nih.gov/42618703/)重用该 RNA 库，合并 MI/VM 后选取的 15 份样本与 31,514 个细胞不是独立人群。 |
| [GSE318177：Epimode](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318177) · [甲基化研究](https://pubmed.ncbi.nlm.nih.gov/41721229/) | 意大利纵向全血 EPIC 甲基化：GEO 招募说明列发作性偏头痛（EM）20、药物过度使用性头痛（MOH）25、健康 13；论文分析列 EM 18、MOH 23、健康 13。不要用招募数为每个时点的实际分析作分母。 | [样本表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE318nnn/GSE318177/matrix/)实读 142 列分别为 EM 38、MOH 80、健康 24。按「组别＋组内受试者编号」识别 57 个不同编号，MOH 仅 24 个有归档；EM 18 组有 T0/T1，MOH 17 组四时点齐全。可查 IDAT、信号强度和处理表；GSM 定义的平均 β 值未作归一化/过滤，需检查所选文件处理说明。 |
| [IHGC GWAS 数据与限制](https://www.headachegenetics.org/datasets-cohorts) · [原始研究](https://doi.org/10.1038/s41588-021-00990-0) | 跨队列 102,084 病例、771,257 对照，123 个易感位点。欧洲祖源为主。分析层级为效应等位基因与群体汇总统计，没有可直接连接到上述每位供体的个体基因型。 | 各参与队列的使用条款影响可获取范围；本轮不声称完整全样本汇总或个体数据已下载。GWAS 与正常神经节表达的交集用于提出假设，不能给患者直接下诊断。 |

**关键时间陷阱：** EM 与健康组 T1 为约 6 个月的随访；MOH 组 T1 在治疗时，T2/T3 才是治疗后约 2/6 个月。把所有「T1」合成同一访视可把治疗和时间混在一起。应按实际距基线时间、分组、组内人员编号及配对完整性整理，记录每个比较的分母和失访；没有数据的访视不填作未应答。[GEO 设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318177)

## 当前研究空白：找到一条分子线索之后还缺什么？

1. **易感位点究竟在哪类三叉神经细胞起效？** 先在不同供体和侧别分开查看候选区域开放性与附近基因表达，区分人/鼠；用独立供体的同细胞多组学或组织空间验证，再做有对照的功能研究。现有供体重叠仅部分、RNA 与 ATAC 非同核；统计共定位和正常神经节表达不是发作的因果顺序。[GWAS](https://doi.org/10.1038/s41588-021-00990-0) · [图谱](https://pubmed.ncbi.nlm.nih.gov/35349784/)
2. **外周免疫状态是发作、药物、亚型还是组织来源的差异？** 西班牙小样本可以做按人汇总的初步观察；另募独立中心的 MI 和 VM，在用药前发作与同人间歇期配对，预定取样时钟，记录预防药、外周细胞比例。分别估计组成和固定亚群内表达，并设与其他头痛或眩晕的疾病对照；不同论文重算同一 GSE 不验证诊断鉴别能力。[发现队列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE269117) · [重分析](https://pubmed.ncbi.nlm.nih.gov/42618703/)
3. **血液甲基化能预测 MOH 治疗反应，还是反映既有药物负担？** 用真正基线时点预设候选，调整细胞组成、年龄和既往药物暴露；按患者留出、在独立撤药/干预队列复核相对临床头痛日记的预测增益与校准。Epimode 是小型观察研究，治疗前后关联不等于治疗引起甲基化改变，也不代表普通偏头痛的病因。[Epimode](https://pubmed.ncbi.nlm.nih.gov/41721229/)

本次核对：2026-12-28，GEO、原刊、IHGC、PubMed。核过条码及样本表，不是重新计算组间显著性；未定位与上述人群同一批、可作发作前后验证的空间神经节队列。
