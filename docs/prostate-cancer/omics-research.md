# 前列腺癌｜多组学：从组织到细胞和空间

[返回疾病指南](complete-guide.md) · [重大论文时间线](paper-discovery-timeline.md)

## 01｜分子谱系：发现融合和给个体用药之间有多少层

Tomlins 等从异常高表达线索确认 TMPRSS2 与 ETS 家族成员的复发性融合。TCGA 对 333 例原发癌综合分析，按融合或特定突变提出七类，并发现各类雄激素受体转录活动不同。历史发现回答“是否存在反复出现的分子事件”，队列研究回答“这些事件如何分组”；两者都不是把七个亚型直接用作处方的前瞻试验。[Tomlins](https://pubmed.ncbi.nlm.nih.gov/16254181/) · [TCGA](https://pubmed.ncbi.nlm.nih.gov/26544944/)

## 02｜把不同治疗阶段并排看，不等同于追踪同一个病人

Kiviaho 等的单细胞与空间项目涵盖不同临床状态，整合数据总计来自 120 名患者；空间取材包含良性增生、未经治疗的原发癌、接受新辅助治疗和去势抵抗病例等。研究发现 club-like 上皮和免疫抑制性髓系的空间及表达线索。用横断面比较可提出疗程相关变化的假设；除非确有同一供体的配对样本，不能称为同一个人由治疗前演变到治疗后。[正式原文](https://www.nature.com/articles/s41467-024-54364-1)

Kiviaho 等公开的空间数据是 [GSE278936](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE278936)。下一节的 Zhang 研究复用了该系列的部分切片，不是第二批新采集的 Visium 样本。

## 03｜PRG4⁺ 复核：取材、空间权重、功能是三件事

Zhang 等从 GSE278936 选取 17 张治疗前切片，估计 PRG4⁺ 相关邻域的髓系权重变化。空间估计不是细胞计数，也不能证明 MIF–CD74 已产生功能作用。复现时要先厘清切片和患者匹配、使用合适的空间对照，并将生信邻域与蛋白或功能检验分开。GEO 原队列包含生化失败／复发或转移等结局，但 Zhang 外部生存曲线实际使用的事件字段尚未核实，不能视作独立总生存验证。[Zhang 等原文](https://tau.amegroups.org/article/view/162525/html) · [逐图核对与数据入口](prostate-prg4-psma-evidence.md)

## 04｜从 RNA 亚群到组织蛋白，再问术后复发

![空间重分析与新增组织蛋白测量的区别](figures/caf-spatial-versus-protein.svg)

Blanke 等先用公开单细胞 RNA 与空间转录组识别候选 CAF 状态，再在两个局限性前列腺癌根治术队列（235 和 240 人）的切除组织中用多重免疫荧光与数字病理测量。这里的结局是术后生化复发（BCR，即以 PSA 等生化指标定义的复发事件），不是影像转移或死亡。两队列单变量 Cox 模型的高组风险比依次为：抗原呈递型 CAF（apCAF）1.78、1.85；炎症型 CAF（iCAF）1.76、2.06。发表摘要报告，两种 CAF 在按术后风险评分 CAPRA-S 调整后仍与 BCR 相关；上列数值不是调整后的 HR。阈值、调整后效应量和临床增量价值未在此核实。这个研究把 RNA 定义推进到组织蛋白和术后结局，但并未验证 Zhang 的 PRG4⁺ 邻域、MIF–CD74 功能或总生存，也不能据此改变随访或用药。[已发表摘要](https://pubmed.ncbi.nlm.nih.gov/41588654/) · [期刊与补充资料入口](https://doi.org/10.1002/path.70023)

**如何避免重复验证：** 泛癌 scTME 图谱含 PRG4 发现阶段使用的 GSE141445，也含已用于标志比较的两个系列。使用时先排除重用的样本与供体，不能把图谱全体当成一个新的验证集。[跨癌种 scTME 参考与样本核对](../oncology/shared-sctme-reference.md)

**证据边界：** 研究关联、独立验证、临床适用性分开标注；未重跑原始数据。

## 可用数据集与访问状态

| 数据与来源 | 范围及访问状态 | 使用边界 |
| --- | --- | --- |
| [GSE278936](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE278936) | 52 条 Visium 归档；Zhang 复用了其中 17 张未治疗切片，独立患者数未确认。[GSM8557980](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8557980) 可先查约 41 MB 矩阵及对应坐标。归档 TAR 是处理后空间材料，不是 FASTQ。 | 用于切片内定位；不把同队列复用当重复验证。 |
| [EGAD50000000603](https://ega-archive.org/datasets/EGAD50000000603) | Kiviaho 验证队列，32 个标本/8 人，需申请；并非已验证 PRG4 或 MIF。 | 独立供体空间复核候选。 |
| [GSE141445](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE141445) · [HRA000312](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA000312) | 同一发现队列的处理矩阵与受控数据路径，不计成两个研究。 | 核同一供体与治疗来源。 |

**骨转移数据（2026-12-21）。** [GSE143791](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE143791) 为 [Kfoury 等](https://doi.org/10.1016/j.ccell.2021.09.005) 人前列腺癌骨转移 scRNA-seq。同一 9 名转移患者留 25 个标本记录（9 个转移实体、8 受累骨髓、8 远端骨髓），另有 7 个不同的良性骨髓对照。按公开样本名计算，实体—受累最多 8 对、实体—远端最多 8 对、受累—远端最多 7 对，按细胞型过滤后需重算。[GSM4274682](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4274682) 列 2.8 MB 处理后计数 CSV，系列另列人细胞注释；未下载矩阵。[Dreamlet 图 4](https://www.nature.com/articles/s41467-026-75680-8#Fig4) 重分析同队列；[原作者代码](https://github.com/GabrielHoffman/dreamlet_analysis/blob/devel/Kfoury_CancerCell_2021/Kfoury_CancerCell_2021.Rmd) 先按标本与细胞类型汇总，再以患者作为随机效应。这是不同解剖区室比较，不是同一人时间序列或原发前列腺 PRG4/MIF 空间邻域验证。

## 当前研究空白与可检验问题

1. **PRG4 邻域能跨患者、跨病理区室复现吗？** 在外部队列按患者留出，预设同一组织区室内的局部背景和比较窗口；现有相对髓系权重中位数约 1.0191 倍只描述空间关联，不证明细胞接触或 MIF 因果。[原始 Visium 研究](https://www.nature.com/articles/s41467-024-54364-1)

证据与数据访问本轮核对：2026-12-17。
