# 浸润性宫颈癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。以成人原发浸润癌为主，区分鳞癌、腺癌、宫颈癌前病变及筛查；特殊组织型不套用普通鳞癌试验。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 多组学如何复用与判读
1. 先标本表对齐真实患者、组织学、部位/ROI、空间平台、分期版次、治疗前后、阴性/癌旁差异。三对配对的研究、九份四组横断面、16/22 两种平台和 3 例多部位不能合并为可互证的独立样本。先找可公开下载的处理矩阵；TCGA-CESC 不当单细胞、TCGA 队列重复复用不能当外部验证；未核对链接许可时不转载原图，原创流程图按上述证据绘制。
2. 上皮、髓系、淋巴、CAF 分层，病人层面 pseudo-bulk 或混合效应；空间统计按人/切片并保留阴性邻域，控制肿瘤纯度、细胞密度/平台覆盖，区分 Visium 多细胞 spot、分割 Xenium 和空间代谢像素，考虑 spillover 和分割误配。染色共定位、空间邻近、受体配体预测分层报告，不能等同于直接分子互作。不给跨组织型、跨治疗线次结论。
3. 候选标志物升级：发现→独立队列检验→正交检测/锁定模型和阈值→病人级前瞻验证（干预终点与临床效用）；分开诊断性能、复发预后、治疗预测三类，区分校准、绝对风险和模型统计显著。

## 有原始数据的代表研究

