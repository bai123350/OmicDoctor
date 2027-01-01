# 多组学：脾、血、淋巴结和胃为什么不能混作一张图

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [证据来源](sources.md) · [肿瘤总目录](../oncology/README.md)

**从基因组走向组织。** 对218位三类MZL患者的拷贝数分析，回答的是“哪些染色体区域经常增减”；NOTCH2和KLF2研究回答的是“某些脾型肿瘤携带什么序列变异”。后来的IELSG46使用303份脾标本，将多平台特征整合成包括NNK、DMT的组别，另从肿瘤浸润细胞考察微环境。NNK、DMT不是WHO新增的两个临床亚型；论文已有正式更正，复用图表须对照更正页。三篇中不同样本、平台、组织和覆盖深度下的比例不能直接相加。[PMID 21115979](https://pubmed.ncbi.nlm.nih.gov/21115979/) · [PMID 22891276](https://pubmed.ncbi.nlm.nih.gov/22891276/) · [PMID 25428260](https://pubmed.ncbi.nlm.nih.gov/25428260/) · [PMID 34653238](https://pubmed.ncbi.nlm.nih.gov/34653238/) · [纠正](https://pubmed.ncbi.nlm.nih.gov/36995700/)

**单细胞为什么还需要B细胞受体？** 脾中本有正常B细胞；若仅按CD20把所有B细胞涂为肿瘤，随后看到的“恶性细胞状态”可能部分来自正常滤泡。配对样本中可结合免疫球蛋白重排/优势克隆、细胞转录状态和组织病理核对归属，并保留未判定细胞。脾内的优势亚群未必同样出现在血液；空间spot同时覆盖多细胞，B/T富集或邻近只是局部结构的线索，不是已经证明受体结合、信号方向或药物可阻断。[PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/) · [GSE227833](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE227833) · [GSE228056](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228056)

**MALT图谱是怎样建立的？** 华西队列82位患者提供89份肿瘤组织；16份单核资料解析96,778个细胞核，9份空间标本按每一微环境类3份选取，并非随机抽9人。作者从单核亚群构建表达签名，在整合的120份肿瘤bulk上打分与分群：LME1偏基质、LME2偏炎症/淋巴浸润、LME3微环境特征较弱。相对低分不等于免疫细胞不存在。已知器官背景、取样区域与外部数据批次可能影响分类。另一项175人、17部位的EMZL基因组研究可辅助解释跨器官差异，但不能当作这个空间分类器已经前瞻验证，更不能据DNA修复通路变异直接指派药物。[PMID 42066772](https://pubmed.ncbi.nlm.nih.gov/42066772/) · [PMID 43194682](https://pubmed.ncbi.nlm.nih.gov/43194682/) · [Zenodo](https://zenodo.org/records/19388891)

**比较组怎么选？** 节内型用反应性淋巴结与滤泡性淋巴瘤作不同性质的对照；胃型应关注幽门螺杆菌与慢性炎症，脾型则需避免所有病例用整脾、对照却只用外周血。MiRNA探针强度、bulk标准化表达、单细胞计数、spot坐标是不同尺度；先按患者和标本完成对照表，再比较同一部位或配对阶段，最后才问能不能合并。[PMID 22110251](https://pubmed.ncbi.nlm.nih.gov/22110251/) · [PMID 42066772](https://pubmed.ncbi.nlm.nih.gov/42066772/) · [PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/)

## 可用数据集：从文件能做什么开始

|范围与入口|实际分母及文件|适合的问题；边界|
|---|---|---|
|脾型空间 [GSE228056](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228056) · [PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/)|4个GSM：3个病例脾和1个健康脾。公开表达、注释、坐标三个压缩TSV均已逐行读取。|可看个案中B/T细胞优势区域；并非4病例+1对照。切片是取样，spot不是独立患者，三表不能按行号拼接。|
|同项研究5′ 单细胞、免疫受体 [GSE227833](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE227833) · [PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/)|8个GSM，含3位病例的脾/血取样与健康参照。SOFT列出GEX、注释以及分别标为B与T的表；此处核过清单，未核对全量表达计数或受体配对率。|先按组织和人重建克隆型，再比脾与血状态。它与上行空间数据来自同一项研究，不能充作独立外部验证。|
|结内型miRNA和表达 [GSE32232](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE32232) · [GSE32231](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE32231) · [PMID 22110251](https://pubmed.ncbi.nlm.nih.gov/22110251/)|miRNA矩阵实读525行探针×46列样本（15 NMZL、25滤泡性淋巴瘤、6反应性淋巴结）。mRNA为配套子库，二者同属GSE32233。|比较对象不是只有健康人。探针需映射其平台/miRBase版本；论文另用61例FFPE NMZL做验证，并非46列中有61名患者。|
|三亚型DNA拷贝数 [GSE24881](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE24881) · [PMID 21115979](https://pubmed.ncbi.nlm.nih.gov/21115979/)|218人：134脾、57结外、25结内、2未定；仅33人有配对表达。GEO列有SNP阵列，未重跑CEL。|可核7q等拷贝数事件的部位差异；不能把全218人当成可做DNA/RNA配对的双组学队列。|
|MALT跨组织图谱 [Zenodo](https://zenodo.org/records/19388891) · [HRA013147](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA013147) · [PMID 42066772](https://pubmed.ncbi.nlm.nih.gov/42066772/)|华西82人89份肿瘤；89份bulk、16份单核、9份空间。实读公开bulk压缩包：22,677特征×145列；145个唯一样本键与临床表全匹配。|145是标本列：华西肿瘤89、Shi肿瘤21及参照17、Wolf肿瘤10及参照8。合计肿瘤120/参照25；整合包包含外部样本，不能再用这些样本做独立验证。|
|O2方案的组织空间子研究 [GSE337521](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE337521) · [PMID 42436125](https://pubmed.ncbi.nlm.nih.gov/42436125/)|26人接受前瞻观察治疗；空间子集只有3份FFPE（胃、甲状腺、唇部MALT），GSM9856932–34。系列页列有处理后TAR.GZ，未下载核矩阵。|不是26人空间队列，不是已构成给药前后配对。单一病例和器官几乎捆绑，不能据位置差异推断疗效差异。|

**可直接复核的文件**：[空间表达](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE228nnn/GSE228056/suppl/GSE228056_Matrix_SMZL_spatial_GEX.tsv.gz)、[注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE228nnn/GSE228056/suppl/GSE228056_Matrix_SMZL_spatial_Annotations.tsv.gz)、[坐标](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE228nnn/GSE228056/suppl/GSE228056_Matrix_SMZL_tissue_positions_coordinates.tsv.gz)、[结内型miRNA矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE32nnn/GSE32232/matrix/GSE32232_series_matrix.txt.gz)、[MALT整合bulk压缩包](https://zenodo.org/api/records/19388891/files/bulk_rnaseq.zip/content)。五份文件的长度、SHA-256及核验结果保存于[机器可读核验单](public-verification.json)。未下载者不能称为“已复现”。[GSE228056](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228056) · [GSE32232](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE32232) · [Zenodo](https://zenodo.org/records/19388891)

**空间表为什么少了1,678个点？** 表达矩阵7,116个不重复点位×36,601个基因列，去掉表达行名开头的固定“spleen_”并保留病例前缀后，与注释按键全部对应。坐标只有5,438个不同键，全部在前二表中；余下1,678个有表达、有注释、无该表所给坐标，原因未由本核验确定。不能补零，也不能把这些点当成基因未检出。齐全的点分别为三病例719、1,115、2,798，参照806；其中第一例由2,220个有注释点减至719个。只在交集上做空间测距，同时报告每人的保留比例；否则病例之间的空间统计可能受缺失覆盖影响。坐标为高分辨率图像坐标，不是未经标定即可使用的微米。[GSE228056](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228056)

**下载层级**：MALT图谱原始测序标注为HRA013147，此处没有取得原始数据或核对访问审批；不是“原始FASTQ完全开放”的声明。Zenodo版本19388891的bulk包11,409,504字节、MD5与仓库记录一致；单核包3,267,370,738字节、空间包732,300,875字节仅核实文件目录与大小，未实读。GSE337521优先使用系列页的实际补充文件清单，不以能打开GEO首页冒充矩阵已解析。[HRA013147](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA013147) · [Zenodo](https://zenodo.org/records/19388891) · [GSE337521](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE337521)

## 当前的研究空白：下一份数据要补什么？

1. **脾的空间分区能否跨患者复现？** 目前原始空间系列只有三位病例、一位参照，而且每例定位可用率不同。需要独立中心、更多非肿瘤脾及其他小B细胞淋巴瘤对照、相同解剖区的病理标注；按患者留一验证，报告低覆盖去除前后稳定性。目标是可复现的组织模式，不是把几千个点当几千名患者。[PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/) · [GSE228056](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228056)
2. **MALT微环境反映肿瘤还是正常器官背景？** 胃、唾液腺和眼附属器本就不同；三类微环境是发现模型。需要同器官、炎症/感染状态可比的非肿瘤对照，冻结分类器与阈值，按器官和中心留出独立验证。报告其对既有分期和MALT-IPI的增量，而不是在同一整合样本上再次做生存分层。[PMID 42066772](https://pubmed.ncbi.nlm.nih.gov/42066772/) · [PMID 43194682](https://pubmed.ncbi.nlm.nih.gov/43194682/) · [PMID 28720586](https://pubmed.ncbi.nlm.nih.gov/28720586/)
3. **术前血液能否代表脾内克隆？** 同一人血与组织内克隆比例和微环境可能不同；既有脾/血数据产生线索，不能替代诊断或疗效评估。宜用配对血、脾或骨髓的纵向标本和病理金标准，区分“追踪同一个克隆”和“预测该克隆将导致进展”；治疗前后记录采样间隔与抗体暴露。[PMID 38828498](https://pubmed.ncbi.nlm.nih.gov/38828498/) · [GSE227833](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE227833)
4. **结内型分类和转化风险是否可信？** 历史微阵列样本量有限，继发淋巴结受累和原发结内型易被混分。需中央复核、统一分类版本、纳入常见鉴别病种；从首诊随访，转化必须有组织证实，死亡作竞争风险，注明失访与未活检疑似病例。不可用后期转化者的肿瘤反推基线时的风险。[PMID 22110251](https://pubmed.ncbi.nlm.nih.gov/22110251/) · [PMID 39321424](https://pubmed.ncbi.nlm.nih.gov/39321424/) · [PMID 43188344](https://pubmed.ncbi.nlm.nih.gov/43188344/)
5. **药物选择是否真的取决于某个空间表型？** O2观察队列26人，对照是历史病例；空间子集3份，不能识别治疗与标志物的交互效应。应在独立、按MZL实体和治疗线别分层的有比较组研究中，预先规定反应时间、感染/血毒性及患者感受；CAR-T同时呈现单采、输注、可评价的分母和流失原因。[PMID 42436125](https://pubmed.ncbi.nlm.nih.gov/42436125/) · [PMID 43128213](https://pubmed.ncbi.nlm.nih.gov/43128213/) · [FDA细胞治疗](https://www.fda.gov/drugs/cancer-approvals/fda-approves-lisocabtagene-maraleucel-relapsed-or-refractory-marginal-zone-lymphoma) · [PMID 41692020](https://pubmed.ncbi.nlm.nih.gov/41692020/)
