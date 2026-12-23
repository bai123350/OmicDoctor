# 下肢深静脉血栓形成｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-23。范围：成人下肢深静脉血栓形成（DVT），区分孤立远端、近端、髂股及血栓后改变。急性肺栓塞（PE）、浅静脉血栓性静脉炎、上肢导管血栓各有不同诊疗路径；混合DVT/PE的研究标记为静脉血栓栓塞症（VTE）证据。 不替代面诊、诊断或处方。

## 可用数据集：能实际拿到哪种数据

| 数据集与入口 | 样本与可下载层级 | 合理用途；关键限制 |
|---|---|---|
| [GEO：GSE307102](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE307102)；[NAT10：人外周血表达与实验模型研究](https://pubmed.ncbi.nlm.nih.gov/41467352/) | 人外周血，DVT与健康对照各6份，GPL27713表达芯片；[处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE307nnn/GSE307102/matrix/GSE307102_series_matrix.txt.gz) | Series及source写PBMC、样本的tissue标签另写whole blood，复用要保留这一差异。不是单细胞测序，不可补猜解剖节段、用药时序或均排除PE。 |
| [GEO：GSE19151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19151)；[Lewis 等：既往VTE外周血基因表达](https://pubmed.ncbi.nlm.nih.gov/21737128/) | 70例既往VTE且正在服用华法林者、63名健康对照；全血Affymetrix芯片，[处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE19nnn/GSE19151/matrix/GSE19151_series_matrix.txt.gz) | 可研究既往VTE及治疗背景的表达关联；不能当作初诊未治疗下肢DVT队列，药物、合并症和血细胞比例均可能混杂。 |
| [GEO：GSE48000](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE48000)；[Lewis 等：按VTE临床史分组的表达谱，2015](https://pubmed.ncbi.nlm.nih.gov/25684211/) | VTE临床史分组的人全血芯片，主集40高、33中、34低、25健康，共132；[处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE48nnn/GSE48000/matrix/GSE48000_series_matrix.txt.gz) | 更大研究中218份样本、质控后167份一起归一化；其中另35份APS记录在[GEO：GSE48001](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE48001)，不是独立验证。分层多基于既往临床史，不是已观察到未来复发。 |
| [FinnGen R13：下肢深静脉血栓表型](https://r13.finngen.fi/pheno/I9_PHLETHROMBDVTLOW)；[FinnGen研究结果及版本说明](https://www.finngen.fi/en/access_results) | 人群遗传，R13下肢深静脉血栓表型I9_PHLETHROMBDVTLOW：8,601病例、429,443对照。公开的是GWAS汇总结果及表型信息 | 可做位点级关联、外部重复、与其他表型比较。注册编码不等于每人均有可读的超声影像，不提供个体病历或治疗反应；不同发布版人群重叠。 |
| [GEO：GSE221978](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221978)；[Communications Biology：小鼠血栓邻近静脉壁单细胞研究，2023](https://www.nature.com/articles/s42003-023-04492-z) | 小鼠急性血栓邻近下腔静脉壁单细胞RNA，24小时；DVT组5只合池一库，假手术组8只合池一库；每组各一条GSM，可取处理后H5，原始测序另见关联SRA | 研究局部细胞状态与部位线索，**不是人腿血栓，不是空间转录组**。两库不能提供按动物估计的组间重复；数千细胞不等于数千独立个体。 |

本轮读取了三个人体血液芯片Series Matrix的表头与首条数据，并核对物种、分组及样本记录；没有下载所有测序读段、重做差异表达或重新计算遗传关联。

## 从人血到静脉壁：如何避免把四层证据写成一条因果链

人体外周血适合反复取样，但表达信号可能来自血细胞构成，而非静脉壁中致病细胞。[NAT10：人外周血表达与实验模型研究](https://pubmed.ncbi.nlm.nih.gov/41467352/)的病例—对照芯片可提名分子；2026年[RBMS1：外周血及模型中的候选机制，2026](https://pubmed.ncbi.nlm.nih.gov/42658652/)再次使用[GEO：GSE307102](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE307102)与小鼠[GEO：GSE221978](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221978)，另报告10例DVT与10例健康人针对候选分子的验证。这不是第二套独立的12人芯片。[人源不同血管床取栓标本研究](https://pubmed.ncbi.nlm.nih.gov/40766874/)的25位取栓患者中为13例缺血性脑血管事件、8例PE、仅4例DVT，可研究所取血栓的材料成分，但不是25名下肢DVT，也不能代表所有未取栓患者。芯片、单细胞、局部组织观察、人群遗传的观测单位不同，不以细胞数或血栓切片数代替患者人数。

## 当前研究空白：怎样让候选发现能改变诊疗

**诊断缺口。** 需要连续纳入首次疑似下肢DVT、尚未抗凝或精确记录首剂时间的患者，以相同影像流程判定病例与临床相似的阴性者；采血与成像同步。与健康人拉开的差异并不能说明能区分蜂窝织炎或近期手术患者。预注册固定阈值、检验不同中心及检测平台，并报告漏诊、3个月VTE和避免的超声，而非只报AUC。[sPECAM-1在疑似DVT中的探索研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC7366582/)；[ADJUST-DVT：年龄校正阈值前瞻性管理研究，2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12771389/)。

**组织和空间缺口。** 本轮未核实有足够独立供者、配有明确下肢解剖节段、病程、用药及配对静脉壁的人体空间组学开放队列。这不等于全世界没有此类研究。优先记录取材部位、症状至取材时间、溶栓/抗凝、手术选择偏倚；应把每位病人作为独立单位，不用小鼠下腔静脉或颅内动脉栓子替代。[Communications Biology：小鼠血栓邻近静脉壁单细胞研究，2023](https://www.nature.com/articles/s42003-023-04492-z)；[人源不同血管床取栓标本研究](https://pubmed.ncbi.nlm.nih.gov/40766874/)。

**预后和治疗缺口。** 复发DVT、PE、出血、瓣膜功能和PTS是不同结局，需预先定义并纵向独立判定。遗传易感性不等于药物有效，既往复发史分组不等于预测明年复发；短期静脉再通也不等于多年后少发生PTS。器械研究须分清急性血栓清除与慢性梗阻支架，并同时比较长期症状、生活质量及出血。DEFIANCE登记是研究设计证据，不能作治疗有效结论。[Lewis 等：按VTE临床史分组的表达谱，2015](https://pubmed.ncbi.nlm.nih.gov/25684211/)；[ATTRACT：急性近端DVT，2017](https://pubmed.ncbi.nlm.nih.gov/29211671/)；[C-TRACT：已形成的血栓后综合征，2026](https://pubmed.ncbi.nlm.nih.gov/41972998/)；[DEFIANCE：ClinicalTrials.gov试验登记](https://clinicaltrials.gov/study/NCT05701917)。

## 可追溯来源

- [中国《深静脉血栓形成的诊断和治疗指南（第四版）》，2026](https://www.zgsyz.com/zgsywk/CN/10.19538/j.cjps.issn1005-2208.2026.05.02)
- [中国静脉血栓栓塞症实验室诊断指南，2026](https://rs.yiigle.com/cmaid/1700520)
- [NICE NG158：疑似与确诊静脉血栓栓塞症](https://www.nice.org.uk/guidance/ng158/chapter/Recommendations)
- [ASH：DVT和PE治疗指南，2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7556153/)
- [Wells 等：验前临床概率，1997](https://pubmed.ncbi.nlm.nih.gov/9428249/)
- [Wells 等：临床概率联合D-二聚体，2003](https://pubmed.ncbi.nlm.nih.gov/14507948/)
- [PREPIC：近端DVT腔静脉滤器随机研究，1998](https://pubmed.ncbi.nlm.nih.gov/9459643/)
- [PREPIC：同一队列8年随访，2005](https://pubmed.ncbi.nlm.nih.gov/16009794/)
- [EINSTEIN-DVT，2010](https://pubmed.ncbi.nlm.nih.gov/21128814/)
- [CaVenT：髂股DVT导管溶栓](https://pubmed.ncbi.nlm.nih.gov/22172244/)
- [SOX：弹力袜安慰剂对照研究](https://pubmed.ncbi.nlm.nih.gov/24315521/)
- [CACTUS：低风险症状性小腿DVT，2016](https://pubmed.ncbi.nlm.nih.gov/27836513/)
- [ATTRACT：急性近端DVT，2017](https://pubmed.ncbi.nlm.nih.gov/29211671/)
- [SRU多学科共识：下肢静脉超声，2018](https://pubmed.ncbi.nlm.nih.gov/29610129/)
- [CAVA：急性髂股DVT](https://pubmed.ncbi.nlm.nih.gov/31786086/)
- [sPECAM-1在疑似DVT中的探索研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC7366582/)
- [4D：临床概率校正策略，2022](https://www.bmj.com/content/376/bmj-2021-067378)
- [RIDTS：孤立远端DVT的延长治疗，2022](https://pubmed.ncbi.nlm.nih.gov/36520715/)
- [ASH：易栓症检测指南，2023](https://ashpublications.org/bloodadvances/article/7/22/7101/495845/)
- [API-CAT：活动性癌症相关VTE延长期，2025](https://pubmed.ncbi.nlm.nih.gov/40162636/)
- [ADJUST-DVT：年龄校正阈值前瞻性管理研究，2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC12771389/)
- [COBRRA：急性VTE头对头随机研究，2026](https://pubmed.ncbi.nlm.nih.gov/41812192/)
- [C-TRACT：已形成的血栓后综合征，2026](https://pubmed.ncbi.nlm.nih.gov/41972998/)
- [C-TRACT同一试验24个月生活质量随访，2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13849414/)
- [DEFIANCE：ClinicalTrials.gov试验登记](https://clinicaltrials.gov/study/NCT05701917)
- [ASH：外科住院患者VTE预防指南](https://pubmed.ncbi.nlm.nih.gov/31794602/)
- [Lewis 等：既往VTE外周血基因表达](https://pubmed.ncbi.nlm.nih.gov/21737128/)
- [Lewis 等：按VTE临床史分组的表达谱，2015](https://pubmed.ncbi.nlm.nih.gov/25684211/)
- [NAT10：人外周血表达与实验模型研究](https://pubmed.ncbi.nlm.nih.gov/41467352/)
- [RBMS1：外周血及模型中的候选机制，2026](https://pubmed.ncbi.nlm.nih.gov/42658652/)
- [Communications Biology：小鼠血栓邻近静脉壁单细胞研究，2023](https://www.nature.com/articles/s42003-023-04492-z)
- [人源不同血管床取栓标本研究](https://pubmed.ncbi.nlm.nih.gov/40766874/)
- [FinnGen R13：下肢深静脉血栓表型](https://r13.finngen.fi/pheno/I9_PHLETHROMBDVTLOW)
- [FinnGen研究结果及版本说明](https://www.finngen.fi/en/access_results)
- [GEO：GSE307102](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE307102)
- [GEO：GSE19151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE19151)
- [GEO：GSE48000](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE48000)
- [GEO：GSE48001](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE48001)
- [GEO：GSE221978](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE221978)
