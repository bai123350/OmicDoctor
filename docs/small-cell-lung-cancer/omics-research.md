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

## 可用数据集

同样标成“小细胞肺癌”的数据，可能是**原发肿瘤、癌旁肺，或肺腺癌在治疗后转化的病灶**。以下按临床问题选数据；治疗后的转化型不能代替未经治疗的原发型。

| 数据与用途 | 患者与样本口径 | 文件与起步分析 |
| --- | --- | --- |
| [GSE60052](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE60052)：原发 SCLC 的混合组织 RNA-seq；[原始研究](https://pubmed.ncbi.nlm.nih.gov/27093186/) | GEO 为 79 名患者的肿瘤及 7 份正常肺组织，86 个 GSM。论文总体 99 名患者含外显子等不同测量；不能说 GEO 中有 99 个肿瘤表达谱，也不假定 7 份全部配对。 | 已检查公开 TSV 的文件头，列为样本、行为基因，数值是已标准化并取 log2 的表达，不是原始整数计数；需原始读段走 [SRA SRP045225](https://www.ncbi.nlm.nih.gov/sra?term=SRP045225)。可检验 SRSF1 的表达与队列结局的关联，但不能据此判定对某药是否敏感。 |
| [GSE149507](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE149507)：肿瘤对同人癌旁肺；[原始研究](https://pubmed.ncbi.nlm.nih.gov/33750914/) | 手术取得 18 对标本，36 条 GSM；Affymetrix 芯片。癌旁肺不是健康人群筛查对照；手术样本并不代表广泛期治疗人群。 | 补充文件有处理后 CSV；已读表头，含 EntrezID、Symbol 和 SCLC_01_ca/SCLC_01_n 等配对列。按患者配对估计效应；芯片以指定 Entrez CDF 汇总，不能将强度当 RNA-seq 计数，也不能从 bulk 免疫基因信号单独判定来源是肿瘤还是白细胞。 |
| [GSE319155](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE319155)：原发型与转化型的单细胞对照；[原始研究](https://pubmed.ncbi.nlm.nih.gov/41781968/) | GEO 有 7 个 GSM：4 名初治 SCLC 与 3 名 EGFR 突变肺癌治疗后小细胞转化患者。论文全分析还整合 5 名 LUAD 患者，合计 73,195 个细胞；不能把 12 人都计成当次新入库的小细胞肺癌患者。 | 公开的 [GSM9512687](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9512687) 为转化型淋巴结标本，含 MTX、features、barcodes；实际 MTX 文件头为 20,615 个特征 × 4,091 个细胞条形码。原始读段入口为 [PRJNA1422218](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1422218)。一定保留病理来源、取材器官、治疗史和患者 ID；三名转化患者不能代表所有转化途径。 |

## 当前研究空白

1. **转化型的免疫环境，是组织部位、既往治疗还是谱系转化所致？** GSE319155 报告转化型中干扰素刺激基因表达较高的淋巴细胞富集，并有体外共培养支持；但不同人、不同部位的快照不等于一人从腺癌到小细胞癌的连续观察。需要同人治疗前腺癌与转化后标本，配同期治疗后未转化的 EGFR 突变病例，尽量匹配器官及采样方式；逐患者报告效应，用共享克隆变异核对谱系，再用原位技术定位。[原始研究](https://pubmed.ncbi.nlm.nih.gov/41781968/)
2. **影像里的 DLL3 与治疗靶点能否画等号？** [2026-12-21 配对 PET 探索研究](https://pubmed.ncbi.nlm.nih.gov/43223350/)给 25 名经活检证实的 SCLC 患者做 DLL3 示踪与 FDG PET/CT；17 人有组织免疫组化，DLL3 摄取与染色强度相关（ρ=0.92）。原 FDG 评为广泛期的 15 人中，2 人按新示踪结果重分类。它没有证明改分期会改善结局，更未证明该指标能挑出受益于 DLL3 药物的人。应在独立中心盲读，以病灶病理或预设随访作参考，按患者聚类；另设用药队列验证“摄取与该疗法获益”的不同问题。
3. **从 RNA 到蛋白，再到耐药，哪一步会失真？** 不能用 GSE60052 中 DLL3 等基因的 RNA 丰度代替膜蛋白或由此判定耐药。[原始机制研究](https://pubmed.ncbi.nlm.nih.gov/43072366/)用血浆染色质推断肿瘤表达并结合小鼠模型，提示 tarlatamab 治疗压力下可能见 NEUROD1 高、DLL3 降低或 T 细胞状态变化。下一步在治疗前及进展时配对同人取材，同时测亚型 RNA、肿瘤细胞膜蛋白和局部免疫状态，记录未能再次取样的人群。不同队列横向拼接只支持提出机制，不是原发癌病程追踪或停换药依据。

核对日期：2026-12-24。三项 GEO 系列均为公开记录，本次验证文件清单及部分文件头，未完整下载矩阵或重跑分析。三项数据原始论文及 12 月配对 PET 论文的 PubMed 关联记录未见勘误或撤稿标记。
