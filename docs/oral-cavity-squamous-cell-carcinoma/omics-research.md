# 口腔鳞状细胞癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-23。成人原发口腔黏膜浸润性鳞癌；舌体不等于舌根，口咽癌、干唇红皮肤癌和口腔小唾液腺癌另列。 不替代面诊、诊断或处方。

## 从混合组织到空间前缘：同一名字的信号可能来自不同细胞

整块组织测出“间质样信号升高”，既可能是肿瘤细胞状态变化，也可能只是该块组织含较多成纤维细胞。Puram 等以约 6,000 个单细胞比较个体内、个体间异质性，定位出部分上皮–间质转化（p-EMT）程序；它与浸润前缘和不利病理特征有关，不意味着单个患者的某个细胞一定将转移。Arora 等用另一批手术材料的空间表达及病理注释，把核心和前缘分开，再借用公开单细胞参考做去卷积。一个 Visium spot 能覆盖不止一个细胞；两个基因落在同一点不是细胞接触，更不是受体已激活。

[Puram 等，单细胞肿瘤生态研究](https://pubmed.ncbi.nlm.nih.gov/29198524/)；[Arora 等，2023：核心与前缘空间图谱](https://www.nature.com/articles/s41467-023-40271-4)

## 可用数据集｜从哪个文件开始，什么能做、什么不能做

| 来源与原始研究 | 人群、组织和比较单位 | 可获得的内容、复用与边界 |
|---|---|---|
| [GEO：GSE103322](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE103322)；[Puram 等，单细胞肿瘤生态研究](https://pubmed.ncbi.nlm.nih.gov/29198524/) | 人口腔原发头颈鳞癌，论文描述 18 人、约 6,000 细胞（原发与淋巴结 5 对）；Smart-seq2。随机拆细胞不是外部验证。 | [作者处理表达表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE103nnn/GSE103322/suppl/GSE103322_HNSCC_all_data.txt.gz)；GEO 说明原始读段因隐私未在该记录提供。用表达表先核患者标签、原发／结节和肿瘤／间质分类，不把数千细胞当数千份独立标本。论文报告的入组数与特定重分析通过 QC 的人数要分别写。 |
| [GEO：GSE208253](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208253)；[Arora 等，2023：核心与前缘空间图谱](https://www.nature.com/articles/s41467-023-40271-4) | 人 HPV 阴性 OSCC，新鲜冰冻手术组织，10 人 12 份组织，24,876 个有组织 spot；核心与前缘在同一组织内比较，不能把 12 份叫 12 人。 | [单张 GSM6339631](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6339631)列有 filtered H5、组织高分辨 PNG、缩放 JSON、坐标 CSV。实读[该坐标表](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6339nnn/GSM6339631/suppl/GSM6339631_s1_tissue_positions_list.csv.gz)：4,992 个不重复条码、每行 6 列，组织标志为 1 的有 1,185 个。其余 3,807 个在组织外，不作“低表达肿瘤”；配准须同时使用本切片图像与缩放系数。这是坐标核验，未复算表达。 |
| [GEO：GSE198315](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE198315)；[多区域单细胞研究，PMID 41054545](https://pubmed.ncbi.nlm.nih.gov/41054545/) | 人 HPV 阴性已发生转移的 OSCC，10 人 36 个取材记录、268,131 个细胞；肿瘤核心、前缘、邻近非肿瘤组织及转移淋巴结。不是人人四区齐全，更无未转移患者对照。 | [示例 GSM5944922](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5944922) 为 P01 的邻近组织；P01 有核心及转移结而无前缘记录。GEO 提供合并 UMI 矩阵、MTX（压缩 6.8 GB）、[features](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE198nnn/GSE198315/suppl/GSE198315_features.tsv.gz)、条码和 SRA 关联。实读 features 共 33,694 行，含 TGFBI、LAMB3、PDPN、FAP、COL1A1、KRT14；有基因行≠该基因在特定细胞非零，未下载大矩阵。RAW.tar 是 TXT 包，不是 FASTQ。 |
| [GDC：TCGA-HNSC 项目](https://portal.gdc.cancer.gov/projects/TCGA-HNSC)；[TCGA 头颈癌多组学原始队列](https://doi.org/10.1038/nature14129) | 2015 原报告的 279 个头颈肿瘤中 172 个口腔来源；今天检索项目时的病例数量、可用切片与各组学有效数可能不同，勿将全项目当作纯 OSCC。 | 可按项目、原发部位、取材类型与数据类别筛选病例、表达和临床资料；每种文件按 GDC 的开放／受控级别处理。由病例再映射样本和切片；避免同一患者切片跨训练/测试。TCGA 被多篇二次分析使用不产生新的随访人群。 |

## 哪些“新验证”其实用了同一批材料

2025 年 PLOS Genetics 研究把自有空间材料与公开数据结合，并明确再次使用 GSE103322（其重分析纳入 17 人的 5,884 个细胞）和 GSE208253 的 12 个空间标本。它提供新的假说和部分独立材料，但这两个公库不是相对于原论文的新增外部验证。术后取材的截面也不能按差异表达拼出同一人的完整病程。

[PLOS Genetics：肌成纤维型 CAF 与淋巴结转移](https://doi.org/10.1371/journal.pgen.1011791)；[Puram 等，单细胞肿瘤生态研究](https://pubmed.ncbi.nlm.nih.gov/29198524/)；[Arora 等，2023：核心与前缘空间图谱](https://www.nature.com/articles/s41467-023-40271-4)

## 当前研究空白｜可检验的问题、统计单位与合适对照

**前缘信号能不能在常规病理之外预测隐匿淋巴结转移？** 在已标注核心和前缘的 GSE208253 探索空间差异后，固定前缘程序、聚合方式和阈值。另收有 DOI、切缘及充分颈评估的连续 cN0 病例，以人而非 spot 分组，在不参与建模的中心比较“病理基线”与“基线＋前缘评分”的校准和增益；仅含转移者的 GSE198315 不能回答谁未来会转移。

**邻近组织能不能作正常对照？** GSE198315 能在同一人内比较核心与邻近区，但邻近黏膜可能有场癌变；需另设按解剖部位、暴露和炎症匹配的非癌供体，并分开批次和患者效应。前后空间相邻不能确立某类 CAF 引起播散；若要追踪演变，应有治疗前活检和后来结局，而非拼接不同人样本。

**影像上像巨噬细胞，等不等于特定免疫细胞亚群？** 2026 年 12 月发表的 H&E 空间病理研究用 TCGA 口腔亚组 227 人（101 次死亡），182 人开发、45 人内测（20 次死亡）；模型在内测 C-index 0.75，对照肿瘤模型为 0.65。两个外部图像库没有生存结局，不能算外部生存验证。要判断临床价值，需独立中心与结局，并用相邻切片免疫染色或配对空间蛋白验证形态学分类；先与分期、DOI 等基准比较，不把关联当成免疫治疗疗效预测。

[Arora 等，2023：核心与前缘空间图谱](https://www.nature.com/articles/s41467-023-40271-4)；[多区域单细胞研究，PMID 41054545](https://pubmed.ncbi.nlm.nih.gov/41054545/)；[Califano 等，1996：场癌变](https://pubmed.ncbi.nlm.nih.gov/8653682/)；[Aftab 等，H&E 图像空间预测](https://pubmed.ncbi.nlm.nih.gov/43181164/)

## 版本与证据边界

本轮核对 2026-12-23，检索词包括“口腔鳞状细胞癌／口腔癌／舌体癌／龈颊癌／oral cavity squamous cell carcinoma／oral tongue／gingivobuccal／spatial transcriptomics／perioperative”。查阅中国共识、CAP/NCI/FDA、原始临床试验、PubMed、GEO 与 GDC，核对原文人群、组织、统计单位和报告时间。未再分析表达、未调取受控个人数据、未把局部地区筛查试验外推为中国普筛。不同年代的 T 分类和治疗背景不可直接合并。

## 可追溯来源

- [中国口腔鳞癌整合诊治共识，孙沫逸等，2025 原文](https://www.ddzxhospital.com/library/up_f/file/20250919/202509190940567188.pdf)
- [NCI：唇和口腔癌（专业版 PDQ）](https://www.cancer.gov/types/head-and-neck/hp/adult/lip-mouth-treatment-pdq)
- [CAP 口腔切除病理规范 4.3.0.0，2026-04](https://www.cap.org/wp-content/uploads/protocols/HN.Oral_4.3.0.0.REL_CAPCP.pdf)
- [EHNS–ESMO–ESTRO 多学科指南，口腔路径见图 1](https://doi.org/10.1016/j.annonc.2020.07.011)
- [ASCO：口腔癌与口咽癌的颈部管理](https://pmc.ncbi.nlm.nih.gov/articles/PMC7098829/)
- [CAP：头颈癌高危 HPV 检测更新，2025](https://www.cap.org/protocols-and-guidelines/cap-guidelines/current-cap-guidelines/human-papillomavirus-testing-in-)
- [Califano 等，1996：场癌变](https://pubmed.ncbi.nlm.nih.gov/8653682/)
- [Cooper 等，RTOG 9501](https://pubmed.ncbi.nlm.nih.gov/15128893/)
- [Kerala 人群整群随机试验，2005](https://pubmed.ncbi.nlm.nih.gov/15936419/)
- [Kerala 同一试验长期随访](https://pubmed.ncbi.nlm.nih.gov/23265945/)
- [Zhong 等，上海口腔鳞癌诱导化疗试验](https://pmc.ncbi.nlm.nih.gov/articles/PMC5569675/)
- [印度 ICGC 龈颊癌外显子研究](https://pubmed.ncbi.nlm.nih.gov/24292195/)
- [Ebrahimi 等，多中心 DOI 分析](https://pubmed.ncbi.nlm.nih.gov/25075712/)
- [D’Cruz 等，早期 cN0 颈部处理随机试验](https://pubmed.ncbi.nlm.nih.gov/26027881/)
- [Wang 等，唾液与血浆肿瘤 DNA](https://pubmed.ncbi.nlm.nih.gov/26109104/)
- [TCGA 头颈癌多组学原始队列](https://doi.org/10.1038/nature14129)
- [GDC：TCGA-HNSC 项目](https://portal.gdc.cancer.gov/projects/TCGA-HNSC)
- [Puram 等，单细胞肿瘤生态研究](https://pubmed.ncbi.nlm.nih.gov/29198524/)
- [GEO：GSE103322](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE103322)
- [Arora 等，2023：核心与前缘空间图谱](https://www.nature.com/articles/s41467-023-40271-4)
- [GEO：GSE208253](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208253)
- [多区域单细胞研究，PMID 41054545](https://pubmed.ncbi.nlm.nih.gov/41054545/)
- [GEO：GSE198315](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE198315)
- [PLOS Genetics：肌成纤维型 CAF 与淋巴结转移](https://doi.org/10.1371/journal.pgen.1011791)
- [Hasegawa 等，早期口腔癌前哨结随机非劣效试验](https://pubmed.ncbi.nlm.nih.gov/33877855/)
- [KEYNOTE-048：复发／转移头颈鳞癌](https://pubmed.ncbi.nlm.nih.gov/31679945/)
- [KEYNOTE-689 原始论文](https://doi.org/10.1056/NEJMoa2415434)
- [FDA 围手术期适应证公告，2025-06-12](https://www.fda.gov/drugs/cancer-approvals/fda-approves-neoadjuvant-and-adjuvant-pembrolizumab-resectable-locally-advanced-head-and-neck)
- [中国上市许可持有人公布 NMPA 批准，2026-09-03](https://www.msdchina.com.cn/2026/09/03/company_news_09-03/)
- [GORTEC NIVOPOST-OP 试验](https://pubmed.ncbi.nlm.nih.gov/41448222/)
- [Nair 等，可切除口腔鳞癌术前窗口试验](https://pubmed.ncbi.nlm.nih.gov/42832968/)
- [Aftab 等，H&E 图像空间预测](https://pubmed.ncbi.nlm.nih.gov/43181164/)
- [Rosin 等，116 例早期口腔潜在恶性病变](https://pubmed.ncbi.nlm.nih.gov/10690511/)
