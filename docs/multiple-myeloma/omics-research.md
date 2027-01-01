# 多发性骨髓瘤｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，临床主干核对 2026-12-24；产品单细胞、蛋白数据及试验登记补核 2027-01-01。以成人骨髓克隆性浆细胞肿瘤为主；MGUS 和冒烟型仅作为鉴别和进展前驱。孤立性浆细胞瘤、AL 淀粉样变、MGRS、淋巴浆细胞淋巴瘤不是活动性骨髓瘤的别名。 不替代面诊、诊断或处方。

## 可用数据集｜先选择问题，再下载对应数据

① 想看 MGUS/SMM 至活动性疾病的免疫环境：[GSE124310 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE124310) 含 32 个骨髓样本条目，来自 22 名不同疾病阶段参与者和 9 名健康供者，约 4.08 万个微环境细胞，不是每人有完整纵向。样本示例 [GSM3528753 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3528753) 是 CD138 阴性部分的过滤表达矩阵；GEO 的 RAW.tar 名字不等于 FASTQ，提交者称原始测序因隐私拟交 dbGaP，不据此认定所有原始文件可直接下载。按供者和分选方案聚合，再比较细胞组成；NK、GZMK 记忆 T 细胞和 CD14⁺ 单核细胞的阶段性发现见[前驱阶段骨髓免疫单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/33409501/)。

② 想看旧治疗时代的浆细胞表达与预后：[GSE24080 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE24080)，抗 CD138 免疫磁珠富集的骨髓浆细胞表达芯片，不是全骨髓单细胞。研究设计是 TT2 训练 340 人、TT3 验证 214 人；官方记录有 559 个 GSM，不把条目数当独立受试者。临床表与芯片包可分别定位；两年里程碑的 OS/EFS 二分类不能冒充未截断生存时间，两个总治疗方案也不能当现代随机药物比较。

