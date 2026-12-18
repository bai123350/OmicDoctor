# 尤文肉瘤｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿 · 核对 2026-12-18。限教育与科研阅读，不替代专科评估。

融合蛋白调控 GGAA 微卫星附近增强子及表达网络；融合存在、融合程序强度、细胞状态和独立遗传克隆是不同概念。[Gangwal](https://pubmed.ncbi.nlm.nih.gov/18626011/) · [Aynaud](https://pubmed.ncbi.nlm.nih.gov/32049009/)。

## 可用数据集与访问状态

| 数据入口 | 样本和推荐用途 | 访问边界与核对 |
| --- | --- | --- |
| [GSE243347](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE243347) / [Visser 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10595530/) | 11 位患者、18 份原发组织；含治疗前和治疗暴露后；CEL-seq2 分析抗原呈递细胞。 | GEO 列板级计数与注释；如 [GSM7783792](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7783792) 的板级记录。作者注明原始测序因隐私未公开。板不是人；未经下载验证。 |
| [GSE277083](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE277083) / [Clin Cancer Res 2025](https://pubmed.ncbi.nlm.nih.gov/40029262/) | 论文主分析 7 位未经治疗患者的原发肿瘤；原发组织和血液分开。 | GEO 公开按细胞的计数及元数据，如 primary metadata 881.1 KB；汇总原始计数文件不是 FASTQ，且可能包含最终质控排除样本。先对样本键和最终过滤名单，不能按 GSM 算独立人。 |
| [GSE130025](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130025) / [Cell Reports 2020](https://pubmed.ncbi.nlm.nih.gov/32049009/) | 混合患者材料、PDX 与其他实验；[GSE130023](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130023) 的 3 个 C1 PDX 与 [GSE130024](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE130024) 的 5 个 Chromium PDX 有共同 PDX-84。 | 先用 GEO 样本清单核同克隆、平台和实验类型；不是 8 个独立 PDX 更不是 8 名患者。 |
| [GSE322640](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE322640) / [SARC037](https://www.nature.com/articles/s41591-026-04340-7) | 复发/难治、治疗相关的分子关联子研究，可探索融合程序的药效学变化。 | 登记可追溯；文件、区域/患者映射和可分析配对未实测。不要把全部 37 位试验患者当有效配对组学分母。 |

## 当前研究空白与可检验问题
1. **转录状态还是遗传克隆？** 将患者整体留出；按供体做伪 bulk，区分参考正常细胞、细胞周期与融合程序；以匹配 DNA/拷贝数和正交原位数据测试，勿凭 RNA 推断 CNV 或伪时间直接断定克隆演化。
2. **细胞免疫关联是否适用于不同方案？** 用独立患者的匹配初诊、诱导后与复发标本，保持部位及治疗史；对预测的抗原呈递改变做蛋白/功能复核。近邻和通讯分数不是功能，重用 GSE243347 不算外部验证。
3. **早期药效标志物能否预测患者获益？** 在有明确给药时间、匹配活检及盲法终点的独立试验预注册融合程序。分开报告可分析分母、配对缺失原因、缓解及生存；不能从单臂相关读数推断优于对照或已批准。
