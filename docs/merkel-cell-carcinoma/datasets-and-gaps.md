# 可用数据集与当前研究空白｜患者、标本、区域、细胞

[专题首页](README.md) · [病程与临床](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 可用数据集｜从文件能读到什么

|研究与入口|组织、技术与真实分母|访问及已核内容|可回答／不能回答|
|---|---|---|---|
|[GSE226438](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE226438) · [PMID 37421947](https://pubmed.ncbi.nlm.nih.gov/37421947/)；样本[GSM7074877](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7074877) · [样本三件套](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7074nnn/GSM7074877/suppl/)|人源 MCC 肿瘤 11 份、9 位患者；9 份未系统或放疗治疗标本来自 7 人，另有 2 份耐药肿瘤。未治疗部分整合 46,027 个细胞；包含同人皮肤和淋巴结配对|公开 10x 单细胞表达矩阵，GEO 指向 SRA；实际解压 T112B（阳性淋巴结标本）的条码、特征与 Matrix Market；36,601 个唯一特征 ID × 3,537 个唯一条码，记录非零项 10,950,043；未拉 FASTQ，不等于完成了质控|可比较恶性细胞表达状态、给同人标本配对；不能把 11 个 GSM 当成 11 个独立个体，也不能把 T112B 单标本证明免疫治疗获益|
|[GSE235093](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235093) · [队列全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11954000/)；[GSE235090](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235090) · [GSE235091](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235091) · [GSE235092](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE235092)|人源；原研究共 116 人 186 份标本，肿瘤、血、治疗前后，含 14 对前后配对 bulk；整项研究含空间测量。SuperSeries 中 333 条 GSM，不等于 333 位患者或 333 张空间切片|子系列分别对应组织单细胞、血单细胞及 bulk，临床对应须看主文和补表；GEO 归档登记，不声称所有原始序列均无条件开放。只核了各子集入口，未下载整批矩阵或个体表型|适于分离组织驻留免疫和血循环线索；同一系列的三层测量及同人时间点不是三次外部验证|
|[GSE281260](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE281260) · [区域计数文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE281nnn/GSE281260/suppl/GSE281260_raw_counts.csv.gz) · [空间预印本](https://pmc.ncbi.nlm.nih.gov/articles/PMC12157451/)；[空间细胞表](https://doi.org/10.17632/2m8fs89st7.1) · [空间原始影像](https://doi.org/10.6019/S-BIAD1607) · [空间分析代码](https://github.com/nolanlab/Viral_TME_Reorganization_MCC/)|德国 Mainz 回顾筛查 242 人后取 60 位 MCC 患者。多重免疫成像、原位 RNA 与显微切割区域转录组是不同测量；区域 RNA 并非全队列人人有等量区域|已完整下载并解压 4,007,181 字节 gzip；60,325 个唯一行名，146 个唯一计数列，全行宽度一致、数值非负整数。列前缀 T1 72、T2 74，不能据前缀推断 2 个患者或 2 个治疗组。处理后的单细胞成像表在 Mendeley，原始图和掩膜在 S-BIAD1607，本轮未下载影像或逐区域对齐|先用补充表连回病例和组织芯片位置，区分边界与内部，再分析空间邻域。GEO 的 146 列不是 Visium spot 矩阵；作者复用了 GSE226438 作为参考，不能据此算作独立单细胞验证。此处引用的是有版本记录的预印本，不替代临床证据|
|[GSE39612](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE39612) · [PMID 23223137](https://pubmed.ncbi.nlm.nih.gov/23223137/)|人源组织芯片表达谱研究。主文比较 30 份 MCC，并有其他皮肤癌、细胞系和重复归一化记录；Series 有 138 条 GSM，不能当作 138 名 MCC 患者|归档注明部分样本与 GSE13355 共同再归一化；本轮核 accession、分组说明，未重新归一化芯片|适于复查病毒状态相关的表达差异；先去掉重复归一化的同标本，比较细胞组成后才能解释组织 bulk 的免疫信号|
|[GSE301498](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE301498) · [PMID 41779832](https://pubmed.ncbi.nlm.nih.gov/41779832/)|2026 原研究血液组 47 人、独立肿瘤组 19 人；GEO 仅 5 条 GSM，含肿瘤表达及 BCR 信息|处理计数及受体序列的存档入口；作者出于隐私未在 GEO 公开人源原始序列。本轮只核元数据，无个体序列重分析|可核查局部 B 细胞状态线索；不能从 5 个记录还原全研究血液／肿瘤患者配对或声称血检能预测预后|

**复核入口。** 单细胞三件套的矩阵头、行列与轴文件分别核对；区域计数表按 CSV 解析（第一列基因，其余为区域），逐行校验宽度和整数类型。[文件校验清单](dataset-audit.json)仅含出处、大小、摘要值及计数，不转存患者记录。GEO 标为 RAW 的 TAR 也可能只是已处理的 MTX/TSV，不可仅凭文件名判为测序 reads。确认条形码对应只是进入分析的条件，不等于复现了论文的聚类和结局模型。

## 当前研究空白｜怎样把线索变成可验证的问题

**1．恶性细胞状态，还是取样构成？** GSE226438 的“间质样”与炎症共现，但原发皮肤与转移结的上皮、成纤维和免疫构成不同。先按患者、取材部位、时间点划分，检查肿瘤细胞身份；按患者汇总而非把每个细胞当独立重复。固定签名后在另一中心治疗前的标本验证，并报告有无转移结、疗法和评估时点。两份耐药瘤只提出假说，不能训练一个临床分流器。[单细胞全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10394170/) · [队列全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11954000/)

**2．肿瘤边界的共定位是否能超越“炎症多”？** 可在 S-BIAD1607 读取掩膜、确认尺度和边界；以同一患者肿瘤核心、边界和邻近间质为对照，在各自区室内保持细胞密度做随机化。将区域统计合并到患者，再考虑病毒状态、分期等混杂，用另外患者验证。若只有 GSE281260 的区域计数，可分析区域富集但不能重建细胞接触。髓系与 CD8 细胞邻近不证明分子结合或因果招募，更不是用药证据。[空间预印本](https://pmc.ncbi.nlm.nih.gov/articles/PMC12157451/) · [GSE281260](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE281260)

**3．肿瘤驻留免疫反应能否变成可推广的预测标志？** 区分治疗前预测与治疗后应答的伴随变化；比较同人前后，保留同一患者所有标本在同一验证折内。用外部队列固定阈值，报告各地区校准和现有临床模型的增益。GSE235093 的亚系列、本研究复用的研究集、血与瘤同人标本均不自动构成独立外部验证。GSE301498 中的局部 B 细胞与结局可作机制佐证，但血组不是与组织组逐人配对的验证集。[PMID 39058036](https://pubmed.ncbi.nlm.nih.gov/39058036/) · [PMID 41779832](https://pubmed.ncbi.nlm.nih.gov/41779832/)

**4．更早报出复发有没有带来患者受益？** ctDNA 已有预测准确性和提前量，但未建立“检测触发干预”优于标准复查。需要前瞻比较固定的采血＋影像策略，按患者报告无症状报警、假阳性导致的活检负担、可根治复发比例、生活质量及死亡；校正提前诊断本身造成的生存时间错觉。观察研究的 HR 与辅助治疗的随机试验证据不可替代彼此。[PMID 39052958](https://pubmed.ncbi.nlm.nih.gov/39052958/) · [PMID 41077138](https://pubmed.ncbi.nlm.nih.gov/41077138/) · [ADAM会议](https://doi.org/10.1200/JCO.2026.44.17_suppl.LBA9504)

**5．中国人群与免疫抑制者的证据缺口。** 西方试验选择了特定体能及器官功能人群，部分排除器官移植与免疫抑制。中国指南的诊断与随访框架可作登记基础，但医院转诊资料不能提供全人群发病率。理想的多中心资料应保留免疫抑制原因、基线分期、治疗线数、病理／影像审阅、移植物安全与随访长度；将符合试验入组者与不符合者分层，而非将未见于试验解释为治疗无效。本轮未核验可无条件下载且满足这些条件的中国 MCC 多组学随访队列。[中国指南](https://www.gov.cn/lianbo/bumen/202507/P020250710595668350272.pdf#page=105) · [PMID 27592805](https://pubmed.ncbi.nlm.nih.gov/27592805/)

**核查日期：2026-12-30。** 供科普与研究，不替代病理会诊、专科分期或个人治疗建议。
