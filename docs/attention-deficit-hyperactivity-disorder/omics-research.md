# 注意缺陷多动障碍（ADHD）｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-21。儿童与成人 ADHD；临床诊断不由量表、遗传评分或影像独立决定。 不替代临床面诊、诊断或处方。

## 可用数据集与访问状态

|来源与原始研究|材料、分母与对照|能取什么；不能据此推断什么|
|---|---|---|
|[GSE159104](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE159104) / [PRJNA667703](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA667703)；[研究](https://pubmed.ncbi.nlm.nih.gov/33115496/)|人外周全血、HeliScope 单分子测序；不一致同卵双生子加非双生病例/对照。后续明确映射出 76 人（39/37），含 16 对双生子；这是该次分析分母。|GEO 列有 GSE159104_DGE_raw_154samples.txt.gz，19.8 MB，是表达文件，不是 154 位供体的 FASTQ；[样本示例](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4819526)含 rep1。两 accession 为同一研究；先映射技术重复与家系，勿按列随机切训练集。|
|[NIMH NDA Study 2395](https://nda.nih.gov/study.html?id=2395)；[论文](https://pubmed.ncbi.nlm.nih.gov/36380233/)|60 名 ADHD 或非 ADHD 供体的死后脑组织，前扣带皮层/尾状核 bulk RNA；区域取样不等于独立人。|研究页公开，个人层资料遵循 NDA 授权。未实际下载或确认每名供体两区齐全；先查供体—区室清单、RNA 质量与共病。不能据组织平均表达读取单细胞亚群。|
|[PGC-ADHD 下载说明](https://sites.google.com/broadinstitute.org/pgcadhd/downloads)；[2023 论文](https://pubmed.ncbi.nlm.nih.gov/36702997/)|人基因组，多队列病例对照 meta 分析；38,691 例对 186,843 对照，是论文总体分母，不保证每 SNP 的有效 N 相同。|可按 PGC 条款取 GWAS 汇总统计，不是个体基因型或有临床史的训练表；先核参考基因组、效应等位基因、LD 参考人群及队列重用。|
|[ADHD-200 预处理项目](https://preprocessed-connectomes-project.org/adhd200/)；[竞赛结果及表型入口](https://fcon_1000.projects.nitrc.org/indi/adhd200/results.html)|该预处理项目页面列 8 个站点、362 名 ADHD 与 585 名典型发育对照儿童青少年；为项目页面的 947 份资料，不是所有发布版本均有相同人数。|结构与静息态 MRI 的处理产物与表型；按站点、受试者及实际可用模态对齐。原始/衍生资料及预处理管线不构成独立病例；本轮未下载全库，未核商业使用权。|
|[TNS 随机试验 Figshare v1](https://doi.org/10.6084/m9.figshare.29414744.v1)；[试验](https://www.nature.com/articles/s41591-025-04075-x)|150 名 ADHD 儿童青少年、真/假刺激各 75；同一儿童多时点评分不应重复计算人数。|论文指定此处为图表源数据。未核个人级各字段完整性，不把图表数据说成药物反应研究、单细胞或全套病历。|

## 当前研究空白

1. **血液标志在独立队列能否超越临床基础信息？** GSE159104 的重复分析不是第二个队列。预先锁定基因集，使用独立机构招募且含相似症状但不是 ADHD 的对照；按家系/供体留出，所有特征选择及训练轮次只在内层训练数据决定。同时报告校准、敏感度、特异度及相对年龄、性别、既往用药和临床量表的增益。[重分析的实证警示](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0359656)。
2. **单核细胞 RPS26 是人群信号还是特定样本的背景？** 在不同家庭的独立供体采血，按药物暴露、感染/炎症和采样时间记录，按供体比较同类细胞 pseudobulk，再以独立样本做蛋白/功能验证；要连接到心血管临床结局还需纵向资料。未定位可核实的同人脑—血配对空间表达队列，不能把外周血和尸检脑当作同一人的时间线。[单细胞发现与体外验证](https://pubmed.ncbi.nlm.nih.gov/40653146/)；[脑组织资料](https://nda.nih.gov/study.html?id=2395)。
3. **影像指标能否在新医院改善决策？** 训练和验证要把同一人及同一人的衍生图像放在同一侧，再整站留出并控制头动、年龄、扫描协议；比较“仅临床资料”和“临床加影像”对实际转诊人群的校准、假阳性与新增临床收益。典型发育对照并不能替代焦虑、睡眠或学习障碍等真实鉴别类别。[ADHD-200](https://fcon_1000.projects.nitrc.org/indi/adhd200/results.html)；[ENIGMA](https://pubmed.ncbi.nlm.nih.gov/28219628/)。
4. **短期量表变化与多年功能改善能否接起来？** MTA 前 14 个月随机分配，但离开随机阶段后路径会变化；瑞典登记的目标试验模拟也不消除未测混杂。跨地区新发队列应预设时间零点、治疗启动/换药、行为支持与失访，分别报告症状、学习或工作、伤害与不良反应。明确标记观察性估计，不能把瑞典人群结果直接解释为中国某个制剂的长期因果效果。[MTA 随访](https://pubmed.ncbi.nlm.nih.gov/19318991/)；[瑞典登记](https://pubmed.ncbi.nlm.nih.gov/40803836/)。

本轮核对原始论文和登记，未声称下载、重分析个体数据或独立验证。
