# 1 型糖尿病｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md) · [可用数据集与当前研究空白](datasets-and-gaps.md)

> 证据草稿 · 核对 2026-12-11。覆盖自身免疫分期、成人与儿童起病的区别，以及不同地区干预标签。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 胰岛图谱如何与临床病程接起来

[HPAP 人胰岛整合原始研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC10588282/)汇总 65 位供体 192,203 个细胞，包含 1 型、2 型、自身抗体阳性以及对照。供体才是生物学重复；先检查各组年龄、糖尿病持续时间、供体和批次，避免将数以万计的细胞当作相互独立。用 [PANC-DB](https://pancdb.org/) 逐一核对可供下载的层级和供体信息，不把缺失元数据解释成阴性。

[PanKbase 整合图谱](https://pubmed.ncbi.nlm.nih.gov/42327171/)是 2026 预印本，收录既有队列，用作数据定位和标签比较，不把它当 HPAP 的独立验证。判断 β 细胞比例下降是否伴随细胞内应激变化时，分开检验组成和表达，预先固定供体×细胞类型聚合与最低覆盖；空间染色只能说明位置与共现，不能单独判定细胞间攻击或复制免疫治疗试验。

## 遗传易感不是临床确诊

[大型精细定位研究](https://pubmed.ncbi.nlm.nih.gov/34012112/)把 T1D 遗传关联与免疫细胞的调控区域比较。HLA 等位基因或遗传评分可用于解释易感与研究分层，需要祖源校准，不能替代抗体、血糖或临床分型。结合 [TEDDY 前瞻性队列](https://pmc.ncbi.nlm.nih.gov/articles/PMC7440899/)读抗体发生时序；观察性病毒或饮食关联不能当个体原因。此处未重跑供体数据。
相关专题：[2 型糖尿病](../type-2-diabetes/README.md) · [慢性肾脏病](../chronic-kidney-disease/README.md)。

## 可用数据集：胰岛、全胰和外周血提供的是三种不同的观测

| 数据与原始研究 | 生物学分母与对照 | 文件层级、适合分析的问题 |
|---|---|---|
| [GSE148073：HPAP 胰岛单细胞](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE148073) · [Fasolino 原文](https://pubmed.ncbi.nlm.nih.gov/35228745/) · [HCA 同一资料](https://explore.data.humancellatlas.org/projects/daef3fda-2620-45ae-a3f7-1613814a35bf) | 人供体胰岛，10x scRNA。GEO 此系列 35,134 个细胞；14 个 GSM 对应 14 个不同 HPAP 供体标识，6 无病对照、3 自身抗体阳性但无临床 T1D、5 T1D。14 是该 GEO 单细胞系列的分母，不是整篇论文所有模态的分母。 | 各 GSM 列 molecule_info.h5，GEO 有 SRA 入口；分子记录不是直接的已过滤细胞×基因矩阵。先检查处理流程和细胞标签，再做供体×细胞类型比较。HCA 与 GEO 是同一项目；与 HPAP/PanKbase 整合数据对比，应先按供体码排除重用。 |
| [GSE273597：nPOD 全胰单核](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE273597) · [配套 ATAC / multiome 见论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12422192/) | 人全胰：11 非糖尿病且抗体阴性、9 非糖尿病抗体阳性、12 T1D（7 人病程 <1 年、5 人 >5 年）。实读 snRNA 表的标题得到 32 个供体码、33 个文库（1 人有两库）；同研究 ATAC 30 人/32 库、同核 multiome 8 人/8 库，不能相加为总人数。 | 各 RNA 样本链接 raw_feature_bc_matrix.h5（原始液滴特征计数，不等同 FASTQ）；原核数据与技术模态需要用样本对照表关联。各病程是不同供体，不是同一人连续取得胰腺。不能把提取后核的比例视为全胰 β 细胞绝对数量。 |
| [同研究 CosMx 空间记录](https://doi.org/10.5281/zenodo.14870961) · [原始研究](https://pubmed.ncbi.nlm.nih.gov/40929272/) | 3 位 T1D、3 位非糖尿病供体，年龄/性别匹配；6 个供体码均见于上行 snRNA 的 32 人，不是 6 位新增验证者。每位来自胰体连续 FFPE 切片，区域/切片不是人。 | 实读 [版本 API](https://zenodo.org/api/records/14870961)：access_right 为 restricted；匿名 files 列表为空。可读研究说明，不等于可直接下载坐标、图像或计数。未申请访问，未检查原图或按供体配准；可用于规划空间验证，而非宣称已重现邻域。 |
| [GSE156035：近期起病者 PBMC](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE156035) · [巴西原始研究](https://pubmed.ncbi.nlm.nih.gov/35058920/) | 20 位距诊断 ≤6 个月且至少一种胰岛抗体阳性的 T1D 患者，与 20 位抗体阴性健康对照；按年龄、性别、BMI 匹配。该设计不是供体胰岛者的配对血，也没有证明能预测无症状者发病。 | 实读 [归一化表达强度](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE156nnn/GSE156035/suppl/GSE156035_Normalized_signal_intensities.txt.gz)：60,901 个唯一探针标识×40 列，数值含小数，不能当原始 RNA counts。GEO 同列 RAW 压缩包；本次不重做芯片归一化。 |

**可直接避免一次错误合并：** GSE156035 表头对照列与 GEO 标题一致，但 **全部 20 个患者列**把 diabetes 拼成了 diabetis。按经核实的那一个拼写差异规范化，再核「组别＋末尾编号」唯一、40/40 栏对应；保留原串以便审计，不模糊匹配，也不按裸数字混合 1C 与 1D。GSE273597 则先合并同供体的技术库，再比较每种细胞的表达；临床时序需从纵向人群另找，不能在捐献者之间连出个人病程线。[PBMC 元数据](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE156nnn/GSE156035/matrix/) · [nPOD 元数据](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE273nnn/GSE273597/matrix/)

## 当前研究空白：哪些结论需要换设计才能验证？

1. **β 细胞免疫程序是稀少细胞取样偏差、疾病结果，还是早期改变？** 胰岛分离 scRNA 与全胰 snRNA 的组织构成不同。分开检验每人细胞比例、固定细胞类型内表达及病程层级，预设最低细胞覆盖；比较新发 T1D、抗体阳性无糖尿病与对照，而非用细胞自身作独立重复。再在排除 HPAP/nPOD 供体重叠的独立人群复核。[胰岛](https://pubmed.ncbi.nlm.nih.gov/35228745/) · [全胰](https://pubmed.ncbi.nlm.nih.gov/40929272/)
2. **推断的胰岛免疫邻域是否在组织上真实共现？** 获准后需检查面板覆盖、取片部位、胰岛面积、免疫细胞密度和分割质量；以供体汇总、盲法核对相邻切片染色。六位空间供体只是同队列交叉模态；需要新的组织库和功能验证才谈受体激活，更不能直接推到人体免疫治疗反应。[CosMx 资料](https://doi.org/10.5281/zenodo.14870961)
3. **血液信号能否在抗体与代谢检测之外预测进展？** GSE156035 病例已经发病，血细胞组成、感染、治疗、血糖状态都可能影响表达。应在未发病的独立抗体阳性队列预设时间起点、抗体谱和代谢基线，分病例追踪发生 3 期 T1D 的时间，评价新增指标的外部校准；不要用治疗后的病例对照差异倒推筛查效能。[PBMC 研究](https://pubmed.ncbi.nlm.nih.gov/35058920/) · [TEDDY 随访](https://pmc.ncbi.nlm.nih.gov/articles/PMC7440899/)

本次核对：2026-12-28，检索 GEO、HCA、PubMed、Zenodo 并读取样本表及 PBMC 芯片文件。仅报告公开元数据与取到的资料层级；未下载受控的人体资料，也未复现差异表达、空间通讯或临床疗效。
