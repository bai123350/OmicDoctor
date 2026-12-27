# 混合型肝细胞–胆管癌｜多组学、可用数据集与当前研究空白

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据集](omics-research.md) · [数据集直达](datasets-and-gaps.md) · [发现时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 公开证据初版 · 2026-12-27 核查。用于理解论文和就诊沟通，未经临床个案评估，不是诊断或处方。

## 先定义问题，再选择数据

“混合”可指同一结节两种形态，也可指过去论文中同一患者的两个独立结节。表达矩阵还有第三种“混合”：一个 bulk 标本甚至一个 Visium spot 中本就含多种细胞。**组织混合、患者分组与测量混合不可互换。** 先核病理定义，再核患者、病灶、区域、切片、文库和测量单元六级索引；只在独立患者层面验证泛化。[共识](https://pubmed.ncbi.nlm.nih.gov/29360137/) · [2019 年组织与测序](https://pubmed.ncbi.nlm.nih.gov/31130341/) · [2021 年 Visium](https://doi.org/10.1126/sciadv.abg3750)

## 可用数据集与实际访问层级

|入口及对应论文|疾病、标本、平台与分母|怎样用；限制在哪里|
|---|---|---|
|[GSE35306](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE35306) · [PMID 22696594](https://pubmed.ncbi.nlm.nih.gov/22696594/)|人切除肝肿瘤；GPL6244 表达芯片，20 混合癌、7 HCC、3 iCCA，30 个数组。三组都是肿瘤，不是 3 个正常肝。|实读[处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE35nnn/GSE35306/matrix/GSE35306_series_matrix.txt.gz)：33,297 个探针集行 × 30 列；样本记录说明为 RMA，第一行值含小数。CEL 原文件另列（未拉取）。适用芯片模型，不能当 UMI。|
|[GSE15765](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE15765) · [PMID 20395200](https://pubmed.ncbi.nlm.nih.gov/20395200/)|人、GPL571 芯片；70 HCC、13 胆管癌、7 混合型的组织表达；系列合计 90 份，独立供体和病灶配对需逐项查。|实读[系列矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE15nnn/GSE15765/matrix/GSE15765_series_matrix.txt.gz)：22,277 个探针集 × 90 份；如 [GSM395722](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM395722) 标本来源为混合癌，其 description 使用较泛的 HCC 描述，分组不要只匹配这一列。不同平台先做探针注释，不可按行号合并。|
|[GSE290614](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE290614) · [PMID 40637792](https://pubmed.ncbi.nlm.nih.gov/40637792/)|人肝组织 bulk RNA；正常、HCC、iCCA 和三种 Notch 状态混合癌，6 组各 3 个记录；9 份混合癌测序不等于论文的全部 35 例。|实读 [TAR](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE290nnn/GSE290614/suppl/GSE290614_RAW.tar)：18 个压缩 TXT，去表头后每份 43,424 行、符号唯一、顺序一致，值均为非负整数。名叫 RAW.tar 但里面是处理过的 HTSeq 计数，不是 FASTQ；GENOME 为 GRCh38。Rep 和文件名不是供体 ID，生物学独立性与是否配对需核对。|
|[EGAS00001003093](https://ega-archive.org/studies/EGAS00001003093) · [Xue 2019](https://pubmed.ncbi.nlm.nih.gov/31130341/)|人肝肿瘤/匹配非瘤；研究 133 位，历史分类纳入分离型。WGS [5181](https://ega-archive.org/datasets/EGAD00001005181) 为 25 人 54 份；RNA [5182](https://ega-archive.org/datasets/EGAD00001005182) 为 77 位混合癌的 97 份肿瘤另加 2 份 HCC；WES [5183](https://ega-archive.org/datasets/EGAD00001005183) 为 121 人 291 份。|EGA 受控，需申请；元数据与论文已核，不转存序列。模态分母可能重叠，严禁相加。拟做克隆比较须用同患者分区并以正常样本排除胚系，不用表达相似冒充克隆树。|
|[HRA000437](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA000437) · [2021 空间原文](https://doi.org/10.1126/sciadv.abg3750)|人，10x Visium 与同系列 WES；7 位原发肝癌（5 HCC、1 iCCA、1 混合癌），合计 21 张切片、84,823 spots。混合癌 cHC-1 有 N（非瘤区）、L（交界）、T（瘤内）三张。|[HRS119120](https://ngdc.cncb.ac.cn/gsa-human/browse/sampleDetail/HRS119120) 对应 cHC-1L 及个体 HRI077813；三张是同一人。原文给出 [stCancer 工具](http://lifeome.net/software/stcancer)，作者[处理数据入口](http://lifeome.net/supp/livercancer-st/data.htm)；本轮未验证全套坐标与矩阵下载，不称完成新分析。背景非瘤区非独立健康人；不要跨片连续拼接做邻居。|
|[HRA002304](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA002304)、[HRA005348](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA005348)、[PXD044778](https://www.ebi.ac.uk/pride/archive/projects/PXD044778) · [Zhou 2023 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10661180/)|同一研究的受控核酸数据及蛋白组入口。单细胞 P121–127 七位（3 iCCA、2 HCC、2 混合癌 P126/P127），肿瘤、癌旁及血液等；P126 另有转移淋巴结。27 份 scRNA/V(D)J 中，22 份围术期样本的 247,515 个细胞用于初始聚类；其中 96,770 个来自两位混合癌患者，非全是肿瘤细胞。|新取的空间切片是另两位 P128（HCC）、P129（iCCA），共 5 份，**不是混合癌空间样本**。组织 bulk 多组学、蛋白组不是单细胞同细胞测量；补充数据 1 查标本映射，补充数据 2 查原图源数据。论文明确原始序列须申请、限非商业用途，本轮未下载；PRIDE 数据不能自动与细胞逐个配对。|

**两个最小复核例子。** GSE35306 的 HC1–HC20 是混合型标本，不应把前缀 HC 误作纯肝细胞癌；先按实际序列标题/来源重建三组再对照原文。GSE290614 的 GSM8818206 是 G2_3，G2 对应本研究的 Notch-responsive 状态。先以 GSM 对齐 sample table，用 count 文件第一列作为基因键；两个正常对照文件名含 N3_1/N3_2，不能凭名字猜是否同一供体。这里只核过文件与维度，未计算差异、未下载受控 FASTQ、未复现生存模型。[芯片原文](https://pubmed.ncbi.nlm.nih.gov/22696594/) · [Notch 原文](https://pubmed.ncbi.nlm.nih.gov/40637792/)

## 如何把机制证据接起来

**遗传克隆。** 同一患者多个区域共有改变，意味着共祖更可信；某变异只在一侧可见也可能来自纯度、深度或取样误差。2019 年研究在 combined/mixed 类中支持同一克隆，在 physically separate 类既见共祖也见不同起源；后者并非现行严格定义下的同结节病例。2019 年另一组对 20 个肿瘤做靶向检测，9 个可分区；TERT 启动子突变在两种区域的共享与部分局部扩增形成对照。两项设计、平台、分类均不同，不能用“克隆相同”证明同一细胞向另一种细胞转化的方向。[Xue](https://pubmed.ncbi.nlm.nih.gov/31130341/) · [分区面板](https://pubmed.ncbi.nlm.nih.gov/30690729/)

**通路与方向。** 2012 芯片检测到的 Wnt/TGFβ 程序同时可能反映肿瘤分化与间质含量；转录活性不能等同某受体正在与某配体物理结合。2022 年鼠模型的谱系追踪与 IL-6 干预提供特定慢性炎症模型的来源证据；2026 年另一项小鼠和人标本研究关联线粒体融合、ROS 与 HNF4α/HES1 两种分化程序。小鼠有干预，人组织主要是分区观察；两种模型能解释不同路线，不能称所有患者都有同一病因，也不能据此推荐人体药物。[芯片](https://pubmed.ncbi.nlm.nih.gov/22696594/) · [2022 小鼠研究](https://pubmed.ncbi.nlm.nih.gov/35988690/) · [2026 PNAS](https://pubmed.ncbi.nlm.nih.gov/42048452/)

**空间与微环境。** 2021 研究的 55 µm 点位常含多个细胞。一个点既有 KRT19 又有肝细胞标志，既可能是区域交界也可能只是相邻细胞共被捕获。回到病理区域看组织分布，再用独立的原位方法区分定位；不能只读 UMAP 或配体受体打分就认定单细胞“双谱系”或细胞直接通信。2023 研究还给出免疫受体组与切片定位，只有在病种、患者、组织区与模态明确后才是同一问题。[2021 空间论文](https://doi.org/10.1126/sciadv.abg3750) · [2023 单细胞与空间](https://pubmed.ncbi.nlm.nih.gov/37985711/)

## 当前研究空白：缺失的证据是什么，怎样验证

|现有观察及缺口|可检验的问题、单位和对照|
|---|---|
|针芯会漏掉另一种成分；旧研究联合敏感度仍仅 60%。[诊断队列](https://pubmed.ncbi.nlm.nih.gov/31544304/)|在接受切除且术前不确定的人群，用影像引导不同区域取材，与常规单区流程比较；切除病理作为参照，预先记录不足量、并发症和多少次改变治疗。按患者和中心留出，不能把同一肿瘤的针芯分到训练与测试。|
|混合癌直接 Visium 示例只有一位，而新图谱的空间环节来自别的组织型。[空间](https://doi.org/10.1126/sciadv.abg3750) · [单细胞](https://pubmed.ncbi.nlm.nih.gov/37985711/)|拟检验边缘细胞状态时，需多位现代定义混合癌，每人按同样病理规则标注两种成分、过渡区与邻近肝，保留切片内的空间结构并做患者层重复；纯 HCC、纯 iCCA 为单独比较。缺乏患者重复时仅描述个案。|
|NOTCH 高表达、免疫高组与结局相关，未等同于该药有额外疗效。[Notch](https://pubmed.ncbi.nlm.nih.gov/40637792/) · [免疫](https://pubmed.ncbi.nlm.nih.gov/34785581/)|独立队列锁定表达阈值并盲读，分别比较预后与不同治疗的交互；按治疗前患者抽样，校正肝功能、分期、肝炎及血管侵犯。用相同基因划组后在原数据“验证”不足。|
|临床 panel 中“潜在可行动”不是接受治疗，更不是已获益；不同面板病例可能重叠。[2021 面板](https://pubmed.ncbi.nlm.nih.gov/34476330/) · [2026 队列](https://pubmed.ncbi.nlm.nih.gov/41564818/)|建立病理复核→DNA/RNA 确认→实际匹配用药→可评估患者→客观反应的分母链；与同线别可行标准方案对照。未核独立性之前不合并人次；报告未匹配原因、无可评价者与毒性。|
|真实世界 GCD 研究按组织型比较同一治疗；EA2205 注册实际仅 4 人且无公开结果。[研究](https://pubmed.ncbi.nlm.nih.gov/42413329/) · [登记](https://clinicaltrials.gov/study/NCT05211323)|仍需以本病确诊患者为总体，比较治疗策略而非比较 HCC/CCA 名称；预设独立影像复评、PFS/OS、安全性与失访，分层考虑病理取材和肝功能。注册状态不能代替疗效。|

**检索边界（2026-12-27）。** 使用 cHCC-CCA、cHCC-ICC、combined hepatocellular cholangiocarcinoma、combined hepatocholangiocarcinoma、混合型肝细胞胆管癌等组合，回查 PubMed/Europe PMC 原文与文摘、期刊资料、国家指南、EASL、美国移植评审指导、ClinicalTrials.gov、GEO/EGA/GSA 与对应论文。不同年代的纳入条件已另标；不能到达受控原始文件的明确保留，未作系统综述或个体诊疗审查。
