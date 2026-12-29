# 子宫内膜异位症｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md) · [可用数据集与当前研究空白](datasets-and-gaps.md)

> 证据草稿 · 核对 2026-12-12。盆腔浅表、卵巢囊肿及深部内异症；腺肌病是需鉴别的并存病，不混作同一诊断 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 从遗传易感到病灶微环境

1. **生殖系遗传关联（人群组学）。** 2010 日本 GWAS 在 1,907 例及 5,292 对照中发现 CDKN2BAS 位点信号；2023 的欧洲和东亚荟萃纳入 60,674 例和 701,926 对照，报告 42 个位点、49 个独立信号，晚期表型效应部分由卵巢内异症驱动。2026 年 Koller 等约 140 万名女性（105,869 例）的研究报告 80 个区域，Guare 等 GBMI 超过 100 万参与者的研究报告 58 个区域，病例算法、样本组成、参与队列和定义不一，不可把两数相加或视为独立验证。GWAS→精细定位→组织 eQTL/表观层共定位→细胞状态定位→功能验证，是从关联走向机制的路线；“最近的基因”、PRS 及共定位结果不提供个体临床确诊。[2010](https://pubmed.ncbi.nlm.nih.gov/20601957/)；[2023 遗传与共病](https://pubmed.ncbi.nlm.nih.gov/36914876/)；[2026 临床表型整合](https://pubmed.ncbi.nlm.nih.gov/42056605/)；[2026 GBMI](https://pubmed.ncbi.nlm.nih.gov/43064779/)。
2. **病灶体细胞克隆，不同于遗传风险。** 2017 年 Anglesio 等研究 27 位深部病例，发现部分良性病灶含癌相关驱动基因变异。组织局部变异不是全身生殖系易感，也不等于已经癌变或将癌变；测序研究不能建立普通人群筛查适应证。新发或变化明显的可疑附件包块按临床路径评估。[原始测序](https://pubmed.ncbi.nlm.nih.gov/28489996/)；[ESHRE 癌症风险](https://www.eshre.eu/guideline/endometriosis)。
3. **单细胞参考图谱。** Fonseca 等 2023 分析超过 37 万个细胞，组织包含卵巢内异囊肿 8 份、其他内异病灶 28 份、在位内膜 10 份、未受累卵巢和无内异病灶腹膜各 4 份；这是组织数而非独立供者数。可从公开 [GSE213216](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE213216) 和作者 [原文](https://pubmed.ncbi.nlm.nih.gov/36624343/) 对照样本类型、病灶部位、周期与用药。分组差异用供者或配对组织作分析单位；不要让单个供者的大量细胞伪增样本量。
4. **空间距离与分区。** Liu 等 2025 整合 21 套单细胞及 3 套内异囊肿空间数据，报告 TCF21/STAR 型与 FAP/COL10A1 型卵巢间质的分区，并比较外部 GSE213216；他们重用的 GEO 不算本论文新增的独立供者。组学数据见 [HRA006275](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA006275)、[OMIX007675](https://ngdc.cncb.ac.cn/omix/release/OMIX007675)/[OMIX007676](https://ngdc.cncb.ac.cn/omix/release/OMIX007676)（后两项作者注明按申请），[代码](https://github.com/Wangxiaoyue-lab/EMS)、[原始论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC11770218/)。Haney 等 2026 用 Visium HD 绘制四份浅表腹膜及四份卵巢病灶，另结合 Xenium 等验证；发现腺体邻近成纤维细胞与不同分布的免疫及神经相关细胞。FASTQ 为 [dbGaP phs004891.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004891.v1.p1)、Xenium/Space Ranger 为 [EGA EGAS50000002140](https://ega-archive.org/studies/EGAS50000002140)，两者均需申请（非直接下载、不可公开转载个人层数据）；[原文与数据限制](https://pmc.ncbi.nlm.nih.gov/articles/PMC13740319/)。
5. **重分析路线。** 先建供者→取材部位→组织块→切片/细胞的映射，区分在位内膜、病灶和邻近非病灶，控制周期、既往激素治疗、技术批次及纤维化组织解离偏差。单细胞差异用供者级 pseudobulk，空间以切片内距离或邻域为起点，再回到患者级重复；混合 spot、标靶面板遗漏和分割/转录本归属误差均可改变共定位。配体—受体推断不是信号传递实验证据；空间相关、病理蛋白印证和功能扰动要分层。病灶细胞状态还需独立临床人群验证，不能用于选择患者的现有药物。

相关专题：[克罗恩病](../crohns-disease/README.md) · [溃疡性结肠炎（UC）](../ulcerative-colitis/README.md) · [偏头痛](../migraine/README.md)。

## 可用数据集：在位内膜、异位病灶与空间切片分开取数

| 原始研究与入口 | 可用材料、单位和分组 | 能回答的问题与限制 |
|---|---|---|
| [Fonseca 等原文](https://pubmed.ncbi.nlm.nih.gov/36624343/) · [GSE213216](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE213216) | 实读[系列样本表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE213nnn/GSE213216/matrix/GSE213216_series_matrix.txt.gz)：51 个 GSM，不是 51 位患者。其中 49 条 RNA-Seq 记录有 patient ID，对应 21 个不同编号；另 2 条为空间切片，需分别解释。单细胞材料包括异位病灶、在位内膜、卵巢等，不是所有供者都有全部部位。 | 单细胞可查不同部位的上皮、间质及免疫状态。两份 Visium 腹膜病灶的[切片 346](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6690nnn/GSM6690475/suppl/)和[切片 355G](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6690nnn/GSM6690476/suppl/)可直接取坐标、条码及组织图；每份坐标有 4,992 个点，其中标为组织内的分别为 1,388、1,960 个，与该切片的过滤条码集合完全相同。点位可能含多个细胞；不要把两份空间切片自动计为 21 人以外的新增供者。 |
| [Tamaresis 等原文](https://pubmed.ncbi.nlm.nih.gov/25243856/) · [GSE51981](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE51981) | 148 名女性的在位内膜芯片；[处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE51nnn/GSE51981/matrix/GSE51981_series_matrix.txt.gz)实读 54,675 个探针集 × 148 列。77 例有内异症（28 例轻微／轻度、49 例中／重度）；71 例无内异症中 37 例有其他子宫或盆腔病变、34 例无该类病变。 | 无内异症不等于无其他疾病。按周期字段，增殖期 64、分泌早期 30、中期 50、晚期 2，另 2 未知；晚期和未知不可默认为中期。芯片反映整块在位内膜，不能用单个表达值推断哪种病灶细胞、哪个空间区域改变。 |

## 当前研究空白：从组织图谱到能外推的证据

1. **病灶和取材部位的作用如何区分？** 同一位患者可能贡献数个病灶，而卵巢和腹膜本来就有不同细胞。优先在相同解剖部位比较，标出病灶、邻近无病灶和无内异症对照，记录月经周期及激素暴露；同一患者多个样本应配对或按患者聚类。未检出病灶的组织不等同于一位健康人。
2. **空间邻近是否意味着细胞交流？** 即使两个文件的条码完全匹配，两个标志出现在同一个 Visium 点仍可能只是混合细胞。可先结合病理在每张切片标记腺体、间质和边缘，对照相同距离的区域；再在独立患者组织上做细胞级定位或蛋白验证。几千个点位不是几千个独立病例，不能由两张切片判断各类病灶普遍如此。
3. **在位内膜的分类结果能否用于真实就诊人群？** GSE51981 用于发现和验证组间表达模式，但周期构成及其他盆腔病变会改变表现。外部验证应连续纳入有相似症状者，预设取材窗口、盲法参考诊断及判定阈值，分开报告有无其他盆腔病变者和轻症患者的误判；预测复发或疼痛变化还需要同人的临床随访，不能由横断面分期推导。

核验于 2026-12-29：核实表达矩阵、样本元数据，两张切片的坐标与条码逐项匹配；未申请受控的人类原始测序文件，未重训或验证临床分类器。