- **Walboomers 多国癌组织研究显示几乎全部样…**：Walboomers 多国癌组织研究显示几乎全部样本可检出 HPV；当年标题的绝对措辞不覆盖今天识别的 HPV 非相关亚型。[PMID 10451482](https://pubmed.ncbi.nlm.nih.gov/10451482/) [原始来源](https://pubmed.ncbi.nlm.nih.gov/10451482/)
- **TCGA 228 例原发宫颈癌**：TCGA 228 例原发宫颈癌，多组学揭示 APOBEC 特征、CD274/PDCD1LG2 扩增、不同 HPV 型整合比例；标本是肿瘤，基因组扩增不是 22C3 CPS。[PMID 28112728](https://pubmed.ncbi.nlm.nih.gov/28112728/)；[GDC TCGA-CESC](https://portal.gdc.cancer.gov/projects/TCGA-CESC) [原始来源](https://pubmed.ncbi.nlm.nih.gov/28112728/)
- **三对宫颈癌和癌旁非肿瘤样本**：三对宫颈癌和癌旁非肿瘤样本，57,669 细胞；对上皮/基质状态分群并在公开 bulk 队列研究分型，癌旁组织不等于健康人宫颈。[PMID 36357663](https://pubmed.ncbi.nlm.nih.gov/36357663/)；[原文](https://doi.org/10.1038/s42003-022-04142-w) [原始来源](https://pubmed.ncbi.nlm.nih.gov/36357663/)
- **Guo/Qu**：Guo/Qu，九份患者样本：HPV 阴性正常 2、HPV 阳性正常 2、HPV 阳性 HSIL 2、HPV 阳性癌 3。跨分组上皮、T 和髓系状态重塑，拟时序是推断不是同人连续追踪。[PMID 36967539](https://pubmed.ncbi.nlm.nih.gov/36967539/)；[GSE208653 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208653)；[GSE208654 spatial](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208654)。仅把“测过两种技术”写到研究层，不能理解成九份都一一配对有空间数据；下游复用同 accession 不是独立复制。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/36967539/)
- **Guo ES 等在鳞癌描述 Epi-Imm 与其他…**：Guo ES 等在鳞癌描述 Epi-Imm 与其他上皮程序；NCT04516616 样本的化疗相关变化与免疫治疗后的 pCR 相关是探索性，未验证可用于推荐新辅助免疫。[Nature Genetics DOI](https://doi.org/10.1038/s41588-023-01570-0)；[PMID 37985817](https://pubmed.ncbi.nlm.nih.gov/37985817/) [原始来源](https://doi.org/10.1038/s41588-023-01570-0)
- **Han 多中心根治放化疗后 HPV ctDNA**：Han 多中心根治放化疗后 HPV ctDNA，摘要 HPV 阳性分析 70 人、24 PFS 事件，dPCR 放化疗后 4–6 周阴性/可检出两年 PFS 82%/15%；阳性至临床/影像识别复发中位领先 5.9 月，不是全队列均提前发现或证实按其加药可改善生存；不能用于 HPV 非相关亚型或无症状人群筛查。[PMID 37972346](https://pubmed.ncbi.nlm.nih.gov/37972346/)；[正文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10824379/) [原始来源](https://pubmed.ncbi.nlm.nih.gov/37972346/)
- **PubMed 41420004**：PubMed 41420004：16 人 scRNA（8 AC，6 SCC，2 ASC）留 150,798 细胞；22 人 FFPE-Xenium（9/10/3），430 靶向基因及 1,963,636 细胞，不能按 38 位独立样本直接求和；图 1h 未见 AC vs SCC 主要大类细胞比例显著差，不能把 scRNA 大类比例显著声称为跨平台复制。[原文图1及结果](https://pmc.ncbi.nlm.nih.gov/articles/PMC12789533/) [原始来源](https://pmc.ncbi.nlm.nih.gov/articles/PMC12789533/)
- **六份鳞癌、两份正常宫颈空间组学**：六份鳞癌、两份正常宫颈空间组学，并配 scRNA n=20 及独立 Stereo-seq n=15 验证；边缘 EMT/脂肪酸降解富集，多种模型干预支持机制。空间分层/预后关联不是获批治疗，药物不可用于此试验假设自我治疗；不同平台样本不要相加当患者数。[PMID 42048995](https://pubmed.ncbi.nlm.nih.gov/42048995/)；[全文](https://pmc.ncbi.nlm.nih.gov/articles/pmid/42048995/) [原始来源](https://pubmed.ncbi.nlm.nih.gov/42048995/)
- **Zhou**：Zhou，表1列三名鳞癌患者；图1高质量 31,812 细胞，表2四类样本条目为正常/高级别 CIN/原位/浸润，不能写成四个独立纵向患者队列。CLDN1/ISG15/PTGDS 是候选面板；公共数据免疫疗效关联尚无独立鳞癌前瞻验证。[PMID 42265073](https://pubmed.ncbi.nlm.nih.gov/42265073/)；[正文及表](https://pmc.ncbi.nlm.nih.gov/articles/PMC13469616/) [原始来源](https://pubmed.ncbi.nlm.nih.gov/42265073/)

## 可用数据集

核查于 2026-12-25。表中列的是公开记录或原作者数据声明，不代表已下载、重跑或取得受控文件授权。

| 数据与原始研究 | 患者、标本与比较 | 文件、访问状态及限制 |
| --- | --- | --- |
| [GSE208653](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208653)；[Guo 等](https://pubmed.ncbi.nlm.nih.gov/36967539/) | 9 份人宫颈组织：HPV 阴性正常 2、阳性正常 2、阳性高级别鳞状上皮内病变 2、阳性浸润癌 3。属不同标本的横断比较，不是 9 人的四次随访。 | GEO 公开 613.9 MB RAW.tar（MTX/TSV），原始序列另列 SRA。GSM6360680–688 的疾病阶段与 HPV 阳性标签分别保留；再分析同一个 accession 不是独立队列。 |
| [GSE208654](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208654)；[GSM6360689](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6360689)；[空间研究](https://pubmed.ncbi.nlm.nih.gov/36967539/) | 同研究的空间系列，4 个标本记录（正常、高级别病变、鳞癌、腺癌各 1）。不能把这 4 项加到前述 9 项就声称有 13 个独立患者。 | 比如正常标本 GSM6360689 明列压缩的 barcode、feature、MTX 和组织 JPG。图像不是 spot 坐标；须再核坐标、尺度及组织映射才做距离分析。该页面公开 ≠ 已取得全部可配准文件。 |
| [TCGA-CESC](https://portal.gdc.cancer.gov/projects/TCGA-CESC)；[TCGA 原始研究](https://pubmed.ncbi.nlm.nih.gov/28112728/) | 原论文 228 例原发浸润癌；具体技术交集按患者映射；不是把门户今天的全部病例都纳入这 228。 | GDC 的汇总表达及受控测序文件分别筛 access 层级。整块组织转录或拷贝数不能定位到具体细胞，也不等于 PD-L1 蛋白检测。 |

## 当前研究空白

### 四阶段表达差异能否预测谁将进展？

不同人的横断差异可由组织型、取样深度或治疗背景解释。验证应在独立的高级别病变随访队列，在观察开始时固定候选分数，比较相同 HPV 型别/临床因素下的进展风险，处理治疗干预和删失；四个空间档不能估分型患病率。[原始论文](https://pubmed.ncbi.nlm.nih.gov/36967539/)。

### 空间邻域是否独立于组织构成？

先在每个病人内比较病理划定的肿瘤内、边缘与邻近区，匹配细胞/spot 密度；再按患者和组织型复验，用蛋白共染确认。每种状态一张片无法估计同组人际差异。若将候选状态用于疗效分层，还需治疗前取样以及有比较治疗的预设交互分析。[原始论文](https://pubmed.ncbi.nlm.nih.gov/36967539/)；[鳞癌原始研究](https://pubmed.ncbi.nlm.nih.gov/37985817/)。
