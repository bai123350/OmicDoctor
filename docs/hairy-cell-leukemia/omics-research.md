# 多组学：驱动变异、细胞状态和临床获益之间还隔着什么？

[专题首页](README.md) · [临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [时间线](paper-discovery-timeline.md) · [来源](sources.md)

## 从骨髓与脾的形态，到可比对的转录谱
历史表达研究把HCL样本与初始、记忆和生发中心B细胞比较，得到接近记忆B细胞的一组表达程序，并观察到黏附和趋化相关差异。相似不是祖先身份证明；所取部位（血、髓、脾）、细胞纯化与对照状态都会改变表达。更靠近遗传层的是10例脾切除历史标本的WGS：肿瘤B细胞与同人正常T细胞配对，BRAF V600E在这10例均属克隆性事件，其他变异不普遍。克隆树给出相对顺序的推断，不是十位现代患者长期自然史的直接录像。[PMID 14707115](https://pubmed.ncbi.nlm.nih.gov/14707115/)　[PMID 36709352](https://pubmed.ncbi.nlm.nih.gov/36709352/)

## 同一通路的四层证据
第一层是肿瘤DNA变异；第二层是MEK、ERK蛋白的磷酸化；第三层是原代细胞短时间药物暴露后部分标志、表达和形态改变；第四层才是患者的血象、骨髓缓解及缓解持续时间。前两层可解释靶点为什么合理，第三层提示药物效应也受基质环境影响；只有临床比较能估计病人的受益与代价。一个细胞RNA中的BRAF表达量既不等于BRAF V600E突变检出，也不直接反映ERK磷酸化。[PMID 21663470](https://pubmed.ncbi.nlm.nih.gov/21663470/)　[PMID 25480661](https://pubmed.ncbi.nlm.nih.gov/25480661/)　[PMID 33979489](https://pubmed.ncbi.nlm.nih.gov/33979489/)

## 2026年：研究为何转向残留细胞？
对短、长缓解供体的单细胞比较没有提供一个可直接将患者按预后分开的通路评分。在各病例内部找状态，出现DUSP1/FOS/JUND高表达亚群；在短缓解者复发时仍能检到。其存在本身并不足以判定某人将复发。研究又用HAIR-M（BRAF D594E，并非经典V600E）与基质共培养验证存活机制。这里有人骨髓观察、生物学验证和药物假说三层，不是给患者应用DUSP1抑制剂的证据。[PMID 42200459](https://pubmed.ncbi.nlm.nih.gov/42200459/)　[DUSP1 研究（图 1–2）](https://doi.org/10.1182/bloodadvances.2025019057)

## 可用数据集：先看每列是谁，再看有多少基因

| 数据与原研究 | 人群、取材与对照 | 实际取到什么；怎样用 |
|---|---|---|
| [GSE63790](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE63790)　[PMID 25480661](https://pubmed.ncbi.nlm.nih.gov/25480661/) | 人外周血原代HCL细胞；机制论文涉及26名患者的不同实验，表达芯片子集仅A–F六位。按供体做体外药物与溶剂对照；无独立临床疗效验证组。 | 下载[系列矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE63nnn/GSE63790/matrix/GSE63790_series_matrix.txt.gz)，54,675个探针集×24列，为处理后的RMA线性表达，不是RNA计数或54,675个独立基因。48小时有6位、72小时5位；A的两个时点各有两个给药重复、一个对照，B没有72小时。估算效应应先在同人同时点配对，不让A权重翻倍。 |
| [GSE161279](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE161279)　[PMID 35476232](https://pubmed.ncbi.nlm.nih.gov/35476232/) | 外周血靶向NanoString面板。按逐样本source字段为11个经典、2个变异、8个正常外周血单个核细胞、3个纯化正常B细胞样本。11个正常样本不等于11名可确认彼此独立的供者。 | [公开处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE161nnn/GSE161279/matrix/GSE161279_series_matrix.txt.gz)实测298行×24列，行是平台编号，应匹配GPL探针注释；论文研究的290个目标基因不等于矩阵所有行。系列设计一处将13个病样写作“CLL”，但样本级来源及论文均支持HCL，不应据此分析慢淋。正常PBMC与纯B的组成差异可制造假性特征。 |
| [GSE311935](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE311935)　[PMID 41637528](https://pubmed.ncbi.nlm.nih.gov/41637528/) | 两位IGHV4-34未突变者，研究包括经典HCL及HCL-v；取外周血分选CD19或CD3细胞。不是每组若干独立供体；两位的细胞不能作为群体间的重复。 | Series Matrix有2个GSM但**没有表达行**。实际[补充TAR](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE311nnn/GSE311935/suppl/GSE311935_RAW.tar)含两个压缩TSV，分别为26,485特征×48列和26,485×320列（不计首列Geneid）。名叫RAW.tar，装的是计数矩阵而非FASTQ；列不是供体数，也不是全部恶性B细胞。本轮未取SRA读段、未重做细胞注释。 |
| DUSP1骨髓单细胞研究 [DUSP1 研究（图 1–2）](https://doi.org/10.1182/bloodadvances.2025019057)　[PMID 42200459](https://pubmed.ncbi.nlm.nih.gov/42200459/) | 6位发现患者加5位验证患者，诊断/复发共17份分选骨髓、63,275个测序细胞；另有第12人的新鲜未分选样本20,933个细胞，其中550个HCL细胞。 | 作者明确原始读段由于隐私不开放，处理数据另存 [DUSP1 处理数据归档](https://zenodo.org/records/10262913)，并提供 [研究者分析代码](https://github.com/icbi-lab/hairy_cell_leukemia)。实核归档列出8个压缩包；其中QC包仅10,917字节，抽查的H5AD成员为指向作者机器的符号链接，不是可直接读取的AnnData。不要用文件名声称已重跑。 本研究不是上一行的两人外周血数据。 |

前三项均核系列记录与实际压缩文件，保留[机器可读的维度及SHA-256](dataset-verification.json)；不在仓库转载患者级矩阵、测序读段或单细胞身份表。公开下载并不自动产生额外再分发许可。

## 当前研究空白：什么比较才真的能区分解释？

1. **残留优势还是样本处理效应？** DUSP1、FOS、JUND高表达的骨髓HCL亚群在6名发现患者中均见，3名短缓解者在复发时仍见。未按人拆分的细胞分类容易学到个体或分选条件。合适的验证是独立中心、治疗前后同部位配对、统一处理时间，分开未分选与分选样本；用患者而非细胞数估计效应，再观察固定评分能否预测复发。培养中的通路抑制结果不能替代人体安全性和受益试验。[DUSP1 研究（图 1–2）](https://doi.org/10.1182/bloodadvances.2025019057)　[PMID 42200459](https://pubmed.ncbi.nlm.nih.gov/42200459/)
2. **表达变化来自肿瘤还是纯度？** 17基因面板及非经典NF-κB信号来自有限的外周血面板，两种正常对照细胞混合比例不同。宜固定探针与评分权重，独立招募经病理复核的经典HCL、SBLPN和正常纯B，按患者留出并报告特异度；不能用原24列重新训练后称“独立验证”。[PMID 35476232](https://pubmed.ncbi.nlm.nih.gov/35476232/)　[GSE161279](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE161279)
3. **离体应答能预测体内持续缓解吗？** 六供体表达实验最适合估算配对短期变化，所测不是同一人在用药后的骨髓。需在另一批患者配对血/髓、用药前/后并测真实临床结局；区分肿瘤比例下降与单细胞内通路降低，比较预测增量是否超过原有病情、既往治疗及MRD信息。[PMID 25480661](https://pubmed.ncbi.nlm.nih.gov/25480661/)　[GSE63790](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE63790)　[PMID 42427815](https://pubmed.ncbi.nlm.nih.gov/42427815/)
4. **MRD提前清除，是否值得改变随访或再治疗？** 同步联合改善6个月无MRD完全缓解，但不同方法和组织的下限不等；需要预先规定采样时点、盲判、抗感染和输血结局、距下次治疗时间与生活质量。以患者为单位比较“仅监测”和按MRD介入策略；否则不能把MRD阳性变成追加治疗指令。[PMID 32109194](https://pubmed.ncbi.nlm.nih.gov/32109194/)　[PMID 20056789](https://pubmed.ncbi.nlm.nih.gov/20056789/)　[PMID 41980020](https://pubmed.ncbi.nlm.nih.gov/41980020/)
5. **空间生态位还缺什么？** 三个实测归档均无可配对到细胞的组织坐标。基质共培养支持细胞外环境可能影响存活，但未呈现患者骨髓内的原位距离或因果。需要带病理标注、治疗时点及分区的骨髓切片，取同病人不同区域并保留供体级验证；本轮没有核实合格的公开空间矩阵，不等于领域中不存在。[PMID 25480661](https://pubmed.ncbi.nlm.nih.gov/25480661/)　[DUSP1 研究（图 1–2）](https://doi.org/10.1182/bloodadvances.2025019057)

[证据索引](sources.md) · 截至 2026-12-31 · 公开证据草稿，不替代个体诊疗。
