# 子宫内膜异位症｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-12。盆腔浅表、卵巢囊肿及深部内异症；腺肌病是需鉴别的并存病，不混作同一诊断 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 从遗传易感到病灶微环境

1. **生殖系遗传关联（人群组学）。** 2010 日本 GWAS 在 1,907 例及 5,292 对照中发现 CDKN2BAS 位点信号；2023 的欧洲和东亚荟萃纳入 60,674 例和 701,926 对照，报告 42 个位点、49 个独立信号，晚期表型效应部分由卵巢内异症驱动。2026 年 Koller 等约 140 万名女性（105,869 例）的研究报告 80 个区域，Guare 等 GBMI 超过 100 万参与者的研究报告 58 个区域，病例算法、样本组成、参与队列和定义不一，不可把两数相加或视为独立验证。GWAS→精细定位→组织 eQTL/表观层共定位→细胞状态定位→功能验证，是从关联走向机制的路线；“最近的基因”、PRS 及共定位结果不提供个体临床确诊。[2010](https://pubmed.ncbi.nlm.nih.gov/20601957/)；[2023 遗传与共病](https://pubmed.ncbi.nlm.nih.gov/36914876/)；[2026 临床表型整合](https://pubmed.ncbi.nlm.nih.gov/42056605/)；[2026 GBMI](https://pubmed.ncbi.nlm.nih.gov/43064779/)。
2. **病灶体细胞克隆，不同于遗传风险。** 2017 年 Anglesio 等研究 27 位深部病例，发现部分良性病灶含癌相关驱动基因变异。组织局部变异不是全身生殖系易感，也不等于已经癌变或将癌变；测序研究不能建立普通人群筛查适应证。新发或变化明显的可疑附件包块按临床路径评估。[原始测序](https://pubmed.ncbi.nlm.nih.gov/28489996/)；[ESHRE 癌症风险](https://www.eshre.eu/guideline/endometriosis)。
3. **单细胞参考图谱。** Fonseca 等 2023 分析超过 37 万个细胞，组织包含卵巢内异囊肿 8 份、其他内异病灶 28 份、在位内膜 10 份、未受累卵巢和无内异病灶腹膜各 4 份；这是组织数而非独立供者数。可从公开 [GSE213216](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE213216) 和作者 [原文](https://pubmed.ncbi.nlm.nih.gov/36624343/) 对照样本类型、病灶部位、周期与用药。分组差异用供者或配对组织作分析单位；不要让单个供者的大量细胞伪增样本量。
4. **空间距离与分区。** Liu 等 2025 整合 21 套单细胞及 3 套内异囊肿空间数据，报告 TCF21/STAR 型与 FAP/COL10A1 型卵巢间质的分区，并比较外部 GSE213216；他们重用的 GEO 不算本论文新增的独立供者。组学数据见 [HRA006275](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA006275)、[OMIX007675](https://ngdc.cncb.ac.cn/omix/release/OMIX007675)/[OMIX007676](https://ngdc.cncb.ac.cn/omix/release/OMIX007676)（后两项作者注明按申请），[代码](https://github.com/Wangxiaoyue-lab/EMS)、[原始论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11770218/)。Haney 等 2026 用 Visium HD 绘制四份浅表腹膜及四份卵巢病灶，另结合 Xenium 等验证；发现腺体邻近成纤维细胞与不同分布的免疫及神经相关细胞。FASTQ 为 [dbGaP phs004891.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004891.v1.p1)、Xenium/Space Ranger 为 [EGA EGAS50000002140](https://ega-archive.org/studies/EGAS50000002140)，两者均需申请（非直接下载、不可公开转载个人层数据）；[原文与数据限制](https://pmc.ncbi.nlm.nih.gov/articles/PMC13740319/)。
5. **重分析路线。** 先建供者→取材部位→组织块→切片/细胞的映射，区分在位内膜、病灶和邻近非病灶，控制周期、既往激素治疗、技术批次及纤维化组织解离偏差。单细胞差异用供者级 pseudobulk，空间以切片内距离或邻域为起点，再回到患者级重复；混合 spot、标靶面板遗漏和分割/转录本归属误差均可改变共定位。配体—受体推断不是信号传递实验证据；空间相关、病理蛋白印证和功能扰动要分层。病灶细胞状态还需独立临床人群验证，不能用于选择患者的现有药物。

相关专题：[克罗恩病](../crohns-disease/README.md) · [溃疡性结肠炎（UC）](../ulcerative-colitis/README.md) · [偏头痛](../migraine/README.md)。
