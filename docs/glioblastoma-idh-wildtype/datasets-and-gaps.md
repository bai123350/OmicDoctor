# 成人 IDH 野生型胶质母细胞瘤｜可用数据集与研究空白

[多组学正文](omics-research.md) · [专题离线入口](index.html)

> 核对：2026-12-29。未标明实测的文件没有整包下载；原始文件和受控申请按登记核对。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GBM-Space](https://www.gbmspace.org/) · [de Jong](https://www.nature.com/articles/s41586-026-11234-8) · [Saraswat](https://www.nature.com/articles/s41586-026-11177-0) | 两文共用 12 个 IDHwt 肿瘤、97 张 Visium 切片、338,481 spots；多个模态合计 1,025,329 核。门户入口已知，下载前逐文件核版本、坐标与权限 | 三维分区可用重复切片，显著性以病例计；两文不当独立队列 |
| [PRJNA730532](https://www.ncbi.nlm.nih.gov/bioproject/730532) · [Wang 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9767870/) | 测序项目入口；论文 86 份 snRNA 标本/49 人，GeoMx RNA 10 切片/5 对和蛋白 6 切片/3 对另计；登记简介口径与论文不同 | 用同人样本分析原发/复发候选，核同人及治疗；ROI 不是纯细胞 |
| [GSE194329](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE194329) · [Ren 原文](https://doi.org/10.1038/s41467-023-36707-6) | 人空间同 spot 短读与长读，样本单独归档。GBM2/GSM5833534 文章与登记的原发/复发冲突，未重跑；GBM1/4 有 IDH1 突变 | 现有原发 IDHwt 分析优先 GBM3/GBM5_1，冲突样本不得当配对复发 |
| [GSE339187](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE339187) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13850548/) | 人 GBM 细胞 R-baclofen 与载体对照，各3生物重复，6 GSM。实际下载转录本计数 XLSX：254,070 唯一 ENST ×6样本，非负整数无缺失。8,153,220 B，SHA-256 ef65a7a14955d6edba06d6f826de707763c8139a991ed96a9be102704f69f219。 [实测文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE339nnn/GSE339187/suppl/GSE339187_transcript_count_matrix.xlsx) | 先取得参考注释并明确转录本到基因聚合；六文库不是六治疗患者。原文 GL261 小鼠 snRNA 不是此人细胞 GEO 档案，未取得其矩阵。 |

## 当前研究空白与可检验问题

- **空间相关能否跨病例、治疗时点及平台复现？** 97 张只来自 12 瘤，且两文共用；按病例切分、核病理区域及缺氧，另取确证野生型并有治疗记录的独立患者，不能按 spot 做外部测试。[GBM-Space](https://www.gbmspace.org/)
- **复发候选是治疗筛选还是新的机制？** 先用可靠配对的原发/复发病例，保留切缘位置和放疗时间等，再核 NRG3 或其他候选的蛋白定位、受体功能和临床相关结局。小规模培养或异种移植不能证明人体治疗获益。[Wang](https://pmc.ncbi.nlm.nih.gov/articles/PMC9767870/) · [NRG3](https://pubmed.ncbi.nlm.nih.gov/43067522/)
- **抑制性神经邻域是否在人 IDHwt GBM 中可复现？** 独立、分子确证患者按病例与位置配对瘤体、浸润边缘、非肿瘤区；核 GABA-B 蛋白位置及神经输入，另行受体扰动。GSE339187 先核参考注释，按3+3样本检验基因集；不把细胞当重复或将 CGGA 复用当独立验证。人体安全、药代及临床获益未证实。 [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13850548/)
