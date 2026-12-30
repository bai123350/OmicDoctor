# 癫痫｜可用数据集与当前研究空白

[专题首页](README.md) · [多组学正文](omics-research.md) · [论文时间线](paper-discovery-timeline.md)

## 可用数据集：同一人不同脑区，还是不同人同一脑区？

人脑组织拿到手时，患者通常已经历过发作、长期用药，并被选择接受手术。因此首先要问：组间除了疾病，还差了什么？以下是两种不能相互替代的比较。

| 数据与原始研究 | 材料、分母、可用文件 | 适合检验的问题及边界 |
|---|---|---|
| [GSE134697](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE134697) · [Kjær 2019 原文与表 1](https://doi.org/10.1093/brain/awz265) | 17 名药物难治性内侧颞叶癫痫手术患者，每人取海马区与新皮质各一份；2 名非癫痫参照只提供新皮质。实读 [GRCh37 featureCounts 表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE134nnn/GSE134697/suppl/GSE134697_CountMatrix.tsv.gz)：57,905 个唯一 Geneid、6 个注释列、36 个计数列。对照[样本表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE134nnn/GSE134697/matrix/GSE134697_series_matrix.txt.gz)：C1–C17 与 H1–H17 构成 17 对；两列 CTRL 的编号格式与 Cntrl1/2 不同。原始读段另见 [SRP216012](https://www.ncbi.nlm.nih.gov/sra/?term=SRP216012)。 | 按编号配对分析同一人的区域差异，不要按列顺序配对（矩阵 C10 排在 C1 前）。两位参照没有海马，不可估计完整的“疾病 × 脑区”交互。研究标为海马的手术材料涉及杏仁核海马复合体，不能凭列名推断精确亚区。 |
| [GSE256068](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE256068) · [原文方法及补充数据 9](https://doi.org/10.1038/s41467-024-46592-2) | 人手术和参照组织 bulk RNA。实读 [raw_data.csv.gz](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE256nnn/GSE256068/suppl/GSE256068_raw_data.csv.gz)：实际为空格分隔，28,366 基因 × 162 标本列；全部与 GEO description 一一匹配。分组为 TLE-HS 64、对照海马 13、对照皮质 14、FCD IIa 17、FCD IIb 33、TSC 21。GEO 的 TLE-HS 组织字段均写 Temporal；原文说明其病理取材为海马。 | 先按病理队列和原文确认同脑区，再做海马硬化对照。它估计的是人与人之间的疾病差异，不是前一列中同人区域差异的重复实验。162 是组织标本数，不等于 162 名经本页独立核验的供体。原文使用 Salmon/tximport 和过滤，不能因文件名叫 raw 就当它是 FASTQ 或与 featureCounts 无差别的原始读数。 |
| [Pfisterer 单核原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC7541486/) · [受控 EGA](https://ega-archive.org/studies/EGAS00001002882) · [作者分析代码](https://github.com/khodosevichlab/Epilepsy19) | 人颞叶皮质，10x 与 Smart-seq2；10x 神经元质控后 9 份病例与 10 份参照，再按整合质量剔除部分标本。核序列为申请访问，代码公开不等于原始数据可重新分发。 | 可在核实供体映射后拆解 bulk 差异来自细胞构成还是同一细胞型内表达。手术与尸检、RNA 质量和核富集不同；本轮未下载受控文件。 |

## 当前研究空白：区分致痫机制、近期发作反应与细胞丢失

1. **同一信号换了对照还存在吗？** GSE134697 的同人比较控制年龄和许多遗传差异，却不能消除脑区效应。GSE256068 能用海马对照，却没有同一人的健康海马。应分别给出两种效应量与方向；需要多个中心的同脑区病例和取材条件可比的参照，记录发作至取材时间、组织保存、药物和病理级别，以供体而非基因或组织碎片作为重复。不能将两种效应量合成同一个疾病诊断准确率。
2. **差异来自哪类细胞，能否预测临床表现？** 海马硬化伴组织构成改变。先用相同细胞类型内的供体级汇总，再比较比例变化；以组织病理独立定量确认位置。[2026 年 TLR4 研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13764224/)复用上述两套 bulk，并合并多个单细胞来源，不是新增独立受试者。要声称能预测耐药或术后结局，还须在预先定义的独立患者随访中与临床基线信息比较，不能用同一供体的细胞划分训练与测试。

复核于 2026-12-30：检索人类颞叶癫痫、海马硬化、药物难治性癫痫、脑区配对及单核／空间研究，核对原文、GEO、SRA 和 EGA。已检查上述公开表格的分组与维度，未重跑差异分析，未申请受控数据。
