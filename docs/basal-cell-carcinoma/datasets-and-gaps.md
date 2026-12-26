# 皮肤基底细胞癌｜选择可用数据集与研究空白

[首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与空白](datasets-and-gaps.md) · [横轴时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

[跳至组学数据表](omics-research.md#available-datasets) · [跳至研究空白与终点](omics-research.md#research-gaps)

如果只想马上选一套数据，先定问题；**独立单位通常是人或病灶，而不是细胞、空间点或取材次数**。

|想问什么|优先入口|选择与限制|
|---|---|---|
|治疗前后的 T 细胞是否属于同一个克隆？|[GSE123813 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE123813)，[原始研究 PMID 31359002](https://pubmed.ncbi.nlm.nih.gov/31359002/)|用 BCC 专属 TCR、计数和临床元数据关联；先排除 cSCC，不补造未检出的克隆。|
|侵袭边缘的上皮／间质有什么区别？|[GSE181907 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE181907) + [GSE210648 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210648)|前者 5 个 BCC 的 scRNA；后者是 12 个 BCC、95 个区域的 GeoMx。不能把区域当细胞。|
|面部肿瘤周边有哪些正常细胞状态可参照？|[Human Cell Atlas：成人皮肤及 BCC 多尺度图谱](https://explore.data.humancellatlas.org/projects/e49e556a-da5a-442a-b45c-8691b457623e)；[原始研究 PMID 38165934](https://pubmed.ncbi.nlm.nih.gov/38165934/)|按正常面部、身体、病灶分别对照，scRNA 与 Visium 登录号及论文来源见[多组学正文](omics-research.md)。|
|短期伤口反应如何随距离和取材时间变化？|[GSE266665 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE266665) + [Zenodo：CosMx 数据 v1.0 与样本键](https://zenodo.org/records/14330691)；[Yerly 等，2026 年伤口与 BCC 细胞状态研究](https://www.nature.com/articles/s43856-026-02049-9)|选择纵向患者和同瘤对照；公开空间对象 4 人，只有 2 人有三条件。另有 [GSE337786 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE337786) 的两个补充 scRNA 样本；不能全部混作纵向患者。|
|HH 通路变异可能解释什么？|[原始研究 PMID 26950094](https://pubmed.ncbi.nlm.nih.gov/26950094/)；[原始研究 PMID 25759020](https://pubmed.ncbi.nlm.nih.gov/25759020/)|293 个肿瘤大型测序研究与已耐药病灶队列基线不同，勿用合并比例推断所有人耐药风险。|

**优先验证的问题：**治疗前空间或免疫读数在临床已知部位/亚型/既往治疗之外，是否还能预测治疗差异获益；早期伤口程序能否对接数年真实复发；少见肤色、部位、免疫背景能否独立重复。具体比较设计、患者分母、文件抽查及不支持的外推见[多组学](omics-research.md)和[标志物](biomarker-research.md)。目前不提供个人预测分或临床检测阈值。
