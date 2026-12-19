# 慢性阻塞性肺疾病（慢阻肺）｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人 COPD；区分肺功能确诊、加重风险与研究表型。 本页不替代诊断、处方或急诊评估。

**GWAS 定位遗传关联。** Sakornsakolpat 等纳入 35,735 例 COPD 和 222,076 名对照，共发现 82 个达到全基因组阈值的位点，其中 47 个既往与 COPD 或人群肺功能有关。位点不是致病基因名；遗传背景、病例定义或吸烟史与我国队列不同时，不能把结果直接当作本地个人风险评分。[Nature Genetics 原文](https://www.nature.com/articles/s41588-018-0342-2)。

**单细胞定位表达变化。** Adams 图谱分析 18 个 COPD 肺样本（24 个文库，69,456 个细胞）、28 个对照和 32 个特发性肺纤维化样本。其图 1A 中 19 是采集数，图 1B 和正文的 18 是分析数。Sauler 复用了这批非 IPF 单细胞数据，报道一群表达 HHIP 的 II 型肺泡上皮细胞（AT2），COPD 样本的该类细胞可见一些应激/代谢程序变化，包括 NUPR1 表达下降。其分选上皮 RNA（进展期 COPD 10 人与对照 16 人）、外部整块组织微阵列、原位及细胞实验提供不同层次的旁证，但两篇文章并非两批独立的单细胞发现队列。终末期或进展期组织取材得到的细胞状态不能直接外推早期，也不是临床确诊标志。[Adams 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7439502/)；[Sauler 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8789871/)；[GSE136831](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136831)；[GSE47460](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47460)。

**复用操作的关键不是细胞越多越好。** 建立供体—取材—文库对应表；同一供体多个文库先归组，不当独立病例。优先在 AT2 内按供体做汇总比较，检查吸烟史、疾病分期、部位和批次；外部验证区分独立供体表达、空间定位与组织蛋白。研究图谱中观察到的表达变化不等于已可在血液中检测或已证实可指导治疗。以上为复用建议，并非本项目已重跑数据。

## 可用数据集与访问状态

核对：2026-12-19。核对登记清单，未整包下载或重跑。

| 数据入口 | 供体与设计 | 访问和先做什么 |
| --- | --- | --- |
| [GSE136831](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136831) · [Sauler 原文](https://www.nature.com/articles/s41467-022-28062-9) | Adams 纳入分析的 18 份 COPD 肺样本对应 24 个文库；Sauler 复用该登记中 17 份进展期 COPD 肺与 15 份对照肺的单细胞数据 | 先核 4.1 MB 样本/细胞注释与 1.3 MB 条码，再考虑约 2 GB 稀疏矩阵。[GSE47460](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47460) 是另一个整块肺组织表达层，不是细胞类型独立验证。 |
| [GSE173896](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE173896) · [Watanabe 原文](https://pubmed.ncbi.nlm.nih.gov/36108172/) | 局限性肺癌肺叶切除人群：9 位 COPD、4 位无 COPD 的吸烟对照、3 位从不吸烟对照，论文 57,918 个细胞 | 先用 6.2 MB 注释表核供体、吸烟及样本；331.6 MB TAR 为处理文件，是否覆盖全 16 位未试读。切除标本不是一般健康人肺。 |
| [GSE270667](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270667) · [会议摘要](https://academic.oup.com/ajrccm/article/211/Supplement_1/A2529/8334321) | 3 位 GOLD I 级 COPD、3 位无 COPD 肺癌手术供体；每人肺组织加类器官，12 条 GSM 不是 12 人 | [GSM8349742](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8349742) 约 22 MB 组织 MTX 加 barcodes/features，可做单样本导入试跑；[GSM8349741](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8349741) 为同供体类器官，不能充当独立队列。本轮仅核到会议摘要，未确认该登记的完整期刊论文。 |

## 当前研究空白与可检验问题

**HHIP 相关 AT2 细胞状态是否可复现？** 预先固定基因程序，主比较 COPD 对无 COPD 吸烟者，另报从不吸烟者；按供体分别估计细胞比例与状态内表达。切除与移植肺组织需在组织区、病程、吸烟量和批次可解释时对照。类器官、文库和细胞不能冒充供体，横断面也不能证明状态先于肺功能下降；纵向关联和干预另需独立证据。
