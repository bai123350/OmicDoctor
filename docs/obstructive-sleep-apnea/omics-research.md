# 成人阻塞性睡眠呼吸暂停（OSA）｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人 OSA；区分家庭监测、睡眠中心确诊与血氧。 本页不替代诊断、处方或急诊评估。

**从遗传到组织验证。** FinnGen 217,955 人、16,761 例是医疗登记病例，存在漏诊与就医偏倚；报告 BMI 调整前后不同的区域并观察到 OSA 与 BMI 遗传相关 0.72（95%CI 0.62–0.83）。联合 MVP 的多祖源/性别研究提示需单独查诊断构成和分层结构；不能把不同队列的位点数直接当外部复现次数。BMI 调整还可能改变估计对象或引入选择偏倚。2026 年跨 QTL 的 MR 研究优先筛出 28 个基因/蛋白、18 个获替代 QTL 与独立 GWAS 支持，MAP7D1、MCM6、L3MBTL2、LCT 在可分析对象中经 BMI 调整后仍相关；这是候选排序，不等于已能化验或用药。核对是否共享 GWAS 人群、祖源匹配、工具多效性、共定位 LD 信号是否一致，再用生理诊断、相关组织与功能实验验证。[FinnGen](https://pubmed.ncbi.nlm.nih.gov/33243845/) · [MVP](https://pubmed.ncbi.nlm.nih.gov/36989840/) · [多组学 MR](https://pubmed.ncbi.nlm.nih.gov/42821293/)

**从组织到纵向响应。** [GSE135917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135917) 为皮下脂肪 66 张表达芯片：10 对 8 的横断面比较，加 24 名治疗前后配对供体贡献 48 张芯片。不要混成一个独立样本数 66 的模型；配对分析以供体阻断，缺少同时期无治疗对照，观测到的前后变化不等于 PAP 因果效应。[论文](https://academic.oup.com/sleep/article/43/6/zsz314/5686164) · [GSE283703](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE283703) 为 PBMC，71 条多访视/早晚记录不等于 71 人；发表的二次分析报告 19 名参与者。先锁定 donor、visit、时段和用机指标，保留重复测量；不能将归一化矩阵当 DESeq2 原始计数、也不能从 PBMC 回推上气道细胞组成。[二次分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC13619841/) 已有哮喘×OSA 的跨队列 PBMC 与 GWAS 基因交集先例；若要证明临床共病交互，优先找同一研究内确诊四组，而非把独立队列叠起来。[表达先例](https://pubmed.ncbi.nlm.nih.gov/38007161/) · [GWAS 先例](https://pubmed.ncbi.nlm.nih.gov/40332677/)

## 可用数据集与访问状态（2026-12-27）

| 数据与论文 | 组织、对照与随访 | 实际获取与适用问题 |
|---|---|---|
| [GSE135917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135917)；[Gharib 原文](https://pubmed.ncbi.nlm.nih.gov/31872261/) | 人皮下脂肪。第一组 OSA 10 人对非 OSA 8 人；另一组 24 名 OSA 患者各有 CPAP 前后 2 次活检。 | 公开 RMA 处理矩阵，实读 33,297 个探针集 × 66 个样本；另有 CEL 归档。横断面与纵向分别估计，24 个前后差值不是 48 个独立效应。处理强度不是 RNA 原始计数。 |
| [GSE38792](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE38792)；[内脏脂肪原研究](https://pubmed.ncbi.nlm.nih.gov/23288968/) | 腹壁疝修补手术人群，内脏脂肪，10 OSA 对 8 对照，不代表一般睡眠中心来诊者。 | 同平台 GPL6244，实际矩阵 33,297 × 18，公开 CEL 归档。不能因为同平台就忽略脂肪区室；未建立与上一横断面系列逐人一致或完全独立的对照表，不把两组当独立验证。 |
| [GSE283703](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE283703)；[序列项目](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1195065) | 人 PBMC，健康对照及重度 OSA；基线、CPAP 后约 4 月和 24 月，区分晨／晚。 | 实读 Normalized_counts.csv：30,200 行 × 71 个表达列，含非整数。将各 GSM 标题晨／晚标记后的**完整样本串**连到矩阵列名，71/71 一一匹配；不能只截末端编号（不同访视会重复）。标签分为 10 个 Healthy 和 9 个 OSA 人员编号，并非人人时点齐全。不能当未归一化 counts 送入 DESeq2；GEO 列有 SRA reads 入口，未重跑。 |

## 当前研究空白与可检验问题

- **CPAP 真的改写了脂肪炎症，还是采样或体重变化？** [皮下脂肪前后队列](https://pubmed.ncbi.nlm.nih.gov/31872261/)未设同时期未治疗对照。宜在独立纵向队列获取治疗前后同解剖部位活检、时间、体重及机器记录的实际使用时长；按人配对并比较同时期对照，区分细胞比例和细胞内表达改变。
- **时间节律和治疗效应能分开吗？** [GSE283703](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE283703)有晨晚和随访重复。保留 donor、visit、时段和缺失组合，估计同人同一时段的变化；样本留出以人为单位，再用独立患者、新批次做前瞻验证。PBMC 信号不能直接判定软腭或舌肌病理。
- **能给出睡眠监测以外的诊断信息吗？** 先定义任务是筛查、严重度还是预测治疗响应，再以相应监测及预先定义的临床终点验证，不用“已上机”代替 OSA 诊断。[2026 年 12 月 16 日发表的 Sleep SMART 子研究](https://doi.org/10.1093/sleepadvances/zpag144)说明这种区分很重要：17 个中心的 264 名近期缺血性卒中受试者有家庭睡眠监测和至少 4 小时单夜自动正压（APAP）资料，按研究定义 228 名符合 OSA；用机上残余 AHI ≥5 或中位压力 ≥6 cm H₂O 识别该定义，AUC 0.52（95% CI 0.44–0.60）。参考是 HSAT、不是实验室 PSG；此为诊断子研究，不是 CPAP 预防复发的疗效结果，也不是组学验证队列。
