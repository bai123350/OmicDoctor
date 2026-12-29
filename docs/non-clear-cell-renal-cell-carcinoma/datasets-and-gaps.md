# 非透明细胞肾癌：可用数据集、实际文件核验与研究空白

[专题首页](README.md) · [病程与临床](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md)

## 能拿到哪一层，而不是只给一个编号

|数据与入口|样本单位和访问层|适合回答、不能回答|
|---|---|---|
|[GSE2748](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE2748)；[GSE2748矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE2nnn/GSE2748/matrix/GSE2748_series_matrix.txt.gz)|34 份乳头状肾癌患者样本，Affymetrix HG-U133 Plus 2.0；公开的已处理连续表达矩阵。本轮完整下载和解析|复算历史亚群表达，保留研究当年的 Histo/Class；不是测序 counts，也不具备当代 WHO 中心病理重分类。[PMID 15994935](https://pubmed.ncbi.nlm.nih.gov/15994935/)|
|[TCGA-KIRP](https://portal.gdc.cancer.gov/projects/TCGA-KIRP)|TCGA 乳头状；论文分析 161 个原发肿瘤，门户动态项目不一定同一冻结版；有不同组学的公开处理数据，受控类别依 GDC 权限；本轮未申请|比较 MET/CIMP 等信号；不得把 mRNA、甲基化、组织切片文件数相加当人数。[PMID 26536169](https://pubmed.ncbi.nlm.nih.gov/26536169/)|
|[TCGA-KICH](https://portal.gdc.cancer.gov/projects/TCGA-KICH)|TCGA 嫌色；首篇 66 个原发肿瘤，已发表分析含核与线粒体层；开放/受控按具体文件|验证远端肾单位相关程序、整染色体丢失；同一 TCGA 在镜像、论文再分析、门户中不是独立外部队列。[PMID 25155756](https://pubmed.ncbi.nlm.nih.gov/25155756/) [PMID 28614790](https://pubmed.ncbi.nlm.nih.gov/28614790/)|
|[GSE152938](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152938)|10x 单细胞，4 人 5 标本（透明肿瘤 2，乳头状 1，嫌色 1，另 1 个同人非肿瘤肾）。GEO 提供处理后补充 TAR 和 SRA 入口；未下载全包|认识细胞类型与候选标志；每一罕见亚型仅一例，不能做独立患者级亚型效应检验。[PMID 34722263](https://pubmed.ncbi.nlm.nih.gov/34722263/)|
|[GSE235896](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235896)；[GSM7585151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585151) [GSM7585152](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585152)|Decoder-seq 混合物种与组织；样本名中的 chRCC-1-L/T 是同一嫌色病例边缘／核心，不是两人。边缘公开计数、位置、图像；本轮实测计数和位置，未验证 H&E 配准|在本切片查看表达梯度；不可默认 Visium 格式、点等于细胞、或邻近证明相互作用。原始方法论文为 PMID 38228777；GEO 后续关联的 FFPE 方法文不是本批肾样本的独立验证。[PMID 38228777](https://pubmed.ncbi.nlm.nih.gov/38228777/)|
|[GSE159115](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE159115)|多例肾肿瘤和良性肾（8 个肿瘤标本、6 个良性标本）；GEO 说明有公开的 HDF5 原始计数表，而不是公开 FASTQ|作为肾单位细胞参考时按样本元数据区分嫌色/透明、良性及同人来源；14 份组织不等于 14 名嫌色病人。|
|[PXD000672](https://www.ebi.ac.uk/pride/archive/projects/PXD000672)；[PRIDE读数](https://www.ebi.ac.uk/pride/ws/archive/v2/projects/PXD000672)|公开 SWATH-MS 项目，本轮读取 PRIDE JSON 确认项目及原论文（PMID 25730263），未下载谱图。9 名患者的肿瘤与非肿瘤配对，6 透明、2 乳头状、1 嫌色；额外技术进样另计|方法重现、定量稳定性评估；不能从 48 次 SWATH 进样得出 48 人的蛋白标志物效能。[PMID 25730263](https://pubmed.ncbi.nlm.nih.gov/25730263/) [PXD再分析](https://www.nature.com/articles/s41597-022-01380-9)|
|[PXD056385](https://proteomecentral.proteomexchange.org/cgi/GetDataset?ID=PXD056385)（iProX IPX0008041000）|作者公开存储的集合管癌蛋白/磷酸蛋白原始项目；同一数据的两个编号。本轮为论文及项目级核实，未下载原始谱图|对照蛋白总量与磷酸位点、验证探索聚类；不是乳头状或嫌色组的外部验证，也不是按聚类随机用药。[PMID 40917497](https://pubmed.ncbi.nlm.nih.gov/40917497/)|
|[NCT05877820](https://clinicaltrials.gov/study/NCT05877820) 与 [PMID 42844281](https://pubmed.ncbi.nlm.nih.gov/42844281/)|中国 FH 缺陷单中心 II 期，20 人；论文给疗效、血中代谢物图及关联的 Source Data（不是任意个体的完整病历）|复核研究约定的分析分母、漏测与时间点；无同期对照，不能根据图重建随机治疗差。|

## 实测 1：GSE2748，不止能打开网页

从 GEO FTP 下载的压缩文件为 **10,362,744 字节**，SHA-256：`12b79e08bb6e0a5c542d87640fbccc08cccf2d9dd506df27f21b8918f7ecbb99`。以 `!series_matrix_table_begin` / `!series_matrix_table_end` 为界，用制表符读取：**54,675 探针行 × 34 GSM 列**，首列表头 `ID_REF`，样本从 `GSM60241` 至 `GSM60274`；首个探针 `1007_s_at` 在 GSM60241 的值为 11.07256204。最后的探针为 `AFFX-TrpnX-M_at`。样本描述确实有历史 `Histo: 2B` 等标签，不把现代分子诊断反填进去。本轮未重做原始 CEL 归一化，未拟合预后模型。[GSE2748矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE2nnn/GSE2748/matrix/GSE2748_series_matrix.txt.gz)

## 实测 2：嫌色癌边缘空间数据，计数列能否和位置配对？

从 GEO 下载 GSM7585151 的两个独立 gzip，并实际解压、逐行读表（2026-12-29）。文件后缀为 `.txt.gz`，**不能仅按后缀猜分隔符**：计数表用逗号；位置文件用制表符、无表头；第一列是条码，后续两列为数组坐标，末列为组织标记。完整计数矩阵和位置均不转存到仓库，只提供链接、校验及程序。[空间计数](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7585nnn/GSM7585151/suppl/GSM7585151_chRCC-1-L_raw_count.txt.gz) [空间位置](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7585nnn/GSM7585151/suppl/GSM7585151_chRCC-1-L.bc.intissue.txt.gz) [GSM7585151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585151)

|文件|压缩字节、SHA-256|直接观察|
|---|---|---|
|chRCC-1-L_raw_count.txt.gz|9,690,231；`a68d04d1487794026b838be7d136bb298c0fec6eee1ac1e265aaf033f963275b`|表头 `Gene,CACTTCGACAACCACA,…`，首个基因标签 `GHRHR`；53,137 行（行标签不保证均为唯一基因）× 2,499 个不重复表达条码；每行含 2,500 字段（第一列为标签）。|
|chRCC-1-L.bc.intissue.txt.gz|14,227；`6360ea28b41716e496b8d3acf5d27f9888d936f52413f9db7c01d451802f691c`|2,500 个不重复位置；末列为 1：2,246 个，为 0：254 个。位置集合包含全部 2,499 个表达条码；没有表达列的唯一位置标记为 0。|

因此可以安全按**条码而不是行号**连接。不能直接宣布“2,499 个组织内点”：在计数表中有 253 列的位置标志为 0；有表达列也不保证通过质量控制。实际做组织内分析，应先取与位置表的交集、再选标 1 的位置并核对 H&E。组织内 2,246 个点还可能含多细胞；没有做细胞分割，也未比较病人结局。[GSM7585151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7585151) [PMID 38228777](https://pubmed.ncbi.nlm.nih.gov/38228777/)

## 时间敏感的试验登记回执

两项研究的公开 JSON 都在本轮实际读取（非单从网页标题推断）。SAMETA，2026-10-21 发布的记录：实际 148、活动中但不再招募、`hasResults=false`；STELLAR-304，2026-07-29 发布的记录：实际 317、活动中但不再招募、`hasResults=false`。这表示**在该登记上尚未贴汇总结果**，并非没有做研究；人数或状态将来可能更新，不能把另一种癌的研究结果贴到这里。[注册SAMETA](https://clinicaltrials.gov/api/v2/studies/NCT05043090) [注册S304](https://clinicaltrials.gov/api/v2/studies/NCT05678673)

## 研究空白，以及能缩小它的证据

1. **病理标签漂移。** 旧“二型”可能混入 FH 缺陷、易位等。应盲法复核存档组织，保留原标签/新标签/未能判定，报告改判方向和原因，做新版分层与排除未定样本的敏感性分析。没有切片或分子确认的队列只能当历史参照。[PMID 26536169](https://pubmed.ncbi.nlm.nih.gov/26536169/) [WHO](https://pubmed.ncbi.nlm.nih.gov/35596618/) [PMID 42235464](https://pubmed.ncbi.nlm.nih.gov/42235464/)
2. **嫌色的空间证据少且多是一时一点。** 边缘和核心不等于两个独立人；有细胞组成和捕获面积差异。需要多名、不同中心、病理标注比例与坏死的病例，按人验证边缘效应；配对取样时保留病例 ID 和区域，无法配对时不能伪配。空间关联不能证实治疗获益。[PMID 38228777](https://pubmed.ncbi.nlm.nih.gov/38228777/) [GSE235896](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235896) [PMID 28614790](https://pubmed.ncbi.nlm.nih.gov/28614790/)
3. **预测与预后混淆。** MET 或 PD-L1 子集有信号，不等于药物相对标准治疗只对该组有效；同一观察必须说明比较基准、条件、置信区间与多重比较。真正的预测要有预先分层及治疗×标志的交互比较，并独立校准。[PMID 32469384](https://pubmed.ncbi.nlm.nih.gov/32469384/) [PMID 40180121](https://pubmed.ncbi.nlm.nih.gov/40180121/) [PMID 41861260](https://pubmed.ncbi.nlm.nih.gov/41861260/)
4. **FH 血代谢监测缺乏临床决策验证。** 先在不同实验室复核量化，纳入低负荷、肾功能异常和基线双阴性者，预先规定扫描窗；报告事件数、灵敏度/特异度与纵向误报，检验是否比单靠影像带来实际获益。已有 20 人队列不支持用血值替换扫描。[PMID 37053010](https://pubmed.ncbi.nlm.nih.gov/37053010/) [PMID 42844281](https://pubmed.ncbi.nlm.nih.gov/42844281/)
5. **切除后的罕见组织型谁能从辅助治疗受益？** 嫌色常规低风险人群事件少，研究可考虑多中心高风险登记与长随访，区分疾病复发、非癌死亡和治疗毒性。透明细胞辅助试验阳性或转移试验肿瘤缩小都不能直接回答。[PMID 39106067](https://pubmed.ncbi.nlm.nih.gov/39106067/) [治疗](https://uroweb.org/guidelines/renal-cell-carcinoma/chapter/disease-management) [随访](https://uroweb.org/guidelines/renal-cell-carcinoma/chapter/followup-in-rcc)
6. **真实性与可移植性。** 公开手术组学与前瞻治疗队列代表不同阶段。构建最小联表（人－患侧－标本－治疗线次－采样－影像日期），同一人的所有细胞、切片、技术重复应在同一训练/验证分区；跨国队列应保留新旧分类、检测平台、既往治疗及分级，避免把地区或批次当药敏。[PMID 25155756](https://pubmed.ncbi.nlm.nih.gov/25155756/) [PMID 35298296](https://pubmed.ncbi.nlm.nih.gov/35298296/) [PMID 40707309](https://pubmed.ncbi.nlm.nih.gov/40707309/) [PMID 42844281](https://pubmed.ncbi.nlm.nih.gov/42844281/)

[可复核的数据摘要（JSON）](data-receipts.json) · [复算两个开放表达文件的小脚本](verify-open-files.py)。脚本只下载指定公共文件、核对格式与条码，不推断临床结局。
