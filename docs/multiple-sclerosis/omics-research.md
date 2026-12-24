# 多发性硬化（MS）｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-13。成人多发性硬化；区分复发型、进展型与视神经脊髓炎谱系病/MOGAD，不覆盖儿童及围产期处方。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 多组学证据分三问：谁容易得病、哪类细胞受影响、证据能否迁移

**易感遗传与严重程度是两个结局。** IMSGC 2019 汇总 47,429 病例与 68,374 对照（含发现与后续阶段），提示外周免疫细胞与小胶质细胞相关遗传信号；关联位点不等于已确认因果基因。2023 年严重度 GWAS 在 12,584 病例发现、另 9,805 病例复制 DYSF–ZNF638 区域 rs10191329 的关联；纯合风险等位基因者达到需要行走辅助的时间中位数早约 3.7 年。它是病例内群体估计，不用于按基因预言个人何时残疾。[IMSGC 易感性](https://pubmed.ncbi.nlm.nih.gov/31604244/)；[严重度 GWAS](https://pubmed.ncbi.nlm.nih.gov/37380766/)。

**日本队列不是“中国人群验证”。** Fujimoto 等 2026 日本 GWAS 688 病例、205,199 对照；四种祖源的汇总为 29,374 病例、1,843,563 对照，报告 22 个新易感位点（按作者口径）。其外周血单细胞为 20 名病人、163,541 个细胞；重用的皮质下病灶单核图谱为 74,686 个核。Fig. 3a–d 通过 scDRS 观察 CD4 辅助/调节 T 细胞和病灶内皮等富集；Fig. 3e–g 的 gsMap **只接入欧洲祖源 GWAS**，比较 8 张活动、4 张非活动病灶切片（不是 12 名已确认供体），部分图中的组合 P 值未作多重比较校正。同一时间轴上的组织病理类别不等于同一患者的纵向变化。日本样本只是东亚的一部分；不能把汇总代码表视为统一临床诊断，也不能把遗传富集的细胞当作用药靶点已经被验证。部分合作生物样本库的个体级遗传/表型需申请；作者将 GWAS 汇总和 PBMC 数据列在日本 [NBDC hum0197](https://humandbs.biosciencedbc.jp/en/hum0197)，皮质下的单核和空间复用数据在 [UCSC Cell Browser](https://cells-test.gi.ucsc.edu/?ds=ms-subcortical-lesions)。[Fujimoto 2026 全文、Data availability 和 Fig. 3](https://www.nature.com/articles/s41588-026-02741-5)。

**尸检取样告诉我们“这里出现过什么”，不是谁一定会发展成这样。** Schirmer 2019 获取 10 名进展型 MS 供体的 12 块脑组织，另有 9 名对照的 9 块组织；质控后 48,919 个核。图 2 的 CUX2 上层皮质兴奋投射神经元易损与局部脑膜炎症有关，多重原位杂交可定位；图 5 在小胶质中检测到与吞噬相关的髓鞘 RNA，读到 MBP/PLP1 不自动说明小胶质在转录髓鞘细胞程序。独立单位是供体，多个组织块不等于多个患者。[Schirmer 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6731122/)；[PRJNA544731](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA544731)。

**慢性活动性病灶边缘的互作假说。** Absinta 2021 分别取 5 名进展型 MS 尸检供体和 3 名健康对照，各病灶核心、边缘和病灶旁不合并作同一组织条件；Fig. 1C 为 66,432 个核。淋巴细胞、小胶质与星形胶质状态及补体表达在病灶边缘关联；人的组织定位、不同比较的干预证据与动物实验分层解读，不能把网络推断当成人体抑制 C1q 已证实有疗效。GEO 有处理矩阵，原始数据访问以记录说明为准。[Absinta 2021](https://pubmed.ncbi.nlm.nih.gov/34497421/)；[GSE180759](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE180759)。

**同一供体做两种测量，互补而非独立复现。** Feng 等 2025 在 14 名 MS 供体的尸检病灶中观察慢性活动病灶；图 1 的 MERFISH 包含 401,794 个脑组织细胞，配套单核 GEO 系列为 14 名 MS 和 3 名健康对照、306,731 个核。人脑病灶边缘的 CD8 T 细胞邻近干扰素应答和脂质代谢改变的小胶质。MERFISH 直接测定的是预设面板；作者借相邻切片单核数据补充推断的基因不等于在原空间中直接测到。细胞邻近不证明配体受体跨细胞激活；后续小鼠材料与人组织配对分析不同。复用前核对供体/切片/区域和原始访问权限，不把同一个人的不同切片当作独立。仅链接原图和公开登记，不复制人源影像，文献开放许可也不自动代表个体数据或第三方材料许可。[Feng 论文和图 1](https://pub.dzne.de/record/282602/files/DZNE-2025-01360.pdf#page=3)；[MERFISH GSE284005](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE284005)；[snRNA GSE301908](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE301908)。

**用相同设计检验而非看点图下结论。** 合理的再分析会保留 donor、切片和核心/边缘/邻近白质标签，区分供体内匹配和供体间对照，用供体层汇总与外部研究核对关联方向；先对 MERFISH 面板、区域面积和细胞分割做质控。独立对照队列、样本取得方式和活体诊疗预测仍是缺口。
相关专题：[缺血性卒中（脑梗死）](../ischemic-stroke/README.md) · [偏头痛](../migraine/README.md) · [原发性开角型青光眼](../primary-open-angle-glaucoma/README.md)。

## 2026-12-21 新证据｜EBV 抗原分辨的单细胞与免疫遗传学

Khaledi 等 [Nature Communications，PMID 43223929，DOI 10.1038/s41467-026-79880-0](https://pmc.ncbi.nlm.nih.gov/articles/PMC13893811/) 以 21 位尚未接受疾病修饰治疗的 MS 患者和 19 位匹配对照为基线队列，结合抗原特异性标签、单细胞 RNA、表面蛋白和配对 TCR；在样本可用且潜伏抗原反应较丰富者中选 10+10 人做离体应答，后者不是独立外部队列。图 1 的 26 种表位覆盖特定 HLA 背景：潜伏 III 期抗原特异 CD8 T 细胞频率的组间差异经 FDR 校正 P=0.04；个别 EBNA3A 与 EBNA1 表位仅名义显著（校正 P=0.19）。因此不能把所有 EBV 抗原的应答当作同一个效应。

图 2 的基线潜伏／裂解抗原分层供体伪 bulk 比较无 FDR 显著的病例－对照差异基因，但潜伏 III 群细胞毒相关表达评分较高（FDR P=0.04），评分不等于直接测得杀伤。图 3–4 的离体自体 B 细胞抗原应答后，GZMK 阳性晚期效应记忆状态出现 48 个上调基因和 IFN 相关程序。图 5 中该签名与 EBNA1 IgG 的相关性为 ρ=0.465、名义 P=0.045，未与当时检测的 sNfL 或 sGFAP 显著相关；SMR/HEIDI 与脑和血液 eQTL 的重叠提出 HLA-B/C/F、JAK1 候选，不等于确定因果变异、患者大脑中的同一克隆或治疗靶点。此研究与既有 EBV 纵向风险及人脑病理证据互补，不是无症状筛查依据，也不改变药物推荐。可读[原文图版](https://www.nature.com/articles/s41467-026-79880-0.pdf)。

## 可用数据集

核对 2026-12-24；检索 PubMed、GEO、EGA 和论文数据声明，关键词 multiple sclerosis, chronic active lesion, EBV, single-nucleus, MERFISH, eQTL。以下按供体与测量区室列出，不承诺可获取全部原始读段。仅实测一个公开注释文件的结构与计数，未申请受控数据或重跑表达矩阵。

| 登记及来源 | 人群、组织与技术 | 数据访问、约束与可复用任务 |
|---|---|---|
| [GSE180759](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE180759) · [Absinta 2021](https://pubmed.ncbi.nlm.nih.gov/34497421/) | 5 位进展型 MS 与 3 位健康尸检供体，核心、慢性活动/非活动边缘、病灶旁、对照白质；snRNA，66,432 核，GEO 20 GSM | GEO 列表达 CSV 与注释 TSV。本轮确实读取 452 KiB 压缩注释：66,432 行、8 种供体标签、66,432 个唯一核标识。病灶层级分别 21,522（活动边缘）、15,510（非活动边缘）、4,339（核心）、19,770（病灶旁）、5,291（对照白质），均是核而非人；原始表达矩阵未下载。可以复核 donor × pathology × cell-type 列联和各区室细胞注释。 |
| [GSE284005](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE284005) 与 [GSE301908](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE301908) · [Feng 2025](https://pubmed.ncbi.nlm.nih.gov/41167189/) | 前者 MERSCOPE/MERFISH 来自 14 MS 供体图 1 有 401,794 个细胞；后者尸检脑 14 MS 加 3 对照、306,731 核 | 两个系列均有 17 个 GSM，不能直接合并为 34 人。GEO 分别列 RAW.tar、merfish_all.rds 与 sn_all.rds，及 neuron_clean 子集；SOFT 明确 RDS 为精简对象、标准化表达、元数据和降维，不自动当作原始整数计数。须保留病灶、供体、切片/ROI、细胞坐标并核对匹配，面板实测与推断基因分开。未下载大型矩阵或核对全部坐标。 |
| [PRJNA544731](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA544731) · [Schirmer 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6731122/) | 进展型 MS 10 人/12 脑组织，对照 9 人/9 脑组织，48,919 核 | 原始文献数据注册；需逐文件确认访问、区室及供体元数据，不能把组织块看作独立病例。用于层级表达、髓鞘吞噬与神经元损伤的异队列比较，非对 EBV 抗原应答的直接复现。 |
| [EGAD00001016594](https://ega-archive.org/datasets/EGAD00001016594) · [EGA 研究登记](https://www.ega-archive.org/studies/EGAS00001008518) · [Khaledi 2026](https://pubmed.ncbi.nlm.nih.gov/43223929/) | 21 MS / 19 匹配对照，PBMC GEX/CSP/VDJ，部分供体做特异抗原应答 | EGA 受控 FASTQ，研究访问申请并依受试者同意及 DAA 约束，非公开下载；[公开代码](https://github.com/PantehaK/EBVscRNAseq) 及 [Zenodo 归档](https://doi.org/10.5281/zenodo.23054846)。论文图 2 按病例对照标 23,969/11,876 细胞，而按特异性 19,796/16,050 合计相差 1 个，保留各自统计；不擅自修正分组。图 3 激活整合 33,364 细胞，10+10 是病例／对照供体数。适合申请后做供体层抗原分层、TCR 克隆与表型分析。 |
| [NBDC hum0197](https://humandbs.biosciencedbc.jp/en/hum0197) · [Fujimoto 2026](https://www.nature.com/articles/s41588-026-02741-5) | 日本 688 MS 与 205,199 对照 GWAS，PBMC 20 MS、163,541 细胞；皮质下组学来自复用队列 | 按 NBDC 角色、汇总统计和个体级申请分别核对，不能承诺基因型任意下载。先检查祖源、病例定义和共享样本，再用固定签名做跨队列验证，而不是用同一研究的数据做独立复现。 |

## 当前研究空白

1. **血液抗原应答与中枢病灶的连接仍缺。** 将 Khaledi 的外周抗原特异性/TCR 线索与 Feng 的空间病灶状态对照，二者无已确认同一人配对；真正验证应在同一供体匹配血和脑脊液、记录 HLA、预先锁定抗原和克隆定义，结合随访 MRI 与病灶活动。不能只以转录签名相似作为克隆同源；需按供体统计、报告每种 HLA 的覆盖和检测失败。
2. **局部细胞邻近不是跨细胞因果。** 用 GSE180759 的独立尸检核数据核验慢性活动边缘候选基因，再用 GSE284005 的面板内定位检验空间邻域，按供体和病灶大小分层构建局部背景。对未在面板实测的基因明确标为推断，独立人组织原位与功能实验才可缩小机制解释。
3. **识别同一免疫风险信号的疾病特异性。** EBV 普遍暴露、治疗、HLA、年龄和疾病亚型均可混杂。需预先设置感染状态、其他炎症/自身免疫病与无病对照的独立队列，在病例与对照中联合比较抗原特异频率和评分。遗传 SMR/HEIDI 支持候选但不足以裁决多个共享 eQTL 的因果方向。
4. **临床增益而非分类 AUC。** 血标志物需要在既有 MRI、临床诊断信息和 NfL/GFAP 基线上估计增益、校准和决策净收益，以纵向功能进展等预注册终点验证。现有尸检及离体研究没有验证个体诊断、预后阈值或干预获益；不改变临床诊疗路径。
