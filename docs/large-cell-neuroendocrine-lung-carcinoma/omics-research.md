# 肺大细胞神经内分泌癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-22。原发性肺大细胞神经内分泌癌（LCNEC）。结合型、既往腺癌治疗后转化者分层叙述；不将肺类癌、小细胞肺癌或肺外原发 NEC 合并计数。核查日期：2026-12-22。 不替代面诊、诊断或处方。

## 不同组学的分母：一组标本可以有多篇论文和多个平台

George 团队纳入 75 人，60 例做基因组、69 例做转录组，同一病例可出现在两个分母中。19 例含混合组织学成分，分子分析取其 LCNEC 区。作者明确 42 个肿瘤曾出现在早期研究中，其中 25 个与 Rousseaux 等来源相关；将该论文与 Rousseaux 的 GSE30219 当作独立训练集和验证集会有样本泄漏风险，须查原文补表 1 逐例映射。两类富集模式并不涵盖全部病例，也非诊断阈值。[原文、补表和数据声明](https://www.nature.com/articles/s41467-018-03099-x)；[GSE30219](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE30219)。

## 可用数据集｜按标本和访问层级选入口

|入口|分母、技术与对照|能做什么；不能做什么|
|---|---|---|
|[GSE30219](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE30219)|人肺癌混合队列，Affymetrix GPL570；官方 293 份肿瘤、14 份非肿瘤。本轮查询 307 个 GSM 标题，56 个含 Large Cell Neuroendocrine。|GEO 有平台和样本级表达；按标题再回查病理与病例编号，不能把 307 当作 LCNEC 人数。基因芯片不是 RNA-seq 原始整数，14 份非肿瘤不自动等于 14 个有配对癌的对照。未下载全队列。|
|[GSE1037](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE1037) / [原始研究](https://pubmed.ncbi.nlm.nih.gov/15016488/)|人肺高级别与其他神经内分泌肿瘤的早期 cDNA 芯片；论文分析 38 份手术标本和 11 株 SCLC 细胞系，非全为 LCNEC 或独立患者。|可追踪历史表达簇与病理边界。先分开标本、参考组织和细胞系，核探针映射；不把细胞系重复算供体。|
|[DBKERO 多层组学](https://kero.hgc.jp/open/LCNEC_whole_genome/) / [研究图 4 与补表 S3](https://www.nature.com/articles/s41467-026-78485-x)|人肺 27 例 LCNEC＋7 例 SCLC；定制 302 基因 Xenium，37 张切片，14,110,579 个分割细胞。|公开处理目录含 Xenium_v1、Xenium_5k、STOmics、Visium、snRNA-seq、甲基化；不是 34 例每人都测了全部模态。通过补表配准病例、切面与面板；JGA 受控原始数据与公开处理包分别对待，不转存。|
|[34 人配对代谢/脂质组](https://pubmed.ncbi.nlm.nih.gov/41950604/)|LCNEC 患者的肿瘤和邻近非肿瘤肺组织；组织水平质谱。|评估患者内代谢物差异，暴露用可替宁相互印证。不是健康志愿者、血检筛查或单细胞定位。已核论文；本轮未核可直接下载的原始质谱清单。|

## 可复核的空间数据起点：一个压缩包里装了什么

实测 [DBKERO Visium 目录](https://kero.hgc.jp/open/LCNEC_whole_genome/Visium/) 中的 tkbhgnec10.zip（12,224,858 字节）。ZIP 内有矩阵、条码、特征、坐标 CSV、缩放参数和两张组织图；Matrix Market 标头为 36,601 特征 × 813 条码，2,177,295 个稀疏条目，条码表 813 行、坐标文件 4,992 行。表达与位置以 barcode 求交，不按行号硬拼；坐标行数不等于有表达的 spot，更不等于细胞数。此检查仅验证文件结构，不推断这个样本的具体病理亚型或新的差异表达。[Xenium 文件目录](https://kero.hgc.jp/open/LCNEC_whole_genome/Xenium_v1/)的 tkbhgnec25 和 tkbhgnec25-2 等不同档名也不能当成不同患者。[作者分析代码](https://github.com/asuzuki-asuzuki/LCNEC-WGS-Spatial_2026)。

## 当前研究空白｜三个可检验问题

**分型真的能选用化疗吗？** 回顾性 RB1 亚组比较受选药偏倚影响，部分病例缺 NGS 或蛋白。多中心前瞻性入组应做中央病理复核、分别记录纯型/结合型/转化型、统一 RB1 检测，再预设“方案×亚型”的交互检验；不能用一个亚组显著、另一个不显著代替交互检验。[荷兰关联研究](https://pubmed.ncbi.nlm.nih.gov/29066508/)；[137 人分层研究](https://pubmed.ncbi.nlm.nih.gov/42341877/)。

**空间上的混合谱系是过渡还是取材效应？** 用 302 基因 Xenium 的细胞分割结果和同病例正交组织染色核对共表达，先排除边界错配、邻近细胞与面板覆盖差异；把病例作为统计单位，再用来自新医院的患者验证。单次切片不能证明演化方向，配对治疗前后标本可回答不同的问题。[2026 年空间研究](https://www.nature.com/articles/s41467-026-78485-x)。

**血中指标能做筛查吗？** 34 人配对组织差异只说明组织代谢不同。若要检验血液标志物，应另建带良性肺结节、SCLC 和其他 NSCLC 对照的诊断队列，盲法固定阈值，并检验吸烟暴露、分期和采样时点影响。组织代谢变化和治疗靶点之间还缺功能与前瞻性临床验证。[代谢/脂质组原文](https://pubmed.ncbi.nlm.nih.gov/41950604/)。

## 本轮检索范围与证据边界（2026-12-22）

以“肺大细胞神经内分泌癌 / 肺神经内分泌癌 / pulmonary large-cell neuroendocrine carcinoma / LCNEC”核对中国共识与指南、IASLC、原始试验及登记、PubMed、GEO、作者数据仓与 FDA 标签。本轮检查索引与文章版本，未完成所有历史来源的系统撤稿审计；没有观察到疗效差异不等于等效。除明示的 Visium 包与 GEO 元数据外，未下载全套原始或受控数据；区域审批以具体标签为准，不构成个体诊疗意见。

## 可追溯来源

- [提出 LCNEC 的病理概念 · PMID 1709558](https://pubmed.ncbi.nlm.nih.gov/1709558/)
- [200 例检验形态与预后分界 · PMID 9706973](https://pubmed.ncbi.nlm.nih.gov/9706973/)
- [多中心切除队列复核 · PMID 16382115](https://pubmed.ncbi.nlm.nih.gov/16382115/)
- [表达谱跨越既有形态标签 · PMID 15016488](https://pubmed.ncbi.nlm.nih.gov/15016488/)
- [GFPC 0302：进展期 EP · PMID 23406729](https://pubmed.ncbi.nlm.nih.gov/23406729/)
- [日本多中心伊立替康研究 · PMID 23774385](https://pubmed.ncbi.nlm.nih.gov/23774385/)
- [RB1 与不同方案的关联（在线） · PMID 29066508](https://pubmed.ncbi.nlm.nih.gov/29066508/)
- [45 对肿瘤-正常组织测序 · PMID 26960398](https://pubmed.ncbi.nlm.nih.gov/26960398/)
- [75 例整合遗传和转录信息 · PMID 29535388](https://pubmed.ncbi.nlm.nih.gov/29535388/)
- [在 LCNEC 与非典型类癌之间比较 · PMID 31085341](https://pubmed.ncbi.nlm.nih.gov/31085341/)
- [术后 JCOG 随机试验首报 · PMID 33136471](https://pubmed.ncbi.nlm.nih.gov/33136471/)
- [同一术后试验长期随访 · PMID 42000139](https://pubmed.ncbi.nlm.nih.gov/42000139/)
- [结合型与同发两癌实测 · PMID 34674268](https://pubmed.ncbi.nlm.nih.gov/34674268/)
- [英国胸部肿瘤及病理学组共识 · PMID 34489586](https://pubmed.ncbi.nlm.nih.gov/34489586/)
- [中国肺与胸腺 NEN 共识 · PMID 34695888](https://pubmed.ncbi.nlm.nih.gov/34695888/)
- [空间分辨的多层组学图谱 · PMID 43058127](https://pubmed.ncbi.nlm.nih.gov/43058127/)
- [34 人配对组织代谢与脂质图谱 · PMID 41950604](https://pubmed.ncbi.nlm.nih.gov/41950604/)
- [一线免疫联合的前瞻性信号 · PMID 42334618](https://pubmed.ncbi.nlm.nih.gov/42334618/)
- [590 人分子与临床对读 · PMID 40830141](https://pubmed.ncbi.nlm.nih.gov/40830141/)
- [转化型和原发型的真实世界研究 · PMID 42341877](https://pubmed.ncbi.nlm.nih.gov/42341877/)
- [提出 NET G3 的边界证据 · PMID 42790640](https://pubmed.ncbi.nlm.nih.gov/42790640/)
- [IASLC 肺神经内分泌肿瘤分类更新 · PMID 42251892](https://pubmed.ncbi.nlm.nih.gov/42251892/)
- [DLL3 蛋白与谱系 · PMID 31678831](https://pubmed.ncbi.nlm.nih.gov/31678831/)
- [DBKERO：多模态项目目录](https://kero.hgc.jp/open/LCNEC_whole_genome/)
- [GEO：GSE30219](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE30219)
- [GEO：GSE1037](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE1037)
- [中国抗癌协会神经内分泌肿瘤诊治指南（2025）](https://www.china-oncology.com/zh/article/doi/10.19401/j.cnki.1007-3639.2025.01.010/)
- [美国 FDA：IMDELLTRA 2026 标签](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761344s002lbl.pdf)
- [George 等：基因组与转录组原文](https://www.nature.com/articles/s41467-018-03099-x)
- [肺 LCNEC 多层与空间组学原文](https://www.nature.com/articles/s41467-026-78485-x)
- [LANCE：NCT06049966](https://clinicaltrials.gov/study/NCT06049966)
- [LCNEC-WGS-Spatial_2026 作者代码](https://github.com/asuzuki-asuzuki/LCNEC-WGS-Spatial_2026)
- [Xenium v1 文件目录](https://kero.hgc.jp/open/LCNEC_whole_genome/Xenium_v1/)
- [Visium 文件目录](https://kero.hgc.jp/open/LCNEC_whole_genome/Visium/)
