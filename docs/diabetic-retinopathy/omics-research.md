# 糖尿病视网膜病变（DR）｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-24。成人糖尿病视网膜病变（DR）与糖尿病黄斑水肿（DME）；区分分期与中心受累、筛查与诊治、人体观察与动物干预。非个体诊断处方。 不替代面诊、诊断或处方。

## 可用数据集｜人供体视网膜 bulk 与 miRNA：GSE160306 / GSE160308

GSE160310 是同一项目总入口，子系列分别为总 RNA（GSE160306）和小 RNA（GSE160308），不要作独立外部验证。原文为 43 名供者的 80 份死后视网膜组织，按黄斑/周边和糖尿病/病变状态取材，不是 80 名独立患者；GEO 摘要“80 patients”与该系列的 Overall design 和原文冲突，应依据原文和样本映射。总 RNA 页面列有压缩 counts（3.8 MB）和标准化 CPM（8.4 MB）；作者称因隐私未提供原始序列。分析时先核对供者、取材区、可用模态与质控后样本数：同供者两区保留配对，差异模型考虑组别×区域，不能把正常化 CPM 当原始整数计数。 [mRNA：GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160306)；[miRNA：GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160308)；[总系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160310)；[原论文与供者数](https://pubmed.ncbi.nlm.nih.gov/34006945/)。

## 可用数据集｜PDR 手术纤维血管膜单细胞：GSE245561 和 GSE165784

GSE245561 对应 4 份手术切除的视网膜前纤维血管膜，GEO 列 4 个 GSM，102.8 MB 的 RAW.tar 是 MTX/TSV 矩阵而非 FASTQ；测序读段另在 SRA。健康眼没有对应的病理膜，不能把膜与正常全视网膜的差直接称为疾病效应。GSE165784 是另一研究：设计栏写 3 名 PDR、1 名增殖性玻璃体视网膜病变（PVR）患者，但数据库列出 6 个 GSM；先核实个体/眼/膜/文库映射，不能写成 6 名独立患者。36.3 MB 的系列补充包为处理数据，原始序列在 SRA；PVR 不是健康对照。两个系列适合查基质、内皮、髓系细胞状态是否重复出现，不适合估算社区早期患病率。 [GSE245561](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE245561)；[GSE165784](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE165784)；[纤维膜与小胶质状态原研究](https://pubmed.ncbi.nlm.nih.gov/35061025/)。

## 可用数据集｜IDRiD 眼底影像与病灶掩膜

印度单中心 IDRiD 数据页列 516 张彩色眼底图；其中 81 张有像素级病灶标注，可用于微动脉瘤、出血、硬/软性渗出分割。另有图像级分级和黄斑水肿风险标签；二维眼底照片上的渗出与距离不是 OCT 确认的中心受累水肿。516 是图像数，不是已核验的独立患者数。需按原数据条款取用；使用缺失患者标识的数据时要披露无法排除双眼泄漏，另用独立中心/设备测试。这里核对了官方登记、文件说明和原论文，未下载或重分析原始矩阵或影像。 [IDRiD 数据与标注说明](https://idrid.grand-challenge.org/Data/)；[IDRiD 原始数据论文](https://www.mdpi.com/2306-5729/3/3/25)。

## 多组学与空间：怎样把 RNA、蛋白和影像摆在同一张证据图上？

2026 年同行评审研究比较 20 份人视网膜样本（活体/死后来源），提出不同病程阶段相关的小胶质状态；样本数不是同一人纵向观察次数，计算推断的配体–受体关系不是记录到的信号传递。2026 年 10 月一篇明确标记为预印本的研究，按供体分为非糖尿病 21、有糖尿病无病变 23、轻度病变 11、较重病变 11，比较中央/周边组织的转录与蛋白；不是每种检测都可默认覆盖每个部位和供者。区域切块提供位置线索，但不等于带细胞坐标的空间转录组；真实定位需看组织切片共染或原位测量，且两名供者的同类部位也不是同一张切片。 [20 份视网膜的人体单细胞研究](https://pubmed.ncbi.nlm.nih.gov/42551805/)；[区域 RNA–蛋白研究：预印本](https://pubmed.ncbi.nlm.nih.gov/42990541/)；[组织定位证据](https://pubmed.ncbi.nlm.nih.gov/42601615/)。

## 当前研究空白｜早期病程、视力获益和抗纤维化如何获得可迁移的证据？

① 早期神经/胶质改变先于血管征象吗？晚期手术膜存在选择偏倚，可在独立前瞻队列按病人纳入糖尿病无 DR、不同级别 NPDR 和 PDR，固定视野/设备重复 OCT、OCTA 和功能检查，以实际转归而非伪时间验证。② 哪些中心水肿眼会在相同治疗下丢失视力？按病人而非眼或细胞拆分训练/测试，按起始视力、治疗史、肾病及设备分层，检验分子/影像模型能否超越基线视力和 CST，校准外部风险，而非只报内部 AUC。③ AEBP1、SOX15 等是细胞组成变化的读数还是可干预驱动因子？需独立供者、组织层次原位 RNA 与蛋白共定位，及人源功能、安全性和视功能结局验证。以上是由现有设计局限提出的问题，不是已建立的诊断面板或药物。 [早期神经变化的人体和实验研究](https://pubmed.ncbi.nlm.nih.gov/27114552/)；[DME 临床结局](https://pubmed.ncbi.nlm.nih.gov/31037289/)；[手术膜设计局限](https://pubmed.ncbi.nlm.nih.gov/37917183/)；[纤维化研究](https://pubmed.ncbi.nlm.nih.gov/42601615/)。

## 可追溯来源

- [美国国立眼科研究所：病变与检查](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy)
- [眼内液的人体 VEGF 研究](https://pubmed.ncbi.nlm.nih.gov/7526212/)
- [中国眼底病学组指南（2022 年版，2023 年刊发）](https://rs.yiigle.com/cmaid/1447843)
- [ADA 2027 第 12 章](https://pubmed.ncbi.nlm.nih.gov/43182999/)
- [NEI：视网膜脱离警讯](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment)
- [国际临床严重度共识](https://pubmed.ncbi.nlm.nih.gov/13129861/)
- [Protocol V：中心水肿、视力良好人群](https://pubmed.ncbi.nlm.nih.gov/31037289/)
- [OCT 与荧光造影对应研究](https://pubmed.ncbi.nlm.nih.gov/17651471/)
- [OCTA 前瞻性试验](https://pubmed.ncbi.nlm.nih.gov/25896459/)
- [缺血性黄斑病变：OCTA 与 FA 比较](https://pubmed.ncbi.nlm.nih.gov/27417658/)
- [AAO 临床指引](https://www.aaojournal.org/article/S0161-6420%2824%2900784-X/fulltext)
- [LENS 原始随机试验](https://pubmed.ncbi.nlm.nih.gov/38905569/)
- [Protocol T：三种抗 VEGF](https://pubmed.ncbi.nlm.nih.gov/25692915/)
- [Protocol S 五年随访](https://pubmed.ncbi.nlm.nih.gov/30043039/)
- [Protocol AB](https://pubmed.ncbi.nlm.nih.gov/33320223/)
- [Protocol W 四年结果](https://pubmed.ncbi.nlm.nih.gov/36749332/)
- [NICE NG242](https://www.nice.org.uk/guidance/ng242/chapter/Recommendations)
- [YOSEMITE/RHINE](https://pubmed.ncbi.nlm.nih.gov/35085503/)
- [AEBP1：原始研究](https://pubmed.ncbi.nlm.nih.gov/37917183/)
- [SOX15–内皮素轴：原始研究](https://pubmed.ncbi.nlm.nih.gov/42601615/)
- [mRNA：GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160306)
- [miRNA：GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160308)
- [总系列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE160310)
- [原论文与供者数](https://pubmed.ncbi.nlm.nih.gov/34006945/)
- [GSE245561](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE245561)
- [GSE165784](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE165784)
- [纤维膜与小胶质状态原研究](https://pubmed.ncbi.nlm.nih.gov/35061025/)
- [IDRiD 数据与标注说明](https://idrid.grand-challenge.org/Data/)
- [IDRiD 原始数据论文](https://www.mdpi.com/2306-5729/3/3/25)
- [20 份视网膜的人体单细胞研究](https://pubmed.ncbi.nlm.nih.gov/42551805/)
- [区域 RNA–蛋白研究：预印本](https://pubmed.ncbi.nlm.nih.gov/42990541/)
- [早期神经变化的人体和实验研究](https://pubmed.ncbi.nlm.nih.gov/27114552/)
- [UKPDS 38：降压进入护眼路径](https://pubmed.ncbi.nlm.nih.gov/9732337/)
- [DCCT/EDIC：早期控糖影响随后数年的风险](https://pubmed.ncbi.nlm.nih.gov/10666428/)
- [FIELD：需要首次激光的比例降低](https://pubmed.ncbi.nlm.nih.gov/17988728/)
- [ACCORD Eye：不同全身干预的眼底效果并不同步](https://pubmed.ncbi.nlm.nih.gov/20587587/)
- [Protocol I：注射与激光的顺序成为试验问题](https://pubmed.ncbi.nlm.nih.gov/20427088/)
- [RISE/RIDE：视力字母数而不只是厚度改善](https://pubmed.ncbi.nlm.nih.gov/22330964/)
- [VISTA/VIVID：另一种抗 VEGF 药与激光直接比较](https://pubmed.ncbi.nlm.nih.gov/25012934/)
- [Protocol S：PDR 不再只有一种起始策略](https://pubmed.ncbi.nlm.nih.gov/26565927/)
- [基层自主 AI 从图像验证走向前瞻试验](https://pubmed.ncbi.nlm.nih.gov/31304320/)
- [Protocol AC：比较从哪一种药开始，而非孤立药效](https://pubmed.ncbi.nlm.nih.gov/35833805/)
