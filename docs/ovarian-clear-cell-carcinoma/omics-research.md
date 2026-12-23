# 卵巢透明细胞癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-23。限卵巢原发上皮性透明细胞癌；不合并子宫内膜透明细胞癌、肾透明细胞癌卵巢转移、卵巢高级别浆液性癌或良性内异症。 不替代面诊、诊断或处方。

## 可用数据集｜按真实组织型和测量层级选队列

| 数据源及技术 | 人、样本和对照 | 可获得的文件、本轮核对与边界 |
|---|---|---|
| [10 例单核 RNA 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224334)；[单核样本文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE224nnn/GSE224334/suppl/filelist.txt)；[Mori 原文、图 1 与补充材料](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149410/) | 人体冷冻 OCCC；10 例，OCCR1–5 与 OCCS1–5 各 5，按研究定义比较化疗耐受与敏感；没有正常卵巢对照 | GEO 列出 10 套 barcode/features/MTX，约 613 MiB 打包；RAW.tar 是已处理表达文件而非 FASTQ。已核文件名，未对 10 例重新做核质控。 |
| [两例 Visium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224335)；[Visium 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE224nnn/GSE224335/suppl/filelist.txt) | 同一研究选 OCCR2 与 OCCS3 两例做 Visium；1 耐受、1 敏感，不是新增 2 人或外部验证 | 清单有 MTX、条形码、基因、组织坐标、缩放因子、高分辨图。已读两份矩阵头、完整条形码及坐标，下面给出核对结果；未据此重算细胞互作或疗效。|
| [体外共培养与单培养](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224333)；[Mori：核转录组、空间与模型研究](https://pubmed.ncbi.nlm.nih.gov/38670097/) | OCCC 球体与 CAF 的体外共培养和两类单培养，3 个样本记录；实验条件≠3 位治疗患者 | GEO 有不同条件的三套处理后矩阵。适合核对细胞状态，不是患者生存或独立临床疗效验证。 |
| [日本 JGOG3025-TR1 转录组](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE307292)；[JGOG readcount 与 TPM 下载目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE307nnn/GSE307292/suppl/)；[JGOG3025-TR1/A1：转录组与病理图像](https://link.springer.com/article/10.1007/s00262-026-04324-z) | 中央病理确认为 OCCC 的 189 例人肿瘤做 bulk RNA；论文另有 38 例京都队列。病理图像分支 102 例与主体重叠，其中 98 例组织量足够 | GEO 公开 readcount 和 TPM。实读 readcount 表头为 1 个基因符号列＋189 个样本列；不把 TPM 当原始计数。不能假设另 38 人、图像、完整结局或 DNA 均已包含在这个文件中。 |
| [卵巢与子宫透明细胞癌 FFPE 转录组](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160692)；[FFPE 表达文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE160nnn/GSE160692/suppl/) | 11 位卵巢、5 位子宫透明细胞癌；不同原发部位，不是 16 位 OCCC 或正常对照 | FFPE bulk RNA，核实系列矩阵的 11 个 OVA 标题、5 个 UTE 标题与补充 TSV.GZ 清单；未实测全部表达。|
| [四类上皮性卵巢癌微阵列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6008) | 99 个卵巢肿瘤标本中 8 个透明细胞癌，另有 4 个正常卵巢标本；一标本一张 HG-U133A 芯片 | GEO 包中有原始 CEL 文件；适合跨组织型探索，不应用不同平台数据随机拆分声称临床验证。|

## 单核空间证据：耐药区域是怎样被定位的

Mori 等在 5 例耐受、5 例敏感肿瘤中观察到 HIF 活性较高的肿瘤细胞群；在部分组织区域，它们与肌成纤维样 CAF 相邻。Visium 的一个点常含多种细胞，不能凭共表达认定分子直接结合。作者另用免疫染色、培养和异种移植验证部分机制，发现 PDGF–受体反馈可能参与；ripretinib 与卡铂的实验结果不证明患者联用有益。**可重复的第一步**：GSM7019835（OCCR2）的 MTX 头为 36,601 个特征 × 1,514 个点，GSM7019836（OCCS3）为 36,601 × 898。两张切片各有 4,992 个阵列坐标位置；按 in_tissue=1 过滤后，分别与对应矩阵条形码完整匹配 1,514/1,514 和 898/898。这里验证的是坐标和表达支持范围，而不是组织图配准精度、细胞数或患者独立验证。[Mori 原文、图 1 与补充材料](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149410/)；[两例 Visium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224335)；[Visium 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE224nnn/GSE224335/suppl/filelist.txt)。

## 同一张切片在三篇论文中只算一次

2024 年上海研究的主体为 13 位 OCCC 患者、140,683 个细胞转录谱，并分析 TCR，另有 31 份 FFPE 标本用于免疫染色。其空间资料 dataset 4 来自 GSE224335；不能把空间结果与 Mori 的两例相加为四例独立验证。作者比较未治疗病例 ARID1A 突变/野生型的部分图只各 2 例，要在供体层而非细胞层判断不确定性。2026 年 Le 等以**一位**患者配对的卵巢原发和膀胱转移组织做 GeoMx/Xenium，又复用 GSE224335；其他比较数据含 HGSC（如 GSE211956），不可当作独立 OCCC 患者队列。细胞类型标签、区域平均表达和同一组织空间坐标来自不同测量层，合并前需保留平台与病人映射。[中国 OCCC 免疫与治疗暴露单细胞研究，Methods 及补表 1](https://jitc.bmj.com/content/12/11/e010069)；[Le 等：原发灶与膀胱转移灶的单患者空间个案](https://link.springer.com/article/10.1186/s13048-026-02048-3)；[两例 Visium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224335)；[对照：非 OCCC 的高级别浆液性癌空间数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE211956)。

## 当前研究空白｜优先验证什么

1. **能否用治疗前图像预测铂类反应？** 先固定 HIF/CAF 区域定义和病理区域，再在未参与发现的 OCCC 患者队列、按初诊/复发、分期、既往治疗与取材部位分层，区分疗效与肿瘤含量。GSE224335 只有两位；把点或切片随机分拆会让同一患者同时出现于训练和验证。需要与病理分期和残余病灶模型比较增量价值。[Mori 原文、图 1 与补充材料](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149410/)；[Le 等：原发灶与膀胱转移灶的单患者空间个案](https://link.springer.com/article/10.1186/s13048-026-02048-3)。
2. **免疫热型究竟是独立危险因素，还是晚期病例较多？** JGOG 转录组免疫型和总生存的粗 HR 为 2.54（95% CI 1.42–4.54），多变量调整后为 1.32（0.68–2.58）。为回答临床增益，需在患者级外部队列锁定分型、控制 FIGO 与治疗，报告校准和不确定性，而不是在已有切片中重新调阈值。并未证明免疫型能够预测免疫治疗获益。[JGOG3025-TR1/A1：转录组与病理图像](https://link.springer.com/article/10.1007/s00262-026-04324-z)。
3. **突变与药物反应能否转化为长期获益？** CYH33-G201 只纳入选定突变和治疗线次，不能证明相对其他治疗延长生存，也不能证明所有 PIK3CA 变异都具相同预测价值。下一步需有对照、预设突变亚组、按患者记录耐药与毒性、生活质量及生存；MOCCA 的阴性随机比较和 INOVA 的单臂信号不能拼成头对头结论。[CYH33-G201 登记 NCT05043922](https://clinicaltrials.gov/study/NCT05043922)；[中日 CYH33-G201 单臂 II 期](https://pubmed.ncbi.nlm.nih.gov/43008753/)；[MOCCA 随机 II 期](https://pubmed.ncbi.nlm.nih.gov/40705396/)；[中国 INOVA 单臂 II 期](https://pubmed.ncbi.nlm.nih.gov/39276785/)。
4. **哪些早期患者可安全省略辅助治疗？** 需完整手术分期、明确 IC1 与 IC2/IC3，并记录术前/术中破裂、阳性细胞学、残余病灶与复发部位。中国团队基于美国 SEER 的回顾性分析含 2,450 位 I 期 OCCC，未见化疗组与未化疗组的 5 年总生存显著差异；选择偏倚、分期质量和治疗资料不全，不能证明略去化疗等效，更不能视为中国本土随机证据。[中山团队：SEER I 期少见组织型比较，非随机](https://www.zgsyz.com/zgsyfck/CN/10.19538/j.fk2025030119)；[泛亚洲 ESMO 指南：分期与辅助治疗，图 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC12180976/)。

## 证据核查范围（2026-12-23）

核查中文“卵巢透明细胞癌/透明细胞腺癌”和英文 OCCC／clear cell ovarian carcinoma，交叉核验中国专病指南、FIGO/CAP、泛亚洲 ESMO、ASCO、PubMed、研究登记、PMDA/FDA 以及 GEO 的原始记录和公开补充文件。重点核 JGOG3017、MOCCA、CYH33-G201 的分母与辖区，检索更正/撤稿记录；未做穷尽性系统评价。数据均为公开来源的说明，未转存患者材料；本轮未确认中国瑞索利塞同适应证说明书、跨研究统一的治疗前后个体映射，均不作阳性结论。[中国 OCCC 专病指南（2024 年，原刊 DOI 10.19538/j.fk2024120113）](https://opaj.napstic.cn/periodicalArticle/0120250101679413)；[泛亚洲 ESMO 指南：分期与辅助治疗，图 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC12180976/)；[CYH33-G201 登记 NCT05043922](https://clinicaltrials.gov/study/NCT05043922)；[日本 PMDA：risovalisib 说明书与审评](https://www.pmda.go.jp/PmdaSearch/rdDetail/iyaku/4291100F1028_1?user=1)；[10 例单核 RNA 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224334)。

## 可追溯来源

- [1996 年 III 期组织型比较](https://pubmed.ncbi.nlm.nih.gov/8774649/)
- [HNF-1β 原始表达与组织验证](https://pubmed.ncbi.nlm.nih.gov/14633622/)
- [PIK3CA 人体肿瘤及细胞系研究](https://pubmed.ncbi.nlm.nih.gov/19349352/)
- [ARID1A 与相邻内异病灶](https://pubmed.ncbi.nlm.nih.gov/20942669/)
- [13 项病例对照研究合并分析](https://pubmed.ncbi.nlm.nih.gov/22361336/)
- [FIGO 分期修订原文](https://pubmed.ncbi.nlm.nih.gov/24219974/)
- [Napsin A 鉴别诊断研究](https://pubmed.ncbi.nlm.nih.gov/25389337/)
- [临床局限但分期后发现淋巴结转移](https://pubmed.ncbi.nlm.nih.gov/26509849/)
- [JGOG3017 随机 III 期](https://pubmed.ncbi.nlm.nih.gov/27400948/)
- [随机比较仅以 CA125 升高提前治疗](https://pubmed.ncbi.nlm.nih.gov/20888993/)
- [ASCO：上皮性卵巢癌遗传与肿瘤检测](https://pubmed.ncbi.nlm.nih.gov/31986064/)
- [日本 JGOG3025 靶向测序](https://pubmed.ncbi.nlm.nih.gov/36747324/)
- [Mori：核转录组、空间与模型研究](https://pubmed.ncbi.nlm.nih.gov/38670097/)
- [中国 INOVA 单臂 II 期](https://pubmed.ncbi.nlm.nih.gov/39276785/)
- [MOCCA 随机 II 期](https://pubmed.ncbi.nlm.nih.gov/40705396/)
- [中日 CYH33-G201 单臂 II 期](https://pubmed.ncbi.nlm.nih.gov/43008753/)
- [KEYNOTE-B96 随机 III 期](https://pubmed.ncbi.nlm.nih.gov/41974150/)
- [10 例单核 RNA 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224334)
- [两例 Visium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224335)
- [体外共培养与单培养](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE224333)
- [日本 JGOG3025-TR1 转录组](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE307292)
- [卵巢与子宫透明细胞癌 FFPE 转录组](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160692)
- [四类上皮性卵巢癌微阵列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6008)
- [对照：非 OCCC 的高级别浆液性癌空间数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE211956)
- [单核样本文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE224nnn/GSE224334/suppl/filelist.txt)
- [Visium 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE224nnn/GSE224335/suppl/filelist.txt)
- [JGOG readcount 与 TPM 下载目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE307nnn/GSE307292/suppl/)
- [FFPE 表达文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE160nnn/GSE160692/suppl/)
- [中国 OCCC 专病指南（2024 年，原刊 DOI 10.19538/j.fk2024120113）](https://opaj.napstic.cn/periodicalArticle/0120250101679413)
- [中国 OCCC 专家共识（2022 年，历史版本）](https://www.zgsyz.com/zgsyfck/CN/10.19538/j.fk2022050110)
- [泛亚洲 ESMO 指南：分期与辅助治疗，图 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC12180976/)
- [CAP 卵巢、输卵管和腹膜肿瘤病理报告协议 v1.4.0.0](https://www.cap.org/wp-content/uploads/protocols/Ovary_FT_Perit_1.4.0.0.REL_CAPCP_R.pdf)
- [美国 USPSTF：一般风险、无症状人群筛查](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/ovarian-cancer-screening)
- [ASCO：晚期初诊上皮性卵巢癌术前评估](https://pubmed.ncbi.nlm.nih.gov/39841949/)
- [美国 FDA：2026-02-10 的联合治疗适应证](https://www.fda.gov/drugs/cancer-approvals/fda-approves-pembrolizumab-paclitaxel-platinum-resistant-epithelial-ovarian-fallopian-tube-or)
- [日本 PMDA：risovalisib 说明书与审评](https://www.pmda.go.jp/PmdaSearch/rdDetail/iyaku/4291100F1028_1?user=1)
- [CYH33-G201 登记 NCT05043922](https://clinicaltrials.gov/study/NCT05043922)
- [中国 OCCC 免疫与治疗暴露单细胞研究，Methods 及补表 1](https://jitc.bmj.com/content/12/11/e010069)
- [JGOG3025-TR1/A1：转录组与病理图像](https://link.springer.com/article/10.1007/s00262-026-04324-z)
- [Le 等：原发灶与膀胱转移灶的单患者空间个案](https://link.springer.com/article/10.1186/s13048-026-02048-3)
- [中山团队：SEER I 期少见组织型比较，非随机](https://www.zgsyz.com/zgsyfck/CN/10.19538/j.fk2025030119)
- [JGOG3017 的 166 例进展后再分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC7593225/)
- [Mori 原文、图 1 与补充材料](https://pmc.ncbi.nlm.nih.gov/articles/PMC11149410/)
