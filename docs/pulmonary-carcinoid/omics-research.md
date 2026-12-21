# 肺类癌（典型与不典型）｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-21。原发支气管肺典型和不典型类癌；不包括肺大细胞神经内分泌癌、小细胞肺癌和肺外原发转移。 不替代临床面诊、诊断或处方。

## 可用数据集与访问状态

|资源|设计、可拿到什么|研究边界|
|---|---|---|
|[GSE196303](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE196303)；[Bischoff 原文](https://doi.org/10.1002/ijc.33995)|人，3 位初治肺类癌手术患者肿瘤/非肿瘤肺 3 对，另有 7 位肺腺癌患者非肿瘤肺；13 条 GSM。10x 3′ v3。GEO 列出 373.5 MB H5/TSV 打包处理数据和上皮、间质、免疫细胞注释表；原始 reads 因隐私未提供。|不是 10 位肺类癌，也不是健康志愿者。病例 2 和 4–10 的非肿瘤肺已见于之前研究，不算外部验证；以供体为重复，而非细胞数。|
|[GSE118133](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE118133)、[RNA GSE118131](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE118131)、[甲基化 GSE118132](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE118132)|宏切人肺类癌。论文靶向 354 基因面板 29 份、RNA 30 份、450K 甲基化 18 份。RNA 为 log2(TPM+1)；甲基化记录列出 328.8 MB IDAT 压缩包。|同一项目不同模态，不能当独立验证或当 77 人。先做样本对照表；表达不是整数原始计数，不能直接用负二项计数模型。|
|[lungNENomics Zenodo v1.1](https://zenodo.org/records/21453000)、[图表代码](https://github.com/IARCbioinfo/MS_lungNENomics)、[EGA](https://ega-archive.org/studies/EGAS00001005979)|人原发肺 NET 与比较队列。开放处理库有样本元数据、表达、甲基化、变异、DSP 蛋白、4 份 Visium 空转标本等；例如 LNEN107 的 RDS 68.4 MB。另有受控测序访问路径；[SRA 示例 ERX16608966](https://www.ncbi.nlm.nih.gov/sra/ERX16608966) 为 Visium 实验，不等于一名新增患者。|原文 319 个肺 NET 不等于 319 个空间样本；库中还重新处理了 276 份既往肺神经内分泌肿瘤相关标本。按 metadata 的 source、个体和区域拆分；spot 细胞成分、推断 CNV 不是实测单细胞组成或 DNA。|
|[GSE108055](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE108055)；[Asiedu 原文](https://pubmed.ncbi.nlm.nih.gov/29351916/)|人组织表达芯片，64 个样本记录涵盖正常肺、TC、AC 和 SCLC。GEO 提供标准化和未标准化 TXT 以及 RAW.tar。|比较组分开，64 不是 64 位肺类癌患者。要区分该芯片与原文其他平台，先核病理、供体配对、预处理与平台批次。|
本轮仅核验归档类型与公开文件清单，未下载整套矩阵或申请受控文件；公开的处理数据并不代表可以获取个人层面的完整医疗信息。

## 当前研究空白

1. **组织学之外能否增加真正有用的预后信息？** 在不同中心新入组、手术完整并有长期随访的队列，先锁定分型和阈值，再以患者为单位，与 TC/AC、TNM、切缘共同建模，比较复发风险校准。PACMOS 对既有外部表达分群的一致性不能替代结局验证；治疗效用需另作比较。[研究原文](https://doi.org/10.1186/s12943-026-02721-7)。
2. **空间邻近反映细胞状态互作还是病理区室和肿瘤纯度？** 从四份 Visium 样本配病理区域，按供体与病理区分层并设区室内空间对照；再在完全独立的 TC 和 AC 多中心切片用多标记原位检测。三位患者的 scRNA 只适合辅助选择候选细胞类型。另有日本 Xenium 论文的 18 份标本中仅 1 份 AC，16 份为 SCLC，1 份正常；不能用 SCLC 的 MMP12+ 巨噬细胞结果作肺类癌独立重复。[空间资料](https://zenodo.org/records/21453000)；[日本 Xenium 原文](https://pubmed.ncbi.nlm.nih.gov/42860723/)。
3. **什么样的患者从哪类药物中获益更多？** 现有随机试验混合原发部位，肺亚组常小，SPINET 又提前停招。需要肺原发、按 TC/AC、SSTR、进展速度分层的直接比较，并记录患者报告结局、治疗毒性和生存；SSTR 或分子分型是预后相关，还是预测两种治疗的相对获益，应检验治疗交互作用，不能靠分别画两条单臂曲线。[SPINET](https://pubmed.ncbi.nlm.nih.gov/38913539/)；[LEVEL 登记](https://clinicaltrials.gov/study/NCT05918302)。
4. **随访多密才划算？** 将术后 pTNM、切缘、TC/AC 和复发时间预先定义，同时看提前发现能否改变治疗、累计辐射及误报，而不是仅数影像发现多少；回顾队列内的复发率不能确定最优间隔。[术后队列](https://pubmed.ncbi.nlm.nih.gov/23915584/)；[ENETS Q13](https://pmc.ncbi.nlm.nih.gov/articles/PMC13053111/)。

本轮核对原始论文和登记，未声称下载、重分析个体数据或独立验证。
