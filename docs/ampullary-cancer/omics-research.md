# 壶腹腺癌｜多组学

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-16。指以 Vater 壶腹为原发的成人浸润性腺癌；不与胆管、胰腺或十二指肠癌合计。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 多组学：从测到变异到组织定位

- **基因组：** Yachida 等测序 172 例；APC 等 WNT 相关异常及 KRAS 等改变显示与组织型相关但有重叠，ELF3 研究用于理解驱动机制，不能凭此认定临床靶点。[原始研究](https://pubmed.ncbi.nlm.nih.gov/26806338/)
- **单细胞 + 原位蛋白：** Cancino-Maldonado 等纳入 3 例肠型癌切除与 2 份来自其他非胃肠癌患者的独立非肿瘤壶腹内镜样本，不是癌症患者配对正常，也不是健康供体。Fig. 1 共有 7,749 个细胞（7,029 与 720）；以供体而非细胞为重复单位。PhenoCycler 的蛋白图像来自同一肿瘤系列，不是独立验证或空间 RNA；不由算法配体受体推断断言 MIF 通讯。[原文](https://pubmed.ncbi.nlm.nih.gov/42231969/) · [GSE308520](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE308520)
- **单细胞、整块 RNA、空间 RNA：** Jeong 等单细胞为 8 位肿瘤患者，4 位有匹配正常，34,672 个细胞，13 个文库（同一 S3 正常两库）。登记另列 62 个同中心 bulk；75 是记录数，不是空间供体或单细胞供体数。Xenium 仅两张代表性切片（不同组织型、不同上皮锚点）；文中 114.3 对 321.4 μm 不能当成跨患者重复。PB-KRAS 是 RNA 状态名称，不自动代表测到 KRAS 突变。Vancouver TMA 99 人、44 个疾病特异终点事件，pT 调整后的关联对统计检验选择敏感，更不是接受免疫治疗后的预测验证。[原文](https://doi.org/10.1186/s40364-026-00961-9) · [GSE335070](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE335070)

**复用前核对：** 先区分肿瘤/正常、供体 ID、组织型、病理切块和平台；仅在同一供体标签确认后做配对。用患者汇总表达或空间指标，热图展示每位供体并保留阴性结果。不要把原论文的图像代替计数矩阵：本版未验证 Jeong 的原始空间计数与坐标是否可公开下载，故不宣称可按其数据复现。
