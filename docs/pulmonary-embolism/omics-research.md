# 成人急性肺血栓栓塞症｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-22。成人急性血栓性肺栓塞；区分静脉血栓来源、急性右心受压和慢性血栓栓塞性肺病，不把脂肪、羊水或空气栓塞纳入。 不替代面诊、诊断或处方。

## 可用数据集｜按人群、材料、开放程度逐一选

|数据与人群|可用材料、访问层级|适合回答／不能回答|
|---|---|---|
|[GSE247365](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE247365)；[Kenneweg 等，2024](https://pubmed.ncbi.nlm.nih.gov/38402278/)：人急性 PE 血浆，20 例取自论文 177 位 PE 患者，另 20 位健康对照，40 条 GSM|TaqMan miRNA 芯片；示例 [GSM7887827](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7887827) 有 normalized Ct 表，不是 RNA-seq 计数；点开单样本核对缺失和对照探针。|能复核筛选层；不应把 20 位和 177 位相加，也不能认为公开 40 份都附长期随访。|
|[GSE19151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19151)：70 名服华法林 VTE 成人、63 名健康对照；排除活动性肿瘤/抗磷脂综合征等按原入组标准|人全血 Affymetrix；GEO 系列和个体样本入口公开，未下载整套原始阵列。|不是 70 名新发未治疗 PE。原研究未能依全血签名区分单纯 DVT 和 PE，不能充当急诊 PE 特异性检测。|
|[Tang 等，2026](https://doi.org/10.1002/ctd2.70208)；[GSE149689](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE149689)：上海 5 位 PE 患者、外部 4 位健康供体的 PBMC 单细胞|病例数据按论文须联系通讯作者；公开对照为 GSM4509015、GSM4509023、GSM4509024、GSM4509029，不是 9 人均在 GSE149689。|可生成单核细胞状态候选，研究批次与病例/对照身份耦合；不宜以细胞作为独立病例。|
|[Chen 等，2025](https://doi.org/10.3389/fimmu.2025.1681485)；[GSE224143](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224143)；[慢性栓子单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/36803741/)：急性 PE 取栓 6 人；慢性 CTEPH 外科内膜剥脱的独立原始队列 5 人|GSE224143 列出慢性组织 5 条 GSM，处理矩阵 58.5 MB TAR（MTX/TSV），另有 SRA；Chen 重分析只用其中 3 份，排除 GSM7016384、GSM7016387。急性 6 人独立下载号本轮未确认。|不同人、不同病程、不同取材术式；3 份来自同一批 5 份，既不相加也非同人急慢性配对。|
|[RSPECT 原始论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8043364/)；[RSNA 数据说明与使用条款](https://github.com/RSNA/AI-Challenge-Data/blob/main/rsna-pulmonary-embolism-detection.yaml)：RSPECT 人 CTPA|论文完整数据为 12,195 名患者、2,995,147 张图像，DICOM 与分层标签；Kaggle 挑战仅为子集，访问与复用从 RSNA 条款开始。|适用定位与报告标签研究；图像层阳性标签与检查层急/慢性、右心负荷标签不同；不能以切片数代替患者数。|

核查日期：2026-12-22。核查 GEO 记录、样本表、原文方法与归档说明；未下载受控或患者数据，未复算表达矩阵或复现图像模型。

## 研究路线｜血液、栓子、右心是三个不同观察窗

血中单核细胞反映循环应激；栓子组织受发病至取栓的时长、所在分支、取栓设备和病例严重程度影响；右心影像主要描述阻塞后的器官后果。三类材料能互补，不等于在同一位患者身上证实了连续因果链。2026 ERS 会议摘要在 8 位急性 PE 患者配对血栓和血液中报告 SPP1⁺ 单核细胞等线索；这是会议摘要，不是带可重分析空间坐标的完整空间转录组。与 2025 取栓研究有作者重叠，未核实个体独立，不把两个样本量相加。[ERS 会议摘要 PA5333（非全文）](https://doi.org/10.1183/13993003.congress-2026.PA5333)；[Chen 等，2025](https://doi.org/10.3389/fimmu.2025.1681485)；[Tang 等，2026](https://doi.org/10.1002/ctd2.70208)

## 当前研究空白｜可实际检验的问题

1. **能否改善急诊排除而非只区分健康人？** 锁定候选 miRNA/蛋白阈值，连续入组有胸痛或气短且临床疑似 PE 的患者；保留肺炎、心衰、DVT 等真实对照，按中心外推、患者为统计单位，比较临床概率＋D-二聚体前后漏诊、校准和减少影像数。健康对照芯片或病例对照蛋白组本身无法回答。[GSE247365](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE247365)；[Han 等，2021](https://doi.org/10.1111/jth.15324)；[ADJUST-PE](https://pubmed.ncbi.nlm.nih.gov/24643601/)
2. **急性免疫状态能否预测日后 CTEPH？** 取栓病例选择性强，急慢性横截面对比不能重建个人轨迹。需从急性 PE 连续队列采基线血样，在预设随访独立判定 CTEPH，记录死亡、失访和治疗；按患者做验证并对比临床/右心指标。[GSE224143](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224143)；[Chen 等，2025](https://doi.org/10.3389/fimmu.2025.1681485)；[FOCUS](https://pubmed.ncbi.nlm.nih.gov/35484821/)
3. **空间位置与血栓组织化是否相关？** 截至本轮以 acute pulmonary embolism、thrombus、single-cell、spatial transcriptomics 检索 PubMed、GEO 与作者存储，本稿未核到有逐患者急性栓子切片、坐标、表达矩阵、病理标注和独立结局可一起下载的空间组学资源；不等于没有该类研究。需先做病理空间分区和蛋白共定位、供体内配对，再做独立队列验证。CellChat 推断不是物理接触或干预证据。[ERS 会议摘要 PA5333（非全文）](https://doi.org/10.1183/13993003.congress-2026.PA5333)；[Chen 等，2025](https://doi.org/10.3389/fimmu.2025.1681485)
4. **短期避免失代偿是否换来长期生活质量获益？** HI-PEITHO 与 PRAGUE-26 的 7 日复合终点有益，但不能代替死亡、长期活动耐力、重大出血和 CTEPH。后续研究应按设备、严重程度和真实出血风险分层，前瞻记录患者报告结局，不从影像右心比值单项改善推出长期获益。[HI-PEITHO](https://pubmed.ncbi.nlm.nih.gov/41910345/)；[PRAGUE-26](https://pubmed.ncbi.nlm.nih.gov/42678032/)；[HI-PEITHO 登记](https://clinicaltrials.gov/study/NCT04790370)

## 可追溯来源

- [中国呼吸学组等，2025](https://pubmed.ncbi.nlm.nih.gov/40574348/)
- [中国心血管病学分会，2025](https://pubmed.ncbi.nlm.nih.gov/40528599/)
- [美国多学会指南，2026](https://doi.org/10.1016/j.jacc.2025.11.005)
- [欧洲 ESC/ERS，2019](https://pubmed.ncbi.nlm.nih.gov/31504429/)
- [ADJUST-PE](https://pubmed.ncbi.nlm.nih.gov/24643601/)
- [YEARS](https://pubmed.ncbi.nlm.nih.gov/28549662/)
- [PIOPED II](https://pubmed.ncbi.nlm.nih.gov/16738268/)
- [EINSTEIN-PE](https://pubmed.ncbi.nlm.nih.gov/22449293/)
- [PEITHO](https://pubmed.ncbi.nlm.nih.gov/24716681/)
- [HI-PEITHO](https://pubmed.ncbi.nlm.nih.gov/41910345/)
- [PRAGUE-26](https://pubmed.ncbi.nlm.nih.gov/42678032/)
- [HOME-PE](https://pubmed.ncbi.nlm.nih.gov/34363386/)
- [FOCUS](https://pubmed.ncbi.nlm.nih.gov/35484821/)
- [GSE224143](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224143)
- [GSE247365](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE247365)
- [Kenneweg 等，2024](https://pubmed.ncbi.nlm.nih.gov/38402278/)
- [GSE19151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19151)
- [Tang 等，2026](https://doi.org/10.1002/ctd2.70208)
- [Chen 等，2025](https://doi.org/10.3389/fimmu.2025.1681485)
- [Han 等，2021](https://doi.org/10.1111/jth.15324)
- [RSPECT 原始论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8043364/)
- [GSE149689](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE149689)
- [RSNA 数据说明与使用条款](https://github.com/RSNA/AI-Challenge-Data/blob/main/rsna-pulmonary-embolism-detection.yaml)
- [PEERLESS](https://pubmed.ncbi.nlm.nih.gov/39470698/)
- [Wells 等，2001](https://pubmed.ncbi.nlm.nih.gov/11453709/)
- [ICOPER](https://pubmed.ncbi.nlm.nih.gov/10227218/)
- [PESI 原始研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC2718410/)
- [ERS 会议摘要 PA5333（非全文）](https://doi.org/10.1183/13993003.congress-2026.PA5333)
- [GSM7887827](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7887827)
- [慢性栓子单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/36803741/)
- [AHA 指南要点与刊发日期](https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism/top-things-to-know)
- [HI-PEITHO 登记](https://clinicaltrials.gov/study/NCT04790370)
