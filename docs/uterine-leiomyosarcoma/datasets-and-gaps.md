# 子宫平滑肌肉瘤｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与分母 | 适合问题 |
| --- | --- | --- |
| [GSE270865](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270865) · [图 5](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/) | 人 uLMS 与相邻 LM-BN，11 个特选病例只有 4 个通过空间 RNA 质控；登记入口，原始矩阵及坐标未逐文件试下 | 可核同一病例内区域；不可估普通肌瘤恶变率，不把位置数当人 |
| [phs004989.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004989.v1.p1) | 登记原发、复发和转移的人体滴液 scRNA；个体级按 dbGaP，未核各组供体分母 | 可作为受控分析候选，不将登记当公开矩阵、已验证分型或药敏 |
| [TCGA 肉瘤原文](https://pubmed.ncbi.nlm.nih.gov/29100075/) · [GDC](https://portal.gdc.cancer.gov/projects/TCGA-SARC) | 论文 206 是跨亚型合计；按病理字段筛子宫原发，核每个模态的可下载层以及受控文件 | 支持基因组与拷贝数复核，不能把软组织 LMS 或所有 SARC 合并解读为 uLMS |
| [Korah、Agolia 等，2026](https://doi.org/10.1038/s41467-026-80475-y) · [GSE313239](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313239) · [GSE313244](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313244) | 已同行评议的提前上线稿。单细胞 23 样本/18 人；靶向空间 26 切片/区域来自其中 9 人，不相加。[RNA 文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE313nnn/GSE313239/suppl/)：已读一个整数计数 H5（38,606 特征 × 6,208 条形码），分段核对整合对象 223,655 × 37,964。[空间文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE313nnn/GSE313244/suppl/)：分段核对 1,983,386 × 304 个归档特征，含 X_spatial、Patient、Section；304 不等于设计的 309 基因。另列 Proseg 与 H&E；未完整下载整合对象或检查配准。 | 先按供体、手术与切片分组；dbGaP 是相关受控路线，不作为独立复核。 |

## 当前研究空白与可检验问题

1. **邻近区域变化能否代表演变路径？** 空间图谱选择有邻近 LM-BN 的特别病例且只有 4 例通过质控；需要独立人群、谱系或等位基因克隆证据及相似良性组织对照，不能从连续空间表达判断普遍恶变。[原图](https://pmc.ncbi.nlm.nih.gov/articles/PMC11717496/)
2. **HRD 何时能用作伴随标志？** 22 例单臂的 RAD51/疗效关联需不同治疗对照、固定阈值与独立验证，同时保留子宫与软组织亚型边界。[单臂试验](https://pubmed.ncbi.nlm.nih.gov/37467452/) · [后续随机登记](https://clinicaltrials.gov/study/NCT05432791)
3. **独立队列能否复现肿瘤状态及空间定位？** 309 基因面板未支持可靠的逐细胞标签迁移；原文以标志/通路对照并辅以同块部分 IHC。先预设标志与病理区域，以独立、按原发/复发及既往治疗分层的患者验证，避免池化空间细胞。scIDUC 是药物反应预测，不是疗效或选药依据。[原文](https://doi.org/10.1038/s41467-026-80475-y)

证据与数据访问本轮核对：2026-12-17。
