# 小细胞肺癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。成人原发肺小细胞癌；肺外小细胞癌、联合型及转化病例不套用同一试验证据。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

### 多组学：哪些发现值得读，如何避免伪重复
- **基因组/演化。** George 2015 [Nature](https://pubmed.ncbi.nlm.nih.gov/26168399/)对 110 个肿瘤做 WGS，发现 TP53/RB1 双等位基因异常普遍、NOTCH 家族等线索；不等于每个病例都具备每一特征。George 2024 [Nature](https://pubmed.ncbi.nlm.nih.gov/38480884/)是 65 人、160 肿瘤样本的多区域纵向测序；治疗前克隆相对一致，铂类后分支演化和祖先克隆再扩张，MYC 扩增并非总属于祖先克隆。肿瘤数量不是患者数；治疗前后选择性取样，不能由一处活检推断全身克隆。
- **亚型。** Gay 2021 [Cancer Cell](https://pubmed.ncbi.nlm.nih.gov/33482121/)从转录因子和免疫程序提出 A/N/P/I，临床试验亚型获益分析仍探索。没有各中心统一检测阈值，不用推断一个分型永久不变。[CASPIAN 的事后生物标志物分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC11137956/)是既有 RCT 的组织子集，不等于独立前瞻分层试验。2026 [临床 LS/ES 转录组](https://pubmed.ncbi.nlm.nih.gov/42967940/)用 361 患者（100 LS/261 ES）发现免疫与 MYC/OXPHOS 候选表达梯度；“拟分期”仍是研究分数，不取代 TNM，非随机双臂的队列差异也不能自动证明预测作用。
- **单细胞与原位。** Chan 2021 [原文](https://doi.org/10.1016/j.ccell.2021.09.008)和[作者数据/代码](https://github.com/dpeerlab/SCLC_atlas-HTAN)：21 个 SCLC 样本（19 人），155,098 单细胞转录组中 54,523 SCLC 细胞；作者结合成像发现跨亚型 PLCG2-high 亚群、促纤维化/免疫抑制髓系关联，非现成临床化验。2022 [组织单细胞研究](https://pubmed.ncbi.nlm.nih.gov/36195615/)来自 11 名手术局限期患者，以配对原发/邻近组织等研究肿瘤异质性，原始 scRNA/WGS 入口 [PRJCA006026](https://ngdc.cncb.ac.cn/bioproject/browse/PRJCA006026)，不能拿少数可手术病例替代广泛期。
- **蛋白和多区域整合。** Chan 的 MIBI/Vectra 蛋白成像可复核细胞定位，不能把 RNA 与蛋白同来源材料当作独立患者验证。2026 [联合型 SCLC 空间多组学](https://pubmed.ncbi.nlm.nih.gov/41966692/)使用 19 个未经治疗联合型肿瘤集成空间 WES、空间表达与 snRNA；混合成分的共享克隆证据与神经内分泌状态差异不等于所有原发或 EGFR 转化病例这一机制通用。同题预印本 PMID41684943 不再重复计数。
- **CosMx。** Zhang 2026 [Cell Reports Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC13130650/)用 1,000 基因面板，75 人 105 标本（31 无淋巴结转移原发 PT、42 伴转移原发 PT-LNM、32 淋巴结转移 LNMT）；约 60 万通过质控的细胞、384 FOV，原数据 [Zenodo 15104582](https://doi.org/10.5281/zenodo.15104582)。最近 10 个细胞定义邻域；PIHs-1 丰度在分组中相差大，作者报告关联生存，仍不是预测能否用免疫的临床检验。GSE303152 是作者外用 scRNA 而非该文原始 CosMx；不同组织背景、原发和配对淋巴结不能按细胞数当独立样本。
- **Xenium。** [Cancer Science 2026-10-11](https://doi.org/10.1111/cas.70555)的 Xenium Prime 5K 是 16 SCLC + 1 不典型类癌 + 1 正常肺切片/标本，共 947,230 细胞（图1），不是 48 个 Xenium 病人；48 人是研究收集的 SCLC 手术 FFPE 材料总体。作者见 MMP12+ 巨噬细胞富集在邻近缺氧坏死的存活肿瘤界面，用 RNA 原位和 CD68 蛋白染色支持定位；空间邻近和表达推断轨迹不是活体谱系追踪，不能直接作为治疗靶点。另有 [GSE343063](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE343063)六位可手术 LS-SCLC 患者 Xenium 5K（库报告逾 250 万细胞），仅数据集入口，未当作同篇或独立临床验证。复核时分别保留患者/组织/切片/FOV/细胞主键；同切片内距离，配对/患者单位比较；标记缺 panel 与真正零表达必须区分，异构数据对照时固定面板、单位、阈值。
