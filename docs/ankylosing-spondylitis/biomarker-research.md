# 读懂标志物：它改变的是哪一种判断？

[专题首页](README.md) · [临床与影像](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md)

|信息|临床或研究用途|不能由它单独回答|
|---|---|---|
|HLA-B27|有相符病史时调整患病可能性；遗传型不会随治疗下降|阳性≠确诊或终将强直；阴性≠排除；不用于监测缓解|
|CRP、ESR|评估全身炎症；CRP可进入ASDAS评分|正常不能排除局部炎症；感染等也可升高，升高不等于该换药|
|骨髓水肿、侵蚀、脂肪化、骨桥|分别提示可能活动性或结构性改变，须结合序列和分布|单个亮点不能判定病因；既有骨桥不能测出本次发作强度|
|BASDAI、ASDAS、BASFI|分别聚焦主观活动、综合活动和日常功能；随时间比较有意义|没有单项化验或量表能替代复诊；量表并非由患者自行开药的规则|
|ASAS20/40、mSASSS|前者衡量达到复合症状应答的比例，后者评估X线结构变化|ASAS40不是40%骨桥消失；短期应答不等于长期不进展|

依据：[中国AS规范](https://pubmed.ncbi.nlm.nih.gov/35922213/)、[MRI协议](https://pubmed.ncbi.nlm.nih.gov/39107080/)、[BSR靶向治疗指南](https://pmc.ncbi.nlm.nih.gov/articles/PMC12107049/)、[SURPASS的结构终点定义](https://pubmed.ncbi.nlm.nih.gov/38556921/)。

## HLA的两种身份：临床线索与机制入口

HLA-B27编码参与抗原呈递的I类HLA分子；ERAP1参与呈递前的肽修剪。2011遗传研究显示ERAP1与AS风险的关系依赖于HLA-B27背景。这是不同遗传背景之间的统计相互作用，不能据此指认某个病人当下哪个肽在驱动炎症。用同一检测筛查没有症状的人与评估有典型病史的人，阳性后的患病概率不同。[原始关联研究](https://pubmed.ncbi.nlm.nih.gov/21743469/)；[中国nr-axSpA指南](https://pubmed.ncbi.nlm.nih.gov/40123389/)。

把数千个位点合为PRS后，研究在欧洲及东亚祖源样本可取得较高AUC，但AUC只问随机抽一例病例与一个对照，评分把哪一个排在前。它不能回答重度退变、产后背痛患者的绝对风险；病例比例及祖源变化时需要重新校准。尚不能用商业多基因评分替代临床检查。[PRS论文](https://pubmed.ncbi.nlm.nih.gov/34161253/)及[关联更正](https://pubmed.ncbi.nlm.nih.gov/34642186/)。

## 从病灶识别到临床用途还差一步

2026年的自动MRI识别工作用MEASURE 1、PREVENT、SURPASS三项试验中的影像训练及验证，结构性融合病灶的识别表现较好。外部试验验证的是**识别影像病灶相对专家判读**，并未在连续的未诊断腰痛人群验证“由AI判AS”。普通患者的扫描仪、序列、共病和患病概率会改变性能。[自动MRI原文](https://pubmed.ncbi.nlm.nih.gov/42701084/)。同理，2026中国nr-axSpA进展评分研究中位随访5年，影像臂进展比例高于临床臂；它预测随访中跨越X线阈值，不是短期用药应答。[中国原始研究](https://pubmed.ncbi.nlm.nih.gov/42087224/)。

## 分子候选还不是临床检验

全血细胞组成、性别、采样时间及治疗会改变表达；两个研究若都下载GSE25101，重复训练并不是两次独立验证。单细胞RNA或ADTs测得的受体表达并不证明受体与邻居细胞拥有功能联系。即使风险变异和表达变化指向同一通路，仍可能缺少临床疗效；IL23R风险关联与IL-23抑制剂AS阴性试验正好提供了反例。[遗传](https://pubmed.ncbi.nlm.nih.gov/17952073/)；[药物试验](https://pubmed.ncbi.nlm.nih.gov/29945918/)；[直接查看数据口径](omics-research.md)。
