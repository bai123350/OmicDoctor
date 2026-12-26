# 克罗恩病｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-11。成人克罗恩病；不与溃疡性结肠炎合并，区分黏膜炎症和深层并发症。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 从人群关联到肠黏膜细胞状态

[NOD2 原始工作](https://pubmed.ncbi.nlm.nih.gov/11385576/)定位易感变异，并非所有患者都带该变异；后续位点和祖源背景不同。[Martin 等](https://pmc.ncbi.nlm.nih.gov/articles/PMC7060942/)为回肠单细胞发现队列，在其他组织转录组队列检验 GIMATS 关联；[GSE134809](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE134809)提供按样本的 MTX/TSV 原始归档，先查配对患者号，炎症与不受累样本不可当独立人。临床适用性与原位验证尚有间距。

[Zhao 等 2026](https://pubmed.ncbi.nlm.nih.gov/42791370/)从 23 病例、16 对照的末端回肠和升结肠活检建立 scATAC 图谱，标出 557,310 个候选顺式调控元件。元件数不是细胞数或成功验证的因果位点。结合组织区域、炎症与疾病状态看遗传富集；[分析代码 Zenodo](https://doi.org/10.5281/zenodo.21508422)公开不表示所有原始受试者数据都能无许可下载。2024 预印本与最终版按同一研究计。

## 纵向微生物多组学

[IBDMDB](https://www.nature.com/articles/s41586-019-1237-9)覆盖 132 人一年随访，收集 2,965 个粪便、活检或血样，包含克罗恩、溃疡性结肠炎和对照；同一人的连续样本不是独立患者。抗菌药、饮食、病变部位和时间都可改变微生物与代谢组。复用时按受试者划分训练/验证，内镜与组学日期对齐，不用菌群关联支持自行停药或换药。公开资源见 [IBDMDB](https://ibdmdb.org/)。
相关专题：[溃疡性结肠炎（UC）](../ulcerative-colitis/README.md)。

## 本轮更新：可用数据集与访问状态

核对 2026-12-26；检索 PubMed、原刊、GEO、BioProject、dbGaP、Zenodo。下列为登记与原始论文核验；未下载矩阵或复算论文。

| 数据入口与原始研究 | 组织、技术、样本与分母 | 访问与复用注意事项 |
|---|---|---|
| [GSE134809](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE134809)；[Martin 2019](https://pubmed.ncbi.nlm.nih.gov/31474370/) | 人回肠手术配对病灶与不受累黏膜、另有匹配 PBMC；GEO 31 个 GSM 并非 31 个供体。GIMATS 发现后以 4 组队列合计 441 人组织表达关联检验。 | 公开处理后 MTX/TSV，SRA 原始读段；[GSE134881](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE134881)、[GSE83687](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE83687)、[GSE112366](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE112366) 是论文中 RISK/CERTIFI/UNITI-2 复用入口，不是新的独立单细胞。先核供体和组织编号。 |
| [GSE273194](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE273194)；[Zhao 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13649587/) | 23 名 CD、16 名健康对照，回肠末端和升结肠 scATAC；557,310 候选 cCRE，最终版 30 个细定位非编码变异落在 cCRE 内。 | 样本级 [GSM8423799](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8423799) 有 fragments TSV 与 TBI；不是基因表达矩阵。预印本 29 位点，按正式版 30，非两独立队列。 |
| [GSE282122](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE282122)；[TAURUS 2024](https://doi.org/10.1038/s41590-024-01994-8) | 38 名生物制剂初治 IBD 患者及 3 健康对照，五肠部位，216 活检，987,743 个质控细胞，109 细胞状态；34 名患者至少一组同部位纵向活检。CD/UC 合计不可当 CD 人数。 | GEO 216 记录，处理 H5 归档；按同人、部位、时间和批次 join。临床随访与单个 spot/细胞不等价；[2026 再分析代码](https://zenodo.org/records/23397636) 仅同源重用，并非第二个随访试验。 |
| [GSE228360](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228360)；[Kolachala 2025](https://doi.org/10.1172/jci.insight.171783) | 儿科中心 CD 病例，15 位内镜活检（微观炎症8/7，52,396 cells）；手术 Visium 5 位、16 切片，3 张无微观炎症切片源于同一位。 | GEO 24 GSM 不等于论文 31 份活检/切片之和，归档包含 MTX/TSV 和空间图像/坐标；[PRJNA949559](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA949559) 24 SRA 与 24 BioSample、约0.44 TB 原始读段。先核样本与 Table1/2 的交集；儿童不直接等价成人。 |
| [IBDMDB](https://ibdmdb.org/)；[Lloyd-Price 2019](https://doi.org/10.1038/s41586-019-1237-9) | 132 名 IBD/对照，一年重复取样，2,965 份血、粪、组织等；微生物宏基因组、转录组及代谢组不是每种模态都有同数配对。 | 门户提供数据资源，具体材料与人表型访问分层；按受试者和采样时点核缺失。无证据表明菌群关联可指导自行调整药物。 |

2026 年 [同源 TAURUS 再分析（PMID 43013487）](https://pubmed.ncbi.nlm.nih.gov/43013487/)：15 名 CD（缓解10、未缓解5），19组同部位治疗前后配对活检；7个代谢转录程序用患者级配对变化，批次解释41.5%结局变异；批次内推断只有9人40种标号排列。7,092 表达基因 pseudobulk 配对模型无多重校正后显著基因（最小调整P=.894）。数据不足以宣称等效，也没有直接测代谢通量；这是对原研究的独立分析方式，不是独立数据。

## 当前研究空白与可检验问题

1. 治疗反应的可复现性：[Martin](https://pubmed.ncbi.nlm.nih.gov/31474370/) 的 GIMATS 与抗 TNF 结局相关，尚需用固定签名在未参与选基因的成人治疗前同部位队列验证；按人聚合并加入病程、组织炎症、合用治疗及基线临床指标，评估校准与增量，不能将同一队列重复分析视为新验证。
2. 空间定位和病程：[Kolachala](https://doi.org/10.1172/jci.insight.171783) 的非炎症空间参照只有一位供体的三张切片，这不足以支持群体级差异。新增多供体、同人炎症/非炎症及非 IBD 参照，取黏膜和深层边界，按供体统计，并用原位 RNA/蛋白验证上皮 MHC II 与巨噬细胞邻域，而非用空间解卷积证明直接通讯。
3. 表观调控：[Zhao](https://pmc.ncbi.nlm.nih.gov/articles/PMC13649587/) 的 cCRE 与疾病 GWAS 建立候选位点；需用独立祖源供体同部位 scATAC/scRNA、等位基因特异开放性及扰动实验验证转录因子和靶基因，相关不能替代功能。
4. 纵向代谢：[TAURUS 同源再分析](https://pubmed.ncbi.nlm.nih.gov/43013487/) 15 人19 对匹配活检，批次混杂和统计功效有限。用独立多中心纵向研究、预先匹配病变部位、平衡批次并测蛋白及代谢通量。RNA program 无显著差异不证明代谢通量没有变化。
5. 微生物至组织因果：[IBDMDB](https://doi.org/10.1038/s41586-019-1237-9) 支持纵向关联；需对饮食、抗菌药、疾病活动和治疗同步采样，干预研究才可区分反向因果，不建立临床处方规则。
