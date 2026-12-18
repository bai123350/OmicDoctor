# 镰状细胞病｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-18。限教育与科研阅读，不替代专科评估。

## 可用数据集与访问状态
| 数据入口 | 已核对的单位、可取内容 | 限制 |
| --- | --- | --- |
| [GSE133181](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE133181) / [PRJNA550205](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA550205) | Hua 等，Blood 2019；人骨髓 CD34+，5 名 SCD、4 名正常、3 名重型地贫；另有一份正常样本 lineage-depletion 富集记录，勿另计为确认独立供体。公开处理后矩阵总包约 289.2 MB，可先取 [GSM3901498](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3901498) 的 4.2 MB SCD5 单样本包，确认 feature/barcode 和参考版本再合并。 | 衡量祖细胞状态，不是全骨髓或成熟外周红细胞；地贫是疾病比较，不是健康对照。文件目录已核，未下载运行矩阵。 |
| [GSE274340](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE274340) / [原文 PMID 39178344](https://pubmed.ncbi.nlm.nih.gov/39178344/) | HUVEC 在微流控模型暴露于不同变形性红细胞悬液；两个 GEO 条目为条件样本记录，不能计为两名患者。[GSM8447653](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8447653) 列出 18.6 MB 的 MTX 和配套文件。 | 研究可提示剪切/炎症机制，不能作为患者体内、原位空间或治疗队列；先看生物重复和流道条件。实际矩阵未下载。 |
| [BABY HUG / NHLBI BioLINCC](https://biolincc.nhlbi.nih.gov/studies/baby_hug/) | 随机儿科羟基脲研究及后续观察；临床访问需依仓库申请。原 RCT [PMID 21571150](https://pubmed.ncbi.nlm.nih.gov/21571150/) 193 名很小的儿童随机分组。 | 随机阶段与随访阶段会重用参与者；临床终点不是 RNA。没有个人数据下载或联动。 |

## 当前研究空白与可检验问题
1. **骨髓祖细胞特征与外周急性危象是不同问题。** 先对 GSE133181 按供体及各红系阶段进行 pseudobulk/比例分析，报有效供体与批次；独立有用药和输血日期的患者队列做稳态与危象复采。人成熟红细胞无核，不能用 CD34+ 或 PBMC RNA 推断成熟红细胞变形；需要并行蛋白、HbF 和力学读数。
2. **红细胞变形—内皮反应能否在不同血管床复现？** 微流控两条件用独立红细胞来源、独立内皮来源及流道重复、预设剪切分层与器官来源内皮验证；测 ICAM/VCAM 等蛋白，配套炎症与屏障终点，不把细胞数当独立样本或体外结果当空间临床验证。
3. **基因疗法后效果持续多久、对谁有效？** 区分开始动员、实际输注与可评价人；年龄、基因型、既有器官损伤、清髓毒性和队列选择都可能影响外推。长期按患者跟踪危象、肾/神经结局与晚发不良事件；治疗后 HbF 上升不能代替长期生存和安全性。现有单臂试验不能回答与异基因移植、两种产品或未治疗对照之间的净效益。
4. 2026-12-18 本轮核对政府指南、FDA/EMA、PubMed、GEO 与 ClinicalTrials.gov；未定位可追溯到足量独立供体的纵向人体器官空间多组学给药数据，勿说不存在或以培养皿坐标替代。
