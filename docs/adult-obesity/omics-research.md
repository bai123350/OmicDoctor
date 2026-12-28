# 成人肥胖症｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md) · [可用数据集与当前研究空白](datasets-and-gaps.md)

> 证据草稿 · 核对 2026-12-10。成人肥胖症，区分体重筛查、中心性肥胖及器官损害。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 遗传、脂肪细胞图谱、空间及代谢多模态

- **遗传因果 vs 关联**：1997 Montague两个亲缘个体先天LEP缺陷，外推仅到罕见严重早发型；2007 Frayling FTO位点相关并不自动锁定效应基因；2015 Claussnitzer的rs1421085→ARID5B调控→IRX3/IRX5影响脂肪前体细胞产热为在人细胞/模型中支持的机制，不代表每个人的主要成因或临床治疗已可用。2025稀有变异跨六祖源研究两生物库839,110人、13个基因关联，不直接用单基因OR给个人作风险承诺。多祖源PGS可作研究分层，不替代中国独立队列校准或证明治疗反应。

- **细胞图谱**：Emont [原始全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9504827/) 2022人白脂肪scRNA+snRNA共166,129细胞/细胞核（Fig.1c，非供体数），只有snRNA队列含内脏脂肪；小鼠另组。有成熟脂肪细胞（如ADIPOQ）、前体/间质、免疫、血管，数据分别[GSE176067 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176067)、[GSE176171 snRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176171)、[GSE174475 bulk](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE174475)，论文说GEO存处理后计数，不能假定人的原始reads全部开放。核转录和细胞技术区别、SAT/VAT、供者和组织采样选择，比细胞数更重要。

