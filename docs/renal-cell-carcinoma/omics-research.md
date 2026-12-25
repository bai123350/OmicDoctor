# 肾细胞癌（以透明细胞型为主）｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。成人肾实质来源肾癌。透明细胞为主，乳头状、嫌色型仅明确分界，不套用透明细胞疗效。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 多组学数据图解（人/组织/区域/细胞单位不可互换）
| 研究、数据及读图入口 | 可用发现 | 审核要点 |
|---|---|---|
| [TCGA KIRC](https://gdc.cancer.gov/about-data/publications/kirc_2013) 见 Figure 1/代谢分型图；[KIRP](https://doi.org/10.1056/NEJMoa1505917)、[KICH](https://pubmed.ncbi.nlm.nih.gov/25155756/) | 透明 3p/VHL、SWI/SNF/PBRM1 和代谢，乳头状 MET/不同分子簇，嫌色性染色体层遗传与线粒体特征 | 整块组织的基因、组学之间部分缺失；不能按 3 种组织无分层合并；KIRP 历史分型需新版病理重审。 |
| [Gerlinger 多区域](https://pubmed.ncbi.nlm.nih.gov/22397650/)、[TRACERx 101 人/1,206 原发区](https://pubmed.ncbi.nlm.nih.gov/29656894/)与[转移路径](https://pubmed.ncbi.nlm.nih.gov/29656895/) | 同一病人跨区有共同主干及独立分支；肾原发与转移演进非同一断面可解释 | 单活检未见不等于全瘤无；原发分支与转移论文有队列关系，不计作独立验证。 |
| [Clark CPTAC](https://pubmed.ncbi.nlm.nih.gov/31675502/) | DNA→RNA→蛋白/磷酸化层解释血管、代谢和免疫信号；探索分型不等于已上市检测 | 蛋白与 RNA 不是等值；注意正常对照是邻近组织而非健康供者；按人配对并核查组学共同样本。 |
| [Bi Cancer Cell](https://pubmed.ncbi.nlm.nih.gov/33711272/) Figure 1、[SCP1288](https://singlecell.broadinstitute.org/single_cell/study/SCP1288/) | 8 人（7 转移、1 局限；7 ccRCC、1 历史乳头状），5 接受 ICB、3 全身治疗未暴露，scRNA±外显子，观察肿瘤/巨噬/免疫状态 | 同时有 TKI 或不同取样器官，非随机纵向疗效证明；公开再分析不能称独立队列。 |
| [Krishna Cancer Cell](https://pubmed.ncbi.nlm.nih.gov/33861994/) Figure 1/后续免疫/TCR、[作者 Seurat 对象 SRZ190804](https://trace.ncbi.nlm.nih.gov/Traces/sra/sra.cgi?analysis=SRZ190804)；[PRJNA705464](https://www.ncbi.nlm.nih.gov/bioproject/705464) | 6 人，2 ICB-naïve + 4 ICB-treated；167,283 细胞；不同肿瘤区域、淋巴结、正常肾、血，scRNA 与 TCR；应答者案例组织驻留 CD8 富集、抵抗者案例 TAM 丰富 | 细胞/区域不是患者，病例关联不能变成用药规则。数据来自同一研究的不同入口不算复现。 |
| [Li Cancer Cell](https://pubmed.ncbi.nlm.nih.gov/36423636/) Figure 1 和界面图、[DNA EGA](https://ega-archive.org/studies/EGAS00001003517)（受控）、[代码](https://github.com/ruoyan-li/RCC-spatial-mapping) | 12 人不同肾肿瘤，>270,000 单细胞转录组、100 个显微切割全外显子，11 个肿瘤-正常界面 Visium 组织切片验证；界面巨噬 IL1B 与肿瘤 EMT 状态 | 12 不全是 ccRCC；切片不是新增 11 人；共定位/受体配体表达不直接证明人群治疗效应。 |
| [Meylan Immunity](https://pubmed.ncbi.nlm.nih.gov/35231421/)、[GSE175540](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE175540) | TLS 与抗体产生浆细胞的空间路径，结合 BCR/组织证据评估免疫结构 | TLS 存在、成熟度及部位应分别记录，不是常规伴诊；后续使用此 accession 不算新病人。 |
| [Ma 等瘤栓 FAP 图谱](https://pubmed.ncbi.nlm.nih.gov/41130981/) Fig 1/2（scRNA）与 Fig 3/4（空间/组织验证）；[HRA007082](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA007082)、[HRA007092](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA007092)、[HRA007093](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA007093)、[HRA005878](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA005878) | 36 位（25 有瘤栓、11 无），整合 71 组织、48 切片；发现 scRNA 子集 22 人、56 新鲜组织、163,762 细胞；空间含作者新做 4 原发灶、4 瘤栓与 40 公共切片。FAP+ CAF 与 EMT 样肿瘤细胞邻近、NK 状态反相关，体外验证部分表型 | 原发灶与瘤栓同一人不能独立计数；部分公共切片的瘤栓状态以分期推定，非一致标注；空间分析复用 Li/Meylan 图谱；拟时序/ATAC 支持周细胞来源但不能等同人类谱系追踪或证明 FAP 靶向临床有效。 |
| [2025 mRCC Visium/CosMx](https://pubmed.ncbi.nlm.nih.gov/41043857/) | 12 位基线治疗未暴露 mRCC，基线 FFPE、后续接受 ICI 联合；髓系/趋化信号及 CD8 邻域，与 JAVELIN Renal 101/CheckMate 010/025 bulk 数据比较 | 平台测量尺度不同，bulk 签名验证不是独立空间复现；不直接推出治疗分配。 |
| [Yao 2026](https://doi.org/10.1038/s41698-026-01615-7) PMID42481778，公开数据与 Methods/Fig 5–8 | 3 公开 scRNA 队列 59 **样本**（PRJNA705464 29、GSE178481 24、SCP1288 6；35 未治疗/17 有应答/7 抵抗），4 FFPE E-MTAB-12767＋4 冻存 GSE175540 空转切片，提出 TAM_APOE/ccRCC_CXCL14/内皮脂代谢空间程序；搭配机制模型、mIF | 空转筛选高等级或耐药 TLS 阴性非总体；两组 4 切片非 8 名独立治疗受试者；人群预测标准和联合 CXCR4/PD-1 临床获益均未建立。 |
重分析：登记 donor、therapy、region、section、组织及平台层级；看细胞比例/模块时先人内汇总，再跨人验证；分离原发/转移及破坏性处理；邻域用真实空间界面/切片尺寸、匹配面积/丰度的对照，组织核心/边缘不可混；同一细胞无法延伸成独立患者置信区间。外部队列检查复用、明确访问限制、图许可。推荐原创 SVG：正常近端肾小管→3p/VHL→HIF-2α→血管/代谢；另做 CT→分型病理→风险/分期→手术/分层/复查；勿把通路图当个体用药图。

## 可用数据集

核查于 2026-12-25。表中列的是公开记录或原作者数据声明，不代表已下载、重跑或取得受控文件授权。

| 数据与原始研究 | 患者、标本与比较 | 文件、访问状态及限制 |
| --- | --- | --- |
| [PRJNA705464 原始记录](https://www.ncbi.nlm.nih.gov/bioproject/705464)；[SRZ190804 作者处理对象](https://trace.ncbi.nlm.nih.gov/Traces/sra/sra.cgi?analysis=SRZ190804)；[Krishna 等](https://pubmed.ncbi.nlm.nih.gov/33861994/) | 6 名透明细胞肾癌患者（2 名未接受免疫检查点阻断，4 名已接受）；肿瘤不同部位和部分血、邻肾、淋巴结；167,283 个单细胞。 | BioProject 登记 58 个 SRA 实验，不是 58 名患者。论文指向含表达计数、校正后降维、细胞元数据与 TCR 克隆型的 Seurat 对象；有无 TCR 应按实际条形码连接，未测不作阴性。 |
| [GSE175540](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE175540)；[Meylan 等](https://pubmed.ncbi.nlm.nih.gov/35231421/) | 人肾透明细胞癌组织的空间测量，24 个 GSM；不是 24 名独立应答者。 | 公开 TAR 含 H5、CSV、JPG、PNG 和 JSON；另有批次校正 bulk TPM 表。GEO 明示因隐私未提交原始 reads。可先匹配每张切片的坐标、缩放和表达；bulk TPM 不可当空间计数。 |
| [GSE171306](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE171306)；[Yu 等双侧肾癌研究](https://pubmed.ncbi.nlm.nih.gov/34168986/) | 两个 GSM 分别标为右侧和左侧，论文报告左/右分别为 3,575/3,568 个细胞。仓储 overall design 提及 3 名患者；不能据此把两个 GSM 拆作三个可配对重复。 | 75.9 MB TAR 内是 MTX、TSV；SRA 指向 PRJNA719082。与 Krishna 的 PRJNA705464 不是同一研究，此处纠正先前的 accession 对应错误。 |

## 当前研究空白

### 同一免疫细胞状态是否能跨取材位置预测应答？

Krishna 的成千上万细胞只来自 6 人；先在人内比较部位，再在未参与发现的治疗前患者中固定阈值，按线次、风险及组织部位检查增益。仅有治疗后应答者和耐药者差异不能构成基线预测。[原始论文](https://pubmed.ncbi.nlm.nih.gov/33861994/)。

### 三级淋巴结构（TLS）的信号来自位置，还是只是 B 细胞较多？

可在组织形态可辨的切片内对照 TLS 内、边界、远端的匹配面积和细胞密度，按患者汇总，再用独立、盲法病理标注以及不同批次的蛋白染色复核。复用 GSE175540 不能算外部验证，邻近亦不等于抗体杀伤或疗效。[原始论文](https://pubmed.ncbi.nlm.nih.gov/35231421/)。
