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
