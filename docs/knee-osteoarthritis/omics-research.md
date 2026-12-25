# 成人膝骨关节炎｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向研究时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 核对：2026-12-25。限成人膝骨关节炎；研究证据草稿，不替代诊断或个体处方。

## 可用数据集｜先画出供者、组织和空间层次
这里列人膝组织；“公开”是核到 GEO 条目、样本名、公开文件描述，不等于本稿下载或重跑了矩阵。技术重复、切片、细胞、点位都不是新增受试者。公开归档的使用条件仍须自行核对。
| 数据与原研究 | 单位和对照 | 可取得什么、怎么用 |
|---|---|---|
| [GSE255460](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE255460)；[Fan 等](https://pubmed.ncbi.nlm.nih.gov/38325908/) | 8名OA，每人负重面 WB、非负重面 NWB 各一份；3名非OA各一份，共19份。人关节软骨 scRNA。 | GEO 列1.0 GB 的 RAW.tar（MTX/TSV）、1.8 MB 元数据、266.3 MB 的 sc_counts 归档；原始读段另联 SRA。验证 OA1-1 与 OA1-2 分别为 [GSM8072837](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8072837)、[GSM8072838](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8072838)，是同一名患者两区域。 |
| [GSE254844](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254844)；[同一 Fan 论文](https://pubmed.ncbi.nlm.nih.gov/38325908/) | 4名OA、1名非OA，9份软骨进一步切取124个区域样本。 | GEO 列 processed_counts.txt.gz，1.8 MB。激光显微切取（LCM）后测RNA，按关节面、浅、中、深层取材；并非每个细胞或 Visium spot。与同论文scRNA是互补技术，不能视作独立临床验证。 |
| [GSE253199](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE253199)；[总系列 GSE253200](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE253200)；[Peters 等](https://pubmed.ncbi.nlm.nih.gov/39919907/) | 原研究单核数据21人（15名OA、6名对照），82,924个细胞核；此子系列只含12份膝OA髌下脂肪垫空间样本，不是21个空间样本。 | Visium CytAssist；465.9 MB TAR（CSV/JPG/JSON/MTX/PNG/TIFF/TSV），测序数据另联 SRA。先匹配切片的表达矩阵、组织图与坐标。GSM 名中的 NormalBMI 是 OA 患者体重类别，不代表健康膝。 |
| [GSE248453](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE248453)；[滑膜疼痛研究](https://pubmed.ncbi.nlm.nih.gov/39690716/) | 8名晚期膝OA患者滑膜；样本名为高痛/低痛各4人，无健康对照。 | 335.4 MB TAR含H5、MTX、TSV；原始读段另联SRA。按患者分析免疫细胞状态，不能把多个细胞看作数百例受试者，或用组间差异诊断疼痛强度。 |
| [GSE324993（2026-03公开）](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE324993) | 3名置换OA患者与3名因前交叉韧带损伤接受关节镜的对照，软骨细胞scRNA。 | CSV计数矩阵113.4 MB、注释TXT 260.2 KB，另联SRA。可对比前述细胞状态；ACL创伤对照不等于无病社区对照。本轮GEO未关联论文，不将登记视作同行评审证据。 |
| [GSE196678](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196678)；[Hu 等，2022，图1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9462384/pdf/#page=4) | 2名膝OA置换患者，每人胫骨平台内、外侧各1份，共4份10x scRNA文库；论文报告26,379个质控后细胞。外侧是同一患膝较轻受累区，并非健康供者。 | GEO列157.1 MB压缩MTX及条码（156.3 KB）、基因（247.5 KB）TSV；原始读段见 [PRJNA806790](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA806790)。配对：C1/D1、C2/D2；可描述区域差异，但先核对条码到文库的对应关系。没有下载矩阵，也未核实作者细胞注释文件。 |
## 一个能落到矩阵上的问题：同一位患者负重面和非负重面是否有相同的变化？
先从 GSE255460 元数据列出 donor、取材侧/区域、细胞群、测序批次及每组保留细胞数；以OA1至OA8为配对键而不是用 GSM 当独立人。按供者×区域×细胞状态汇总原始计数，评估每组能否留下足够供者再比较配对差，记录丢失某一细胞类型的供者。3名非 OA 比较对象另建人级分析，不与每人的两个 OA 样本假配对。用 GSE254844 的分层 counts 检验信号是否主要集中在表层；在一位非OA对照的区域表里见到几十列，也没有足够人级信息估可靠的正常差异分布。以上是可复核的分析设计，不是本稿产出的统计结果。[单细胞样本表](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE255460)；[区域样本设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254844)。
## 脂肪垫不是软骨，滑膜疼痛也不是软骨厚度
人髌下脂肪垫的空间数据能定位成纤维、免疫与脂肪细胞所在组织，但一个 Visium 点可混多类细胞。要问某种纤维状态是否与肥胖相关，应先在脂肪垫内对照 BMI 组、性别、取材位置，按供者汇总，而不是把一张切片几千个点当成几千个人。外植体/细胞培养上清中代谢物差异属于体外条件，不能直接说关节液中已验证。滑膜高痛/低痛队列适合询问独立组织中是否有方向一致的免疫线索，不适合直接与脂肪垫坐标拼接出同一“关节空间图”。[髌下脂肪垫研究](https://pubmed.ncbi.nlm.nih.gov/39919907/)；[滑膜研究](https://pubmed.ncbi.nlm.nih.gov/39690716/)。
## 当前研究空白｜哪些结论还不能成立？
**① 谁会从单纯痛进展至持续功能受限？** 关节置换材料富集较晚期人群，与早期基层患者不同。需要早期入组、反复记录症状和标准化负重影像的独立人群做预测；若抽血，预先锁定面板、阈值、校准与净获益，勿边看结局边筛蛋白。要分别报告结构、疼痛和置换结局，后者还有医疗可及性的影响。[女性发病队列](https://pubmed.ncbi.nlm.nih.gov/38669329/)；[进展验证](https://pubmed.ncbi.nlm.nih.gov/38116469/)。
**② 负重面差异是发病原因还是损伤后修复？** 横断面手术样本混合取材层、机械负荷和疾病阶段；同人两区能减少一些个体差异，却不是同一区域的病程前后观察。需独立供者队列核准层级和病理分级，并用蛋白定位及干预模型分步验证；即便细胞能响应干预，也不足以宣称人体软骨再生。[Fan 原研究](https://pubmed.ncbi.nlm.nih.gov/38325908/)；[Ji 单细胞原研究](https://pubmed.ncbi.nlm.nih.gov/30026257/)。
**③ 空间定位会不会被组织选择混淆？** 现有髌下脂肪垫的空间子系列只有 OA，滑膜疼痛队列只有晚期病例；未来宜在独立人群对照同部位、相似年龄/BMI、保留同人不同组织配对，以人作为重复，区分细胞构成改变和每个细胞的状态改变。[脂肪垫空间GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE253199)；[滑膜GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE248453)。
**④ 改变了影像是否改变生活？** FORWARD 以软骨厚度为主要终点，STEP 9 以体重和疼痛为主要终点，两项试验不能拼接为一条“某药长软骨所以止痛”的因果链。下一步需同一随机人群同时测量长期功能、结构、救援治疗和安全性，预先指定主要终点，检验时间顺序。[FORWARD](https://pubmed.ncbi.nlm.nih.gov/31593273/)；[STEP 9](https://pubmed.ncbi.nlm.nih.gov/39476339/)。
**⑤ 软骨下骨的重塑与破骨细胞功能是否存在可重复的联系？** GSE196678只有2名患者，受累程度与内外侧取材位置混杂；26,379个细胞不是独立病例，图1的864个骨相关细胞也不是864个破骨细胞。[2025年跨组织图谱](https://www.nature.com/articles/s42003-025-08586-8)与 [Xu等ETS2–CEBPB研究](https://doi.org/10.1016/j.ijbiomac.2025.145639)重用该人骨数据，不能计为新的独立供者群。后者的体外敲低、救援及DMM小鼠验证支持机制研究，但不是人体治疗验证。下一步需要独立人群，匹配取材部位及组织损伤程度，结合空间定位、组织病理和实际骨吸收功能验证；不能仅凭转录标志物推断破骨功能或临床获益。[原始样本系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196678)。
## 证据范围与更新
核对日期：2026-12-25。本轮检索“中国/膝骨关节炎/阶梯治疗/康复”“knee osteoarthritis / cartilage / synovium / infrapatellar fat pad / single-cell / spatial / proteomics”，追查 PubMed 原始研究、临床试验登记、指南发布方和 GEO 原始系列。不是系统综述；没有下载原始读段、重算表达、重做临床统计或完成全库撤稿排查。

[数据集与研究空白索引](datasets-and-gaps.md)
