# 皮肤黑色素瘤｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE316760](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316760) · [原文](https://pubmed.ncbi.nlm.nih.gov/41735308/) | 原发皮肤黑色素瘤，mel2/mel3 两张 FFPE Visium 计数 H5 与坐标已逐片核对；免疫热/冷与 GEO 标签未做一一复核 | 做候选点位或区域级检出；两切片不作为独立人群验证，后续研究若重用切片需去重 |
| [GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041) | 转移病例 WU1457 [GSM9532659](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532659) 与 WU2109 [GSM9532661](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532661) 已核 Visium HD H5 与坐标；同名 WU2109 [GSM9532651](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532651) scRNA 4,898 细胞 | 分别核对空间检出与作者细胞标签；WU2109 两模态不算两个独立病例，不能靠 scRNA 把每个 bin 分配到细胞 |
| [Ciervo 纵向数据](https://zenodo.org/records/18671124) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13450225/) | 9 份治疗纵向 Visium HD 活检来自 4 人；另有 13 单核活检/5 人。已核的一个处理对象不是整数原始计数 | 先核样本时间、患者与文件名冲突；保留同人配对，不用治疗时点作为独立人 |

## 当前研究空白与可检验问题

1. **候选细胞来源及血管关联尚未独立验证。** WU2109 PARVA 在肿瘤和成纤维均可见，内皮也检出。先以供体为单位对比独立病例、对抗深度及壁细胞归类偏差，核 panel 是否测 B4GALT1 等；靶向面板未测不是阴性。[本专题实测](melanoma-nf1-spatial-evidence.md)
2. **邻近与血管功能需分开。** 同片实测内皮标志与候选，按坏死、肿瘤边缘、分割溢出和检测平台分层，以供体汇总，再做独立功能与临床验证。[GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041)