- **减重后残留**：Hinte 2024 [Nature正文](https://www.nature.com/articles/s41586-024-08165-7)与[作者数据页](https://nme.ethz.ch/Hinte2024/) 区分：人术前与术后约2年配对取样，所选至少减BMI 25%且非糖尿病，观察部分转录差异残留；小鼠组织/细胞表观层和再高脂饮食复胖做更直接验证，[GSE236580](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE236580)为小鼠数据。不能由小鼠表观验证推断每个人一定反弹，或根据这项研究选择/延长某药。

- **空间**：Miranda 2025 [全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367556/) 综合报告70人/171,247细胞或核，不是每个模态都有70人；所述细胞类型的衰老相关信号随减重可部分逆转，非所有细胞/标记的普遍规律。自身数据分开：[GSE295708 snRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295708)、[GSE295862 Xenium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295862)，Broad SCP3116/SCP3117可视化。论文还复用Emont GSE176171作公开参考；不能双计复用队列为独立验证。空间细胞是面板限定，核谱与空间模态均需核对样本表，分辨供体/组织/文库/切片/细胞数量；配对时保留原供体，做供体层统计、部位和批次敏感性分析。

- **影像×代谢组×蛋白组×宏基因组**：[Nature Medicine metBMI 原文](https://www.nature.com/articles/s41591-025-04009-7)，两瑞典队列1,408/466，融合CT脂肪定量、代谢组/蛋白组/基因组/宏基因组及生活方式；外部手术反应组75，不当成通用诊断试验或中国前瞻验证；文中“潜在因果”是模型提出待验证，不给个体推荐微生物干预。体重与代谢风险不是一回事。

- **候选蛋白/核验空白**：2026 [PMID42979714](https://pubmed.ncbi.nlm.nih.gov/42979714/) UKB五千余人结合血浆蛋白与内脏脂肪量，用分性别模型发现候选蛋白；UKB内部划分/更换比较模型不等于独立地理队列，未确立阈值/临床净增益，不把血浆蛋白来源当脂肪单细胞来源。机制到临床需平台复现、前瞻外部验证、按年龄/性别/祖源校准、相对BMI/腰围/常规实验室增益，再考虑临床决策。未下载私人数据；基因面板覆盖、原始Tissue×donor交叉表未重算，留待核查。

遗传原始来源：[LEP 1997](https://pubmed.ncbi.nlm.nih.gov/9202122/) · [FTO 2007](https://pubmed.ncbi.nlm.nih.gov/17434869/) · [脂肪细胞实验 2015](https://pubmed.ncbi.nlm.nih.gov/26287746/) · [稀有变异 2025](https://pubmed.ncbi.nlm.nih.gov/41168175/)。
相关专题：[2 型糖尿病](../type-2-diabetes/README.md) · [代谢相关脂肪性肝病（MASLD／MASH）](../masld-mash/README.md) · [成人阻塞性睡眠呼吸暂停（OSA）](../obstructive-sleep-apnea/README.md) · [高血压](../hypertension/README.md)。

## 可用数据集：先辨认脂肪部位、取样方式与同一供体

| 公开入口与论文 | 来自谁、测了什么 | 能取到什么、怎么算分母 |
|---|---|---|
| [GSE176067：皮下脂肪 SVF](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176067) · [Emont 原文](https://pubmed.ncbi.nlm.nih.gov/35296864/) | 人成年女性整形手术余材。Drop-seq 取皮下脂肪基质血管组分；提交者排除了糖尿病等情况。不是成熟脂肪细胞普查，也不是同人减重前后。 | 样本名和合并元数据可串出 9 个供体标识、36 条文库记录；GSM 附件是处理后的 DGE 表，不能把 36 当 36 名女性，或把压缩包名 RAW 当原始读段。人原始序列的隐私访问条件另核。 |
| [GSE176171：单核与整合元数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176171) · [数据目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE176nnn/GSE176171/suppl/) · [Emont 图 1c](https://pmc.ncbi.nlm.nih.gov/articles/PMC9504827/) | 单个系列同时有人与鼠，不能全选。实测人 10x 核：13 个供体标识、24 个 biosample；GEO 人样本表为皮下 13、网膜 11。不是每位供体两部位都齐，也有同部位多份标本。 | 人计数、barcodes/features 和含供体/取材部位/细胞类型的注释均有公开入口。全物种 annotation 中同时含上行 GSE176067 的 Drop-seq 细胞；两入口及图 1 不是相互独立的两次验证。 |
| [GSE295708：减重前后 snRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295708) · [Miranda 原文](https://pubmed.ncbi.nlm.nih.gov/40634602/) | 腹部皮下脂肪；GEO 设计为 25 位肥胖者配对手术前后、另 26 位瘦对照，质控去除 2 份瘦对照样本。随访至少 5 个月。手术时切取，随访经针取，体重变化与取材方法并不完全可分。 | 样本表中是 **18 个混池**，肥胖/减重/瘦对照各 6；公开每池 MTX、条码和特征。需取得可核的解混供体表才能做患者层配对，不能把混池当人。作者其他分析纳入外部参考，不把该参考算本项目新病例。 |
| [GSE295862：Xenium 空间](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295862) · [同篇原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12367556/) | 此子集中 4 位肥胖者各有术前/减重后皮下脂肪，另 4 位瘦对照；样本标题据 Pair 和 Slide 构成 4/4/4 共 12 份记录，性别字段全为女性。不能用整研究的 70 人作此子集分母。 | 每个 GSM 列分割边界、细胞表、转录本坐标、形态影像和 H5 计数；实读 [GSM8959870](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8959870) 的 cells.parquet.gz 文件首部确认 PAR1，未解码全片或重做分割。跨模态的 donor 对应要核补表，不能算独立验证或默认同一细胞。 |

**两个容易踩的文件问题。** ① 实读 Emont 的 cell_metadata：共 363,870 行；只取人得到 **166,149 个不同 cell_id**，其中 Drop-seq 28,465 行、10x 137,684 行；单独下载的人 Hs10X 条码也有 137,684 个不同值。论文图 1c 写 **166,129**。两处差 20，未核到逐细胞排除清单；报告时分别注明文件口径与图注口径，不擅自修改作者数字。② Miranda 的 [GSM8955403](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8955403) 首池 MTX 头实读为 36,601 × 6,794,880、17,956,747 个非零条目；独立读特征与条码文件的行数均吻合。这里是原始液滴条码空间，**不是 679 万个细胞**；必须先做细胞识别、环境 RNA 质控、供体解混。没有重跑这些步骤。

## 当前研究空白：从组织图谱到减重后的长期结局

1. **细胞群改变能否跨部位和技术重复？** SVF 消化排除了很多成熟脂肪细胞；核测序与整细胞检测范围不同，网膜样本又只在部分人中存在。先固定同一部位、平台、供体层统计，再在另一组供体测试；用同人确有的两部位标本估计部位效应，而不是把 VAT/SAT 当互相独立的人。[Emont](https://pubmed.ncbi.nlm.nih.gov/35296864/)
2. **术后某种细胞状态保留，是否真的预示复胖？** 四对 Xenium 可以画邻域实例，不能检验长期风险。应在独立减重队列固定相同取材部位/方法、采样与体重随访间隔，预先指定状态和复胖结局，调整初始 BMI、减重幅度、后续用药；按人报告效应与不确定性。鼠再喂养模型不能替代这项人体纵向检验。[Miranda](https://pubmed.ncbi.nlm.nih.gov/40634602/) · [Hinte](https://doi.org/10.1038/s41586-024-08165-7)
3. **空间上的巨噬细胞邻近来自真实互作，还是细胞体积/切面/分割？** 在原面板确认巨噬与脂肪细胞标志真的被测，按组织有效面积、细胞大小及切面校正，检查不同距离阈值与分割，先汇总每位供体的配对变化。另用独立供体蛋白染色核对；转录本邻近不是配体受体结合、不能证明某个药物有效。[空间数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295862)

本次核对：2026-12-28，GEO、原刊、供体/条码元数据及首池文件结构。研究表型沿用各研究定义，不直接换算成中国人群的临床肥胖诊断。
