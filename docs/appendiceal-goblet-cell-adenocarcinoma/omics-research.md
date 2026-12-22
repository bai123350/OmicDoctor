# 阑尾杯状细胞腺癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-22。范围仅限阑尾原发杯状细胞腺癌（GCA，旧称 GCC）；不含典型阑尾 NET、低/高级别阑尾黏液性肿瘤、普通黏液性腺癌或所有腹膜假黏液瘤。 不替代面诊、诊断或处方。

## 可用数据集：样本、文件、访问与比较单位

| 来源 | 具体材料与分母 | 能做与不能做 |
|---|---|---|
| GSE244031 / PRJNA1021142 | 人，混合病理系列共 16 份标本，11 份腹膜转移、5 份正常对照；126,998 个细胞是全系列总数。仅 GSM7805190 与 GSM7805191 标为 GCA。 | GEO 提供 1.2 GB 的 MTX/TSV TAR（处理计数，不是 FASTQ），另列 21.8 GB 的整合 RDS、825.9 MB 的上皮 inferCNV 对象；SRA 是原始读段入口。正常阑尾与腹膜转移未证明患者匹配；两条 GCA 记录不能据此自动称两对配对样本。 |
| GSM7805191 小入口 | 该条记录明确经病理复核为 GCA 腹膜转移，列有条形码 17.7 KB、特征 325.6 KB、表达矩阵 42.9 MB。 | 可以先检查一份矩阵及细胞对应，再取整库；本轮核对官方文件清单，未下载矩阵或重分析。此单样本与 GSE244031 是同一来源。 |
| Gunes 等 2024 | 4 名腹膜转移患者：3 名阑尾腺癌（其中仅 1 名为低分化杯状细胞型）和 1 名结直肠癌；5′ 单细胞转录组；外部健康消化道材料来自 Gut Cell Atlas。 | 可核原文和附表；健康图谱不是患者配对，也不是新的肿瘤验证集。本次未核实该文肿瘤计数矩阵可直接下载。 |
| 25 例定向测序比较 | 人阑尾组织，11 例 GCC、7 例源自 GCC 的腺癌、7 例结直肠型阑尾腺癌；32 基因靶向面板。 | 论文报告与附表可用于核对分组和位点；非全外显子，不把未覆盖基因当野生型，未核实个体原始读段权限。 |

