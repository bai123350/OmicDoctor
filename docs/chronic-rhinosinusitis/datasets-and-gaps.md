# 成人慢性鼻窦炎（伴或不伴鼻息肉）｜可用数据集与研究空白

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [单细胞、空间与多组学](omics-research.md) · [可用数据集与研究空白](datasets-and-gaps.md) · [1997–2026 研究路线](paper-discovery-timeline.md) · [来源与核验记录](sources.md) · [常见病目录](../diseases/index.html)

## 能实际取得什么：九条 GEO 主/子记录，不是九个独立队列

| 资源、组织与技术 | 可用文件 / 单位 | 能问什么；关键限制 |
|---|---|---|
| [GSE36830](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE36830)，钩突组织/息肉，Affymetrix U133 Plus 2.0 | 24 个 GSM：健康、无息肉、伴息肉各 6 份钩突组织，另 6 份息肉；GEO 提供 CEL 归档与处理数据。 | 同为钩突组织比较两型可减少组织位点混杂；另组息肉有部位差异，未核实配对表不可自行指定来自同一人。 |
| [GSE136825](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136825)，息肉和下鼻甲 bulk RNA | 实取计数表表头：6 个功能注释字段＋103 个 BAM 列；另核得 GEO 元数据 42 个 Nasal Polyp Tissue、33 个 Nasal Polyp Inferior Turbinate、28 个 Control Inferior Turbinate。 [PMID 31439685](https://pubmed.ncbi.nlm.nih.gov/31439685/) | **系列设计文字写“42 息肉＋33 非 CRS 对照”与 103 条实际样本标签不吻合**；勿把 33 当作有 33 个标为健康的对照。用样本题名与论文补充映射再预先定义比较，不能仅按列顺序。 |
| [GSE198950](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE198950)，人筛窦组织 bulk RNA | 20 标本：4 对照、16 CRS；系列附基因计数文件，可按有无息肉与组织嗜酸分层。 | 检验两种分型是否给出不同表达信号；样本少，按 10 EOS/HPF 的研究分层并非诊断规则。 |
| [GSE202100](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202100)，5 位患者的息肉刷检 scRNA | 5 次刷检、5 GSM；提供处理后的条码/特征/计数矩阵以及整合上皮 RDS，原始序列登记 SRA。 | 研究簇状细胞和上皮状态；只凭这五例不构成健康对照或药物纵向试验。不要对整合对象直接作供体水平原始计数差异。 [PMID 35608904](https://pubmed.ncbi.nlm.nih.gov/35608904/) |
| [GSE196169](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196169)，AERD 与其他伴息肉组织 scRNA | 19 个 GSM；先富集细胞再做 10x，样本 1–9 用 v2、10–19 用 v3。处理数据可得，作者因隐私不公开原始序列。 [PMID 35418991](https://pubmed.ncbi.nlm.nih.gov/35418991/) | 适合对比在对应分选群内的免疫/上皮反应，不能用富集后比例推原组织全细胞丰度。名含 RAW 的 GEO TAR 不等于 FASTQ。 |
| [GSE235715](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235715)，总系列；[GSE235711](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235711) 单细胞子系列；[GSE235714](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235714) 空间子系列 | 单细胞 20 GSM，有归档和 SRA；GeoMx 40 GSM，含 Q3 归一化工作簿等，作者明确 FASTQ 已无法定位。总系列的 60 条是两子系列，不再加一次。 [PMID 40945518](https://pubmed.ncbi.nlm.nih.gov/40945518/) | 区域、切片、文库和独立供体须分别统计；GeoMx 归一化值不是原始 UMI。已知没有原始 FASTQ 不能写成“申请可得”。 |
| [GSE324445](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE324445)，富集 ILC2，单细胞 | 6 位患者息肉＋4 位健康志愿者外周血，10 条 GSM，只开放 RSEC 校正计数，未公开原始序列。 [PMID 41956382](https://pubmed.ncbi.nlm.nih.gov/41956382/) | 研究 ILC2 状态及组织归巢假说；病变组织对正常血液同时改变组织和疾病，不能当作健康鼻组织对照。 |

### 本次实际读到文件的哪一层？

[样本登记和各数据归档链接](evidence/geo-series-inventory.json)摘自公开 GEO 元数据，只保留 accession、资源、样本列表与关联项目。对 GSE136825 实际解压读取[基因计数表头](evidence/GSE136825-header.tsv)及头两行，[读取记录](evidence/matrix-header-audit.json)与[103 条样本分组原标签](evidence/GSE136825-sample-groups.tsv)分别来自计数表与 series matrix；二者列名使用不同标识，不能仅据同有 103 列声称逐例对齐。

另对 GSE202100 首个样本 [GSM6094585](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6094585) 实际压缩流解码：完整特征与条码表各 **33,694 行、8,095 行**，Matrix Market 头声明 **33,694 × 8,095、18,379,960 个存储条目**；维度与两侧表一致。[可核对的读数](evidence/GSM6094585-matrix-audit.json)。这是该份处理矩阵的维度，不意味着 8,095 位病人、每条码均通过新的质控或每条记录均已在本项目重新分析。此次不下载受限个体原始序列，不报告未经重算的差异表达。

## 五个尚无充分答案的问题

1. **无息肉患者是否能据 T2 内型稳定选药？** ORION 的高嗜酸亚组 CT 信号与几个患者报告终点并不完全一致；另一项 33 人试验患者报告获益但 CT 差异未显著。需要预设血/组织阈值并按中心独立验证、同时评价症状与救援用药的确证性研究。 [PMID 42467018](https://pubmed.ncbi.nlm.nih.gov/42467018/) [PMID 42854988](https://pubmed.ncbi.nlm.nih.gov/42854988/)
2. **息肉和健康下鼻甲的差异有多少是组织部位差？** 用同位点钩突或筛窦作控制，并在可能时用患者内配对；按人汇总 RNA、保留药物暴露及取材区。否则可误把“解剖位置特征”当成“致病基因”。 [GSE36830](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE36830) [GSE136825](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136825) [GSE198950](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE198950)
3. **一个生态位是原因还是炎症的后果？** 重复取材、记录手术与系统激素时间；先在独立人群复现空间关系，再用合适的组织层功能测量核验。高分辨图像本身不能决定作用方向或预测哪位病人反应最好。 [PMID 40945518](https://pubmed.ncbi.nlm.nih.gov/40945518/) [PMID 40922486](https://pubmed.ncbi.nlm.nih.gov/40922486/) [PMID 42467066](https://pubmed.ncbi.nlm.nih.gov/42467066/)
4. **能否用分泌物代替取组织？** 预先锁定检测与阈值；在与开发集不同的中心盲法比较病理参考和临床结局，并报告假阳性及不可判读标本。不能按每份质谱特征或 ROI 随机拆成训练/验证；同一个人必须只出现一侧。 [PMID 42899174](https://pubmed.ncbi.nlm.nih.gov/42899174/) [PMID 43191314](https://pubmed.ncbi.nlm.nih.gov/43191314/)
5. **什么人在多久后应维持、减量、停药或转手术？** 24–52 周随机资料与长期停药复发、长期成本和生活质量不是同一终点。需有可比较基线、并行标准治疗、明确手术指征与完成手术的区别，按国别与可及性分析。 [PMID 41033334](https://pubmed.ncbi.nlm.nih.gov/41033334/) [PMID 40106374](https://pubmed.ncbi.nlm.nih.gov/40106374/) [PMID 40885584](https://pubmed.ncbi.nlm.nih.gov/40885584/)

> 核验至 2026-12-29。医学教育与研究用途，不用于自行确诊或改变治疗。