③ 想看患者间 DNA/RNA 分型：[CoMMpass 前瞻性队列原始论文](https://www.nature.com/articles/s41588-024-01853-0) 为新诊断 CoMMpass 前瞻性观察队列，基线 1,143 人，不是每人每次皆有全套组学。例如其表 1 基线拷贝数分析 n=871。临床变量与基因组、转录组的对应需用受试者和采样时间映射。可由[NCI GDC：MMRF 项目入口](https://gdc.cancer.gov/about-gdc/contributed-genomic-data-cancer-research/foundation-medicine/multiple-myeloma-research-foundation-mmrf)查文件分类；个体级受控文件经[dbGaP CoMMpass phs000748.v7.p4](https://dbgap.ncbi.nlm.nih.gov/study/phs000748.v7.p4/)申请，不把“项目可检索”写成“全量基因组免登录下载”。

④ 想复现 CAR-T 后持久血细胞减少的空间微环境：[GSE288357 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288357) 是回输后约 12 周骨髓活检的 scRNA-seq，17 个 GSM；[GSE288357 官方文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE288nnn/GSE288357/suppl/) 列有 combined_count_matrix.RDS（目录约 613M）、Seurat 对象（33G）及 Scanpy h5ad（46G）。[GSE288340 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288340) 是同研究的靶向 Xenium，19 个 GSM 条目；示例 [GSM8765697 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8765697) 提供表达 H5、坐标、细胞/细胞核边界、逐转录本表及形态图像。对[一个 Xenium 样本的 H5 表达矩阵](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM8765nnn/GSM8765697/suppl/GSM8765697_C3_cell_feature_matrix.h5)实测 HTTP 206、总长 1,589,720 字节、前 8 字节为 HDF5 文件头；只做了小范围访问核验，并未下载全套、检验所有分子或复跑统计。配套[Cheung 等配套分析代码](https://doi.org/10.5281/zenodo.23341216)。两份 GEO 合用不是两个独立临床验证队列。

⑤ 想比较治疗前产品的单细胞状态：[GSE333279](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE333279)，不是接受治疗后的患者骨髓。六个 GSM 各有公开 MEX 三件套（features、barcodes、matrix）；以样本键连接同一供者两种工艺。下表是此次实际读取的矩阵列数，六套均为 56,037 个特征，完整特征表含 CAR 和 SELL/CCR7/TCF7，条码完整读入与每份矩阵头一一核对长度，不代表全矩阵数值已复跑。

| GEO 样本 | 供者与工艺（TM＝传统） | 表达矩阵条码列数 |
|---|---|---:|
| [GSM9760132](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760132) | 患者一 CD62L | 21,019 |
| [GSM9760133](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760133) | 患者一 TM | 23,620 |
| [GSM9760134](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760134) | 患者二 CD62L | 21,227 |
| [GSM9760135](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760135) | 患者二 TM | 19,755 |
| [GSM9760136](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760136) | 健康供者 CD62L | 17,864 |
| [GSM9760137](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9760137) | 健康供者 TM | 20,527 |

合计 **124,012 个归档条码**，不是原文筛选后的 85,800 个细胞。矩阵行列顺序与压缩文件实际大小应分样本记录；不同样本即使条码相同也不能合并为一个细胞。未下载全量矩阵或 FASTQ。与同文动物实验配套的 [Olink 固定版本 1.0](https://doi.org/10.5281/zenodo.22649892) 为完整公开 XLSX，已核验：首张表 4,032 行测量记录，筛选 `SampleType=SAMPLE` 且 `AssayType=assay` 得 120 个样本标签 × 25 种分析物＝3,000 行，其中 728 行定量值为字符串 NA。不同时间点不是独立小鼠；NA、低于检测限和数值 0 不能混用。

## 单细胞并不等于全身：把克隆演化与免疫微环境分开

患者间比较可以识别常见拷贝数、易位及表达亚型，却不能说明某位个体的克隆演化。51 位患者的髂骨与影像引导下局灶多区域测序显示，同一人体内也可同时有不同位置优势克隆；因此一处骨髓穿刺不能必然代表所有溶骨或髓外灶。CD138 阳性富集利于看肿瘤 DNA/RNA，却会有意去除免疫和基质成分；反过来研究 CD138 阴性细胞也不能由其数量判断肿瘤克隆被清除。研究者在阶段性单细胞比较中观察到 NK 和细胞毒性记忆 T 细胞的组成差异；单核 MHC-II 异常与对 T 细胞的抑制还用了体外实验。人体关联、动物免疫监视证据和体外功能读出支持的是不同层面的结论，不可直接作为干预选择。[51 人多部位病灶测序研究](https://pubmed.ncbi.nlm.nih.gov/28814763/)；[CoMMpass 前瞻性队列原始论文](https://www.nature.com/articles/s41588-024-01853-0)；[前驱阶段骨髓免疫单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/33409501/)。

## 2026-12-18 原始论文：同一份起始细胞，为什么两种产品的后劲不同？

患者接受的抗 BCMA CAR-T 有时早期能清除肿瘤，随后反应却不能维持。Asherie 等把同一供者的材料分为传统产品与 CD62L 富集产品，分别看产品里 T 细胞处于什么状态、一次和反复遇到肿瘤靶标时表现如何、到了小鼠体内能否持续。起始细胞选择、培养条件及持续时间等一起变化，所以这项研究比较的是**两套工艺**，不是单独改变 CD62L 的因果实验。[正式全文与图 1–7](https://pmc.ncbi.nlm.nih.gov/articles/PMC13886014/)。

**图 2：第一次表现相似，重复挑战才拉开差距。** 首次接触时，5 对产品的杀伤和扩增在多重比较校正后未见显著差异；这不证明疗效等价。对于反复刺激的 9 对患者来源产品，读[原始表 Figure 2d](https://pmc-oa-opendata.s3.amazonaws.com/PMC13886014.1/41467_2026_80574_MOESM4_ESM.xlsx)时，先对齐同一供者的两列，只取两组都有值的 0–21 天，而不是将后期缺失天数补零。根据原表的 7 个共同时间点，先对累计细胞数取 log₁₀，再用梯形法算曲线下面积（AUC）。9/9 对的「富集 − 传统」差为正，中位差 **22.19 log₁₀(累计数)·天**；配对双侧精确 Wilcoxon P=0.00390625，与原图 P=0.0039 一致。累计数是各轮扩增率串接的指标，不是患者身体里测到的细胞数。图 2e 的 28 天对“中位数未达到”是培养体系里靶细胞重新长出的时间，不能写成患者 PFS。

![按九对产品重新计算的 AUC 配对差，全部高于零](images/cart-auc-pairs.svg)

**图 6：14 个细胞簇不是 14 个样本。** 1 位健康供者和 2 位复发/难治患者各提供两种产品；论文方法报告 85,800 个质控后细胞。CAR 阳性按各样本中转基因表达高于该样本中位数定义，不是通用的流式门控阈值。富集产品的早期记忆相关 SELL、CCR7、LEF1、TCF7 与传统产品的效应/耗竭相关表达形成对照。疾病特异性 pseudobulk 和 GSEA 只比较 **2 位患者的两对产品**。不能把数万细胞算成独立重复，也不能从单个基因的方向推断临床疗效。[图 6、补图 12 与方法](https://pmc.ncbi.nlm.nih.gov/articles/PMC13886014/#Fig6)

**图 7：测的是小鼠血浆中的人蛋白。** 这组时间序列来自 1 名患者来源产品的一次异种移植实验，每组 5 只小鼠，不是 5 名患者。给药后的信号可来自移植的人肿瘤或回输的人细胞；Olink 靶向面板本身无法区分来源。六次异种移植实验总共使用 5 位患者的产品，不能与这张图再相加。[图 5、图 7](https://pmc.ncbi.nlm.nih.gov/articles/PMC13886014/#Fig7) · [原始血浆蛋白表](https://doi.org/10.5281/zenodo.22649892)。

**与上一篇研究怎样合读？** Cheung 等在**受者骨髓**看回输后的造血恢复；Asherie 等在**回输前的产品**及培养/小鼠模型看持续活性。两者没有逐人配对，不能推断这种工艺会增加或降低患者血细胞减少。[人体后续登记](https://clinicaltrials.gov/study/NCT07333430)是开放标签单组 I 期，计划 60 人；2027-01-01 查询为招募中，未发布结果。计划数不是已治疗人数，登记不能替代对疗效或毒性的对照验证。

## 2026-12-23 原始论文：为什么有些人的骨髓在 CAR-T 后仍没恢复？

Cheung 等问的不是“哪种 CAR-T 杀瘤更强”，而是抗 BCMA CAR-T 后部分人的贫血、低中性粒或低血小板为什么持续。取样在回输后约 12 周；单细胞发现组 17 人（4 人有严重持久细胞减少、1 人早期进展），分选后质控 100,726 个细胞，初始 4 人另做配对空间分析。分选时调整了大类细胞比例，不应将测序所得比例直接等同未经处理的骨髓组分。空间验证组 15 人（10 有、5 无细胞减少），其中 8 人和发现组重叠，总共 24 个不同参与者，不是 32 人或 100,726 个独立重复。Xenium 初始 377 基因基础面板加 50 个定制基因，验证再加 50 个；面板外基因未测，不是零表达。见[Cheung 等：CAR-T 后骨髓空间炎症网络（2026-12-23）](https://www.nature.com/articles/s43018-026-01289-x)的图 1、2、4 及方法和原始数据记录。

## 从“在一起”到“有功能”：空间图和培养皿各回答了一半

研究在造血干细胞（HSC）附近看到持续存在的 CAR-T/内源 T 细胞、炎性间充质与单核细胞；间充质炎症分数越高，外周血中性粒、血小板和血红蛋白组合成的第 90 天指标倾向越低。骨髓定位、基因程序和临床血象共同支持关联，但并非从第 90 天的空间快照测得每条信号的方向与流量。研究用人来源的脂肪基质细胞与单核细胞等构建体外模型，支持 T 细胞 IFN-γ 信号与 IL-1β/IL-6 反馈，炎性环境可诱发 HSC 的衰老相关转录程序。这里的“衰老”主要指基因特征，不是已证实所有 HSC 不可逆丧失增殖能力；模型里能改变读出也不等于给患者阻断细胞因子或用清除衰老细胞药可获益。原文明示共培养未分解每一类细胞对下游程序的独立贡献。[Cheung 等：CAR-T 后骨髓空间炎症网络（2026-12-23）](https://www.nature.com/articles/s43018-026-01289-x)；[Cheung 等配套分析代码](https://doi.org/10.5281/zenodo.23341216)。

## 当前研究空白｜能用什么数据回答，仍缺什么证据

一、怎样区分会很快进展与长期稳定的 SMM？已有 2/20/20 和 AQUILA，但试验人群与常用分层并不完全重合。阶段性单细胞数据可提出免疫表型，不能代替同一位受试者治疗前的连续追踪，更不能证明该表型能选出干预净获益者。需要用留出的独立中心，在统一 SLiM-CRAB 结局、治疗暴露及随访长度下，对比简单临床模型与加入单细胞指标后校准度/假阳性是否改善。[2/20/20 风险模型](https://pubmed.ncbi.nlm.nih.gov/33067414/)；[AQUILA 随机研究](https://pubmed.ncbi.nlm.nih.gov/39652675/)；[GSE124310 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE124310)。

二、一次骨髓 MRD 阴性何时能安全减药？多灶差异、取样稀释和影像残留让单点阴性不能替代全身评估。需要分层随机比较“按连续 MRD 调整”和原标准方案，记录复发部位、PFS、总生存、感染与生活质量；不能由达到 MRD 阴性的非随机亚组推出停药安全。[IMWG 缓解与残留病共识](https://pubmed.ncbi.nlm.nih.gov/27511158/)；[51 人多部位病灶测序研究](https://pubmed.ncbi.nlm.nih.gov/28814763/)；[EHA–EMN 欧洲循证指南（2025）](https://www.nature.com/articles/s41571-025-01041-x)。

三、炎性空间生态位是前因、放大器，还是恢复失败后的表征？Cheung 的发现组和验证组有参与者重合，样本集中于一个较晚时间窗，不能确定信号先于血象下降。外部复现须独立中心、基线及治疗后多时点，并分清 CAR-T 产品、既往治疗、肿瘤负荷、感染和用药；按患者留出验证，禁止把同一供者的细胞/邻域随机拆为训练和测试。功能终点应包括造血恢复和长期造血能力，安全性须同时评估感染与抗骨髓瘤效应。[Cheung 等：CAR-T 后骨髓空间炎症网络（2026-12-23）](https://www.nature.com/articles/s43018-026-01289-x)；[GSE288340 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288340)。

四、多组学分型能否改变治疗选择，而非仅重述预后？CoMMpass 的组学与治疗在观察性队列中，需先校准于中国及其他独立人群，排除不同线别、移植选择及样本纯度偏倚；再检验特定分型与治疗之间的交互并前瞻性验证。旧芯片、全骨髓单细胞、靶向空间面板与新诊断浆细胞 WGS 回答不同问题，不宜简单拼出“大样本”或将分数直接用于门诊。[CoMMpass 前瞻性队列原始论文](https://www.nature.com/articles/s41588-024-01853-0)；[GSE24080 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE24080)；[中国诊治指南（2026 年修订）](https://pubmed.ncbi.nlm.nih.gov/42855750/)。

五、产品的“早期记忆”能预测哪位患者将持久缓解吗？现有 GSE333279 只能在同一供者内比较产品，疾病子集只有两对；配对消除部分个体差异，并未分开起始组成、培养条件等工艺差异。新队列应按供者而非细胞留出验证，记录基线肿瘤负荷、既往治疗、细胞组成与产品批次，追踪患者的持续缓解、造血恢复和感染。同一份产品的转录组、同源小鼠及图 2 供体数据**不能**当成三项独立临床验证。[原始研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13886014/) · [早期试验登记](https://clinicaltrials.gov/study/NCT07333430)。

## 证据边界与核查日期

临床资料截至 2026-12-24；产品研究、GEO/Zenodo 文件和试验登记复核 2027-01-01。以中国 2026 年修订指南、EHA–EMN、IMWG、原始随机试验、监管公告和 GEO 元数据分层；论文时间线按首次发表而非卷期，药品按相应辖区公告日期。GEO 核实了记录、样本条目及代表性文件；未重新计算差异表达、空间相关系数或临床疗效，未取得受控个体数据。本文是疾病与文献导读，并非自行确诊、用药、调整 CAR-T 方案的依据。[中国诊治指南（2026 年修订）](https://pubmed.ncbi.nlm.nih.gov/42855750/)；[EHA–EMN 欧洲循证指南（2025）](https://www.nature.com/articles/s41571-025-01041-x)；[IMWG 活动性骨髓瘤诊断标准](https://pubmed.ncbi.nlm.nih.gov/25439696/)。

## 可追溯来源

- [1997：t(4;14) 与 FGFR3](https://pubmed.ncbi.nlm.nih.gov/9207791/)
- [沙利度胺早期单臂研究](https://pubmed.ncbi.nlm.nih.gov/10564685/)
- [MGUS 自然病程队列](https://pubmed.ncbi.nlm.nih.gov/11856795/)
- [国际分期系统 ISS](https://pubmed.ncbi.nlm.nih.gov/15809451/)
- [APEX 随机研究](https://pubmed.ncbi.nlm.nih.gov/15958804/)
- [SMM 长期自然史](https://pubmed.ncbi.nlm.nih.gov/17582068/)
- [诊断前连续存储血样研究](https://pubmed.ncbi.nlm.nih.gov/19179464/)
- [骨髓瘤早期基因组测序](https://pubmed.ncbi.nlm.nih.gov/21430775/)
- [移植后来那度胺维持试验](https://pubmed.ncbi.nlm.nih.gov/22571202/)
- [IMWG 活动性骨髓瘤诊断标准](https://pubmed.ncbi.nlm.nih.gov/25439696/)
- [R-ISS 原始分层研究](https://pubmed.ncbi.nlm.nih.gov/26240224/)
- [IMWG 缓解与残留病共识](https://pubmed.ncbi.nlm.nih.gov/27511158/)
- [51 人多部位病灶测序研究](https://pubmed.ncbi.nlm.nih.gov/28814763/)
- [IMWG 影像共识](https://pubmed.ncbi.nlm.nih.gov/31162104/)
- [MAIA 初治非移植试验](https://pubmed.ncbi.nlm.nih.gov/31141632/)
- [前驱阶段骨髓免疫单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/33409501/)
- [2/20/20 风险模型](https://pubmed.ncbi.nlm.nih.gov/33067414/)
- [KarMMa 单臂研究](https://pubmed.ncbi.nlm.nih.gov/33626253/)
- [R2-ISS 分期研究](https://pubmed.ncbi.nlm.nih.gov/35605179/)
- [DETERMINATION 随机移植研究](https://pubmed.ncbi.nlm.nih.gov/35660812/)
- [MajesTEC-1 原始试验](https://pubmed.ncbi.nlm.nih.gov/35661166/)
- [PERSEUS 随机研究](https://pubmed.ncbi.nlm.nih.gov/38084760/)
- [AQUILA 随机研究](https://pubmed.ncbi.nlm.nih.gov/39652675/)
- [中国诊治指南（2026 年修订）](https://pubmed.ncbi.nlm.nih.gov/42855750/)
- [IMWG 肾损害共识](https://pubmed.ncbi.nlm.nih.gov/37414019/)
- [IKMG 单克隆免疫球蛋白相关肾病共识](https://pubmed.ncbi.nlm.nih.gov/30510265/)
- [MAIA 总生存最终分析](https://pubmed.ncbi.nlm.nih.gov/42637879/)
- [EHA–EMN 欧洲循证指南（2025）](https://www.nature.com/articles/s41571-025-01041-x)
- [IMS/IMWG 共识基因组高危分层](https://ascopubs.org/doi/10.1200/JCO-24-01893)
- [CoMMpass 前瞻性队列原始论文](https://www.nature.com/articles/s41588-024-01853-0)
- [美国 FDA：anitocabtagene autoleucel 加速批准（2026-12-21）](https://www.fda.gov/drugs/cancer-approvals/fda-grants-accelerated-approval-anitocabtagene-autoleucel-relapsed-or-refractory-multiple-myeloma)
- [美国 FDA：talquetamab 两项标签变更（2026-12-10）](https://www.fda.gov/drugs/cancer-approvals/fda-approves-two-additional-multiple-myeloma-indications-talquetamab-tgvs)
- [美国 FDA：teclistamab 单药标签（2026-12-10）](https://www.fda.gov/drugs/cancer-approvals/fda-approves-teclistamab-relapsed-or-refractory-multiple-myeloma)
- [美国 FDA：高危 SMM 达雷妥尤单抗皮下制剂（2025-11-06）](https://www.fda.gov/drugs/cancer-approvals/fda-approves-daratumumab-and-hyaluronidase-fihj-high-risk-smoldering-multiple-myeloma)
- [国家药监局 2023 年度药品审评报告：伊基奥仑赛首次附条件批准，附件表列适应证](https://www.nmpa.gov.cn/directory/web/nmpa/images/1707039824076019627.pdf#page=118)
- [Cheung 等：CAR-T 后骨髓空间炎症网络（2026-12-23）](https://www.nature.com/articles/s43018-026-01289-x)
- [Cheung 等配套分析代码](https://doi.org/10.5281/zenodo.23341216)
- [NCI GDC：MMRF 项目入口](https://gdc.cancer.gov/about-gdc/contributed-genomic-data-cancer-research/foundation-medicine/multiple-myeloma-research-foundation-mmrf)
- [dbGaP CoMMpass phs000748.v7.p4](https://dbgap.ncbi.nlm.nih.gov/study/phs000748.v7.p4/)
- [GSE288357 官方文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE288nnn/GSE288357/suppl/)
- [一个 Xenium 样本的 H5 表达矩阵](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM8765nnn/GSM8765697/suppl/GSM8765697_C3_cell_feature_matrix.h5)
- [GSE288357 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288357)
- [GSE288340 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE288340)
- [GSM8765697 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8765697)
- [GSE124310 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE124310)
- [GSM3528753 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3528753)
- [GSE24080 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE24080)
