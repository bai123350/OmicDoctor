# 遗传性血色病｜从基因、表达和 MRI 到人群结局

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [研究时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

## 从家系突变走到器官，而不是将所有“组学”拼成因果

**第一层，人类遗传确定候选病因。** 1996 年定位 HFE 时使用的是临床患者集合而非人群随机样本；随后 TFR2、HAMP、HJV、SLC40A1 家系揭示“铁过载”可来自不同遗传环节。家系共分离能缩小病因范围；某个变异在单一转诊病例中出现则远远不够。中国病例的非 HFE 信号帮助确定下一步判读优先级，不能替代变异分级或估计外显率。[Feder 等：HFE 定位](https://pubmed.ncbi.nlm.nih.gov/8696333/) · [TFR2 家系研究](https://pubmed.ncbi.nlm.nih.gov/10802645/) · [HAMP 与幼年型血色病](https://pubmed.ncbi.nlm.nih.gov/12469120/) · [HJV 幼年型血色病研究](https://pubmed.ncbi.nlm.nih.gov/14647275/) · [SLC40A1 家系研究](https://pubmed.ncbi.nlm.nih.gov/11431687/) · [中国登记队列：32 例病例原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8479922/)

**第二层，组织表达和蛋白功能补足方向。** 肝脏 HAMP RNA 与铁指标的关联反映转录调控；铁调素直接作用 ferroportin 的实验解释了胞外肽如何改变细胞铁输出。Hfe 小鼠与饮食铁负荷小鼠的肝和十二指肠表达并不等价：相同组织铁升高也可能伴随不同的调控背景。原始芯片是组织平均值，不能推出某个具体细胞“表达升高”，也不能把 hepcidin RNA、蛋白浓度、ferroportin 膜表面丰度与细胞铁流量画成同一个量。[人肝 hepcidin 表达研究](https://pubmed.ncbi.nlm.nih.gov/12606179/) · [Nemeth 等：hepcidin 与 ferroportin](https://pubmed.ncbi.nlm.nih.gov/15514116/) · [两种小鼠铁过载的组织表达](https://pubmed.ncbi.nlm.nih.gov/19787063/)

**第三层，数量性状的 GWAS 不是临床基因报告。** 普通人群的铁蛋白、血清铁、TIBC、TSAT 可能共享位点但含义不同。MRI-LIC 的 GWAS 更靠近肝组织负荷，复制队列仍不能替代受控功能实验。读一个位点先问“人群研究的性状是什么”，再问“与罕见家系疾病的机制是否一致”。不能把相关位点附近的基因都标成 HH 致病基因。[Bell 等：铁稳态的多队列 GWAS](https://doi.org/10.1038/s42003-020-01575-z) · [人群肝铁 MRI 的 GWAS](https://pubmed.ncbi.nlm.nih.gov/31226389/) · [BIOIRON 分类建议](https://pmc.ncbi.nlm.nih.gov/articles/PMC11022970/)

**第四层，病理和临床结局要求真实独立的患者。** HCC 数据中的 3 个 HH 病因记录来自肿瘤，局部表达受肿瘤分期、肿瘤细胞比例和微环境影响。对比它们与正常肝，得到的是多种差异的合成，而非纯粹的 HFE 效应。免疫研究的 10 人 CD8 探索队列同样不能给出可靠的空间因果链。更强的证据需要同一供体病理、基因型、铁负荷、细胞状态及治疗时间可以彼此对上。[GEO：GSE50579](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE50579) · [人 CD8 T 细胞与 HFE 铁负荷研究](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0124246) · [GEO：GSE136103 肝硬化细胞图谱](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136103)

**第五层，2026 年的功能救援是什么证据？** Hamann 等在携带相应 Hfe 变异的模型小鼠和患者来源 iPSC 衍生细胞中检验变异纠正、表达和铁稳态。不同模型的测量对象、效率及随访不同；细胞中改正变异的比例不是受试者治愈率。尚不能据此得出人体递送、安全性、长期器官获益或优于标准放血。[Hamann 等：HFE 变异的模型研究](https://pubmed.ncbi.nlm.nih.gov/42269836/)


## 可用数据：文件能否拿到，决定可以回答什么

下表将受控数据、公开矩阵、公开元数据与论文附表分开。**实际核验**仅限下列文件和字段，不表示已重做完整统计分析；申请入口可访问不等于已取得个体记录。

| 资源与入口 | 单位、访问与本次核对 | 适合/不适合的问题 |
|---|---|---|
| [GEO：GSE17969](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE17969) · [两种小鼠铁过载的组织表达](https://pubmed.ncbi.nlm.nih.gov/19787063/) | 小鼠全组织芯片。实际下载 [Series Matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE17nnn/GSE17969/matrix/GSE17969_series_matrix.txt.gz)，读出 **46,632 探针行 × 19 GSM**；肝 10、十二指肠 9。研究为 10 只雄鼠，基因敲除 3 / 野生型 2、铁饮食 3 / 对照饮食 2；肠组少 1 个敲除样本。 | 适合比较同一组织遗传性与饮食性过载响应；19 个器官条目不是 19 只动物，探针不是 46,632 个基因；不是人的基因型、药物反应或患者配对。 |
| [GEO：GSE50579](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE50579) · [肝癌表达与预后研究原文](https://pubmed.ncbi.nlm.nih.gov/22689435/) | 人肝癌表达芯片，实际读取 Family SOFT：80 条 GSM；[GSM1223830](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1223830)、[GSM1223845](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1223845)、[GSM1223865](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1223865) 的 etiology 明写 genetic hemochromatosis，标题 HCC040/HCC056/HCC058，样本类型均为 HCC。原系列含肿瘤、正常肝、细胞系和重复测量。 | 可定位 HH 相关肝癌末端组织；不是 80 名血色病患者，更不是 3 对脱铁前后活检。元数据未逐例给出具体 HFE 致病基因型，不能从标题擅自补全。 |
| [英国和爱尔兰的地区风险研究（2026）](https://pmc.ncbi.nlm.nih.gov/articles/PMC12868708/) · [附表 Data 3：分区与等位基因](https://pmc-oa-opendata.s3.amazonaws.com/PMC12868708.1/41467_2025_65511_MOESM4_ESM.xlsx) · [附表 Data 5：医疗编码](https://pmc-oa-opendata.s3.amazonaws.com/PMC12868708.1/41467_2025_65511_MOESM6_ESM.xlsx) | 可直接下载地区汇总表。已打开并复算：附表 3 西北爱尔兰行 1,725 人、C282Y 等位计数 468；q = 468/(2×1,725)，q² ≈ 1.840%（约 1/54）。附表 5 柴郡与默西赛德：6,635/1,924,680 ≈ 0.345%（约 1/290），是该行 White British 分母和 E83.1 编码人数。 | 前者 q² 是 Hardy–Weinberg 条件下由等位频率估算的纯合比例，不是点名 468 位病人；后者编码“铁代谢障碍”，不单指分子确认 HH。两行不同地区、祖源和定义，不能相除得到漏诊率。 |
| [HEIRS 多族群筛查原文](https://pubmed.ncbi.nlm.nih.gov/15858186/) · [NHLBI BioLINCC：HEIRS 数据与材料](https://biolincc.nhlbi.nih.gov/studies/heirs/) | 北美多族群筛查。BioLINCC 目录分 screened-only 99,623、cases 1,678、controls 641；有研究说明和申请入口。此次未取得个体数据或生物样本。 | 可按方案设计第一阶段筛查与后续临床评估的研究。归档病例分层不是“1,678 位 C282Y 所致确诊患者”；初筛、二阶段检查和归档样本人群不能混用或简单相加。 |
| [Bell 等：铁稳态的多队列 GWAS](https://doi.org/10.1038/s42003-020-01575-z) | 多队列铁代谢 GWAS。铁蛋白 246,139、铁 163,511、总铁结合力 135,430、TSAT 131,471；这是各性状有效样本，不是同一个分母。56 个相关位点中 46 个为新位点。阅读原文与数据声明，未获取个人表型。 | 用于铁通量相关位点和跨性状比较，不用于把普通人群每个风险等位判为单基因致病；同一研究的四个性状不等于四个独立患者队列。 |
| [人 CD8 T 细胞与 HFE 铁负荷研究](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0124246) · [人 CD8 研究补充表 S1](https://doi.org/10.1371/journal.pone.0124246.s002) | 血色病外周 CD8 T 细胞研究。人类发现组挑选 10 位：6 位重度/低 CD8 与 4 位较轻/正常或较高 CD8；另有小鼠实验。论文与补充表可访问，S1 是临床变量相关性资料，不是 10 人完整原始表达矩阵。 | 可列免疫表型假设；分组同时用了铁表现与 CD8 数量，不能断言表达差异是 HFE 的直接效应，也不是单细胞空间图谱。 |
| [人群肝铁 MRI 的 GWAS](https://pubmed.ncbi.nlm.nih.gov/31226389/) · [UK Biobank：至 80 岁累积外显率](https://pubmed.ncbi.nlm.nih.gov/38479735/) · [UK Biobank 数据申请](https://www.ukbiobank.ac.uk/use-our-data/) | 人群 MRI 肝铁 GWAS：UKB 8,289 人发现、IMI DIRECT 1,513 人复制（不是附加的 UKB 病例）。另一个 UKB 至 80 岁的分析使用 451,270 人。个体基因型、影像、医疗联结受控；这次只核对公开论文。 | 在伦理与访问批准后可研究基因型、铁表型与临床事件；同一 UKB 不同论文可能共享参与者，不应当作彼此独立的外部验证。 |
| [GEO：GSE136103 肝硬化细胞图谱](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136103) | 人肝硬化单细胞**旁证**，入口包含人肝/血及小鼠等不同部分；核心人肝比较 5 健康、5 肝硬化。未验证出可配对的 HH 患者基因型、定量肝铁与空间坐标。 | 可用作肝内非实质细胞/纤维化相关状态参照；不能把通用肝硬化、HCC、单细胞与“遗传性血色病特异空间组学”画等号。 |

**小样本核对如何复现：** 解压 GSE17969 的矩阵时，只统计 series_matrix_table_begin 与 end 之间的数据，首行 ID_REF 不计入探针；按 Sample_title 中 Liver/Duodenum 和组别汇总。GSE50579 先按每个 ^SAMPLE 分段，再匹配 etiology 字段，而不是全文搜索 HFE 次数。地区附表 3、5 分别查等位数与编码人数，并记下单位。下载的两份 XLSX 的 MD5 分别为 `aeeed61299558a1ef01961148b9cdabd`、`55bd89a7f5e63b175810b64d27c73a85`；它们是发表时的汇总表，无个体身份资料。[GEO：GSE17969](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE17969) · [GEO：GSE50579](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE50579) · [英国和爱尔兰的地区风险研究（2026）](https://pmc.ncbi.nlm.nih.gov/articles/PMC12868708/)

## 研究空白：不足的是哪一级证据？

| 待解决问题 | 目前有什么、缺什么 | 可检验的设计与判读边界 |
|---|---|---|
| 中国及东亚的非 HFE 型真实分布？ | 现有 32 例以转诊病例为主；英爱分区等位图谱拓展了欧洲地理差异，并没有填补中国普通人群抽样。[中国登记队列：32 例病例原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC8479922/) · [英国和爱尔兰的地区风险研究（2026）](https://pmc.ncbi.nlm.nih.gov/articles/PMC12868708/) | 在定源人群内分阶段测 TSAT/SF、核实肝铁和继发原因；分开报告确立致病组合、候选与 VUS，公布各步流失人数及祖源。 |
| 哪些纯合者会进展到不可逆器官损伤？ | 诊断编码、肝癌、MRI 肝铁以及纤维化各自回答不同问题；UKB 的多项分析并非独立队列。[HealthIron 人群随访原文](https://doi.org/10.1056/NEJMoa073286) · [UK Biobank：至 80 岁累积外显率](https://pubmed.ncbi.nlm.nih.gov/38479735/) · [UK Biobank：肝恶性肿瘤与 C282Y](https://pubmed.ncbi.nlm.nih.gov/33231665/) | 在独立人群按年龄/性别及脱铁史分层，按时序获取 LIC、肝硬度、临床结局；同时处理竞争死亡、转诊偏倚、代谢/酒精和既有治疗混杂。 |
| 肝细胞铁负荷如何联系巨噬细胞和星状细胞状态？ | 本次定向核查未找到同时包含明确 HH 致病基因型、对应肝铁、病理分区和可下载空间坐标的人类队列；已有小鼠芯片、3 例病因标注的肝癌和非特异肝硬化旁证。不是宣称世上没有数据。[GEO：GSE17969](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE17969) · [GEO：GSE50579](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE50579) · [GEO：GSE136103 肝硬化细胞图谱](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136103) | 明确供体、分区、铁染色/校准 LIC、纤维化阶段和治疗时间，设年龄代谢相近的非 HH 铁过载对照；按供体而非细胞或空间点计算独立样本。 |
| 新型调铁疗法的效益是否大于减少放血？ | 16 人 rusfertide 短期无同期对照，新登记 vamifeport 尚无结果；模型中的变异纠正不是人的长期随访。[Rusfertide：HH 维持治疗Ⅱ期试验](https://pubmed.ncbi.nlm.nih.gov/37863080/) · [ClinicalTrials.gov 登记 NCT07332091](https://clinicaltrials.gov/study/NCT07332091) · [Hamann 等：HFE 变异的模型研究](https://pubmed.ncbi.nlm.nih.gov/42269836/) | 随机比较、标准化放血阈值；区分减少操作次数、LIC、疲劳、贫血/安全性、撤药后复发及远期器官结局，报告退出及缺失 MRI。 |
| 能否解释免疫差异，而非仅把 CD8 当伴随现象？ | 人 CD8 发现组已按表型挑选；重度与低计数同时分组，相关性不能识别方向。[人 CD8 T 细胞与 HFE 铁负荷研究](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0124246) | 同一基因型按铁负荷连续入模，考虑治疗、感染和年龄，纵向同人测 CD8 组成；独立人群验证，避免将“血中细胞少”等同于“肝内免疫抑制”。 |

> 证据核对：2026-12-28。本文用于医学教育，不能据此自行确诊、放血、补铁、停药或调整随访。
