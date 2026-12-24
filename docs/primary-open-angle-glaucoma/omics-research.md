# 原发性开角型青光眼｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-11。成人开角型；分别读眼压、视神经、OCT 和视野，闭角另评。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 在哪一种组织里读哪种机制

[van Zyl 等人房水流出图谱](https://pmc.ncbi.nlm.nih.gov/articles/PMC7229661/)在人样本分析 6 位死后供体、7 眼、24,023 个转录组，另有四种模式动物；[GSE146188](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE146188)按物种与组织区分。小梁网和 Schlemm 管解释前段流出；视网膜神经节细胞或视神经头星形胶质解释后段易损性，不能把某数据库的“眼”视为一种组织。复用时按供体聚合、保留同一供体双眼相关性，再对照细胞标签在人和动物间的差异。

[2020 ANGPTL7 遗传研究](https://pubmed.ncbi.nlm.nih.gov/32369491/)支持稀有蛋白改变与较低眼压、较低青光眼风险关联；[2022 功能工作](https://pubmed.ncbi.nlm.nih.gov/36192519/)有小鼠和功能证据，不能据此宣称人用药已验证。英国和芬兰队列的变异频率、效应及表型不同，不能把遗传保护直接转换为任何药物剂量或临床效果。

## 读成像加遗传模型时先看病例定义

[2026 UK Biobank 队列](https://pubmed.ncbi.nlm.nih.gov/42495699/)将眼底深度特征、眼科测量和 PRS 等结合。严格定义分析 340 例、9,374 对照；宽定义分析 1,241 例、34,216 对照，后者还包括高眼压等编码范围。不同定义不可做成同一终点；需在其他祖源、设备和前瞻筛查流程验证，比较校准和人群层面的净收益。这里未重跑原始队列。

## 补充证据｜眼前段、视神经头、外周免疫和遗传不能混为一种组织

- [Tian 等 2025，PMID 41068080](https://pmc.ncbi.nlm.nih.gov/articles/PMC12511369/) 收集中国祖源 110 位 POAG、110 位对照的 PBMC，联合约 140 万单细胞与基因分型，按细胞亚群观察免疫改变并连接 eQTL/GWAS。遗传与表达是候选线索；实验性动物视网膜损伤不是患者 POAG 干预试验；不能把外周免疫细胞状态直接归于视神经头。
- [Normile 等 2026-11-04，PMID 43028138](https://pmc.ncbi.nlm.nih.gov/articles/PMC13764452/) 研究人筛板（lamina cribrosa）培养成纤维细胞，报告 6,131 个分析细胞及促纤维化/整合应激反应（ATF4、ATF3、CREB3L1）线索，图 8–10 采用蛋白/组织染色等佐证；图 11 部分功能结果来自 3 位供体及技术重复，不是临床视野保护。12 月 [同数据再分析](https://www.mdpi.com/2227-9059/14/12/3019) 将 3 位青光眼、2 位对照培养供体与遗传风险基因交集，不是第二个人群；亚型不完整，不把它全部等同 POAG。该再分析明确 2 位青光眼与 2 位对照同批、另一位青光眼另批，样本量与批次均限制解释。
- [Wang 等 2026-12-16，Nature Genetics，PMID 43199521](https://pubmed.ncbi.nlm.nih.gov/43199521/)：**本轮核到出版方摘要与 PubMed 原文记录、非全文逐图**。多性状遗传发现约 300 万人（97,229 病例）、495 位点（198 个新），23andMe 外部评估 114,468 病例、3,525,660 对照，412 个位点达到文章报告的 Bonferroni 阈值。整合分析提出 285 个候选效应基因，并在原代小梁网单细胞背景优先定位 ADAM15、GAS7 等；需核全文具体采样、祖源权重及数据访问后再补细节。不把候选基因当作已证实疗法或筛查依据。

## 可用数据集

核对日期 2026-12-24；PubMed、GEO、论文 Data availability、Zenodo，关键词 primary open-angle glaucoma、trabecular meshwork、optic nerve head、lamina cribrosa、PBMC、single-cell。按测量区室和队列来源分层；旧数据重用不计为独立验证。

| 登记及原始证据 | 物种 / 人群 / 测量 | 访问和可复用重点 |
|---|---|---|
| [GSE148371](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE148371)（[GSE146188](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE146188) 的人子系列）· [van Zyl 2020](https://pubmed.ncbi.nlm.nih.gov/32341164/) | 6 名人尸检供体、7 眼、24,023 转录谱，前段房水流出道 19 类细胞；母系列同时含四种动物 | 人子系列 7 GSM，公开列 Human_count_matrix.csv.gz（50.5 MB）、SRA PRJNA624097。双眼保留供体相关性；参考图谱定位候选基因，不是确诊患者－正常对照。母系列 16 GSM 不等于额外独立人样本。 |
| [GSE236566](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE236566) · [Monavarfeshani 2023](https://pubmed.ncbi.nlm.nih.gov/37566633/) | 人后段六组织，原文约 151,000 核，37 类细胞；36 GSM，每种组织至少 3 生物样本，不能视为 36 位供体 | 提供 Count_matrix.mtx.gz 和 cellnames/genenames；本轮实际读取后两表：139,978 唯一核名、37,509 唯一基因名、36 样本前缀，公开核名数与论文约 151,000 不完全一致，未确认过滤阶段；MYOC、ANGPTL7、SIX6、CDKN2B、OPTN、GAS7、ADAM15 列于特征名，**特征存在不是组织表达或差异证明**。矩阵本体未下载。选择 ONH/PPS 而非把 RPE/脉络膜当视网膜神经节细胞。 |
| [GSE263230](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE263230) · [Tian 2025](https://pubmed.ncbi.nlm.nih.gov/39952952/) | 14 人小梁网原代培养样本（1–4 代、含 4 份青光眼来源）对比 3 份尸检组织，17 GSM | GEO RAW.tar 为补充包、SRA 原始读段另行确认；原文 2024 预印本 PMID 38746421 和 2025 出版版是同研究，培养样本不自动等同独立患者。复用关注培养后标志物变化和组织迁移，非体内机制。 |
| [GSE27276](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27276) · [Liu 2013](https://pubmed.ncbi.nlm.nih.gov/24003086/) | 人手术小梁网表达芯片，15 POAG、13 对照，6 对照和 1 病例双眼、另 1 技术重复；36 GSM | non-normalized.txt.gz、RAW.tar，需确认 CEL/探针平台及参与者对应。不同取材方式（手术与尸检）可能混杂；MYOC 单病人不能当独立多病例。仅登记复核，未重新标准化。 |
| [Zenodo 17114800](https://doi.org/10.5281/zenodo.17114800) · [Tian 2025](https://pubmed.ncbi.nlm.nih.gov/41068080/) | 中国 PBMC 110 POAG/110 对照研究，约 140 万细胞 | 原文声明公开处理后 samples_clean_h5ad.7z；本轮 Zenodo API 实查为开放 CC BY 4.0，列三个压缩包（文件名分别 data 1-73 files.7z、data 2-73 files.7z、data 3-73 files.7z；合计约 1.22 GB）。记录描述及 NLM 数据集目录均列 218 个 h5ad 文件，与文件名的 3×73 不足以推定内含数，不能宣称 220 个完整表达样本均存档；基因型需依研究方条件另行获得。此轮未解包核对全部字段或可用基因型；不把归档格式当原始整数计数。 |
| [GSE351018](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE351018) · [Normile 2026](https://pubmed.ncbi.nlm.nih.gov/43028138/) | 人筛板培养成纤维细胞 3 青光眼 / 2 正常供体；GEO 2 个 GSM 对应聚合样本，而非 2 人 | GEO 列 RDS 和 metadata.tsv.gz。此轮实际读取 222 KiB metadata：6,314 唯一细胞行、5 个 Individual 标记（3 青光眼 / 2 对照），正常 3,644、青光眼 2,670 行，原文分析 6,131 个细胞，需确认 QC 过滤与 RDS 对应，未下载 RDS。培养/批次与亚型不明，不能将全量注释做独立 POAG 验证。 |
| [GSE286236](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE286236) · [PMID 40924455](https://pubmed.ncbi.nlm.nih.gov/40924455/) | 人多能干细胞来源 RGC，OPTN(E50K) 与同基因背景对照、轴突及胞体区室 RNA-seq | GEO 16 GSM，列 counts_matrix_four_samples 与 merge_counts_matrix 两个文件；体外区室模型所示遗传扰动不是临床眼组织或普遍 POAG 病程，未读取计数文件。 |

## 当前研究空白

1. **眼压机制与神经退行机制需要两层可判别设计。** 在 GSE148371 与 GSE236566 建立前段流出道、后段视神经头和巩膜的区室特异参考；不要跨组织做一个差异表达矩阵。需要独立病例和正常供体成对/匹配的病理空间与转录组，结合 OCT RNFL/GCC、视野和眼压随访；无病参考的风险基因定位不能证明疾病表达变化。
2. **培养条件、组织力学与药物暴露是潜在混杂。** GSE263230 的培养/组织对照可判别标志物漂移，GSE351018 筛板数据则受 5 位供体及合并批次限制。后续要在同条件、多供体、明示青光眼亚型和药物史的独立组织比较，按眼/供体而非细胞建模，蛋白定位和细胞功能独立验证；应激/ECM 程序不等于临床神经保护。
3. **外周免疫到眼组织的跨区室关联需要匹配。** 使用 Zenodo 处理数据检验固定供体级签名，分离年龄、祖源、药物和并发炎症。若要证明机制须比较配对眼组织/PBMC 或可验证的局部定位，而非比较两个数据集的 UMAP 或相似通路。
4. **GWAS 风险定位与筛查增益是两件事。** 在非发现队列预先锁定效应基因优先级、祖源分层与眼压独立的疾病终点；需独立功能实验区分眼压变化和神经节细胞易损。PRS 或新模型要对照常规眼压、家族史、视神经、OCT 和视野，报告外部人群校准、随访与误报。没有证据证明现有遗传/培养数据可替代眼科检查，未核实成功的患者原位空间数据不能标为已覆盖。
