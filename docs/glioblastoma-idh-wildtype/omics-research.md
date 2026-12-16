# 成人 IDH 野生型胶质母细胞瘤｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-15。采用成人型整合病理；不把 IDH 突变型 4 级星形细胞瘤或弥漫中线胶质瘤写入同一路径。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 空间、纵向与实验验证逐条留分母

| 来源 | 样本、模态及主要用途 | 必须保留的边界 |
| --- | --- | --- |
| [Neftel 2019](https://pubmed.ncbi.nlm.nih.gov/31327527/) · [GLASS](https://pubmed.ncbi.nlm.nih.gov/31748746/) | 前者 28 个肿瘤单细胞 +401 TCGA 批量参照；后者 222 成人弥漫胶质瘤配对，其中 134 IDHwt | 两种「亚型」和样本不能互换，配对时间需核同期治疗 |
| [Wang 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9767870/) · [PRJNA730532](https://www.ncbi.nlm.nih.gov/bioproject/730532) | 原文 86 个 snRNA 标本/49 人、36 人有首次复发匹配；GeoMx RNA 10 切片/5 对，蛋白 6 切片/3 免疫极端组 | 数据库提交概述描述 80 个标本另有口径；切勿并入 Yu 或相加。ROI 粗层关联不是细胞接触 |
| [Ren 2023](https://doi.org/10.1038/s41467-023-36707-6) · [GSE194329](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194329) | 同 spot 短读长读。GBM2 的 GEO 标复发而原文表标原发，GBM3/GBM5_1 两方同为原发野生型；GBM5_2 瘤旁可能有 CNV 信号 | GBM2 暂从时点对照排除；GBM1/4 IDH1 突变不进此专题野生型比较。原下载矩阵不默认为 SpotClean 后数据 |
| [Ravi](https://pubmed.ncbi.nlm.nih.gov/35700707/) · [Greenwald](https://pubmed.ncbi.nlm.nih.gov/38653236/) · [Yu 解剖图谱](https://doi.org/10.1038/s41467-026-69716-2) | 缺氧、组织分区及解剖图谱。Yu 的新 Visium 含 13 GBM、3 星形细胞瘤及 1 非肿瘤对照，同时重用 Ravi/Greenwald 资料 | 不能把再整合称独立复现，也不把 17 个样本均称 GBM |
| [Isozaki](https://pubmed.ncbi.nlm.nih.gov/39423857/) · [GSE254145](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254145) | GeoMx 7 对 FFPE，蛋白组 6 对冻存；GFAP/CD64 属目标隔室 | 隔室不等于纯细胞，不加总两种配对；工作簿可先看结构，未确认全部源矩阵 |
| [de Jong](https://www.nature.com/articles/s41586-026-11234-8) · [Saraswat](https://www.nature.com/articles/s41586-026-11177-0) · [数据入口](https://www.gbmspace.org/) | 两文共用 12 个 IDHwt 肿瘤、97 张 Visium 切片、338,481 spots；图谱多个模态合计 1,025,329 核 | 同队列只算一次；患者来源模型的扰动是另一层验证，不是人体内追踪。原始 EGA 与公开处理入口分开 |
| [Yu NRG3](https://pubmed.ncbi.nlm.nih.gov/43067522/) · [GSE274546](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE274546) | 在线 2026-11-21，2027 卷期；神经元 NRG3–ERBB4 推断与部分培养、异种移植；5 对是组织学验证。复用来源另有 Wang GSE174554 | CARE 原研究 121 标本/59 人，不是 Yu 分析人数。处理 RDS 不叫 raw reads，体外及小鼠不能外推成人疾病疗效 |

复现优先检查人、诊断分类、样本时点、治疗前后、区域与切片级别字段。相同肿瘤多切片不能当独立患者；不要把混合区域去卷积、空间邻近、配体受体预测与细胞间功能信号串成已证实链条。研究流程与患者治疗决策分别读。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GBM-Space](https://www.gbmspace.org/) · [de Jong](https://www.nature.com/articles/s41586-026-11234-8) · [Saraswat](https://www.nature.com/articles/s41586-026-11177-0) | 两文共用 12 个 IDHwt 肿瘤、97 张 Visium 切片、338,481 spots；多个模态合计 1,025,329 核。门户入口已知，下载前逐文件核版本、坐标与权限 | 三维分区可用重复切片，显著性以病例计；两文不当独立队列 |
| [PRJNA730532](https://www.ncbi.nlm.nih.gov/bioproject/730532) · [Wang 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9767870/) | 测序项目入口；论文 86 份 snRNA 标本/49 人，GeoMx RNA 10 切片/5 对和蛋白 6 切片/3 对另计；登记简介口径与论文不同 | 用同人样本分析原发/复发候选，核同人及治疗；ROI 不是纯细胞 |
| [GSE194329](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194329) · [Ren 原文](https://doi.org/10.1038/s41467-023-36707-6) | 人空间同 spot 短读与长读，样本单独归档。GBM2/GSM5833534 文章与登记的原发/复发冲突，未重跑；GBM1/4 有 IDH1 突变 | 现有原发 IDHwt 分析优先 GBM3/GBM5_1，冲突样本不得当配对复发 |

## 当前研究空白与可检验问题

- **空间相关能否跨病例、治疗时点及平台复现？** 97 张只来自 12 瘤，且两文共用；按病例切分、核病理区域及缺氧，另取确证野生型并有治疗记录的独立患者，不能按 spot 做外部测试。[GBM-Space](https://www.gbmspace.org/)
- **复发候选是治疗筛选还是新的机制？** 先用可靠配对的原发/复发病例，保留切缘位置和放疗时间等，再核 NRG3 或其他候选的蛋白定位、受体功能和临床相关结局。小规模培养或异种移植不能证明人体治疗获益。[Wang](https://pmc.ncbi.nlm.nih.gov/articles/PMC9767870/) · [NRG3](https://pubmed.ncbi.nlm.nih.gov/43067522/)
