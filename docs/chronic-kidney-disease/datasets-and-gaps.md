# 慢性肾病｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 数据集 | 可获取与现状 | 适合问题 |
| --- | --- | --- |
| [GSE183276 / KPMP](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183276) | 人肾处理计数和元数据公开，整体项目为 45 健康参考供体、48 AKI/CKD 患者、逾 40 万细胞/核，非单模态分母。原始可用性按 KPMP，不是此 GEO 所列公开 FASTQ | 核肾区域、取材病因与疾病状态后描绘细胞状态；AKI 与 CKD 分开 |
| [GSE104954](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE104954) | 195 份微阵列记录，CEL TAR 671.5 MB；含 GSE47184/GSE32591 既有样本不同处理 | 可探索组织区域表达；必须避免同来源再注释作为外部复现，芯片记录非患者 |
| [CRIC](https://repository.niddk.nih.gov/study/15) · [遗传](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs000524.v2.p2) · [蛋白/组学](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs003709.v1.p1) | 纵向临床结局需申请；基因型与血浆组学按 dbGaP Authorized Access；同一母队列不同释放 | 用于肾功能结局和临床风险，先核表型、时间、模态交集；不能把释放分母相加 |

## 当前研究空白与可检验问题

1. **图谱与进展的桥梁缺失。** 组织状态与疾病分类不等于将来 eGFR 斜率；以病因为层、供体为单位固定候选；独立纵向队列统一 eGFR 斜率、白蛋白尿、肾衰竭及死亡竞争风险。CRIC 没有同一受试者与 KPMP 的组织配对，不能宣称直接验证。[KPMP](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183276) · [CRIC](https://repository.niddk.nih.gov/study/15)
2. **批次与病因外推。** 微阵列肾区和活检单核分型不可当同一测量；用不同患者的同部位、同检测以及空间定位独立验证，再检验能否超越 eGFR、UACR 的临床风险基线。[微阵列登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE104954)
