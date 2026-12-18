# 溃疡性结肠炎（UC）｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-17。成人溃疡性结肠炎，重点区分症状、内镜、活检与空间标志物。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 人体单细胞、空间组学和蛋白证据
- [Smillie 2019](https://pubmed.ncbi.nlm.nih.gov/31348891/) [SCP259](https://singlecell.broadinstitute.org/single_cell/study/SCP259/intra-and-inter-cellular-rewiring-of-the-human-colon-during-ulcerative-colitis)：366,650 个细胞来自 68 份活检、18 名 UC 与 12 名健康者。供体为生物重复；发炎/不发炎组织不能当不同人。把抗 TNF 治疗关联或纤维细胞状态与独立前瞻验证区分。
- [Ito、Okumura 等 Fig. 5 和 Methods](https://www.nature.com/articles/s41467-026-79549-8) 重用 Smillie 已预处理的 7 位 UC、9 位对照；同一批 UC 病人提供发炎/不发炎组织，不是再验证队列。图 5c 的 7.8%、2.1%、0.7% 是各组 FAM3B 检出细胞比例，不是患者阳性率；图 5e 的点是人，比较需核对病人和表达变换。图 5f 另有 10 份缓解期 UC 活检，其中 2 份呈明显蛋白缺失；比较取自 10 份 CRC 患者非癌直肠黏膜，不等同健康志愿者。实验支持 FAM3 调节高尔基体糖基转移酶定位并影响模型肠稳态；另见 [PubMed PMID 43126866](https://pubmed.ncbi.nlm.nih.gov/43126866/)；人类 UC 中为关联，不能推断已证实诊断精度、用药选择或因果。可联到 [PaperExp 解读](https://www.omic.asia/#/paper/fam3-golgi-glycosyltransferase-ulcerative-colitis-2026)。
- [Parikh](https://doi.org/10.1038/s41586-019-0992-y) [GSE116222](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116222) 是独立上皮参考，三份健康、三份发炎、三份未发炎不能算九位独立供体。可先按供体、配对、部位、上皮亚型检查 FAM3B；本轮没下载或重跑，不宣称再现。
- [Mennillo 和 Lotstein 2026](https://www.jci.org/articles/view/202488) 为回顾性治疗前空间研究。上皮与炎症纤维细胞/髓系状态有候选关联；独立外部整组织转录组 [GSE73661](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73661) 治疗前 11 应答、9 无应答，适应性／GALT 非应答签名未达显著，bulk 富集也不能复现空间邻近关系。CosMx [GSE250498](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250498) 与 Xenium [GSE282123](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE282123) Dataset 1 同一组织微阵列；Dataset 3 才是独立的内部组。优先从 Fig.4–5 Supporting Data Values 和[作者固定版代码](https://github.com/UCSF-DSCOLAB/spatial_transcriptomics_colitis_analysis_2024/tree/ef610b3)检查，面板覆盖需单查。小体积 [MERSCOPE GSE282124](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE282124) 仅 0.17% 细胞过 QC、被排除，不能以文件小为由选作复现主集。未达到临床选药验证。


## 复用排查顺序

先查每位供者的取样部位、是否活跃、药物及同一患者多块组织；主分析设患者为重复单位。空间数据应按患者和组织区域比较、控制取材与面板，而不是把成千上万细胞当成独立患者。一个数据集重跑或换平台不等于外部验证。现有材料不包含本专题自己的原始矩阵重跑或临床试验。

## 可用数据集与访问状态

| 数据与来源 | 范围及访问状态 | 使用边界 |
| --- | --- | --- |
| [GSE336853](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE336853) | 人结肠治疗前 CosMx；16 人（8 应答/8 不应答），8 条 GEO GSM 不是 8 人。[GSM9843768](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9843768) 可先检查约 1.9 KB FOV 表和 14.5 MB 元数据，再取约 147 MB 表达；未做完整 FOV→标本接合或试下全包。 | 按受试者、部位及炎症程度分层，避免将 FOV 当患者。 |
| [GSE261334](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE261334) | 既有外周血队列复用，不是相同治疗问题的独立肠黏膜空间验证。 | 适合检查外周反应线索，不代替肠道外部队列。 |

## 当前研究空白与可检验问题

1. **治疗前空间信号能否增加预测价值？** 固定指标及阈值后，按患者在独立队列验证是否改善临床和内镜基线的预测；横断面推断通信与观察性合并用药关联不能作为治疗因果或更改用药的依据。[CosMx 队列设计](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE336853)

证据与数据访问本轮核对：2026-12-17。
