# 成人阻塞性睡眠呼吸暂停（OSA）｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人 OSA；区分家庭监测、睡眠中心确诊与血氧。 本页不替代诊断、处方或急诊评估。

**从遗传到组织验证。** FinnGen 217,955 人、16,761 例是医疗登记病例，存在漏诊与就医偏倚；报告 BMI 调整前后不同的区域并观察到 OSA 与 BMI 遗传相关 0.72（95%CI 0.62–0.83）。联合 MVP 的多祖源/性别研究提示需单独查诊断构成和分层结构；不能把不同队列的位点数直接当外部复现次数。BMI 调整还可能改变估计对象或引入选择偏倚。2026 年跨 QTL 的 MR 研究优先筛出 28 个基因/蛋白、18 个获替代 QTL 与独立 GWAS 支持，MAP7D1、MCM6、L3MBTL2、LCT 在可分析对象中经 BMI 调整后仍相关；这是候选排序，不等于已能化验或用药。核对是否共享 GWAS 人群、祖源匹配、工具多效性、共定位 LD 信号是否一致，再用生理诊断、相关组织与功能实验验证。[FinnGen](https://pubmed.ncbi.nlm.nih.gov/33243845/) · [MVP](https://pubmed.ncbi.nlm.nih.gov/36989840/) · [多组学 MR](https://pubmed.ncbi.nlm.nih.gov/42821293/)

**从组织到纵向响应。** [GSE135917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135917) 为皮下脂肪 66 张表达芯片：10 对 8 的横断面比较，加 24 名治疗前后配对供体贡献 48 张芯片。不要混成一个独立样本数 66 的模型；配对分析以供体阻断，缺少同时期无治疗对照，观测到的前后变化不等于 PAP 因果效应。[论文](https://academic.oup.com/sleep/article/43/6/zsz314/5686164) · [GSE283703](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE283703) 为 PBMC，71 条多访视/早晚记录不等于 71 人；发表的二次分析报告 19 名参与者。先锁定 donor、visit、时段和用机指标，保留重复测量；不能将归一化矩阵当 DESeq2 原始计数、也不能从 PBMC 回推上气道细胞组成。[二次分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC13619841/) 已有哮喘×OSA 的跨队列 PBMC 与 GWAS 基因交集先例；若要证明临床共病交互，优先找同一研究内确诊四组，而非把独立队列叠起来。[表达先例](https://pubmed.ncbi.nlm.nih.gov/38007161/) · [GWAS 先例](https://pubmed.ncbi.nlm.nih.gov/40332677/)
