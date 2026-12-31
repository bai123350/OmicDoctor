# 卵巢原发黏液性癌｜可用数据集与当前研究空白

[专题首页](README.md) · [临床及报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [发现时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 可用数据集：从可取得的文件出发

以下为人组织或人来源模型；GSM 是归档单位，不自动等于患者、重复或独立队列。只列链接和聚合统计，不转存表达矩阵或患者逐行记录。文件状态于2026-12-31核查。

| 研究与入口 | 病理、实验对象和实际分母 | 可获得什么与怎样使用 |
|---|---|---|
| [GSE203611](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203611) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9751776/) | 人FFPE组织，NanoString PlexSet靶向面板；634名起始，1个校准样本和29个QC未过者排除，604名最终分析：333原发癌、151交界性、65上消化道、55下消化道。发现平台与本面板有54份样本、7个基因重合，不是全体独立外部验证。 | [实测处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE203nnn/GSE203611/matrix/GSE203611_series_matrix.txt.gz) 压缩95,831字节，40行×604列，按行实际逐一核：19行每行604个数值，另外21行全空，含8个NEG、8个POS及5个其他探针。不可补零或当成全转录组原始计数。按每列键名读 diagnosis_analysis、study、pattern_of_invasion，不要按固定行号取临床分组。 |
| [GSE6008](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6008) · [样本记录示例](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM139434) | 人卵巢组织，Affymetrix U133A；99份肿瘤中13黏液性、37内膜样、41浆液性、8透明细胞，另4正常卵巢。旧组织命名与新中央病理复核不能直接等同；与本库内膜样癌主题引用的正是同一系列。 | [实测矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE6nnn/GSE6008/matrix/GSE6008_series_matrix.txt.gz) 22,283个探针×103份组织，7,927,357字节。组名来自 metadata，处理值已经归一化变换（不是UMI）。13个MOC不能单独承担高维预后模型验证，正常整卵巢也不是纯正常黏液上皮。 |
| [GSE310580](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE310580) · [正式论文](https://pubmed.ncbi.nlm.nih.gov/42508406/) · [代码版本](https://doi.org/10.5281/zenodo.20408260) | 人FFPE甲基化阵列。研究描述六机构58 MOC、38卵巢外来源转移、18交界性；另用389外部图谱。独立三院验证21 MOC＋24转移，使用EPICv2。 | 已核GEO记录162个GSM、GPL23976/GPL33022两平台，列有开发与验证β值文件、RAW.tar；未下载重跑。162不是独立验证人数，外部公共参照也不是MOC。对齐探针与参考版本，再拆内部开发和真正外部病理金标准。 |
| [EGAS00001003545](https://ega-archive.org/studies/EGAS00001003545) · [Cheasley等全文](https://www.nature.com/articles/s41467-019-11862-x) | 经病理筛选定义255例原发癌总队列，并非人人都有全套模态。外显子部分：48癌、9交界性、5良性；含既往发表的24个肿瘤，另有不同分母的WGS、靶向深测和拷贝数分析。 | 论文把外显子与RNA测序存EGA，需按受控访问条件申请；未申请、未下载。公开补充表可追溯分析分组，勿将[先前研究](https://pubmed.ncbi.nlm.nih.gov/26257827/)当成完全独立复制。 |
| [配对区域研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13815992/) · [药物模型研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13859192/) | 第一项31个肿瘤58区域，配对成分21个肿瘤，其中只有6个有完整良性/交界性/癌三联；第二项4人提供5个细胞系及相应类器官，TG043/TG050来自同人不同时间。 | 两篇均报告数据需向作者合理申请，不是公开下载的单细胞对象或药效临床队列。未联系作者。可从已发表聚合结果界定待检验假设，不能把同人多区、多个孔或时间点当独立病例。 |

**压缩原件 SHA-256。** GSE203611：`b9bb0b67e41bb136e2e295973faf879b56a75b2c9f14d4c75c465f81ee3d4faa`；GSE6008：`4ed262886c96903bf93b93231c4658023feb1dd64df9d7caeb39ec0a06d5f63a`。

**怎么复现第一步。** 以 GSE203611 为例，先按GSM逐列解析所有以“字段名: 值”组织的特征，按 diagnosis_analysis 核对四组总和，再连接平台GPL注释将探针转基因；不能把 NEG/POS 当生物学零表达。处理流程用选定管家基因在log2空间中心化，存在负数，并非表达量为负。先按 study 分层观察可用病例/终点，再固定检测算法做留中心验证。GSE6008的13份黏液性组织不含同设计的所有上/下消化道对照，不能直接复算判别准确率。[处理方法示例](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177190) · [GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203611)

## 当前研究空白：哪些关键判断仍没有答案？

1. **来源不明者才是最难的测试集。** 甲基化外部验证45例中错分4例，病理已知的样本与临床真正“不确定原发”并非同一谱系。下一步应连续入组未定原发患者，以盲法中央阅片和随访确定参照，比较形态＋IHC与加入甲基化后的额外更正数、不可判定率和实际治疗改变；以人而非每张切片为分母。[甲基化](https://pubmed.ncbi.nlm.nih.gov/42508406/) · [下消化道双标记](https://pubmed.ncbi.nlm.nih.gov/31239549/)
2. **风险标志物不等于治疗预测标志物。** THBS2、TAGLN与浸润模式和较差生存相关，但未证明高表达者比低表达者更能从辅助化疗获益。用独立、多中心、经统一分期的Ⅰ期患者队列复核固定阈值；如研究治疗交互，应预设有无治疗、分期充分性、年龄和病理模式，而不是按生存曲线最佳截点事后分组。[表达](https://pubmed.ncbi.nlm.nih.gov/36222710/) · [形态复核](https://pubmed.ncbi.nlm.nih.gov/38155475/)
3. **上皮与间质的信号由谁贡献？** bulk 面板不是空间转录组。对同一病例配对采浸润前沿与肿瘤中心，在预设区域比较FAP/THBS2及免疫标记，控制肿瘤纯度、间质比例、染色批次；按人汇总而不是把每个细胞、芯片点当生物重复。本轮检索 MOC、single-cell、spatial 与 GEO，未核到可直接替代上述设计、并带可靠原发复核与随访的公开队列，不能说本领域没有相关研究。[原始多色组织免疫研究](https://pubmed.ncbi.nlm.nih.gov/36368129/) · [间质检测](https://pubmed.ncbi.nlm.nih.gov/38155475/)
4. **靶蛋白表达与病人获益之间差几步？** 实际可见HER2异质性、同一人两次来源不同的模型可有不同反应。配对原发/复发组织、预先规定IHC及原位杂交标准、记录既往治疗，用真实患者的客观反应、反应持续时间及毒性检验，而非把类器官Ki67下降换算为生存获益。CLDN18.2高表达是入组假设，不是照搬胃癌获批范围。[组织检测](https://pubmed.ncbi.nlm.nih.gov/42804804/) · [配对模型](https://pubmed.ncbi.nlm.nih.gov/43176450/)
5. **专属随机试验证据仍不够精确。** GOG-0241仅50人入组，复核为原发的18人更少；观察到不同 HR 并不能排出“胃肠方案还是卵巢方案”的顺序。跨中心研究应把中央病理和排除卵巢转移放在随机前，按浸润方式和分期分层，分别记录患者报告毒性、生活质量、PFS和OS，不把它们当一个终点。[原始试验](https://pubmed.ncbi.nlm.nih.gov/31005287/)

核查范围：截至2026-12-31，检索中文“卵巢黏液性癌、膨胀型/浸润型、转移性黏液性肿瘤”及英文 mucinous ovarian carcinoma、mucinous borderline、ovarian metastases，复核指南、PubMed/PMC、试验登记、GEO、EGA及原文补充入口。未宣称覆盖所有队列；GSE203611/GSE6008处理矩阵已实读，不代表已完成临床模型重分析。

核对日期：2026-12-31。公众教育与研究证据草稿，不能替代专科会诊。
