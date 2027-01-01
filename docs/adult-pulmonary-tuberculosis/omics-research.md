# 成人肺结核的宿主多组学：为何血、肺与细胞不能相互替代

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md)

**全血转录组的长处是可重复抽样，短处是无法指定信号来自哪处病灶。** 2010年研究的393个转录本与影像范围相关，也观察到治疗后变化；另有用于同其他炎症疾病鉴别的86个转录本。白细胞比例变化和同类细胞内转录变化都能改变全血结果，不能把全血特征当作“患者的每个肺细胞都改变了同一基因”。高负担地区与低负担地区、活动病例与筛查人群，其验前概率和对照组不同。[原文](https://pubmed.ncbi.nlm.nih.gov/20725040/)。

**病灶、邻区和供体是三个层级。** 13名肺结核患者的44份肺标本可用于描绘病灶核心、壁和邻近肺组织的表达分布，同一患者多一块标本提高描述空间的能力，不会多出一名独立患者。[原文](https://pubmed.ncbi.nlm.nih.gov/40447570/)。在另一研究中，配对Visium与单细胞可以把混合spot与组织层次联系起来；P1/P2相邻切片相互支持，但不同切片不是同一细胞，算法给出的邻近细胞类型不是验证过的细胞接触。[论文与数据](https://pubmed.ncbi.nlm.nih.gov/40772762/)。

**识别治疗后肺损伤不能只测病原。** 单细胞/空间研究以9名结核相关手术患者、4名肿瘤切缘对照做单细胞，19,632个细胞通过质控；另一组30份空间样本分为21份当前和9份治疗后。这个对比对残余纤维化和免疫结构有价值，但切除组织本身偏重严重、持续性病变，HIV状态、药物、吸烟和手术指征也可能不同。病例中观察的成纤维细胞和髓系细胞状态不能直接推出每位患者的结局、个人用药或药物有效性。[全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767585/)及[补回遗漏作者的更正](https://pubmed.ncbi.nlm.nih.gov/41532963/)。

**为什么靶向纵向测量仍必要？** 研究队列的组织层次很细，却通常只能切一次。SMA-TB在临床试验中使用不同策略：重复采血做靶向qPCR，从基线跟踪到治疗结束后随访，分析204例结核及43名非结核对照，显示群体层面的动态而非每个人都按一条轨迹恢复。多个时间点来自同一人，不能当多位独立患者；治疗方案间未见独特转录轨迹，预测分析仍需新患者队列。[2026年12月原始研究](https://pubmed.ncbi.nlm.nih.gov/43240875/)。

## 可用数据集：入口开放，不等于每个文件都适合分析

以下仅列**人的宿主表达与组织描述**；统计单位是供体，同一人多次抽血/切片并非独立重复。只报告公共归档的汇总核验，不转存原始表达或患者级数据。芯片单位是探针，不能当唯一基因数。核查日2027-01-01。

|来源与材料|设计、分母、可用文件|可以怎样用；不能怎样用|
|---|---|---|
|[GSE19439](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19439)，英国训练，全血芯片|[实测处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE19nnn/GSE19439/matrix/GSE19439_series_matrix.txt.gz) 48,791探针×42列：活动肺结核13、潜伏感染17、对照12（BCG接种与否各6）|建基线模型时保留原训练设定；小样本不能支持临床阈值。不是单细胞计数|
|[GSE19444](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19444)，英国测试，全血芯片|[实测矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE19nnn/GSE19444/matrix/GSE19444_series_matrix.txt.gz) 48,803×54；活动21、潜伏21、对照12|同论文测试，不可再用来调参并称外部复现；与纵向子集的样本标题有共同受试者前缀|
|[GSE19442](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19442)，南非验证，全血芯片|[实测矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE19nnn/GSE19442/matrix/GSE19442_series_matrix.txt.gz) 48,803×51，活动20、潜伏31，无健康对照|可用封存阈值比较两类之间的判别；不能与健康对照诊断性能横向硬比|
|[GSE19435](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19435)，英国治疗纵向，全血芯片|[实测矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE19nnn/GSE19435/matrix/GSE19435_series_matrix.txt.gz) 48,803×33；12对照列和7名患者治疗前、开始后2个月及12个月各一列|分析配对变化而非把21列当21人；不是从初诊人群中随机判定“能否停药”的试验|
|[GSE184537](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE184537)，手术肺组织bulk RNA-seq|[论文](https://pubmed.ncbi.nlm.nih.gov/40447570/)的分析为13人44份；GEO设计记14人48份，列出处理后的表达工作簿。此轮核对记录，未重跑计数|按患者和病灶区域配对；优先追踪来源论文排除过程。邻近非病变不是健康供体，手术组也非社区新诊总体|
|[GSE296399](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE296399)及[GSE296400](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE296400)，单细胞与Visium|前者是肺病灶3位供体4份；后者4位供体4份（P1、P2、PL、LN，含非肺实质）。GEO两边均列补充TAR与BioProject；本轮只核对归档和[论文图2–3](https://pmc.ncbi.nlm.nih.gov/articles/PMC12421895/)，未重跑|P1、P2相邻切片跨技术可对读；其余不要强凑配对。Visium单位spot、不等于单细胞；同组GEO多篇引用不增加供体数|
|[GSE276083](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276083)，CosMx肺部FFPE靶向约1000基因|7名患者、7标本（3结核、4非结核分枝杆菌病，后者不是健康肺）；已实测[注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE276nnn/GSE276083/suppl/GSE276083_CosMx_annotations.csv.gz)及[名为坐标的文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE276nnn/GSE276083/suppl/GSE276083_CosMx_spatial_coordinates.csv.gz)，另实测[GSM8490672样本归档](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM8490nnn/GSM8490672/suppl/GSM8490672_Run5609_18_72_TB_csv.tar.gz)|应用于鉴别病理组织，不应用于健康筛查。GEO此条未挂论文PMID，本轮不声称独立临床验证；该项目文件的关键限制见下|

**另一套公开入口。** Mbano等将人肺单细胞与空间文件列在[Broad SCP3227](https://singlecell.broadinstitute.org/single_cell/study/SCP3227/single-cell-and-spatial-profiling-reveals-a-role-for-tuberculosis-induced-myofibroblasts-in-the-immunopathology-of-infected-lungs)。病例9人与肿瘤切缘对照4人做单细胞，30份空间材料来自另一批；没有把附近淋巴结的既有bulk验证集算作新肺样本。本轮从[论文数据声明](https://pmc.ncbi.nlm.nih.gov/articles/PMC12767585/)核对入口，未实测其全部矩阵。

**重用记账。** Berry研究的上述四个芯片子集同属[GSE19491](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19491)，不是四项独立临床试验。英国测试与纵向样本标题如同一编号加纵向后缀，是重用提示，不能把它们当作不同来源验证同一分类器。用明确探针ID交集对齐，不按行号硬拼48,791和48,803行文件；表达来自已经处理的总血细胞混合物，不是某个细胞分型的表达变化。[原文](https://pubmed.ncbi.nlm.nih.gov/20725040/)。

**CosMx 坐标实测。** 两个汇总文件各有300,841条唯一细胞记录，ID全数对应。但名为 spatial_coordinates 的文件除了ID仅有 Width、Height；两个值逐行都等于注释中的 Width、Height。那是细胞尺寸，不是组织(x,y)。不能拿这两列计算距离或邻近。回到样本级 [GSM8490672](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8490672) 的CSV归档：有表达、细胞metadata、FOV位置、多边形及转录本表；metadata实际含 CenterX_local_px、CenterY_local_px 和全局像素中心，FOV位置另列。本例表达表87,116行（含21行cell_ID=0）；去掉这21行，以 (fov, cell_ID) 为键，与metadata中87,095个唯一、全局像素质心均为有限数的细胞全部对应，覆盖21个有细胞记录的FOV；另有25行FOV位置，不能当25位患者。两张汇总表有300,841条记录不代表单一样本有这些细胞。 像素不是微米，合并不同切片前需独立坐标系/尺度信息；其他6个标本没有逐包核验。避免跨患者或跨不连续FOV制造“邻居”。

## 当前研究空白：可检验的问题

1. **真实门诊的血RNA信号能否增加诊断效用？** [Berry](https://pubmed.ncbi.nlm.nih.gov/20725040/)的病例与潜伏/健康对照并不等于连续疑诊者。[CORTIS](https://pubmed.ncbi.nlm.nih.gov/33508224/)的高危识别也未直接产生预防获益。在从未用于挑基因的连续症状就诊者中，比较现行流程与加入预设RNA阈值的流程；按患者、中心及既往结核/HIV分层，看减少漏诊、无益治疗及等待时间多少，而不仅报AUC。
2. **治疗后RNA下降是背景炎症减轻，还是识别复发的额外信号？** [SMA-TB](https://pubmed.ncbi.nlm.nih.gov/43240875/)缺独立验证。以治疗前为共同起点，在新队列预先锁定检测时点与阈值，给每人保留完整的成对测量和停药后随访；与基线影像、培养和治疗依从性比较预测增益，区分复发与再次感染。不能按抽血样本随机拆分训练测试。
3. **手术病灶的结构能否解释普通患者的长期气促？** [Mbano等](https://pubmed.ncbi.nlm.nih.gov/41489684/)的病例已接受治疗，肿瘤切缘不是正常人群；另一[切除队列](https://pubmed.ncbi.nlm.nih.gov/40447570/)的多块标本来自同人。将小样本空间发现与独立患者的影像、治疗前后肺功能和生活质量对照，留出整个中心与整个患者；相关性不能直接证明纤维化有可逆治疗靶点。
4. **空间关联能否排除几何和疾病对照造成的假象？** [配对Visium/scRNA](https://pubmed.ncbi.nlm.nih.gov/40772762/)仅两例相邻切片跨模态；[CosMx](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276083)只有3例结核、4例非结核分枝杆菌病。需独立、有病理界定区域的切片，统一尺度，用真实坐标、同一组织内对照和患者层汇总复核。阳性细胞更多不代表变强的细胞通信，也不是临床鉴别诊断试验。
5. **近患者检测改善了诊疗还是只改善灵敏度？** [MiniDock七国准确性研究](https://pubmed.ncbi.nlm.nih.gov/42054680/)以培养作参照，并非随机实施试验。基层连续疑诊者中比较转诊漏失、首次有效治疗时间、失访、无谓治疗和花费；应预设无痰者、既往TB、免疫抑制亚组及本地设备可及性，不能从阳性率推定净获益。
