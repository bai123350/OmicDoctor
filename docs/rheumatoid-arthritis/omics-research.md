# 类风湿关节炎（RA）｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-10。成人类风湿关节炎，区分诊断、分类、侵蚀和活动度。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 基因、细胞和空间滑膜组织

- Zhang 51份 RA/OA 人滑膜样本，scRNA+质谱流式+bulk，富集 THY1+HLA-DRA-high 亚衬里成纤维、IL1B+单核、ITGAX+TBX21+ B、PDCD1+Tph/Tfh。Fig4 所见细胞关联不等于个体诊断；51是组织样本，不说人人都有完整多模态。<https://pubmed.ncbi.nlm.nih.gov/31061532/> <https://doi.org/10.1038/s41590-019-0378-1>

- Croft 区分成纤维层：小鼠模型干预/移植支持 FAPα+THY1+（亚衬里）偏炎症，FAPα+THY1−（衬里）偏损伤；人组织观察不等于在人开展干预。GSE129087 是小鼠，不误标人。<https://pubmed.ncbi.nlm.nih.gov/31142839/> <https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE129087>

- R4RA：164随机，TNF治疗反应不足，比较利妥昔与托珠；组织学B细胞少主分析16周 CDAI50 17/38 vs 23/41，p=.31；RNA重分类亚组可见信号，不取代主结果、不做常规伴诊。2022机制论文是同试验 <https://pubmed.ncbi.nlm.nih.gov/35589854/> ；原始 <https://pubmed.ncbi.nlm.nih.gov/33485455/> 、RNA E-MTAB-11611 <https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-11611> 。

- Ishigaki 多祖源GWAS，5祖源共276,020份病例/对照样本，不是276,020名RA；124风险位点34新，候选机制及PRS非确诊或现行筛查。<https://pubmed.ncbi.nlm.nih.gov/36333501/> <https://doi.org/10.1038/s41588-022-01213-w>

- AMP Nature 滑膜 CITE-seq+组织学，79供体，>314,000细胞，6类细胞构成表型 CTAP；同人bulk与CITE比较仅6/7一致，外部R4RA/PEAC bulk投射并非前瞻选药验证。<https://doi.org/10.1038/s41586-023-06708-y> <https://doi.org/10.7303/syn52297840> <https://github.com/immunogenomics/RA_Atlas_CITEseq>

- STRAP/STRAP-EU：226随机、223 ITT，既往没有bDMARD，用超声引导活检；B细胞少者16周ACR20 46/77(60%)（依那西普+托珠分组分析）vs 26/44(59%)（利妥昔），OR1.02 [0.47–2.17]；不支持简单B细胞组织分层作为通用选药。期刊2023卷期，PubMed后录，勿写成2024原始节点。<https://pubmed.ncbi.nlm.nih.gov/38251532/>

- STRAP 深度分析（同试验标本，非新头对头试验），滑膜转录组按治疗响应寻找候选签名；模型结果不改2023主要结论。<https://pubmed.ncbi.nlm.nih.gov/40603860/> <https://doi.org/10.1038/s41467-025-60987-9>

- 组织空间多组学：12个商业滑膜FFPE组织块（6 RA、3 OA、3健康，仅人口学元数据）；用Visium、Xenium、CosMx、蛋白空间/组织学，Fig5不同成纤维分布，代表样本 RA3层状明显；不是所有组织都进各平台，Visium QC排除RA1/RA2/NH1/NH2，CosMx RA5失败。每个平台配对同批组织并非独立患者重复；按组织计，非按细胞，候选靶基因先核对实际panel。原文明确报告两存档，但本轮GEO直接页访问受限，不能承诺文件已测：Visium GSE347797、Xenium GSE347958，CosMx不误认同一GEO。<https://pubmed.ncbi.nlm.nih.gov/42964403/> <https://doi.org/10.3389/fimmu.2026.1883263> <https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE347797> <https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE347958>

## 复用与外部验证

检索：类风湿关节炎/类风湿/抗CCP/滑膜炎/循证指南；rheumatoid arthritis + synovium/ACPA/CCP/TICORA/R4RA/STRAP/spatial/CITE-seq；PubMed、NICE、FDA、Nature/Frontiers、GEO、Synapse/ArrayExpress。核验日期 2026-12-10。CITE data 作者提供矩阵，基因型与临床数据走ARK，不保证匿名直接下载。定量分析时供体级pseudobulk、记录关节部位/药物/疾病期、检查多个组织块和不同平台重叠；RA vs OA和健康是不同对照；区分绝对数量与样本内相对比例。暂未核验中国商品名/医保、空间GEO下载及分类预测在我国的临床效用；没有完整检索全部证据。不要擅用论文原图，另做横向线示意并链接正文。

## 可用数据集与访问状态

