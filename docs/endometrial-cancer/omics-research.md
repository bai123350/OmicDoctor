# 子宫内膜癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-14。成人子宫内膜上皮性肿瘤；子宫肉瘤、宫颈癌另列。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从 TCGA 到单细胞与空间的证据链

2013 年的 [TCGA 队列](https://pubmed.ncbi.nlm.nih.gov/23636398/) 以 373 例肿瘤的基因组、转录和蛋白等测量建立分子区分。总体样本量不等于每个组学都有同样数量；群体信号也不能定位表达来自哪种细胞。复查可从 [GDC TCGA-UCEC](https://portal.gdc.cancer.gov/projects/TCGA-UCEC) 按患者、样本和检测平台重建对应，不能把多次测量当独立患者。

## 人体单细胞及空间原始数据

| 年及来源 | 可作专题时间横轴节点 | 限制 |
|---|---|---|
| 2021 [Regner 原文 Table 1](https://doi.org/10.1016/j.molcel.2021.10.013) / [表格全文](https://unclineberger.org/peroulab/wp-content/uploads/sites/1008/2022/01/Gyneologic-single-cell-landscape-Regner-MOCELL-2021.pdf) / [GSE173682](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE173682) | 11 名、RNA/ATAC 22 GSM、两模态来自同一肿瘤而非同一细胞。作者总体 QC 75,523 scRNA / 74,621 scATAC。内膜原发类型 6 人：5 个原发部位内膜样（Table 1 患者 1–5，IA）；1 个子宫浆液性癌卵巢转移（患者 6）。 | 另有 4 个卵巢原发、1 个胃 GIST 卵巢转移，不能混成子宫内膜癌。peak-to-gene 推断不等于实验验证，也不是空间转录组；原始读段 dbGaP phs002340.v1.p1、处理结果 GEO。 |
| 2022 [Ren](https://doi.org/10.1038/s41467-022-33982-7) | 正常内膜、非典型增生及内膜样腺癌 15 份，构建分化与肿瘤生态的单细胞对照；LCN2⁺/SAA1/2⁺ 是候选细胞状态。 | 横断面组织分级不是同一患者纵向追踪；轨迹支持来源假说，不等于人类谱系证明或诊断标志物。 |
| 2022 [Barkley](https://doi.org/10.1038/s41588-022-01141-9) / [GSE203612](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203612) | UCEC1/2/3 三份 inDrop（GSM6177620–22）、仅 UCEC3 配对一张 Visium（GSM6177623）。可作为与 Chen 2024 分开的技术及空间组织参考。 | “15 癌种”是整合泛癌范围，不是内膜癌样本数。单张 UCEC 空间切片不能复现两例 PD-1 响应差异。 |
| 2024 [Chen 原研究](https://pubmed.ncbi.nlm.nih.gov/38649737/) / [GSE251923](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE251923) | 2 人：A 响应/B 不响应，各自 scRNA 与 ST，一共 4 GSM。可读免疫细胞状态和空间邻近例子。 | 治疗反应与个体完全重合，不能验证通用预测标志物。 |
| 2026 [CD101 复分析](https://doi.org/10.3389/fmed.2026.2021372) / [腹腔细胞学复分析](https://pubmed.ncbi.nlm.nih.gov/42871041/) | CD101 使用 GSE251923 两例的 scRNA，空间的是 GSE287278 的 3 张非恶性参考；腹腔细胞学研究再用 Regner ATAC/RNA 和 Barkley UCEC3 Visium。 | 分开列为再分析节点，标明借用同一批样本；前者不证明肿瘤内 CD101 空间分布，后者的一张 UCEC3 不等于独立空间验证。 |


### 从数据到可复现结论的边界
先保留组织学、分型、分期、治疗暴露和取样部位。病例才是人群比较的独立单位；同人两组织、同切片多个 spot 和同一数据二次分析都不可增加独立验证样本量。多模态对齐能提出调控候选、空间邻近能提出细胞协作假说；仍需独立患者、正交测量，以及特定临床问题的外部验证。当前公开空间样本不足以估计免疫治疗个体获益。

> 数据入口与研究空白核对：2026-12-18。

## 可用的数据集

| 数据入口 | 建议下载与用途 | 不能据此回答 |
| --- | --- | --- |
| [Regner：GSE173682](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE173682) 和 [原文 Table 1](https://doi.org/10.1016/j.molcel.2021.10.013) | 原发内膜样起步只取 GSM5276933–GSM5276937 的 RNA，5 名 IA 期原发内膜样病例。先试 [GSM5276933](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5276933) 的 44.3 MB MTX＋barcode＋feature，避免下载混合约 15.8 GB 包。保留这批样本内质控合格的主要细胞谱系，并查作者标签与 barcode 对照；原始读取按论文受控入口核对。 | 不把 22 个 RNA/ATAC 记录作 22 人；不混入卵巢原发、GIST 或取自卵巢转移部位的子宫浆液性癌样本。五例浅表早期病例不能代表全组织学、分期和分子亚型。 |
| [Feng：GSE278879](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE278879) | 内膜样 snRNA-seq，3 个高级别、2 个中级别、2 个低级别、4 个正常内膜样本记录；最小已核官方入口 [GSM8556537](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8556537) 列 44.6 MB 处理后矩阵包，另一高分级样本 [GSM8556536](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8556536) 为 139.2 MB；原始测序另见 PRJNA1169347。 | 每组 patient 编号重用，暂不宣称 11 名互不重复供体；先核配对键。适于跨级别／核与细胞差异的敏感性检查，不是浆液性或透明细胞外部验证。仅核对目录，未下载矩阵、验证标签或确认其正式论文。 |
| [Foley 等：GSE260683](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE260683) / [PRJNA1082692](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1082692) / [PNAS 2024，Fig. 1](https://pubmed.ncbi.nlm.nih.gov/39133838/) | 13 名原发子宫浆液性癌患者，作者报告 102,431 个细胞核；GEO 列 13 个肿瘤标本，841.9 MB 的 MTX/TSV 补充包为处理后数据。可先做小文件格式检查：[GSM8122333](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8122333) 列 3.5 MB 矩阵及 barcode、feature；核对表达单位、标签及患者键后，可作为浆液性组织学的单核参考候选。 | 配对癌旁比较是多重 IHC，而非本系列的癌旁单核测序；Fig. 4 的免疫细胞百分比以纳入分析的免疫细胞为分母，不能当全组织比例真值。勿直接与内膜样全细胞参考混合；目前仅核对原文与目录（GEO 网页本次直接访问遇验证），未下载、重跑或核实作者标签。 |
| [Fang Ren 等 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11306564/) / [HRA006322](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA006322) | 论文含 10 例内膜样、4 例浆液性、3 例透明细胞和 1 份非恶性背景样本；数据入口受控，与 2022 年 Ren 内膜样进展队列不同。 | 开放论文不等于开放计数。获得许可且核对组织学、取样与批次后，才能测试非内膜样参考。 |
| [GDC TCGA-UCEC](https://portal.gdc.cancer.gov/projects/TCGA-UCEC) / [STAR Counts 说明](https://docs.gdc.cancer.gov/Data/Bioinformatics_Pipelines/Expression_mRNA_Pipeline/) | Bulk 对照。锁定清单、病例－样本－分装映射、一个原发肿瘤分装／病例与基因 ID；表达单位按实际采用方法选择。 | Bulk 不提供逐病例真实细胞比例，不能作训练参考真值。García-Alonso 健康上皮程序评估不是细胞比例；其浆液性历史分母图注与方法不一致，复用前按 Supplementary Table 3 核对。 |

### Regner RNA 标注与矩阵：一位供体的可复现实测（2026-12-22 补录）

将 [GSM5276933 公开矩阵](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5276933) 与 [原文补充表 S2，EEC Cohort](https://ars.els-cdn.com/content/image/1-s2.0-S109727652100842X-mmc3.xlsx) 对照。矩阵 33,538 个特征 × 5,697 个条形码；用样本键加 `cell.barcode`，保留原始 GEM 的 `-1` 后缀，不把作者 Seurat 条形码尾部的 `_1` 误作 GEM 编号。作者标签 5,279/5,279 一对一匹配，418 个条形码只在矩阵。直接以全特征计算并非全部复现作者 QC；按 [作者脚本 `min.cells=3`](https://github.com/RegnerM2015/scENDO_scOVAR_2020/blob/a38d06686605d6971e0a09bb6819821787afcc9a/scRNA-seq%20Processing%20Scripts/Individual_Samples/Patient1_scRNA-seq.R#L70-L78)，在全部 5,697 个条形码上先筛至少在 3 个细胞检出的基因，保留 21,977 个基因，再核这 5,279 个匹配条目，其 `nCount_RNA` 和 `nFeature_RNA` 均与 S2 一致。

S2 的内膜样标签总计 32,234 条（5,279/7,277/4,974/7,413/7,291），仅第一位供体完成矩阵级核对。不能把作者聚类标签当独立真值，也不据此把所有上皮叫作恶性细胞；未对另外四份矩阵做匹配、未拟合 TCGA 反卷积。

### 浆液性癌参考的版本与适用性（2026-12-25 补录）
Foley 等的 Fig. 1 区分肿瘤上皮、纤维基质、髓系、纤毛上皮、淋巴系、内皮六个大类。构建参考时优先保留全部质控合格的大类，进一步分群时保留供体及样本键；未注释到的谱系不能直接视为组织中不存在。先用留出患者伪 bulk 检查同平台的比例估计，再按 TCGA-UCEC 组织学分层，比较全细胞与单核参考的估计差异；合并时必须防止组织学、研究批次与测序平台混淆。原论文有两次更正：[2025-01-16 补充经费致谢](https://pubmed.ncbi.nlm.nih.gov/39819085/)；[2025-11-24 补齐原缺失的补充图表](https://pubmed.ncbi.nlm.nih.gov/41284902/)，复用标签与方法应以更正后版本为准。

## 当前研究空白

- **完整谱系不等于完整组织学。** 对预先限定的原发内膜样分析，保留合格的上皮、免疫、基质、内皮等主要谱系；在挑基因和估计模型前拆开整名供体。按已知比例构建留出供体伪 bulk，改变肿瘤纯度和谱系组成，并对省略一个恶性状态作反事实测试。按谱系报告绝对误差和系统性偏差，不能仅看残差或相关性。跨组织学应用需匹配参考后另验。
- **细胞比例、RNA 贡献和状态评分不同。** 例如每恶性细胞 RNA 产量两倍时，60% 恶性细胞可贡献 75% RNA。另一个线性三特征例子：参考三列为单位向量，遗漏的恶性状态为 (0.5,0,0.5)，真值 60% 恶性、25% T、15% 成纤维，拟合恰好得到 30%/25%/45% 且残差为零。该例只证明可识别性问题，不是 TCGA 数据。按方法写清估计量；若有匹配标本，优先用独立病理/空间蛋白供体级检验。两例 GSE251923 或一张 UCEC3 不能验证人群级预测或细胞比例准确率。