[GSE244031 系列及文件清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244031)；[GSM7805191 样本与矩阵清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7805191)；[Gunes 等，腹膜转移单细胞探索](https://doi.org/10.1016/j.esmogo.2024.100094)；[25 例分型比较与靶向测序](https://doi.org/10.1038/modpathol.2017.184)。

## 从表型到单细胞：先核分母，再解释“富集”

按病理复核、原发或转移部位以及标本编号建样本表；按样本统计上皮、基质和免疫细胞再作比较。整合表达用于展示不等于原始 UMI，inferCNV 是从表达推断拷贝数而非 DNA 实测，二者不可替换。健康阑尾与腹膜转移对照同时改变了解剖部位和恶性状态。单例 GCA 的成纤维细胞表达与黏液性阑尾样本不同可以产生候选假设，但不能证明 FAP 或 THY1 定义了全病种特异的成纤维细胞，更不能解释为药效。

[GSE244031 系列及文件清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244031)；[Gunes 等，腹膜转移单细胞探索](https://doi.org/10.1016/j.esmogo.2024.100094)。

## 当前研究空白：三个可检验的问题

① 杯状细胞型微环境与腹膜位置效应能否分离？以独立患者为单位，前瞻收集病理复核的原发 GCA、同患者腹膜转移和合适部位对照，做供体内比较及供体留出验证。现有 GSE244031 的 GCA 亚组太小，不能把数万细胞当数万次重复。② pT1/T2 阴性切缘人群谁可免追加切除？既有两组分期完整度不等，应比较按同一分级规则复核的队列，独立记录切缘、神经脉管侵犯、手术并发症和多年复发；未显著不证明等效。③ 能否更早发现腹膜复发且改善患者结局？以根治术为统一时间零点，前瞻比较标准影像随访与预先锁定的辅助检测策略，报告漏检、假阳性、可干预复发和患者负担，而不只报告检测相关性。

[GSE244031 系列及文件清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244031)；[Kowalsky 等，切除范围研究](https://pubmed.ncbi.nlm.nih.gov/34409541/)；[Teel 等，根治意图手术后 125 人](https://pubmed.ncbi.nlm.nih.gov/43044810/)。

## 本轮证据边界

2026-12-22 核查英文 goblet cell adenocarcinoma、goblet cell carcinoid、adenocarcinoma ex GCC 与中文阑尾杯状细胞腺癌，重点查病理协议、学会共识、PubMed、GEO、SRA 及公开登记入口。没有将 LAMN/PMP 图谱中的“杯状细胞表达特征”冒充 GCA 空间转录组；本次未核到可直接获取且有足够独立 GCA 患者的配对空间验证。NCDB 不同论文的收录年代重叠，不能把患者数相加或当独立临床确证。

[GSE244031 系列及文件清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244031)；[AlMasri 等，NCDB 辅助化疗](https://pubmed.ncbi.nlm.nih.gov/33231767/)；[Kowalsky 等，切除范围研究](https://pubmed.ncbi.nlm.nih.gov/34409541/)。

## 可追溯来源

- [Subbuswamy 等，1974 年原始病理文献](https://pubmed.ncbi.nlm.nih.gov/4852178/)
- [Tang 等，63 例病理与转归](https://pubmed.ncbi.nlm.nih.gov/18685490/)
- [丹麦 83 例](https://pubmed.ncbi.nlm.nih.gov/25671432/)
- [加拿大临床队列](https://pubmed.ncbi.nlm.nih.gov/29916007/)
- [Yozu 等，结构比例与预后](https://pubmed.ncbi.nlm.nih.gov/29579011/)
- [25 例分型比较与靶向测序](https://doi.org/10.1038/modpathol.2017.184)
- [Arai 等，53 份 GCC 的分子检测](https://pubmed.ncbi.nlm.nih.gov/33037134/)
- [AlMasri 等，NCDB 辅助化疗](https://pubmed.ncbi.nlm.nih.gov/33231767/)
- [Kowalsky 等，切除范围研究](https://pubmed.ncbi.nlm.nih.gov/34409541/)
- [英格兰登记研究，1,225 例](https://pubmed.ncbi.nlm.nih.gov/35903705/)
- [中国医师协会结直肠肿瘤专业委员会 2021 共识](https://zhjzcjbdzzz.cma-cmc.com.cn/CN/10.3877/cma.j.issn.2095-3224.2021.03.001)
- [中国抗癌协会腹膜肿瘤整合康复专业委员会 2025 共识](https://pubmed.ncbi.nlm.nih.gov/41290232/)
- [ASCRS 2025 阑尾肿瘤临床实践指南](https://www.ascrsu.com/ascrs/view/ASCRS-Evidence-Based-Guidelines-and-Expert-Consensus/3982016/all/Management_of_Appendiceal_Neoplasms__2025_)
- [腹膜表面恶性肿瘤协作组共识，无腹膜受累](https://doi.org/10.1002/cncr.35867)
- [同系列共识，有腹膜受累](https://doi.org/10.1002/cncr.35874)
- [GSE244031 系列及文件清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE244031)
- [GSM7805191 样本与矩阵清单](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7805191)
- [Gunes 等，腹膜转移单细胞探索](https://doi.org/10.1016/j.esmogo.2024.100094)
- [Iugai 等，首程 CRS/HIPEC 的 183 人](https://pubmed.ncbi.nlm.nih.gov/41740516/)
- [Strach 等，专科中心 210 人](https://pubmed.ncbi.nlm.nih.gov/42413326/)
- [Teel 等，根治意图手术后 125 人](https://pubmed.ncbi.nlm.nih.gov/43044810/)
- [CAP 阑尾癌切除病理协议 5.2.0.0](https://www.cap.org/wp-content/uploads/2026/12/Appendix_5.2.0.0.REL_CAPCP.pdf)
- [CAP 现行协议与变更清单](https://www.cap.org/protocols-and-guidelines/cancer-protocols/current-cancer-protocols/)
