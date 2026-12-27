# 多组学｜从基因、细胞状态到病灶内空间结构

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学、数据集与研究空白](omics-research.md) · [论文路线图](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 2026-12-27 核查。本专题讨论分化良好的胰腺神经内分泌瘤的群体证据，不用于个人确诊、调整药物或推算生存期。

## 由患者问题决定读哪一种测量

**基因组**问哪些克隆携带变异。102 个原发 PanNET 的全基因组研究把常见事件归入染色质重塑、DNA 修复、mTOR 与端粒维持。临床表面散发的队列仍发现胚系变异，但不能把所选研究人群的比例当一般人群患病率。单臂按变异分组的预后差异也不能替代药物随机比较。[原文](https://pubmed.ncbi.nlm.nih.gov/28199314/) · [更正](https://pubmed.ncbi.nlm.nih.gov/28953865/)

**表达和染色质**问细胞处于什么状态，不直接等同于突变或蛋白活性。2026 年单核研究在未治疗切除样本发现神经/突触样程序与端粒替代性延长、广泛杂合性缺失和较差结局相关；作者另用细胞迁移实验探查髓系谷氨酸与肿瘤 MAPK/ERK 关系。一个患者原发灶与两次异时肝转移中 VEGF 程序升高，是个案纵向观察，不是全体患者按此顺序发展的证明。正式版 PMID 41849229 与预印本 PMID 40791359 为同一研究。[PMID 41849229](https://pubmed.ncbi.nlm.nih.gov/41849229/)

**空间**问同一张切片何处出现这些状态。Karam 等在 38 个胰及小肠分化良好 NET 标本中观察到神经元样到分泌样的连续谱；PanNET 与小肠 NET 的上游基序并不相同。分泌程序高的区域较富含成纤维/血管/髓系成分，神经元样程序高的区域更富有密集瘤细胞。横截面的近邻与转录相容性均不等于特定细胞在体内发生配体结合。论文以每个样本的比例做配对比较，不能拿每个 spot 当一次独立的人群验证。[研究图谱](https://www.jci.org/articles/view/204119)

## 可用数据集：先读分母，再决定能否验证问题

|入口／原始研究|样本、技术、对照|能取得什么、适合做什么、不能做什么|
|---|---|---|
|[GSE178398](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178398) · [PMID 36301668](https://pubmed.ncbi.nlm.nih.gov/36301668/)|人，22 例**均取原发肿瘤**，15 局限、7 伴转移。bulk RNA，不是肝转移灶 vs 胰原发灶。|公开处理 TAR 和 SRA；本轮实际解包见下。适合检验预先指定的免疫表达差异，不含治疗分配，不证明免疫治疗有效。|
|[GSE162708](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE162708) · [PMID 34671197](https://pubmed.ncbi.nlm.nih.gov/34671197/)|人，单个转移性 G2 患者：两个胰原发部位、一个肝转移、正常肝与 PBMC，5 个 GSM，研究约 24,544 个细胞。|系列列合并 MTX、features、barcodes；先核条码与取材映射。正常肝不是正常胰；不能把五部位作五患者。论文另有 30 例 G1/G2 切除病例的标志物验证，不是 30 人均做 scRNA。|
|[GSE256136](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE256136) · [PMID 39310774](https://pubmed.ncbi.nlm.nih.gov/39310774/) · [PMID 40623046](https://pubmed.ncbi.nlm.nih.gov/40623046/)|人，17 名患者；20 个 GSM 对应 15 个原发、2 个肝转移、3 个癌旁胰组织。单细胞 RNA。|系列有处理 TAR、SRA；并非每人都有三种标本。两个 PMID 共挂同一系列，不能把二文引用当外部单细胞复制。研究肿瘤和间质细胞时按患者分层，肝与胰的正常组织构成不同。|
|[GSE301075](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE301075) · [PMID 41849229](https://pubmed.ncbi.nlm.nih.gov/41849229/)|人，切除的原发与转移病灶，snRNA。系列设计 n=20，21 个 GSM；正式论文摘要的未治疗分析 n=18。|处理文件包括 primary、treated、pnet9 三个 RDS 与 TAR。系列明确未提交人源原始序列至 GEO；未获得个体对应表，不能把技术条目、处理对象和符合分析条件的肿瘤数均称独立患者。Pnet9 纵向病灶不是新增人群。|
|[GSE304813](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE304813) · [空间表观原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13695138/)|15 名未治疗切除的无功能 PanNET 患者：6 G1、8 G2、1 G3；9 份单核 ATAC（38,198 核），12 份空间 ATAC，其中 6 份重叠。|GEO 列 21 个技术条目及处理 TAR；按供体编号关联两种模态。sn 集合 1/2/4/5/10/11/12/13/14，空间集合 1–11、15，交集 1/2/4/5/10/11。ATAC 看染色质可及性，不叫空间转录组。论文给出 [分析代码](https://github.com/Xiangjun99/NF-PanNETs-ATAC-project)。|
|[研究图谱](https://www.jci.org/articles/view/204119) · [受控原始数据](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs003141.v2) · [空间处理文件](https://zenodo.org/records/22062599) · [分析代码](https://github.com/vanallenlab/NET2.0/tree/1204d3b069f4d827dbbf329d14e94915e7f150be)|联合 snRNA/snATAC 的 38 个肿瘤标本（21 胰、17 小肠）；另测 19 份 FFPE Visium。Xenium 是原队列 2 胰（P17、P18）和 2 小肠（S4、S9）的正交补测，非四个新验证队列。|原始单核为受控 dbGaP。正式论文给出的公开 Zenodo 当前只列 5 个处理后 Visium h5ad，见文件核对；不足以声称已下载 19 个，也未在此记录找到完整 Xenium 面板/全量原始坐标。|

### 两个可以复查的实际文件结果

**表达数据不是整数计数。** 本轮实际下载 [GSE178398 处理 TAR](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE178nnn/GSE178398/suppl/GSE178398_RAW.tar)，4,024,320 字节；解开全 22 个压缩表。每表头为 `tracking_id / FPKM`、27,029 行，仅 25,273 个不同 tracking_id；以 GSM5389967 为例，TUBB8 = 0.0531164。不要因为压缩包叫 RAW 就把它送进要求原始整数计数的模型，也不要按重复基因名直接连接造成多对多扩增。先保留行级标识并记录合并规则，计数型分析应另从合规的测序读取重算。这里只复查文件，未重做差异或药物推断。[GSE178398](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178398)

**不同文件名也可能是同一内容。** 在 JCI 作者给出的 [Zenodo 记录](https://zenodo.org/records/22062599)，列出 P17、P18、P21、S8、S9 五个 Visium h5ad。P18 可实取 HTTP 206 的起始 4,096 字节，文件头为 HDF5，归档总长 243,335,488 字节；这不等于已导入全阵列。按[记录接口](https://zenodo.org/api/records/22062599)，P21 与 S8 文件均为 229,768,900 字节且公布的 MD5 同为 `eba14a48e17c49147a9710caac08dc33`。这与两种独立生物样本预期不符；**在作者澄清或核对原始切片和元数据前，不以这两个文件比较胰 vs 小肠，不擅自认定哪个标签错了**。4 个 Xenium 样本用于部分重叠探针的定位支持，不能独立重建整个发现程序。[研究图谱](https://www.jci.org/articles/view/204119)

### 分析单位与流程

1. 建立逐行患者、部位、原发/转移、功能性、分化、级别、既往治疗、方法、建库/切片与技术批次表。缺失不等于阴性。以供体划分训练与测试，同一患者的原发、复发、核及空间切片不得拆到两边。
2. 对 scRNA/snRNA 先检查解离应激、双细胞、各样本细胞构成与覆盖，再按「供体 × 部位 × 细胞类型」聚合。激素高表达产生的环境 RNA、原发生长位置和肝脏混入都可能造成假“新谱系”；CNV 推断需核对参考与病理。
3. 对空间切片保留坐标、尺度及组织掩膜。先在各切片内估计样本级效应，再跨独立患者比较。Visium spot 可混有肿瘤与间质；Xenium 探针不覆盖不是测得的零；ATAC 基序活跃不是 TF 蛋白直接结合或配体激活。上述设计依据本章逐项数据边界，非已完成分析。

## 当前研究空白：哪些比较真正能推翻一个解释？

- **谱系、位置，还是组织混合？** 固定 JCI 的程序及基因集，在独立胰腺队列只分析病理确认的肿瘤区，分别对肿瘤纯度和分级匹配，按患者留一；对非随机的血管/间质区用相同切片内受限位置对照。若效应在校正肿瘤含量后消失，不宜称肿瘤细胞固有程序。已有 Xenium 是同队列勘察，公开空间文件尚有命名/校验疑点。[研究图谱](https://www.jci.org/articles/view/204119)
- **分级相关还是特定患者效应？** 空间 ATAC 的 G3 仅 1 人，不能凭该人的多个位置证明 G3 群体规律。应在多个独立 G3 切除及转移样本验证，匹配 Ki-67 与采样部位，直接测 RNA/蛋白和实际调控效应，而不是把 motif 富集写成因果。[空间表观原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13695138/)
- **转移“相关”是否有预测增益？** 单病例多点刻画不能估人群复发率；22 例原发组织的 bulk 也不能分清是细胞数量变化还是同类细胞变了。应预先冻结候选签名，以术后患者作单位，在不同中心记录手术到复发/末访时间和临床起始风险，检验相对 Ki-67/TNM 的校准与增益。[PMID 34671197](https://pubmed.ncbi.nlm.nih.gov/34671197/) · [PMID 36301668](https://pubmed.ncbi.nlm.nih.gov/36301668/) · [PMID 43137868](https://pubmed.ncbi.nlm.nih.gov/43137868/)
- **能指导哪一种治疗，还是仅反映疾病更严重？** MGMT 与应答、SSTR 摄取与 PRRT 合适性、髓系谷氨酸与体外迁移，处于不同证据层次。要声明预测性，应预设标志物与治疗交互、明确可比对照及患者相关终点，并追踪进展与毒性；不能把单组应答或受体阳性患者试验外推给阴性人群。[PMID 36260828](https://pubmed.ncbi.nlm.nih.gov/36260828/) · [PMID 42225102](https://pubmed.ncbi.nlm.nih.gov/42225102/) · [PMID 41849229](https://pubmed.ncbi.nlm.nih.gov/41849229/)

**检索说明。** 2026-12-27 以 PanNET、pNET、NF-PanNET、pancreatic neuroendocrine neoplasm、胰腺神经内分泌瘤及 single nucleus、spatial ATAC/Visium、surveillance、PRRT 检索中外指南、PubMed/Europe PMC、GEO、公开作者归档、美国 FDA 与注册库；按原发部位和分化切分结果。除注明的 FPKM 表及小文件头核验外，不声称重分析测序、申请受控数据或已逐一试读全量对象。方法相关文献不是临床规范；研究原图未复制。