本轮（2026-12-23）重查 PubMed 原始研究、Synapse、ArrayExpress 与 GEO 系列/样本 SOFT 记录，区分同队列模态、实际验证的文件与待申请数据。

| 资料 | 研究设计与分析单位 | 访问及本轮核验 |
|---|---|---|
| [AMP RA Phase II，syn52297840](https://www.synapse.org/Synapse:syn52297840) · [原文](https://doi.org/10.1038/s41586-023-06708-y) | 79 位供体、逾 314,000 个滑膜细胞；RA 与 OA，CITE-seq 配合组织学，六种细胞组成表型。 | Synapse 记录已发布（版本 10，[版本 DOI](https://doi.org/10.7303/syn52297840.10)），含 RNA/抗体标签；[分析代码](https://github.com/immunogenomics/RA_Atlas_CITEseq)。逐文件核对权限与供体对照；本轮未下载全部矩阵或基因型。 |
| [R4RA E-MTAB-11611](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-11611) · [随机试验](https://pubmed.ncbi.nlm.nih.gov/33485455/) · [机制随访](https://pubmed.ncbi.nlm.nih.gov/35589854/) | 164 位随机入组，既往 TNF 抑制治疗反应不足，利妥昔单抗与托珠单抗；活检 RNA 子集和随访不等于所有入组者都完成转录组。 | BioStudies 元数据 API 本轮核到总 RNA 测序，并列 IDF 和 SDRF；尝试读取 SDRF 返回 503，未取得样本表；不假设 FASTQ、每个人的治疗终点都可无条件获取。先用样本表匹配治疗组/活检周次，以受试者为单位。 |
| [GSE347797 Visium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE347797) · [GSE347958 Xenium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE347958) · [原文](https://doi.org/10.3389/fimmu.2026.1883263) | 同一商业滑膜标本框架 6 RA、3 OA、3 正常，12 个 Visium 记录与 17 个 Xenium 记录（含不同面板及切片）；不是 29 位供体。原文有 QC 排除。 | 两系列 RAW.tar 列出公开处理文件。Visium 示例 [GSM10060707](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM10060707)，实际下载条形码与位置文件：1,961 个表达条形码全部在 4,992 个位置中匹配且均在组织内；它是 NH1、原文 QC 排除样本，文件完整不等于入组。Xenium [GSM10064440](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM10064440) 为 OA；公开表达矩阵和特征文件实测 532 行 × 57,332 列（2,601,523 个矩阵坐标条目），其中 417 行 Gene Expression，其余 115 行是未分配/阴性控制。记录 panel 字段 hMulti_49g 与实际特征表不能直接等同；FAP、THY1、PDCD1 实际在此特征表，HLA-DRA 不在该样本特征表。细胞边界、分子坐标另列，未全部下载，不能按此一个 OA 样本推断 RA 信号。 |
| [Croft GSE129087](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE129087) · [原文](https://pubmed.ncbi.nlm.nih.gov/31142839/) | 小鼠关节炎，3 个生物学重复，每重复由 3 只动物关节汇集；不是 9 个独立测序样本，不是人滑膜。 | GEO SOFT 列 matrix.mtx、barcodes、genes；用于动物成纤维亚群机制与人体定位假设的对照，未经本轮重分析。 |

## 当前研究空白

- **定位与表型复现。** AMP 的 THY1 等表达亚群需要在独立 RA 滑膜的衬里/亚衬里标注、OA 与正常对照中验证；商业组织的多平台补测只能做技术一致性评估。先核面板目标、切片质量、滑膜层位，使用患者或组织块（身份不明时只报告组织块）为独立统计单位；相对细胞丰度和绝对细胞密度分开。[AMP](https://doi.org/10.1038/s41586-023-06708-y)；[空间研究](https://doi.org/10.3389/fimmu.2026.1883263)。
- **临床选药增益。** R4RA RNA 亚组有响应信号但组织学 B 细胞分类主要终点未显著；STRAP 的预设低 B 细胞人群主要结局也未显示选药优势。需在独立、多中心、治疗前活检队列锁定签名和阈值，比较加入签名前后 CDAI/ACR、既往治疗、ACPA 的增益，预设治疗×签名相互作用，不把同试验重分析当独立疗效验证。[R4RA](https://pubmed.ncbi.nlm.nih.gov/33485455/)；[STRAP](https://pubmed.ncbi.nlm.nih.gov/38251532/)。
- **机制与药物反应分离。** 组织炎症、既往用药与关节破坏程度均能影响成纤维状态；小鼠功能干预不是人体疗效证据。需要人源独立取材、临床实际暴露与重复活检记录，并以预设组织学/疾病活动指标检验同一细胞状态是否先于改变，不能从空间近邻或拟时序推出靶点因果。[Croft](https://pubmed.ncbi.nlm.nih.gov/31142839/)；[R4RA RNA](https://pubmed.ncbi.nlm.nih.gov/35589854/)。
