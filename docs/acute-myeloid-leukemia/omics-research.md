# 成人急性髓系白血病（非 APL）｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。本版限成人非 APL 的诊断、治疗和研究；疑 APL 属特殊紧急路径。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从群体基因组到病人内克隆
- [TCGA AML](https://pubmed.ncbi.nlm.nih.gov/23634996/)：200 例成人初发 AML，整合突变、表达与甲基化等。适合研究复现和分层线索；原始研究人群不等于当前经新联合疗法治疗的当代队列。数据总入口 [GDC TCGA-LAML](https://portal.gdc.cancer.gov/projects/TCGA-LAML)。
- [Papaemmanuil 等](https://pubmed.ncbi.nlm.nih.gov/27276561/)：1,540 人，基因组合揭示传统形态分类内异质性。历史共同突变模式可解释分类演进，不直接替代后来 WHO／ICC 与治疗背景相关风险表。
- [Beat AML](https://pubmed.ncbi.nlm.nih.gov/30333627/)：把突变、转录及离体药物反应放在同一资源。分别记参与者、样本、实际药敏测试子集；离体 IC50 与患者生存、临床获益不是同一结局。

## 单细胞怎样区分“白血病细胞”和正常髓系细胞
[van Galen 等](https://pubmed.ncbi.nlm.nih.gov/30827681/) 与 [GSE116256](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116256)：16 名 AML 患者、5 名健康供者、40 次骨髓抽吸、38,410 个细胞。关键不是“哪种细胞看起来像髓系”，而是联合基因型和转录状态区分恶性与正常、对照同一病例治疗前后。RNA 未检测到变异可能是脱落；患者而非细胞是组间比较的独立单位。[Zeng 等](https://www.nature.com/articles/s41591-022-01819-x) 将分化层级与药物反应联系，部分使用 van Galen 数据，非全独立复制。离体或回顾性预测需在预先定义人群中验证临床效用。

## 空间组学：骨髓所在位置提供什么新信息
[Gui 等，Science Advances](https://pmc.ncbi.nlm.nih.gov/articles/PMC12239967/)：10 名患者基线骨髓和 3 名健康参考做 scRNA/ADT，整合后 55,635 个细胞；其中 6 名患者的三时间点活检进入 CosMx 相关分析，空间数据用配对单细胞作注释参考。观察到治疗后免疫细胞与白血病细胞邻近模式变化。该工作是小型试验的组织关联性分析，CD34 阳性选择、切片质量、FOV 选择、分割与批次都会影响定位；不能据此把免疫检查点药设为 AML 常规用药，或拿近邻当接触因果。[多模态空间蛋白参考](https://www.nature.com/articles/s41698-025-00897-7) 提供另一空间层，抗体、组织微阵列和空间转录测量不互换。

研究时先锁定病例 ID、时间、来源（骨髓／血／髓外）、治疗，保留配对并拆分供者验证。把测得的 RNA、抗体、空间定位和算法推断分列，把训练和外部验证队列的重用核对清楚。单细胞表达表不能替代具有质控和检出限的临床 MRD 报告。

## 可用数据集

核查于 2026-12-25。表中列的是公开记录或原作者数据声明，不代表已下载、重跑或取得受控文件授权。

| 数据与原始研究 | 患者、标本与比较 | 文件、访问状态及限制 |
| --- | --- | --- |
| [GSE116256](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116256)；[van Galen 等](https://pubmed.ncbi.nlm.nih.gov/30827681/) | 16 名 AML 和 5 名健康供者；16 份初诊、19 份治疗中配对取材、5 份正常骨髓，共 40 份抽吸标本；38,410 细胞。有技术重复，包含另外的细胞系条目。 | 69.9 MB 的 RAW.tar 内为处理后 TXT，不是原始 reads；GEO 另列 SRA。表达、细胞注释、靶向变异与采样日应按患者/条形码比对；RNA 没读到突变并不说明正常。 |
| [Beat AML 数据访问](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs001657.v2.p1)；[扩展论文](https://pubmed.ncbi.nlm.nih.gov/35868306/) | 扩展版累计 805 位患者、942 份标本，合并了首版资料。不同组学和离体药敏的可用子集不完全重合。 | 个体级受控数据按 dbGaP 条件申请；先读论文补充表确定实际同时有药敏和转录组者。不能把扩展版与首版直接拼成独立训练/验证集，离体反应也不是病人生存时间。 |
| [ATLAS 数据声明](https://www.nature.com/articles/s41467-026-79144-x#data-availability)；[phs004478.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004478.v1.p1) | 18 个美国中心，在有初诊材料与首次异基因移植前缓解期血样的人中筛选；304 人筛查，255 人进入全基因组测序。 | 按论文声明，图级来源数据可查，个体原始 WGS 受控。适合比较两时点检测的遗传差异，不是所有新诊断患者的自然史队列。论文与同一 MEASURE 注册的后续摘要可能重叠，不能加总。 |
| [Wang 等，HOXA9 / 三维基因组](https://doi.org/10.1126/sciadv.aeh2302)；[GSE306376](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE306376)；[AML4943 处理后 Hi-C](https://zenodo.org/records/16930079) | GEO 本系列 6 条记录属于 OCI-AML3 细胞系：4 条 KO、2 条急性降解条件的重复，不是 6 位患者；另存的 AML4943 是**单例**高 HOXA9、KMT2A::MLLT3 重排的原发标本。Fig. 1 在细胞系改变 HOXA9；Fig. 5 在原发标本观察接触，没有在这位患者内重复同样干预。 | GEO 列两套处理后 .hic 与另一个 TAR，Zenodo 单列 4943_DMSO_allValidPairs.hic（12,551,346,402 字节）。已用 HTTP Range 读公共文件头：Hi-C v8、hg19 染色体长度表、9 种 bin（5 kb 至 2.5 Mb），与原文参考 GRCh37/hg19 一致。未取整张图谱。先核参考、分辨率和归一化；细胞核内接触不是组织内细胞距离。[Fig. 5 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13850549/)；[PaperExp 导读](https://www.omic.asia/#/paper/sciadv-aeh2302)。 |

## 当前研究空白

### 白血病细胞状态能否补充遗传学评估？

应在基线样本锁定患者级细胞状态分数、按治疗强度与发病亚型分层；用外部病例比较其在常规遗传风险和 MRD 之外的预测增益。沿用同一个公共单细胞参考再打分不是新的临床队列。[原始论文](https://pubmed.ncbi.nlm.nih.gov/30827681/)；[ELN 2027 版](https://doi.org/10.1182/blood.2026036780)。

### 多检出一个变异，是否真的能改变结局？

ATLAS 选了能取得缓解血样、走到移植评估的人。评估 WGS/MRD 的临床效用，需要在入组时预先固定检测下限、标本、时点和干预决策，比较按检测改变策略与常规照护的患者结局；测到持续克隆不等于发生复发。对照离体药敏结果时，按人而不是药物孔数计算样本量。[ATLAS](https://www.nature.com/articles/s41467-026-79144-x)；[原始论文](https://pubmed.ncbi.nlm.nih.gov/35868306/)。

### HOXA9 对染色质接触的影响能否跨遗传亚型成立？

**本节更新 2026-12-26。** [Wang 等正式论文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13850549/)中，OCI-AML3 和 AML4943 在部分位点有相似接触，支持跨背景的结构线索，不是多名患者的重复扰动。可在独立、分型明确的原发样本中，用发育状态相近的非白血病细胞作参照，按供体而不是按环数统计。TCGA/Beat AML 的 RNA 表达不能替代独立的结构和功能验证；NHLRC2 不是据此可用于选药的标志物。作者与[泛癌 Polycomb 预印本](https://pmc.ncbi.nlm.nih.gov/articles/PMC12636404/)数据声明均列 GSE302061、GSE302129、GSE302258，只有逐标本核实后才能界定独立部分。此次核查研究及档案清单，没有据此复算接触或疗效。
