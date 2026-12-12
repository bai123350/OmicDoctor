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
