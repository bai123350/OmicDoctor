# 皮肤黑色素瘤｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-28。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE316760](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316760) · [原文](https://pubmed.ncbi.nlm.nih.gov/41735308/) | 原发皮肤黑色素瘤，mel2/mel3 两张 FFPE Visium 计数 H5 与坐标已逐片核对；免疫热/冷与 GEO 标签未做一一复核 | 做候选点位或区域级检出；两切片不作为独立人群验证，后续研究若重用切片需去重 |
| [GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041) | 转移病例 WU1457 [GSM9532659](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532659) 与 WU2109 [GSM9532661](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532661) 已核 Visium HD H5 与坐标；同名 WU2109 [GSM9532651](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9532651) scRNA 4,898 细胞 | 分别核对空间检出与作者细胞标签；WU2109 两模态不算两个独立病例，不能靠 scRNA 把每个 bin 分配到细胞 |
| [Ciervo 纵向数据](https://zenodo.org/records/18671124) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13450225/) | 9 份治疗纵向 Visium HD 活检来自 4 人；另有 13 单核活检/5 人。已核的一个处理对象不是整数原始计数 | 先核样本时间、患者与文件名冲突；保留同人配对，不用治疗时点作为独立人 |
| [Bai 等，ITM 处理数据](https://data.mendeley.com/datasets/v4fvg4r5jg/1) · [正式论文](https://pubmed.ncbi.nlm.nih.gov/43171486/) · [版本代码](https://zenodo.org/records/21832933) | 26 人、54 份活检总体；CITE-seq 24（治疗前应答9／耐药6、进展9），40-plex CODEX 18（5／3／10），WGS 12（治疗前应答8／耐药4）；按模态分别计数，不是54名患者。Mendeley v1（CC BY 4.0）列处理后 CODEX h5ad 与 CITE-seq RNA/ADT counts CSV，WGS 需 MIA 审核。代码 v1.0.0 24.9 MB，登记 MD5 fba576c2d993f2e80b6bace8fcb39afe；本次核入口与原文，未下载矩阵或代码整包 | 可复核 ITM 免疫–血管生态位、CD8 通路的组间信号；治疗前/进展非同人配对，先核表 S1 与文件样本映射，不把 RNA/ADT 与 CODEX 当同细胞配对；不推病人疗效 |

## 当前研究空白与可检验问题

1. **候选细胞来源及血管关联尚未独立验证。** WU2109 PARVA 在肿瘤和成纤维均可见，内皮也检出。先以供体为单位对比独立病例、对抗深度及壁细胞归类偏差，核 panel 是否测 B4GALT1 等；靶向面板未测不是阴性。[本专题实测](melanoma-nf1-spatial-evidence.md)
2. **邻近与血管功能需分开。** 同片实测内皮标志与候选，按坏死、肿瘤边缘、分割溢出和检测平台分层，以供体汇总，再做独立功能与临床验证。[GSE320041](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE320041)

3. **ITM 耐药关联是否可在同人纵向和独立供体中复制？** Bai 队列治疗前/进展非匹配；另有小型外部 ITM Xenium 队列，但单项相互作用多重校正后未通过。先用公开处理文件核患者、标本、面板与临床应答定义；分期及辅助治疗的标签（RFS >12 月）不同于晚期 RECIST。按供体汇总三生态位指标，预设 k=70 和比例阈值 0.15（敏感性 0.10/0.20），仅把邻近作为空间描述；以 Ciervo 纵向设计和独立前瞻 ITM 验证是否随治疗改变，而不是以两模态互证因果或复制具体候选基因。[Bai 方法与局限](https://pmc.ncbi.nlm.nih.gov/articles/PMC13860327/pdf/)
