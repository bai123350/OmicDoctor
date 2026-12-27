# 低级别浆液性卵巢癌｜多组学、可用数据集与当前研究空白

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学、可用数据集与研究空白](omics-research.md) · [发现时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 公开证据初版 · 2026-12-26 核对。用于理解研究与就诊沟通，不替代个体诊断或处方。

## 怎样选数据，而不是只按“卵巢癌”三个字下载

先写清比较对象：**交界与浸润**要找同一肿瘤内两种区域；**原发与播散**要找同一人的多部位；**细胞互作**须有未经纯化的组织或空间信息；**药物反应**要区分病人用药与培养皿短时扰动。公开数据经常混入高级别癌、交界性肿瘤或细胞系；若直接合并细胞再检验，会把一名患者的许多细胞当成许多独立受试者。下面标明实际下载入口及最小核验，未把 accession 页面存在写成已完成全量重分析。

### 1．同一肿瘤内，交界与浸润的区别

[GSE56443](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE56443) 的表达芯片收录 7 名患者、14 个配对样本；例如 [GSM1361624](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1361624) 有 Affymetrix CEL 原始芯片文件，Series 提供标准化后的表达。可按病例对比较共存的交界样区域和浸润区域，先核对样本标签、病理级别和取材；不能把这 7 对全当作纵向追踪的 LGSOC。其[主研究](https://pubmed.ncbi.nlm.nih.gov/25316818/)还包括不同级别的浆液性癌，RAS 与 TP53 路线的鉴别是论文问题的一部分。[GSE57280](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE57280) 是上级系列，不是另一批独立患者。芯片上一个基因多个探针的问题要在分析前定规则。

### 2．同一人、三种部位：原发灶、腹水、转移灶

[GSE73091](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73091) 是 3 位 LGSOC 患者各 3 个部位，9 个样本，Affymetrix U133 Plus 2.0。磁珠富集上皮肿瘤细胞后进行**群体表达芯片**，不是单细胞测序或未经分选的肿瘤微环境。[首条 GSM](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1885279) 可查芯片材料、来源及补充文件。最自然的问题是“同一人不同部位的上皮表达如何变化”，应用患者配对，不能把所有原发灶与所有腹水当作 9 名独立患者。上级 [GSE73168](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73168) 还纳入高级别系列；[对应论文](https://pubmed.ncbi.nlm.nih.gov/30710055/)关于成纤维细胞和 ITGA5 的主要机制证据在高级别，不能拿来替低级别证实同一机制。

### 3．真正的单细胞：哪两位患者是低级别？

[GSE118828](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE118828) 是混合病理的单细胞 RNA 数据。GEO 列 **18 个 GSM**；[论文表 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC6211742/) 报告整个研究为 **9 人、14 份样本**，两种单位不可互换。表中真正标为低级别的是 **LG1 与 LG2**：LG1 原发 194 个细胞，LG2 原发 130 个、转移 125 个，均为该表计数；LG1 同人的正常样本 NM1 不是第三位患者，更不是独立健康对照。例：[LG1-P 处理后 UMI 表](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3348308)、[LG2-M 记录及表头方向](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3348317)。按单样本记录，UMI 表是条形码为行、基因为列；合并时保留 donor、site、grade、treatment 与 GSM。细胞群丰度很受消化和捕获影响；比较低/高级别要以人为单位，这里只够生成假说，不够验证人群差异。[利用该资源估计拷贝数的后续分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC7714496/)重用原样本，不是独立重复。

### 4．空间上皮／基质与配对网膜转移：RNA 和蛋白不能当成两队人

[Cancer Cell 正式论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12233949/)以深度视觉蛋白质组（DVP）与 GeoMx 空间转录分析相邻组织切片。发现集有 **4 位 SBT、4 位微乳头型 SBT、3 位浸润 LGSOC**；3 位 LGSOC 每人有原发灶和对应网膜转移。故为 **11 位患者、14 份组织**，不是四个互相独立的病人组。显微形态引导取区，对上皮和基质区室分别定量；不同部位的细胞周期信号和基质变化提供组织定位，但不能把不同人排成同一人从交界到癌的自然史。

- **RNA：[GSE289044](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289044)**，Series 列 252 个 GSM，是取区/区室记录，不是 252 人，也不是 252 个单细胞。可从每个 GSM 获取 DCC，并与 PKC 探针配置信息配合；Series 明示该记录未提供原始测序读段，不能把已处理的数字计数称为 FASTQ。上皮和基质、同一切片多个区域要保留嵌套关系。
- **文件实测。** [GSM8782341](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8782341) 标为 SBT 上皮（不是 LGSOC）；其[原始提交的 DCC 压缩文件](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM8782nnn/GSM8782341/suppl/GSM8782341_DSP-1001660009340-A-A02.dcc.gz)完整取得并成功解压，压缩体积 64,783 字节，头部标识 GeoMx 管线。仅对这一个文件做了可读性检查，没有据此推断差异或验证全队列。
- **蛋白：[PRIDE PXD046354](https://www.ebi.ac.uk/pride/archive/projects/PXD046354)**，同一研究的质谱数据，可从项目仓库核对文件清单、作者及分析材料；它与 GEO 不是两次独立临床验证。相邻切片可比较区室，不足以声称逐个细胞在两种模态中一一相同。采用 DVP 的区域蛋白丰度不等于适合临床的 IHC 阳性阈值。
- **如何做有意义的比较。** 先在每位 LGSOC 患者内配对“原发／网膜”的同类区室，再检查方向是否一致；先把每位患者单独画出，再出总体效应。3 对中一例为极端值时应报告，而不是以几十个区域替代独立供体数。SBT 与 LGSOC 的比较则是不同人之间的横断面比较。[论文方法和补表](https://pmc.ncbi.nlm.nih.gov/articles/PMC12233949/)

### 5．机制而非处方：扰动转录组、甲基化与药物筛查

|数据及实际入口|实验单位和文件|合理用途与局限|
|---|---|---|
|[GSE313916：24 小时药物扰动](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313916) · [GSM9377764](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9377764)|Series 的 MAC-Seq 表达部分为 4 个 LGSOC 模型、46 种化合物，GEO 中 4 个 GSM 是复用打包的记录。示例 GSM 含多个细胞系、重复及处理条件；按 metadata 对上 raw counts、CPM 文件与孔/处理，而非一条 GSM 对一人。|研究短时转录反应和剂量差异。整个药物筛查（12 个 LGSOC 细胞系＋1 个永生化对照、3,436 种化合物）与其中 4 个模型的转录实验不是同一个分母。[筛查原文](https://pubmed.ncbi.nlm.nih.gov/39300112/)|
|[GSE314295：EM-seq](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE314295) · [示例 VOA-3723](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9392624)|12 个 LGSOC 来源细胞系＋2 个对照模型，14 个 GSM；公开启动子甲基化压缩 CSV，另有 SRA 入口。示例样本页可查建库描述，存放的启动子汇总值不等于每一条原始读段。|分析模型中启动子甲基化与表达的关系，结合[2026 实验原文](https://pubmed.ncbi.nlm.nih.gov/42138099/)中对部分模型的联合药物实验；体外选择性不是患者缓解率，不得把这组当独立临床验证。|
|[2021 多组学模型原文](https://aacrjournals.org/cancerres/article/81/7/1681/670557/Multiomics-Characterization-of-Low-Grade-Serous)|14 个 LGSOC 模型的基因组、转录组和蛋白等分析，帮助追踪既有模型与检测条件。|可用于解释不同模型是否保留相应特征，不能以细胞系数替代患者数或直接预测个体用药。|
  
补核 2026-12-27：GeoMx 连接键必须保留完整 DCC 文件名或 GSM。原发肿瘤上皮 GSM8782542 的文件为 GSM8782542_DSP-1001660011049-D-A12.dcc.gz（登记 69.4 KB）；转移组 GSM8782584 的文件为 GSM8782584_DSP-1001660011049-D-G06.dcc.gz（68.7 KB）。二者共用 DSP-1001660011049-D 技术前缀，不代表同一供体或确认配对。以完整名称和 GSM 建技术映射，再按原论文供体、标本、AOI 与区室表核配对。DCC 为带探针 RTS_ID 的计数，需 PKC；GSM 页面有 SRA 通用提示，与 Series 未提供原始数据的说明有张力，本轮未验证具体 SRR，不能称 FASTQ 可直接取得。新两张 DCC 仅核公开元数据，未下载、未重算差异。 [GSM8782542](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8782542) · [GSM8782584](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8782584)

## 当前研究空白：现有数据能看到什么，还看不到什么？

1. **交界性肿瘤到底谁会进展？** 邻接取材支持部分病灶有共同来源，空间资料描画上皮和基质变化，但不能提供某位 SBT 患者未来的绝对风险。需要基线病理中央复核、长期随访，且同时纳入未进展者；不能只挑有配对癌灶的人来训练预后模型。[浸润/交界配对](https://pubmed.ncbi.nlm.nih.gov/25316818/) · [空间研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC12233949/)
2. **不同治疗前后的同人连续样本不足。** 小型单细胞研究区分部位，却不是按统一方案取得的给药前后配对。需要记录基因型、实际治疗/剂量、采样日期、肿瘤反应、进展时活检和配对血液；否则“某个细胞群少了”可能只是取材部位变了。[单细胞研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC6211742/) · [临床试验附属研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13056244/)
3. **哪个检测能预测何种疗法，而不仅是预测病程？** KRAS、pERK 和 ER 染色衡量不同层次；pERK 的研究阈值及适用药物需要前瞻性、跨实验室验证。组内疗效较好并不等于治疗与检测结果有相互作用；诊断阈值、技术失败和不确定结果也需报告。[临床预后](https://pubmed.ncbi.nlm.nih.gov/35606067/) · [pERK 分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC13056244/)
4. **KRAS 阴性、不同既往用药的治疗次序仍不清楚。** RAMP 201 包括 KRAS 野生型的单臂结果，不能越过 FDA 标签，也不能比较两种药谁更好。确认性随机研究及更长随访可回答相对获益、毒性与生活质量是否值得；不能用跨试验 ORR 排名。[原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12393057/) · [FDA](https://www.fda.gov/drugs/cancer-approvals/fda-grants-accelerated-approval-combination-avutometinib-and-defactinib-kras-mutated-recurrent-low) · [RAMP 301 注册](https://clinicaltrials.gov/study/NCT06072781)
5. **从模型的 EGFR/细胞周期信号到临床还缺几步。** 应分别重现细胞系中的条件依赖、验证独立患者组织中的分布，再以设定入组和临床终点的试验评估；罕见组织型尤其要避免把来自同一实验室的复用细胞系称为独立样本。[扰动数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313916) · [甲基化与机制](https://pubmed.ncbi.nlm.nih.gov/42138099/) · [空间研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC12233949/)

**数据边界：** 本章核对 Series、示例 GSM、论文病例表及一个 DCC 实物，不等于逐库下载 FASTQ、重比对或复算图中显著性。处理人类研究数据应遵循各仓库条款；公开汇总矩阵不代表所有临床信息均公开。
