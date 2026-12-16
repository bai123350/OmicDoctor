# 子宫平滑肌肉瘤｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE270865](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270865) · [图 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/) | 人 uLMS 与相邻 LM-BN，11 个特选病例只有 4 个通过空间 RNA 质控；登记入口，原始矩阵及坐标未逐文件试下 | 可核同一病例内区域；不可估普通肌瘤恶变率，不把位置数当人 |
| [phs004989.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004989.v1.p1) | 登记原发、复发和转移的人体滴液 scRNA；个体级按 dbGaP，未核各组供体分母 | 可作为受控分析候选，不将登记当公开矩阵、已验证分型或药敏 |
| [TCGA 肉瘤原文](https://pubmed.ncbi.nlm.nih.gov/29100075/) · [GDC](https://portal.gdc.cancer.gov/projects/TCGA-SARC) | 论文 206 是跨亚型合计；按病理字段筛子宫原发，核每个模态的可下载层以及受控文件 | 支持基因组与拷贝数复核，不能把软组织 LMS 或所有 SARC 合并解读为 uLMS |

## 当前研究空白与可检验问题

1. **邻近区域变化能否代表演变路径？** 空间图谱选择有邻近 LM-BN 的特别病例且只有 4 例通过质控；需要独立人群、谱系或等位基因克隆证据及相似良性组织对照，不能从连续空间表达判断普遍恶变。[原图](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/)
2. **HRD 何时能用作伴随标志？** 22 例单臂的 RAD51/疗效关联需不同治疗对照、固定阈值与独立验证，同时保留子宫与软组织亚型边界。[单臂试验](https://pubmed.ncbi.nlm.nih.gov/37467452/) · [后续随机登记](https://clinicaltrials.gov/study/NCT05432791)
