# 胸腺瘤｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-21。胸腺上皮肿瘤中的胸腺瘤；胸腺癌另列待写，胸腺神经内分泌肿瘤不纳入。 不替代临床面诊、诊断或处方。

## 可用数据集与访问状态

| 数据 | 可用内容与限制 |
|---|---|
| [TCGA-THYM](https://portal.gdc.cancer.gov/projects/TCGA-THYM) · [原文](https://pubmed.ncbi.nlm.nih.gov/29438696/) | 117 例人胸腺上皮肿瘤，含胸腺癌；组织 RNA、突变、拷贝数及甲基化按病例和标本匹配；[公开拷贝数示例](https://portal.gdc.cancer.gov/files/1b0b16e0-5cad-4fbb-81b8-ba9c6b32ce27)，按文件标识开放或受控。 |
| [GSE228033](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228033) · [原文](https://www.nature.com/articles/s41467-026-72760-7) | 人 10x 5′ 单细胞；10 个 GSM 为 2 B1、1 B2、1 B2/B3、4 增生、2 胸腺癌。252.2 MB TAR 是处理后 MTX/TSV，reads 另链 SRA；论文另整合公开胎儿胸腺，不等于这 10 份。 |
| [E-GEAD-747](https://humandbs-production.ddbj.nig.ac.jp/en/dataset/E-GEAD-747) · [JGAD000802](https://humandbs-production.ddbj.nig.ac.jp/en/dataset/JGAD000802) · [原文](https://pubmed.ncbi.nlm.nih.gov/39180749/) | 同一 9 人 10 份标本：7 人 8 胸腺瘤标本（2 人伴 MG，一人两个部位），另 2 人为 MG 伴增生。公开处理数据与组织图像、受控原始数据是同队列；Visium spot 不是细胞或独立人。 |
| [GSE278021](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE278021) · [原文](https://pubmed.ncbi.nlm.nih.gov/41671387/) | GEO 为小鼠发育表达参照，不是人胸腺瘤单细胞矩阵。论文人类组分 124 胸腺瘤+13 胸腺癌，对应 20 例新测与 117 例公共既有病例。 |

## 当前研究空白

1. **分子分群能否增加复发预测价值？** 锁定 GTF2I/拷贝数特征，独立多中心按患者外验，比较加不加分子分群时在 WHO、TNM9、R 分层之外的校准和增益。[TCGA](https://pubmed.ncbi.nlm.nih.gov/29438696/) · [2026 整合](https://pubmed.ncbi.nlm.nih.gov/41671387/)
2. **MG 空间机制能否独立验证？** 同组织型比较 MG+/−，匹配年龄与术前免疫治疗，以患者而非 spot 为统计单位，再核原位蛋白与临床随访。空间邻近不等于因果。[空间原文](https://pubmed.ncbi.nlm.nih.gov/39180749/) · [单细胞](https://pubmed.ncbi.nlm.nih.gov/35869073/)
3. **R0 后哪些患者真正从放疗获益？** 同分期、中心病理复核，比较无复发生存和晚期心肺毒性；不能用回顾性的治疗选择解释因果。[随机试验](https://clinicaltrials.gov/study/NCT04731610)
4. **纯 B3 经治免疫药净获益？** PECATI 43 人仅 7 B3、36 胸腺癌，且排除自身免疫病；需独立 B3 疗效与安全队列，不能使用合并终点替代。[PECATI](https://pubmed.ncbi.nlm.nih.gov/40907517/)

本轮核对原始论文和登记，未声称下载、重分析个体数据或独立验证。
