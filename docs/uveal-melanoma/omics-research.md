# 葡萄膜黑色素瘤｜多组学、可用数据集与研究空白

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学、可用数据集与研究空白](omics-research.md) · [横向论文与临床时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 公开证据草稿｜核对日期 2026-12-25。分清眼部原发与转移、预后与治疗选择。非个体诊疗建议。

## 可用数据集：从问题选资料，不从最大细胞数选资料

| 研究与入口 | 研究对象及独立单位 | 文件、合适用途与限制 |
|---|---|---|
| [Durante 等单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/31980621/) · [GSE139829](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE139829) · 示例 [GSM4147098](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4147098) | 人原发 8 份＋转移 3 份肿瘤，11 个 GSM，59,915 个细胞；不同部位/亚型不是天然配对。 | 10x 3′/5′；GEO 列 1,020.8 MB 的 MTX/TSV 处理后矩阵包。提交者指向受控 dbGaP phs001861.v1.p1；不要把文件名 RAW.tar 误读成 FASTQ 已公开下载。可按标本做恶性细胞状态或髓系/T 细胞组成分析。 |
| [Pandiani 等单细胞研究](https://pubmed.ncbi.nlm.nih.gov/33462406/) · 单细胞 [GSE138433](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE138433) · 父系列 [GSE138665](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE138665) | 六个不同原发瘤；父系列 18 个 GSM 跨技术，同一组 LH 标本编号反复出现。 | 单细胞子系列列 111.8 MB H5 TAR；同父系列的 CGH 等可按样本号对照，不能扩成 18 个独立患者。每个 H5 的矩阵类型、标签索引应在读取后确证。 |
| [Laurent 等原发瘤表达研究](https://pubmed.ncbi.nlm.nih.gov/21135111/) · [GSE22138](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE22138) · 示例 [GSM550636](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM550636) | 63 份未经治疗后摘除的原发瘤；观察窗 ≥36 个月的 57 份中，28 份对应早期肝转移，29 份未在该窗出现（含晚于 36 个月者）。 | Affymetrix U133 Plus 2.0 芯片，CEL 包 278 MB（单例约 4 MB），并有处理后的探针信号。适于检验预先固定的表达/转移假设；不能把“36 个月内无事件”永久标为不会转移。弃用结局两分法时需核实随访和删失。 |
| [TCGA-UVM：80 份原发瘤多组学](https://pubmed.ncbi.nlm.nih.gov/28810145/) · [NCI GDC：TCGA-UVM](https://portal.gdc.cancer.gov/projects/TCGA-UVM) · [TCGA 原论文的勘误记录](https://pubmed.ncbi.nlm.nih.gov/29316429/) | TCGA 80 份原发眼部肿瘤，多平台对应同一项目病例，不是每种组学 80 位新人；更正附原文记录。 | 可按 GDC 文件清单筛 RNA、拷贝数、突变、甲基化、表型和结局，按病例条码交集拼接；开放处理文件与受控患者级测序分开。本批不作全模态齐全或从原始读段完全复现的承诺。 |
| [冷冻标本的配对多模态测序](https://pubmed.ncbi.nlm.nih.gov/36624340/) · [GSE216069](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE216069)；另见不能混入的 [GSE216055](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE216055) | 同一跨癌方法论文；GSE216069 有原发葡萄膜肿瘤技术对照，及 selumetinib 治疗前/中/后的 7 份葡萄膜黑色素瘤肝转移标本，不能直接写 7 名独立患者。 | 比较单细胞/单核与治疗时点前先重建患者和标本键。GSE216055 收录的三次 Slide-seq V2 取材来自另一条皮肤黑色素瘤纵向路线；不能作为这 7 份葡萄膜标本的配对空间数据。 |
| [Dollar 等 2026 预印本，正文及扩展图](https://pmc.ncbi.nlm.nih.gov/articles/PMC13648331/) · [作者声明的 Dryad 数据 DOI（未核下载）](https://doi.org/10.5061/dryad.7h44j109r) | 预印本整合 190,535 个细胞，含成人/胎儿对照及多种疾病阶段，不等于同一批人纵向生长。扩展图的 Visium 是三个 Class 1 原发瘤 UMM079、085、086，分别 1,721、2,817、2,750 个捕获点。 | 真正与眼内原发病灶有关的空间候选。作者列出 Dryad 来源数据 DOI；本次未成功读取该仓库的文件清单，不能确认所有 barcode、坐标和组织图可整套下载。空间病例数是 3 而非点数之和，预印本不是临床指南。 |
| [Al-Ghazzawi 等，iScience 2026](https://pubmed.ncbi.nlm.nih.gov/42382993/) · [GSE317536（论文列明，文件级待核）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE317536) | 质控后 23 份 FFPE 肿瘤标本，13 原发、10 转移；作者描述 10 名患者的配对比较，转移部位为 8 肝、1 骨、1 淋巴结。图5E另标明一份原发样本表达信息不足，分析前应核实各终点的实际完整配对数。 | HTG EdgeSeq 靶向检测 2,549 个人转录本，不是全转录组、单细胞或空间测序。作者给出 GEO 编号，本次未成功核对归档文件或下载矩阵；另做流式及 IHC 的群体不计入转录组样本数。可研究同人原发与转移表型差异，不能排除取材器官及时间混杂。 |
| [Karlsson、Sah 等，eLife 原始研究](https://pubmed.ncbi.nlm.nih.gov/39312285/) · [PRJNA1135711](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1135711) · [旧 TIL 数据 EGAD00001006031](https://ega-archive.org/datasets/EGAD00001006031) | 14 名转移性葡萄膜黑色素瘤患者的活检（12 肝、2 皮下），结合 scRNA/TCR 与特定克隆的功能实验。 | SRA 项目登记 68 个实验、34 个 BioSample、约 0.37 TB，包含患者活检、培养和小鼠移植实验等多来源及物种；不能将登记数视为患者数。历史 TIL 单细胞数据另见受控 EGA。先按论文附表7匹配患者、来源、物种及检测方式；本轮未验证小型处理后矩阵或全量原始文件。 |

**访问核验范围。** 本轮查的是 GEO 系列/样本记录、原文、注册号与公布的文件类型；未下载病人级原始数据、未重跑聚类、未实测全量矩阵。GSE139829 为原发与转移混合，GSE138433 仅原发；要比较两者，先限于共同取材部位并保留研究、受试者、标本和建库流程四层信息。不要用同一患者细胞随机拆分训练/测试，也不要把不同研究重分析同一个 GSE 当成独立队列。[GSE139829](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE139829) [GSE138433](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE138433)

## 怎么把单细胞发现接回病理、空间和预后？

第一步将解离后的恶性、免疫、基质细胞分开，检查每个病人的测序深度和每种状态覆盖；至少在供者层面汇总表达，而不是把每个细胞当独立病例。Durante 等在 CD8 T 细胞观察到 LAG3 表达，它意味着样本中存在具有这一分子特征的细胞，不等于患者应选择 LAG3 阻断药。肝转移和眼内原发在部位、治疗史和细胞组成上不同，直接相减无法区分“转移机制”与器官背景。[Durante 等单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/31980621/) [Pandiani 等单细胞研究](https://pubmed.ncbi.nlm.nih.gov/33462406/)

第二步保留组织位置。Dollar 等的预印本对三份 Class 1 病灶在 H&E 和 Visium 上配合单细胞签名，PRAME 富集区域可与巨噬或浆细胞签名共存。每个 spot 可以混有多种细胞，签名的邻近可能来自色素、血管密度、坏死或细胞比例；不能据此画出已经验证的细胞间信号方向。它与 TCGA 的整体肿瘤平均信号、蛋白免疫染色、临床使用的标准化 qPCR 是不同测量，不可相互代替。[Dollar 等 2026 预印本，正文及扩展图](https://pmc.ncbi.nlm.nih.gov/articles/PMC13648331/) [TCGA-UVM：80 份原发瘤多组学](https://pubmed.ncbi.nlm.nih.gov/28810145/) [COOG2.1 前瞻性分层](https://pubmed.ncbi.nlm.nih.gov/39052972/)

第三步才问是否增加临床信息。若在 GSE22138 按结局挑选基因，再用同一批 57 份验证预测，不能声称“外部验证”。应预先固定模型、随访起点和缺失处理，留出整批患者；与临床大小/睫状体受累及已有分子风险模型比较绝对风险校准，并报告随访窗口内可评价患者及事件数。若两个队列的终点一个是首次肝转移、一个是任意部位转移，则分开报告而非硬合并。[Laurent 等原发瘤表达研究](https://pubmed.ncbi.nlm.nih.gov/21135111/) [COOG2.1 前瞻性分层](https://pubmed.ncbi.nlm.nih.gov/39052972/)

## 当前研究空白：哪些问题值得验证？

**1｜中国人群风险校准，而非重做一张更漂亮的 ROC。** 1,577 人的 COOG2 和国内 1,166 人转诊病例回答不同问题。理想设计是在独立、多中心、取材与随访预先规定的国内后部原发病例上，比较加上 15-GEP/PRAME 后的 5 年绝对风险校准，分层考虑小瘤、无足量组织者及竞争性死亡；虹膜原发另列。报告新增预测信息，不把预测当作治疗效用。[COOG2.1 前瞻性分层](https://pubmed.ncbi.nlm.nih.gov/39052972/) [北京同仁医院 1,166 人回顾性系列](https://pubmed.ncbi.nlm.nih.gov/35796126/) [COOG2 细胞病理再分析](https://pubmed.ncbi.nlm.nih.gov/42879143/)

**2｜更早发现肝转移，能否真正延长寿命？** 观察性加强影像队列可发现更小病灶，却混合了拍片频次、风险、转诊和就诊机会。应从局部治疗或随机分配监测策略的共同起点比较总体生存、误报、侵入操作与生活质量，以患者为单位；“发现肝转移后生存”易受提前诊断偏倚。[87 人高危转移监测队列](https://pubmed.ncbi.nlm.nih.gov/37894391/) [ESMO–EURACAN 葡萄膜黑色素瘤专项指南（2026）](https://pmc.ncbi.nlm.nih.gov/articles/PMC13131131/)

**3｜PRAME 邻域对不同病人的治疗反应是否有增量价值？** 三份 Class 1 切片不足以概括 Class 2 或肝转移。按人留出，匹配原发/转移部位、既往用药和病理区室；做蛋白定位、盲法复核和多中心外部重复。在独立干预或临床试验前，不能把 PRAME 相关巨噬细胞的空间共现当作免疫耐药机制或处方依据。[Dollar 等 2026 预印本，正文及扩展图](https://pmc.ncbi.nlm.nih.gov/articles/PMC13648331/) [Durante 等单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/31980621/)

**4｜局部治疗后能否阻止复发？HLA 阴性患者什么疗法延长生存？** 一个是无可见疾病、以 RFS 为主的 ATOM；另一个是转移一线、PFS 已报告而随机长期 OS 待核的 OptimUM-02。应分别报告入组风险、HLA 等位基因、后续交叉治疗和毒性。两试验不可合并出一个“有效率”，更不能用体外抑制通路替代生存结果。[EORTC ATOM 登记](https://clinicaltrials.gov/study/NCT06246149) [OptimUM-02 随机研究 ASCO 原始会议摘要](https://doi.org/10.1200/JCO.2026.44.17_suppl.LBA9503) [申办方 2026-11-30：FDA 接受 NDA、优先审评](https://ir.ideayabio.com/2026-11-30-IDEAYA-Biosciences-Announces-FDA-Acceptance-of-New-Drug-Application-for-Darovasertib-in-Combination-with-Crizotinib-for-Patients-with-Metastatic-Uveal-Melanoma)

**5｜原发免疫表型能否预测转移灶的细胞状态与真实肿瘤反应性？** [Al-Ghazzawi 等图5](https://pmc.ncbi.nlm.nih.gov/articles/PMC13315734/)的配对靶向表达资料提示原发与转移分子表型并非固定对应；图中以原始 p 值筛选差异基因，不能把全部发现解释为通过多重检验的稳健标志物。需要独立且取材部位、治疗史明确的纵向人群，预先固定探针覆盖、患者级配对分析和多重检验；再用细胞或空间数据区分肿瘤内在变化与组织构成变化。在 [Karlsson、Sah 等图4](https://elifesciences.org/articles/91705/figures)中，将两位患者（UM1、UM9）自体共培养筛得的反应性 TCR 和 MART1 特异的异体对照 UM46 回映射至活检 CD8 状态，可见反应性克隆不局限于耗竭群；UM9 还存在 NK 样细胞毒群。该设计并未在全部 14 人逐一证明肿瘤杀伤能力。应在独立供者以抗原识别、共培养和功能终点验证表达签名，按患者及队列留出，不能从耗竭评分、TCR 扩增或 PDX 结果直接推定人体疗效。

检索：截至 2026-12-25，以葡萄膜/脉络膜/虹膜黑色素瘤、uveal/choroidal melanoma、single cell、Visium、GEP、liver metastasis、tebentafusp、darovasertib 检索 PubMed/PMC、GEO/GDC、注册库、中国指南及美国监管资料。检索到的预印本、会议摘要、原始研究及更正在相应模块分别标记；未排除未公开、未索引或受控队列。
