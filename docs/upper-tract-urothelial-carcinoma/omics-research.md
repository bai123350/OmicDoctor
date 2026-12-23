# 上尿路尿路上皮癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-23。成人上尿路尿路上皮癌（UTUC），包括肾盂肾盏与输尿管原发肿瘤。肾实质起源的肾细胞癌、儿童肾母细胞瘤、原发膀胱癌不属于本专题；只有在说明共同证据及其局限时才引用混合部位尿路上皮癌研究。 不替代面诊、诊断或处方。

## 相同的「五类」可能并不是同一套分型

Fujii 等把 199 份 UTUC 样本纳入基因组/转录组整合框架，提出五种分子类别，并考察临床表现。Kim 等则从肿瘤以及微环境的 RNA 表达分解出 C1–C5。两套模型的发现样本、输入维度和分群算法不同；类别数一样不意味着 C1 就等于另一研究的第 1 类。Kim 工作还复用了日本队列部分表达资料作验证。做分型迁移时，先按患者和研究来源去重，再记录级别、分期、取材部位、肿瘤含量和测序平台；只有相同病种标签而无独立患者不叫外部验证。[Fujii 整合分析](https://pubmed.ncbi.nlm.nih.gov/34129823/)；[Kim 转录组](https://pubmed.ncbi.nlm.nih.gov/39550333/)。

## 单细胞解析：细胞数不是患者数

Liang 等从 12 名患者获得 12 份原发病灶和 1 份配对瘤栓；总计 13 份组织，质控后 67,392 个细胞。不同恶性上皮状态与髓系、淋巴及基质细胞构成可供比较；此研究的适当统计单位是患者而非每个细胞，瘤栓也不是第 13 个患者。瘤栓与其配对原发灶可作个体内描述，却不足以概括所有转移路径。研究中的细胞通讯和疗效相关表达是线索，不能证明两个配体/受体在病人体内发生了功能性信号传递。[原始论文与数据说明](https://www.thno.org/v12p7745.htm)。

## 空间转录组：分别查清切片来自肾盂、输尿管还是膀胱

Xiong 等新测 4 例 UTUC 空间材料，包括 2 例非肌层浸润性输尿管病变、1 例肌层浸润性肾盂病变和 1 例肌层浸润性输尿管病变；合并的另 4 份空间材料来自膀胱癌 GSE171351，不能写为「8 例 UTUC」。他们解析 MHC-II 相关上皮状态与免疫环境，单细胞参考复用了已有 UTUC 数据。2026 年 Zhang 等研究基底样（basal）UTUC：7 名患者的单细胞资料、其中 3 人有配对邻近组织；从中选 3 个基底样病例开展 Visium（1 个非肌层浸润、2 个肌层浸润）。SPP1 阳性巨噬细胞与 FAP 阳性成纤维细胞的空间关系指向候选微环境。空间点位可能含多类细胞，邻近不代表物理结合；J82 细胞系上的实验也不是临床药物反应。[2025 空间研究](https://www.ijbs.com/v21p6649.htm)；[2026 基底样 UTUC 研究](https://doi.org/10.1002/ctm2.70782)。

## 可用数据集

以下区分已公开的分析矩阵、受控原始资料和需向作者申请的文件；样本数不自动等于患者数。

|入口及通行条件|实际对象与文件|适合回答什么、不能回答什么|
|---|---|---|
|[GSE318164](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318164)，公开补充矩阵|Kim 的 100 例原发队列加 13 例扩展队列。[基因级 counts 压缩表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE318nnn/GSE318164/suppl/GSE318164_BulkRNAseq.raw.maskid.txt.gz)与批次校正 log1p(TPM) 表均有 PT001–PT113 共 113 个数据列。本次读取两份表的表头和首个数据行，未全表复算；序列 reads 未随此记录公开。|counts 与变换后表达用于不同模型；先将 PT 编号映射到临床补表、治疗和终点，不可假定 113 人都接受免疫治疗。|
|[GSE244957](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244957)，公开 GEO|3′ tag RNA-seq，66 人的 87 份 UTUC 肿瘤标本；患者分层 23 例 pT1、43 例 pT2–4。公开补充表为基因注释及 log2TPM 标准化表达 XLSX，文件名含 count 也不是整数原始计数。|分析分期、组织异质性；复数标本要以患者为单位分训练/测试，不能把 87 份当成 87 人。[原始论文](https://pubmed.ncbi.nlm.nih.gov/37558130/)|
|[GSE47702](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47702)，GEO/SRA|10 人的癌及配对邻近组织（20 份）；另 104 例蛋白验证不属于这 20 份 RNA 数据。GEO 补充压缩包不等于 FASTQ；原始读段走所链 SRA。|作患者内差异比较；已有后续论文复用，不宜再记为新的独立验证队列。[原始论文](https://pubmed.ncbi.nlm.nih.gov/25408144/)|
|[EGAD00001007667](https://ega-archive.org/datasets/EGAD00001007667)，EGA 受控|目录列有 166 份样本及数据访问委员会 EGAC00001001923。Fujii 的总体研究为 199 份样本；二次分析常用 158 例表达子集，三个数字不应相加。|申请批准后按模态、样本映射和用途使用；未下载受控数据。[原始论文](https://pubmed.ncbi.nlm.nih.gov/34129823/)|
|[HRA001867](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA001867)，文件权限须以库方为准|Liang 的 12 人/13 份组织单细胞研究；本次可核验论文和 accession，未确认每个原始文件能否匿名获取。|解析髓系和上皮异质性；切勿把后续复用的同一批单细胞当独立发现。[论文](https://www.thno.org/v12p7745.htm)|
|[Xiong 研究](https://www.ijbs.com/v21p6649.htm)、[Zhang 研究](https://doi.org/10.1002/ctm2.70782)，作者按合理请求提供资料|Xiong 的新增 UTUC 空间病例与再用的膀胱切片应分开；Zhang 的空间层仅 3 名选定基底样病例。不是已经公开逐例原始空间矩阵的承诺。|适合探索定位、设计原位验证；申请时说明需表达矩阵、空间坐标、组织图像及样本-患者映射。|

## 当前研究空白

① **能否安全减少侵入检查？** 甲基化研究从 CT 阳性/疑似患者起步；应在连续、不同风险的独立队列冻结阈值，分别报告高级别漏诊、假阳性及最终减少多少输尿管镜，而不只报告 AUC。[46 人研究](https://pubmed.ncbi.nlm.nih.gov/42016063/)。

② **哪些高危人群能兼顾保肾与控制复发？** DISTINCT-I 有保肾信号，但样本小且没有同阶段根治术对照。需要可比的初始分期、救援根治术规则、长期肿瘤结局、肾功能、生活质量及不良反应，并验证 ctDNA/utDNA 判断是否改变临床结局。[DISTINCT-I](https://pubmed.ncbi.nlm.nih.gov/43063963/)。

③ **空间信号是混杂还是机制？** 现有队列常混入膀胱参考，也偏向手术患者。需在独立肾盂和输尿管、不同病理级别/分期及治疗背景下复测；用同一切片多重蛋白或原位杂交确认 SPP1、FAP、MHC-II 的真实细胞来源与边界，以患者为统计单位检验与疗效的联系。[Xiong](https://www.ijbs.com/v21p6649.htm)；[Zhang](https://doi.org/10.1002/ctm2.70782)。

④ **上下尿路可否共享预测阈值？** 大型系统治疗试验能回答全部尿路上皮癌人群的平均获益，不能保证每个解剖部位、HER2 水平、FGFR3 亚型同样获益。需要预设部位、组织学和治疗交互分析，说明既往治疗、取材时间及遗漏数据，避免用术后回顾队列推断转移期疗效。[EV-302](https://doi.org/10.1056/NEJMoa2312117)；[RC48-C016](https://pubmed.ncbi.nlm.nih.gov/41124210/)。

## 可追溯来源

- [EAU 指南｜诊断](https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/diagnosis)
- [EAU 指南｜分期](https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/staging-and-classification-systems)
- [EAU 指南｜风险与预后](https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/risk-stratification)
- [EAU 指南｜治疗](https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/disease-management)
- [EAU 指南｜随访](https://uroweb.org/guidelines/upper-urinary-tract-urothelial-cell-carcinoma/chapter/followup)
- [国内 UTUC 专家共识（2018）](https://doi.org/10.3760/cma.j.issn.1000-6702.2018.07.002)
- [中国 CSCO 2026 指南｜出版社书目](https://www.pmphmall.com/gdsdetail/659887-338216)
- [POUT 随机 III 期五年随访](https://doi.org/10.1200/JCO.23.01659)
- [OLYMPUS 原始研究](https://pubmed.ncbi.nlm.nih.gov/32631491/)
- [美国 DailyMed 局部丝裂霉素凝胶标签](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d3d5053-5427-4a68-a40b-edb60699521e)
- [FDA｜FGFR3 与厄达替尼](https://www.fda.gov/drugs/cancer-approvals/fda-approves-erdafitinib-locally-advanced-or-metastatic-urothelial-carcinoma)
- [晚期尿路上皮癌 EV-302](https://doi.org/10.1056/NEJMoa2312117)
- [中国 RC48-C016 原始随机试验](https://pubmed.ncbi.nlm.nih.gov/41124210/)
- [中国注册披露（2026 年 4 月）](https://static.cninfo.com.cn/finalpage/2026-04-11/1225092387.PDF)
- [中国 DISTINCT-I 原始研究](https://pubmed.ncbi.nlm.nih.gov/43063963/)
- [Liang 单细胞研究](https://www.thno.org/v12p7745.htm)
- [Kim 原始转录组与免疫队列](https://pubmed.ncbi.nlm.nih.gov/39550333/)
- [Xiong 空间研究](https://www.ijbs.com/v21p6649.htm)
- [Zhang 基底样 UTUC 空间研究](https://doi.org/10.1002/ctm2.70782)
- [前瞻性尿液甲基化研究](https://pubmed.ncbi.nlm.nih.gov/42016063/)
- [GEO｜GSE318164](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318164)
- [GEO｜GSE244957](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244957)
- [GEO｜GSE47702](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47702)
- [EGA｜EGAD00001007667](https://ega-archive.org/datasets/EGAD00001007667)
