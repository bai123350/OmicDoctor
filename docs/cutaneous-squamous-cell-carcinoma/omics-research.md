# 皮肤鳞状细胞癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-19。以原发于皮肤、突破基底膜的侵袭性皮肤鳞状细胞癌（cSCC）为主；光化性角化病和原位癌用于比较，不纳入同一治疗分母。非黏膜鳞癌、非黑色素瘤。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 可用数据集与访问状态

|原始来源|人群、取材与技术|能拿到什么、怎样开始|
|---|---|---|
|[Ji 2020](https://pubmed.ncbi.nlm.nih.gov/32579974/)；[GSE144240](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE144240) 的 [GSE144236](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE144236)|人体 10 对肿瘤与部位匹配的正常皮肤；论文报告单细胞转录谱 48,164 个。正常取材并非无日晒、无突变的健康人群。|先看供体编号和肿瘤/正常标签。[P7 肿瘤 GSM4284238](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4284238) 说明 hg19、基因×细胞条码计数格式。不可把总系列、子系列和不同模态加成更多患者。|
|同论文、同总系列：[GSE144239 空间](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE144239)|GEO 的 16 个空间记录分属六个患者编号：P2、5、9、10 各三个 ST 重复，P4、6 各两个 Visium 重复。论文的空间点 17,064 个与单细胞、MIBI 细胞数不是同一分母。|先取系列的条码表（16.9 KB），再区分 ST 计数（9.0 MB）及 Visium 计数（10.5 MB）。222.1 MB 的 RAW.tar 包含矩阵、图像、坐标等处理产物，不是 FASTQ。按切片配对底图和坐标，再跨患者独立测试；不是单细胞发现的外部队列。|
|[独立团队的 2023 研究](https://pubmed.ncbi.nlm.nih.gov/38099574/)；[GSE193304](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE193304)|6 人、13 个标本、138,982 个细胞；3 个 AK、1 个原位癌、3 个浸润癌、6 份配对正常皮肤。不同病人不保证覆盖每个阶段。|GEO 列出 723.0 MB 的 H5 处理矩阵包；按 GSM 表中 P 编号配回供体，而不是把每个细胞当一份临床样本。可检验角质形成细胞状态差异，不宜单靠此横断面队列预测未来个体进展。|

**访问边界（2026-12-19）：**已核对 GEO 和原论文的公开登记、补充文件名/格式或标本清单，未实测下载整包、未复算原图。在 Ji 原文，最前沿的 TSK 状态靠近纤维血管区；其[作者勘误](https://pmc.ncbi.nlm.nih.gov/articles/PMC7505493/)更正图 6G 的 ITGB1 空间图（原来误重复了 ITGA3）及 S4C 部分免疫亚群标签；引用图时查修正版，不自行复制原图。可用两个数据集不等于已经独立复现同一结论。

## 当前研究空白与可检验问题

1. **哪些细胞状态先于浸润，而不是侵袭后出现？** GSE193304 的不同病理阶段是截面样本；拟时序不是实际日历。可先用同一人的病灶与部位匹配皮肤作配对，外部验证则需有后续结局、病理复核及治疗记录的 AK/原位癌队列。以患者/病灶为统计单位，控制部位、日晒和免疫抑制，并与病理信息本身比较。[GSE193304 论文](https://pubmed.ncbi.nlm.nih.gov/38099574/)。
2. **浸润边缘富集能否预测复发？** 先用同一患者不同切片测试稳定性，盲法标注浸润边缘，以区域大小、捕获密度和细胞组成匹配的区内背景作对照；模型开发与验证按整人分开，然后用不同中心有随访的切除标本检验在病理 T 分类之外的预测增益。Ji 数据本身不建立复发预测或药物受益。[原始图谱](https://pubmed.ncbi.nlm.nih.gov/32579974/)；[BWH](https://pubmed.ncbi.nlm.nih.gov/24366933/)。
3. **谁真正从术后辅助治疗获益？** 在 C-POST 特定人群中的平均无病生存获益，不等价于任何研究型表达特征是疗效预测标志物。要在独立的有对照临床材料中预先固定标志物，检验“治疗×标志物”交互并单独纳入复发和毒性终点，不能把术前 pCR、晚期单臂缓解率及术后无病生存混作一个结局。移植及免疫抑制人群还要单独评估风险。[C-POST](https://pubmed.ncbi.nlm.nih.gov/40454639/)；[KEYNOTE-630](https://ascopubs.org/doi/10.1200/JCO.2025.43.16_suppl.6000)；[欧洲治疗指南](https://www.sciencedirect.com/science/article/pii/S0959804926005459)。

## 补充：可用治疗前空间资料与验证边界（2026-12-20）

- [Lee 等原文图 4F](https://pmc.ncbi.nlm.nih.gov/articles/PMC12863322/) 和 [Dryad](https://doi.org/10.5061/dryad.s4mw6m9jh)：27 位 cSCC 患者的 FFPE CosMx，来自两项新辅助研究及非试验患者，并非人人都有匹配的前后期组织。目录列出 2.52 GB 的处理版 Seurat 对象与 4.46 KB 的 ROC 脚本；未下载。基线生态位 ROC 为 21 人（28 个组织芯合并为每人一个值），AUC 0.782；PD-L1 ROC 为 17 名检测状态已知患者，AUC 0.694。两者既非同一人群，也无两条 AUC 之差的检验；不应排名或给出阈值。
- [Baruch 原文](https://www.nature.com/articles/s41586-025-09370-8) 与 [GSE289745](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289745) 为独立未经治疗的 Mohs Visium 组织（研究报告 11 人）；可以复核组织生态位，不能验证用药反应。相邻的 bulk [GSE289743](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289743) 与 Lee 有共同试验 NCT04154943，个体重叠未核，不能当独立疗效验证。
- **可检验空白：** 在未参与生态位定义的队列冻结基线评分，给同一批人做两种检测，按人比较配对 AUC、校准和缺测影响；若希望预测不同治疗的相对收益，必须有治疗对照与交互检验，不能拿单臂应答作分流依据。
