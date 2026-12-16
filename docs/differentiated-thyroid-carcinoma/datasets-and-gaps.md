# 分化型甲状腺癌｜可用数据集与研究空白

[多组学正文](omics-research.md) · [专题离线入口](index.html)

> 核对：2026-12-16。未标明实测的文件没有整包下载；原始文件和受控申请按登记核对。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GSE250521](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250521) · [原文](https://pubmed.ncbi.nlm.nih.gov/40157360/) | GEO 列 16 Visium 文库、9 scRNA 文库；论文的 17 个空间分析样本不等同文库，PTC-5 是混合 ATC-4 的 PTC 区。原文 13 人而 GEO 设计 12 人，暂未厘清。先试 [PTC-3 Visium](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980866) 和[同标签 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7980880)，按文件清单核计数及坐标 | 适合单样本探索上皮和间质；同标签不自动证明跨模态材料匹配，不能增加供体 |
| [TCGA-THCA](https://portal.gdc.cancer.gov/projects/TCGA-THCA) · [原文](https://pubmed.ncbi.nlm.nih.gov/25417114/) | 论文 496 例 PTC 的基因组特征；按 GDC 查各文件开放/受控、组织及病理，不当滤泡癌或全部 DTC 样本 | 检验分子亚型及总体 RNA 关联；bulk 无法定位单细胞或组织邻域 |

## 当前研究空白与可检验问题

- **FN1 等空间候选是否独立复现？** 2026 分析仍用 GSE250521，不是第二批人。先独立病例、分病理区/组织型核定位，再以供体为重复；不能把 ATC 中的 PTC 区当新病例。[复用研究](https://doi.org/10.3389/fcell.2026.1929991)
- **图谱能不能实际改善复发判断？** 对手术方式、碘治疗、Tg/TgAb 随访和预设复发终点分层，再比较病理基线与候选的外部校准；手术图谱与 TCGA 的相关性不证明临床增益。[2025 ATA](https://journals.sagepub.com/doi/full/10.1177/10507256251363120)
