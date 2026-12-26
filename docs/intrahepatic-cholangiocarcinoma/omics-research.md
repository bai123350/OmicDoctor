# 肝内胆管癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-14。iCCA；肝门部/远端胆管癌、胆囊癌及混合肝细胞–胆管癌另列。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 样本来源优先于平台名称
[TCGA-CHOL](https://portal.gdc.cancer.gov/projects/TCGA-CHOL) 建立整体分子背景，但阅读时分开部位和切片。IDH1/2 与 FGFR2 的发现队列体现亚型富集，不是普通人群的检测性能。[IDH](https://pubmed.ncbi.nlm.nih.gov/22180306/) · [FGFR2](https://pubmed.ncbi.nlm.nih.gov/24122810/)

|原始研究|数据和设计|不能推出什么|
|---|---|---|
|[Zhang 2020](https://pubmed.ncbi.nlm.nih.gov/32505533/)|肝内肿瘤单细胞区分恶性上皮、成纤维细胞及免疫生态|配受体和旁分泌候选不能单独作病人用药依据|
|[Liu 2025](https://pubmed.ncbi.nlm.nih.gov/40551145/)|8 iCCA、9 肝门、4 远端、7 炎性对照；109,071 细胞，附组织 RNA 原位等验证。HRA010272 开放状态待核|不同病种/炎性状态不能简单并入“正常”；原位不是全转录组 Visium|
|[2026 空间多组学](https://pubmed.ncbi.nlm.nih.gov/41709577/)|成像质谱流式的单细胞蛋白、分区蛋白质组和另行整合的 scRNA；蛋白组存档 IPX0011444000|空间蛋白不是空间 RNA；与先前 IMC 队列有无交叠未核，不能算独立空间复现|

### 比较次序
先按患者、组织学和治疗时点做可追溯标本表；把同人肿瘤和邻近肝组织作为配对而非额外患者；空间分区的数量和蛋白面板与 scRNA 的基因数分开。按人做验证集切分，防止同一患者不同切片落入训练及验证两边。模型预后关联不是筛查、分子选药或治疗反应的已验证用途。

## 可用数据集

**2026-12-26 核查。** 同是肝内胆管癌（iCCA），肿瘤和邻近组织的比较回答的是局部差异，不能直接回答一线药物对全身病灶是否有效。

| 原始研究与数据库 | 对象、平台与统计单位 | 文件、配对与使用边界 |
|---|---|---|
| [Zhang 等](https://doi.org/10.1016/j.jhep.2020.05.039)；[GSE138709](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE138709) | 人 iCCA 单细胞；GEO 写 5 份肿瘤、3 份邻近组织，31,302 个细胞。逐项核对 8 个 GSM 的标题，能对应出 18、20、23、24、25 五个样本编号前缀。 | 各 GSM 提供 UMI CSV.gz，系列另有 TAR 和 SRA 入口。**不能从“5+3”推出公开库能直接配出 3 对**：18 号的[邻近](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4116579)和[肿瘤](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4116580)、23 号的两侧标题相配；20 号仅瘤，25 号仅邻近。24 号的[两条](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4116584)[记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4116585)同为肿瘤，不能充当两位患者。这里只确认归档标题，不重定原始病历配对。 |
| [GSE119336](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE119336)；[原始研究 PMID 36476255](https://pubmed.ncbi.nlm.nih.gov/36476255/) | 15 对 iCCA 肿瘤和匹配非肿瘤肝组织的整体 RNA-seq，研究 RNA 编辑；30 份组织不是 30 位独立患者。 | GEO 列出处理后 TXT.gz，并指向原始读段 [SRA SRP159264](https://www.ncbi.nlm.nih.gov/sra?term=SRP159264)。可研究同人组织表达差异；转录本表达矩阵不能直接重新判定碱基编辑位点，后者需要读段覆盖、参考和相应质控。邻近肝不是健康胆管上皮。 |
| [Liu 等原文及数据声明](https://pmc.ncbi.nlm.nih.gov/articles/PMC12186425/)；[HRA010272](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA010272) | 28 位未经治疗的患者中仅 8 位 iCCA；其他为肝门 9、远端 4、炎性肝外胆道 7。109,071 细胞属于全队列。 | 作者声明自建 scRNA 的 FASTQ 存于 HRA；本轮未核到可匿名下载的文件目录，不宣称可直接下载。组织原位验证和外部表达数据与自建测序分开。 |
| [Jin 等空间多组学](https://pubmed.ncbi.nlm.nih.gov/41709577/)；[蛋白组 IPX0011444000](https://www.iprox.cn/page/project.html?id=IPX0011444000) | 原文报告训练 155 位、独立验证 214 位，结合 IMC、区域空间蛋白等；不代表每个人均测齐每种组学。 | 已定位作者蛋白组入口，未复核每人文件映射或完整下载。面积约 1 mm² 的训练区域与全切片评估并非同种采样，分区数不能替代参与者人数。 |

## 当前研究空白

1. **CAF–上皮联系能否跨患者重复？** [Zhang 单细胞研究](https://doi.org/10.1016/j.jhep.2020.05.039)给出细胞间作用线索。对归档可核的配对样本先按患者和细胞类型汇总，做去掉 24 号或分开其两份制备的敏感性分析；验证应来自不同患者的原位共定位和功能读出，而不是换算法在同一批细胞里再打分。
2. **区域签名是否跨取材面积、病理亚型仍有预后信息？** [空间原文](https://pubmed.ncbi.nlm.nih.gov/41709577/)已有独立人群验证，不能笼统说“无验证”。更具体的缺口是：在新中心固定面板、阈值和区域选择后，相对常规病理分期有多少可校准的增量；整张切片与少量活检区域得到的患者分类是否一致？不要用 TMA 核心数计算置信区间。
3. **编辑信号是否独立于细胞组成和炎症？** [配对 bulk 研究](https://pubmed.ncbi.nlm.nih.gov/36476255/)适合提出候选，不提供每个位点的细胞归属。可在独立同人肿瘤/非肿瘤资料分层复核表达、覆盖与等位变异，另用适当实验验证。不能把 ADAR1 相关性写作已可临床选疗。
