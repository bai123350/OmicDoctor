# 多组学：从克隆内的融合，到骨髓细胞之间的作用

[专题首页](README.md) · [临床路线](complete-guide.md) · [标志物与报告](biomarker-research.md) · [多组学](omics-research.md) · [数据与研究空白](datasets-and-gaps.md) · [发现时间线](paper-discovery-timeline.md)

**第一层：DNA 改变不等于表达分型。** 传统核型或 FISH 查大片段异常；RNA 可显露融合转录本并识别表达模式，DNA 对拷贝数及突变有补充价值。混合年龄的1,988例 B-ALL 研究展示了为何只说“PAX5 异常”不够，PAX5 P80R 和多种 PAX5 改变的类别不同。成年人的亚型谱不能按儿童比例填充。[PMID 30643249](https://pubmed.ncbi.nlm.nih.gov/30643249/)　[PMID 27870571](https://pubmed.ncbi.nlm.nih.gov/27870571/)

**第二层：从表观调控到可验证的机制。** 成人 E2993 样本中，遗传背景不同，异常甲基化对应的网络也不同。研究可用差异甲基化与表达同向或反向的候选关系提出机制，再利用结合或干预实验检验；它们不能互相替代。例：BCR::ABL1 阳性群中 IL2RA（CD25）低甲基化并高表达；KMT2A 重排材料中的 BCL6 研究提出功能候选，并非批准所有此类患者接受同一治疗。[PMID 23107779](https://pubmed.ncbi.nlm.nih.gov/23107779/)

**第三层：一份骨髓其实是很多细胞的混合。** bulk RNA 的变化可能是同一细胞改变状态，也可能只是某类细胞的数量改变。单细胞分选可把两者分开一些，却带来取样偏差。研究把病例标本的 B 和非 B 细胞按指定比例混合，帮助研究非肿瘤细胞；这也使全样本细胞比例不再是原始骨髓构成。显微空间邻近能提供位置，不直接证明细胞间传递了某条信号。[PMID 32470390](https://pubmed.ncbi.nlm.nih.gov/32470390/)　[PMID 39676870](https://pubmed.ncbi.nlm.nih.gov/39676870/)

**第四层：抗原表达随时间变化。** 靶向治疗后的单例中，治疗前后细胞显示相似的克隆拷贝数特征，同时表面抗原不同。探索机制时需把蛋白分选、剪接、表达、克隆亲缘和临床时间放到同一表，再考虑掉零、分选富集和治疗后幸存者偏差。不同患者之间比较并不能替代同人纵向比较；验证治疗失败预测则恰好需要许多独立患者。[PMID 33558546](https://pubmed.ncbi.nlm.nih.gov/33558546/)　[PMID 39602653](https://pubmed.ncbi.nlm.nih.gov/39602653/)

**第五层：临床试验也有样本选择。** E1910 注册筛查人群收录的基因组，并不都进入治疗比较；部分模态只在肿瘤含量、配对标本或亚型符合条件时测量。按多组学完全病例分析，会再次改变临床分母。分析报告应展示从登记、检测、可分析到随机人群的流向，且列出治疗前变量与诱导后 MRD 的顺序。[PMID 42832396](https://pubmed.ncbi.nlm.nih.gov/42832396/)　[PMID 39047240](https://pubmed.ncbi.nlm.nih.gov/39047240/)

## 可用数据集：先分清人、标本、文库、细胞

| 研究、样本与对照 | 归档实际提供什么 | 适合的问题与复用边界 |
|---|---|---|
| 成人 B-ALL E2993：215例患者做整合研究，健康骨髓前 B 细胞作为非病变参考。[PMID 23107779](https://pubmed.ncbi.nlm.nih.gov/23107779/) | [GSE34941](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE34941) 是 SuperSeries，含 [GSE34861](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE34861)（表达；GEO设计191份病例、3份正常，194 GSM）、[GSE34937](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE34937)（HELP 启动子甲基化：215份病例、12份正常前 B 标本）等子系列。查询到母记录428个样本条目，各平台计数不可相加当患者人数；未下载整套芯片数据。 | 联合表达和甲基化探索 CD25 网络；跨平台需做样本ID交集和病理亚型分层。实验细胞或 ChIP 不可与患者当同类重复。 |
| 哥伦比亚成人 B-ALL 骨髓10人：RT-qPCR、流式与批量 RNA 并不覆盖全部相同样本。[PMID 39676870](https://pubmed.ncbi.nlm.nih.gov/39676870/) | [GSE276392](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276392) 共6 GSM；论文选取 RNA 质量较高6份，ID1/ID3 高2、基础4。已解压[公开表达表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE276nnn/GSE276392/suppl/GSE276392_NathalyPoveda_RawCounts.txt.gz)，**28,250 个唯一 Feature × 6 样本列**；另有1列特征名。 | 10,855 行至少有一个非整数，虽文件名为 RawCounts，也不是可直接交给要求原始整数算法的观测计数。先追溯计量方式，不四舍五入造原始 reads。6例中抗原/免疫推断不是外部患者验证。 |
| 人 B-ALL 骨髓微环境，原文图1诊断7位病例、4位健康供体，共53,447个分析细胞；后续纵向标本/验证另计，年龄混合证据不当纯成人发现队列。[PMID 32470390](https://pubmed.ncbi.nlm.nih.gov/32470390/) | [GSE130116](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130116) 含24 GSM，病例 CD19+ 与 CD19−/CD45+ 分选后按1:5再混合；健康为 CD45+。[GSE153358](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE153358) 4 GSM，另列 RNA、抗体标签矩阵和元数据。两者属于同一论文、同一上级 [GSE134759](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE134759)。 | 适合比较细胞内状态，不能直接从测序中还原全髓 B 与非 B 比例。实验对照、纵向与额外人群应分别对照原文表；仅核归档，未声称全矩阵下载。 |
| B-ALL 接受抗 CD19 CAR-T，1位患者两个时点、四个分选来源；年龄不作为已确认成人纳入依据。[PMID 33558546](https://pubmed.ncbi.nlm.nih.gov/33558546/) | [GSE153697](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE153697) 2 GSM，5′单细胞及标签。已实际解压[细胞元数据](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE153nnn/GSE153697/suppl/GSE153697_filtered_metadata_matrix.tsv.gz)，2,919 个唯一 ID × 3 字段，6 个聚类；另提供原始／归一化表达矩阵。 | 元数据 hash.ID：T1 阴524/阳1,189，T2 阴764/阳442。论文 Results 对 T2 阳/阴写成764/442，与归档标签方向不一致。本稿不改原标签；回查 HTO 与补表后再分析，且阳／阴是分选门，不全是肿瘤。 |
| E1910 筛查时569位成人初诊 B-ALL；同一研究有多个分母。[PMID 42832396](https://pubmed.ncbi.nlm.nih.gov/42832396/)　[PMID 39047240](https://pubmed.ncbi.nlm.nih.gov/39047240/) | [EGA 研究 EGAS50000001588](https://ega-archive.org/studies/EGAS50000001588)：[RNA-seq EGAD50000002271](https://ega-archive.org/datasets/EGAD50000002271) 归档说明230份人标本；另有[外显子](https://ega-archive.org/datasets/EGAD50000002772)与[全基因组](https://ega-archive.org/datasets/EGAD50000002511)。需申请授权，只读公开元数据，不是公开下载包。 | 原文569人 RNA，404例配对 WES，108例 WGS（偏向分型不明）；预筛可含 Ph 阳性，临床结局子集331位 Ph 阴性。224位原随机分析中38位无转录组、2位重新判为诱导失败，不能把569人均标成随机接受双抗。 |

**可复核性。** 两份完整公开小文件以压缩字节计算 SHA-256，分别为 `ba1f8ebfb66527b5c18d57c6962842dc7b77731056e0e500b63a66227937926f`（395,596 B）和 `947da49c93fc3977c390bd0247ebd6081eb047d6a5ac250e29998d9fe3ef997b`（17,569 B）。本页只提供汇总，不转载个体级临床数据、受控数据或论文图；有下载入口不等于一般商用许可。公开矩阵、归档记录与受控个体测序数据分别标记。

## 当前研究空白：怎样设计下一步，而不是把关联包装成机制

1. **Ph 阴性前体 B-ALL：基因亚型能否预测双抗的额外获益？** 现有 E1910 小亚组数量和事件不足。应在独立、治疗组可比的成人队列预注册亚型与交互检验，统一巩固前 MRD、时间起点，并报告置信区间；同一试验的分子论文不能作外部验证。[PMID 42832396](https://pubmed.ncbi.nlm.nih.gov/42832396/)　[PMID 39047240](https://pubmed.ncbi.nlm.nih.gov/39047240/)
2. **ID1/ID3 信号来自肿瘤内状态，还是骨髓细胞比例改变？** 6份 bulk 中2:4分组对离群值极敏感。优先在新供体取得配对诊断样本的群体 RNA 和流式；若做单细胞，按患者内细胞类型聚合，独立医院留出验证。明确预设主要终点，避免把批量去卷积推算当作蛋白实测或细胞接触。[PMID 39676870](https://pubmed.ncbi.nlm.nih.gov/39676870/)　[PMID 32470390](https://pubmed.ncbi.nlm.nih.gov/32470390/)
3. **CD19 阴性群能否在治疗前预测复发？** 单例四个分选管不能估算预测值。先解决 T2 标签顺序冲突，再在多中心收集 CAR-T 前、应答及复发标本，用独立抗原检测及克隆标记确认恶性细胞。与 CD19 阳性复发及未复发者比较，以患者而不是条码为统计单位。[PMID 33558546](https://pubmed.ncbi.nlm.nih.gov/33558546/)　[PMID 39602653](https://pubmed.ncbi.nlm.nih.gov/39602653/)
4. **成人骨髓空间生态位是否提供独立信息？** 原研究有组织荧光与单细胞，却不等于每位患者都有配对空间转录组。本轮围绕这些成人处理档与 E1910 未确认能直接对齐成人全队列、治疗前后和结局的公开空间坐标。后续需要配对骨髓活检与抽吸、病理定位及空间空模型，区分细胞密度、邻近与功能因果。[PMID 32470390](https://pubmed.ncbi.nlm.nih.gov/32470390/)　[PMID 42832396](https://pubmed.ncbi.nlm.nih.gov/42832396/)
5. **Ph 阳性患者中哪些人可安全减少额外治疗？** D-ALBA 为单臂；ALL2820 随机的是联合治疗策略，不是移植。长期毒性、CNS复发、移植选择与交叉治疗需要更长随访、明确竞争风险终点及独立验证。不要从“试验中仅部分人移植”推出所有患者无需移植。[PMID 38127722](https://pubmed.ncbi.nlm.nih.gov/38127722/)　[PMID 42874102](https://pubmed.ncbi.nlm.nih.gov/42874102/)

检索范围：2026-12-30 核对中国成人指南、欧洲 ELN、FDA、NMPA 历史批准、PubMed／Europe PMC、GEO、EGA 与原试验注册。公开原始资料以研究页面和当前授权条件为准；本表是带分母的可复查起点，不主张已覆盖所有模态或所有人群。
