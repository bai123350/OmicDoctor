# 从免疫浸润到空间生态：该把证据落在哪一层？

传统病理可见淋巴细胞聚集和滤泡结构受损；bulk RNA只能说整块组织某种转录本升高。升高可能源于某类细胞增多、同类细胞表达改变，或两者同时发生。例如HLA相关信号增强，可以是抗原呈递细胞比例高，也可能是部分滤泡上皮出现应激相关表达。单细胞把表达分给细胞群；空间测序增加位置，Visium的一个spot仍可包含多种细胞。没有一种技术单凭一次测量就能判定谁先致病。[单细胞研究](https://pubmed.ncbi.nlm.nih.gov/35140214/)、[空间原文](https://pubmed.ncbi.nlm.nih.gov/39003267/)。

## 三条可追溯的研究路线

**基质与免疫运输。** 2022年研究在HT组织辨认出ACKR1阳性内皮、CCL21阳性成纤维细胞和肌成纤维细胞，组织定位提示它们位于不同微区，可能为淋巴细胞从血管进入组织、形成局部淋巴样结构提供条件。该研究的16/50份bulk比较来自手术背景，不是社区志愿者的前瞻追踪。解释链是“细胞身份→位置→募集假说”，不是“血中CCL21高→确诊桥本→阻断即有效”。[研究图与原文](https://pubmed.ncbi.nlm.nih.gov/35140214/)。

**滤泡、血管与纤维母细胞的空间差别。** 2024年同时比较Graves、HT与对照，不能把所有自身免疫性甲状腺病合并。CD74和MIF在受损滤泡相关区域上调；炎性成纤维细胞偏HT，而ADIRF阳性肌成纤维细胞和部分血管特征更偏Graves。一个区域表达配体及受体不等于两种指定细胞之间已发生信号；还需验证蛋白位置、受体状态、功能方向和病人间可重复性。[正式论文](https://pubmed.ncbi.nlm.nih.gov/39003267/)。2025年组织与外周血研究显示B细胞、髓系及滤泡亚群不同；六份病变组织与仅一份正常组织的比较，容易受对照个体和解离偏倚影响。[原始研究](https://pubmed.ncbi.nlm.nih.gov/39931830/)。

**抗癌治疗相关与自发性炎症不能混为一类。** 比较穿刺标本时，免疫检查点抑制剂相关甲状腺炎中克隆扩增的细胞毒性CD8细胞及IL-21作用是该临床背景下的发现。研究使用人细胞功能证据及小鼠验证，并非在普通HT患者中进行靶向治疗试验。研究人员如要比较免疫治疗前后变化，还需有基线样本、肿瘤背景与时间；不能拿自发HT横断面当治疗前。[原始研究](https://pubmed.ncbi.nlm.nih.gov/37196065/)。

## 可用数据集：先确认“一个样本”是什么

|数据与原始研究|人群、组织及比较|实际拿到了什么；适用边界|
|---|---|---|
|[GSE248205](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE248205) · [空间原文](https://pubmed.ncbi.nlm.nih.gov/39003267/)|人手术甲状腺；40份冷冻组织（HT 11、Graves 8、其他病变旁组织21）中选8份RIN>7做Visium。实际8个GSM是HT 3、Graves 3、对照2，不是40张空间切片|实读SOFT逐条核组别并核处理归档目录。系列有约159 MiB处理包；本轮未逐片核矩阵。组织学正常对照来自手术而非无病社区样本。按供体/切片而非spot检验；2026年多个重分析仍是这批切片|
|[GSE230424](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE230424) · [肿瘤背景原文](https://pubmed.ncbi.nlm.nih.gov/39178310/)|四个人甲状腺空间样本P1–P4；P1/P2为乳头状癌伴HT，P3/P4为HT，不是HT对健康的四组验证|公开样本级矩阵、坐标、图像等；本轮实读P3（GSM7221917）四个压缩数据文件，未对其他切片重算。适于定位/对齐工程验证，不宜估计自然人群中癌变率|
|[GSE192580](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE192580) · [原始系列条目与实验设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE192580)|人甲状腺细针穿刺分选CD45阳性；3个HT与3个ICI相关文库，无健康甲状腺。h9混样不能反推出每个供体的细胞效应|直接解析处理后元数据，共6,512行：HT 3,292、ICI 3,220。归档有约11 MiB压缩count CSV；未验证全矩阵。不能从免疫细胞富集样本估计全腺体滤泡细胞的缺失率|
|[GSE218743](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE218743) · [ICI对照研究](https://pubmed.ncbi.nlm.nih.gov/37196065/)|人甲状腺穿刺；设计注明13人、10个单细胞转录组；样本表还将部分GEX和VDJ分开登记。Normal资料合并为USCpooled，不是每细胞一名对照|下载的处理元数据14,841行，HT 7,570、IRAE 4,706、Normal 2,565；10个sample标签。测序层与前一系列有重用，不把两个GSE当作独立病例队列|
|[HRA001684](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA001684) · [原始研究](https://pubmed.ncbi.nlm.nih.gov/35140214/)|中国因甲状腺肿瘤接受手术者的非肿瘤组织，16份HT和50份非HT的bulk比较。不可替代普通社区HT对健康组织|人类数据受归档访问条件约束；此处核论文及二次分析的分母，不宣称已获批、下载原始序列或重现结论。2026年14基因研究再次用该66份材料，不能算新的HT验证队列|

[早期穿刺系列元数据文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE192nnn/GSE192580/suppl/GSE192580_irae_HT_integrated_metadata.csv.gz)（SHA-256：`367926df4c55382ea4854361e910c438977bf87bf20f3433c9c60602321d1f52`）及[扩展系列元数据文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE218nnn/GSE218743/suppl/GSE218743_irae_ht_integrated_metadata.csv.gz)（`93d0757b652a35ee171b471cc820d5ee84d22bb5e562a2c9b104e93d929d49b6`）均为本轮实际解析的压缩版本。

### 实测示例：一张切片能不能真正开始分析？

GSM7221917的Matrix Market头为**36,601行特征 × 4,062列spot，4,737,757个存储条目**。features文件36,601行，barcodes文件4,062个不重复条码；位置文件无标题、4,992个不同坐标条码，其中in_tissue=1的4,062个条码与矩阵条码集合完全相同。其余930个位置是该切片位置表的组织外格点，不是930个表达全零细胞。匹配时先保留条码后缀、按条码连接，再按矩阵列重排；像素坐标不是微米。本次检查证明一个文件组轴向一致，没有复现原论文空间聚类、预后模型或细胞通信。

原始输入：[整矩阵](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7221nnn/GSM7221917/suppl/GSM7221917_P3_matrix.mtx.gz)、[条码](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7221nnn/GSM7221917/suppl/GSM7221917_P3_barcodes.tsv.gz)、[空间位置](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7221nnn/GSM7221917/suppl/GSM7221917_P3_tissue_positions_list.csv.gz)、[特征](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7221nnn/GSM7221917/suppl/GSM7221917_P3_features.tsv.gz)。矩阵压缩文件17,813,081字节，SHA-256：`55e371a73ff4c39816398006677cc40942b19de1d79ffd22f8d0ebd0e7812b3f`。

**避免跨库重数和错标供体。** 两份GEO穿刺系列均见h3、h4、h5等来源名称；不能用不同GSM/SRX号就认定为新的人。GSE192580处理元数据中的HT标签是h5/h7/h8，而SOFT的HT样本标题为h5/h6/h7；因此未经作者映射表不能按名称猜测个体。元数据CSV首行字段比数据行少一列（未命名条码），应补回首列名再统计condition，而不是让样本、条件和细胞周期整列错位。[早期系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE192580)与[扩展系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE218743)均有公开处理计数和元数据，复用时需区分原始分选、处理后保留及有无VDJ，重新按人或独立文库定义统计单位。

## 当前研究空白：什么证据还缺一环？

1. **能否从抗体阳性预测有临床意义的功能衰退？** 已有TSH及抗体的队列关联，但组织手术样本偏向特定阶段。应前瞻纳入甲功正常、不同年龄和碘环境的人，区分基线有无治疗；用多次TSH/FT4定义持续显性甲减，而非一次抗体升高。按人外部验证校准、漏检、不同随访强度带来的偏差，并与仅含基本临床变量的模型比较。[20年随访](https://pubmed.ncbi.nlm.nih.gov/7641412/)、[碘地区队列](https://pubmed.ncbi.nlm.nih.gov/16807415/)。
2. **空间信号是细胞多了，还是每个细胞的表达变了？** 在40份筛至8份的Visium队列，炎症热点可同时有大量淋巴细胞与受损滤泡。建议独立病人收集多个区室，盲法标注组织学、加蛋白或原位共定位，并对每名供体汇总病变/邻近区域差值；敏感性分析排除肿瘤邻近组织。增加spot不等于增加独立人。[空间原文](https://pubmed.ncbi.nlm.nih.gov/39003267/)。
3. **血的14基因评分能代替甲状腺局部反应吗？** 现有来源是T1D外周血导出的评分移植至HT组织。3张HT对2张对照只有10种标签分配；单侧精确置换P=0.10，不能据bulk关联宣称B细胞特异空间定位。应冻结系数、归一化及阈值，在新的同人配对HT血/甲状腺样本测量，按患者留出、校正细胞组成，在HT血样本中直接检验而非用T1D血替代。该文也明确现有代码未端到端再现其所有下游结果。[研究与限制](https://doi.org/10.3390/ijms27219698)。
4. **有没有比抗体下降更重要的疗效？** 筛选干预时区分病因、已用激素与未用、显性与亚临床；用经验证生活质量、持续甲功恶化与不良事件作终点，以足够随访、安慰剂和独立评估控制预期效应。单纯选择治疗后抗体下降者、或将手术特殊亚群推广到全人群，都不能替代随机证据。[补硒随机研究](https://pubmed.ncbi.nlm.nih.gov/38215286/)、[手术试验](https://pubmed.ncbi.nlm.nih.gov/30856652/)、[2026综述](https://pubmed.ncbi.nlm.nih.gov/42843400/)。


---

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md)
