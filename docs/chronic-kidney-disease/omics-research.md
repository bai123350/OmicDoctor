# 慢性肾脏病｜多组学与数据复用

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md)

> 证据草稿 · 更新日期 2026-12-17。成人 CKD 总览。病因特异的肾小球病、遗传病、儿童和移植另列。本文不替代医生诊断、个体化治疗或急诊评估。

## 人肾图谱与数据复用
Lake 等 2023：45 名健康参考供体、48 名患病受试者，逾 40 万细胞或核，整合转录、表观与空间影像，报告 28 种损伤相关细胞状态。48 不是同一种 CKD 的病例，模态分母也不同。组织定位回答在哪个邻域，而不是个体预测用药或疾病起因。[Nature](https://www.nature.com/articles/s41586-023-05769-3) · [KPMP 图谱](https://atlas.kpmp.org/explorer/) · [处理数据](https://cellxgene.cziscience.com/collections/bcb61471-2a44-4d00-a0af-ff085512674c)
## 可复查步骤
分别标注供体、取材方式、肾区及病因，先核对 AKI/CKD 与对照，再以供体汇总同类细胞，区分组成与表达变化。独立供体与另一技术可复核空间定位；浏览界面不等于访问全部原始数据。首版未重新分析对象。

## 可用数据集与访问状态

| 数据集 | 可获取与现状 | 适合问题 |
| --- | --- | --- |
| [GSE183276](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183276) · [NIH 文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE183nnn/GSE183276/suppl/) | 总体图谱：45 参考、48 疾病、逾 40 万细胞/核。scCv3 登记：15 CKD +12 AKI +20 参考；49 GSM。已下载两份元数据，按 experiment.short 与 SOFT 49/49 匹配，109,741 条唯一细胞记录、47 specimen、45 个 patient 标签（15/12/18）。一个 CKD 标本对应三个文库；一个参考组 patient 标签对应三个 SOFT 患者标签，不能据此判定哪套标签是独立供体。大矩阵未试下；GEO 不提供 FASTQ。 | 先看字段说明和元数据核对供体分组，再取矩阵；AKI 与 CKD 分开。 |
| [GSE104954](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE104954) | 195 份微阵列记录，CEL TAR 671.5 MB；含 GSE47184/GSE32591 既有样本不同处理 | 可探索组织区域表达；必须避免同来源再注释作为外部复现，芯片记录非患者 |
| [CRIC](https://repository.niddk.nih.gov/study/15) · [遗传](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs000524.v2.p2) · [蛋白/组学](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs003709.v1.p1) | 纵向临床结局需申请；基因型与血浆组学按 dbGaP Authorized Access；同一母队列不同释放 | 用于肾功能结局和临床风险，先核表型、时间、模态交集；不能把释放分母相加 |

## 当前研究空白与可检验问题

1. **图谱与进展的桥梁缺失。** 组织状态与疾病分类不等于将来 eGFR 斜率；以病因为层、供体为单位固定候选；独立纵向队列统一 eGFR 斜率、白蛋白尿、肾衰竭及死亡竞争风险。CRIC 没有同一受试者与 KPMP 的组织配对，不能宣称直接验证。[KPMP](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183276) · [CRIC](https://repository.niddk.nih.gov/study/15)
2. **批次与病因外推。** 微阵列肾区和活检单核分型不可当同一测量；用不同患者的同部位、同检测以及空间定位独立验证，再检验能否超越 eGFR、UACR 的临床风险基线。[微阵列登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE104954)
3. **供体标签冲突会改变结论吗？** CKD 多文库按同一标本/供体分组；参考组 20 与 18 的标识歧义在明确前做两套分组或移除三个冲突标本的敏感性比较，不能把 49 个 GSM 当成患者。[GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183276)

证据与数据访问本轮核对：2026-12-17。

## 糖尿病肾病空间分层：处理对象已公开（2026-12-20 核查）

[原始研究](https://www.nature.com/articles/s41586-026-10363-4) · [Zenodo v3 文件](https://zenodo.org/records/19868428) · [图级源数据](https://pmc.ncbi.nlm.nih.gov/articles/PMC13216073/#Sec37)

- 空间发现研究为 58 人、64 份 FFPE 标本：48 份用 CosMx、16 份用 Xenium，合计数是标本数；两平台有 656 个共同转录本。研究另使用 150 人的单核参考，不能和空间病例相加去估计患病率，也不能当作同一个人的纵向采样。本图谱回答糖尿病肾病的组织异质性，不覆盖全部 CKD。
- 开放归档列出 12.5 kB 的 `Diagnosis.xlsx` 和 8.7 GB 的 `spatial_adata_xenium_cosmx_zenodo.h5ad`；后者为带注释的处理对象，并非原始成像或 FASTQ。先用诊断表核对人→标本→平台，再决定是否取全量；本轮只查目录、未下载矩阵。公开浏览器中可见的部分切片不等于归档全部标本。
- **新增可检验问题：** B 细胞富集分层能否在另一个有独立病理复阅的中心复现，以及能否超过基线 eGFR、UACR 和组织纤维化？固定区室与评分，对同人多标本分层或聚合，在共同实测基因上做主分析，再把推算表达列为敏感性分析。UK Biobank 血浆预后关联不是独立的肾组织复现，也不支持对该分群做药物选择。

## 肾小球病证据示例：足细胞 WIPF3 与缓解关联（2026-12-25 核查）

[Spitz 等，2026 原始研究](https://doi.org/10.1038/s41467-026-79744-7) 的[图5](https://www.nature.com/articles/s41467-026-79744-7.pdf#page=7)必须分两层阅读：图5g用人肾单核资料比较各病种的足细胞表达（6 活体供者、5 移植受者、27 局灶节段性肾小球硬化 FSGS、18 微小病变、25 IgA 肾病、14 其他蛋白尿性肾病）；图5h用 NEPTUNE 显微切割肾小球的整体 RNA（bulk），按 WIPF3 高低分组观察 FSGS 完全缓解。起始风险集为 37/35 人，log-rank P=0.0015；曲线末端的累积概率不等于 37/37 人均观察到事件，也不是给药疗效或临床验证的单细胞预测模型。小鼠足细胞 Wipf3 缺失实验说明足突结构机制，不能等同于人体药物靶点获益。

| 数据资源 | 可获取及分母 | 分析边界 |
| --- | --- | --- |
| [GSE197307](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE197307) · [GSE254957](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254957) · [NEPTUNE 临床数据目录](https://repository.niddk.nih.gov/study/115) | 原系列 282 个 GSM；更新系列明确复用同一批样本，列 10.8 MB 更新计数及 38.4 MB 批次校正 voom 矩阵。FASTQ 依附属研究申请，临床随访另行核准。 | 用原始计数适配计数模型，用 voom 适配连续表达分析；两套数据不计为独立验证。尚未下载矩阵、确证图5h临床关联或重跑事件分析；282 不等于 FSGS 缓解分析人数。 |
| [GSE176465](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE176465) · [Latt 等原文](https://pubmed.ncbi.nlm.nih.gov/35155868/) | 12 名 FSGS 受试者贡献 17 份尿液、23 个细胞制备/测序样本；GEO 列 150.6 MB 处理后 TAR、SRA 原始读段。 | 可探索尿中脱落细胞状态，不能当作同人活检或全部 CKD；该研究亦复用 NEPTUNE 活检数据比较其他签名，未证实两项研究直接匹配，也非 WIPF3 独立复现。 |

**新增研究空白：** 区分区室细胞比例与足细胞内在表达，按病因、病理、基线蛋白尿和 eGFR、治疗暴露与随访时间预先分层，再在独立人群核对缓解定义、删失及外部校准。若希望以尿细胞代替组织信号，要有同人时间匹配的尿液/活检测量及独立验证，而非将不同研究直接拼接。以上为病因特异研究例子，不代表所有 CKD，也不是治疗建议。
