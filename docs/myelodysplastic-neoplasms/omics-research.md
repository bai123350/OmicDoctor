# 骨髓增生异常肿瘤｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-17。成人 MDS；与 CHIP、CCUS、CMML、AML 和儿童 MDS 分开。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从群体基因组到骨髓生态

IPSS-M 从 2,957 名患者的治疗前或诊断附近样本建模，在另一日本队列 754 人外部验证，31 基因为入模基因，不等于全部测序 152 基因；46% 风险重分层并不直接证明用新工具选药提高生存。[原文](https://pubmed.ncbi.nlm.nih.gov/38319256/)

Stanley 等 2026 在骨髓芯活检和抽吸物使用不同测量。图谱的空间层是 41 未治疗 MDS、15 对照（5 健康及 10 淋巴瘤分期阴性）和 5 移植后缓解，约 571 万分割细胞；抽吸物配套单细胞 RNA/表面蛋白/TCR 共约 61 万细胞，58 次抽吸对应 35 位 MDS 和 6 位健康对照，不加到空间队列当人数。空间近邻用中心细胞与最近邻定义，关联可以随后用不同标本或干预实验检验；细胞系和少量健康者原代实验不可推出治疗有效。[原始图谱](https://www.nature.com/articles/s41586-026-11430-6)

## 可用数据集与访问状态

| 数据 | 使用范围及可用层 | 边界 |
| --- | --- | --- |
| [GSE326970](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE326970) · [作者处理对象](https://doi.org/10.5281/zenodo.24020398) | 人骨髓芯 Xenium；[GSM9644747](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9644747) 和 [GSM9644734](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9644734) 可作为面板匹配的导入例；本专题未实测完整矩阵和组织配准 | 核对面板、对照来源与样本编号。分割对象/细胞不等于供体；未测基因不作零 |
| [GSE328696](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE328696) | 同论文骨髓抽吸 CITE-seq/TCR 并行层，先按患者、抽吸时间点、样本和抗体/链注释核对 | 有重复抽吸，不能与前表直接合并或当独立空间复核 |
| [MDS-TP53-state](https://github.com/papaemmelab/MDS-TP53-state) | 作者临床/拷贝数/突变与代码入口，可复核等位分类；未逐文件重跑 | 不等同于原始读段；保留研究使用条款和未匹配字段 |

## 当前研究空白与可检验问题

1. **邻域信号能否跨病理和平台复现？** 预设 T 细胞与髓系邻域，检查面板交集、分割质量和骨髓组织区域；用独立、治疗前和治疗后预先划分的患者做留出。健康供者与淋巴瘤分期对照分别验证，不能混为健康总体。[原始图谱](https://www.nature.com/articles/s41586-026-11430-6)
2. **组学是否能改善临床判断？** 锁定候选分数，比较加入后相对 IPSS-M 的校准、判别和临床增益。预设生存、AML 转化或输血终点和时间尺度，有治疗交互的证据才谈预测获益，不能从预后关联推断。[IPSS-M](https://pubmed.ncbi.nlm.nih.gov/38319256/)
