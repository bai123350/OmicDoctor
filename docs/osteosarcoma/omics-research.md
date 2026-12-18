# 骨肉瘤｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿 · 核对 2026-12-18。限教育与科研阅读，不替代专科评估。

## 可用数据集与访问状态
| 数据入口 | 公开范围及可做的问题 | 边界 |
| --- | --- | --- |
| [GSE152048](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152048)，[Zhou 原文](https://www.nature.com/articles/s41467-020-20059-6) | 11 份人骨肉瘤，7 原发、2 复发、2 肺转移；论文质控后 100,987 个细胞。GEO 列每标本 UMI 矩阵，可先读 BC21（54.5 MB）或 BC11（72.2 MB）。 | 不能把 GSM 或细胞当供体；不是一一配对的进展序列。恶性身份须结合病理及 CNV 线索，不能只看成骨标志。未下载矩阵。 |
| [GSE299025](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE299025)，[Taylor 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12248827/) | 两名患者治疗前原发 FFPE 活检的 10x Visium；[BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1272124)并列原始测序入口。先查补充包内计数、spot 坐标、H&E 与缩放系数是否齐全。 | 2 人不是人群验证；FFPE 探针覆盖有限，spot 不等于细胞或直接接触。原文整合既发表 scRNA；不能把整合后的全体都算新的独立队列。未下载补充包。 |
| [GSE21257](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=gse21257)，[原文 PMID21372215](https://pubmed.ncbi.nlm.nih.gov/21372215/) | 53 份化疗前活检表达芯片，5 年内发生转移组 34、未发生组 19。由官方矩阵及样本特征核对探针和结局。 | 不是 RNA-seq、不是肺转移标本或人群基线患病率。检查基线转移状况和可用随访，不能重定义终点作外部验证。 |
| [NCI TARGET-OS](https://www.cancer.gov/ccg/research/genome-sequencing/target/studied-cancers/osteosarcoma)，[GDC](https://portal.gdc.cancer.gov/projects/TARGET-OS)，[dbGaP](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs000468.v23.p8) | 官方描述 93 完整表征发现病例，另有其他层不等于同一分母；表达、拷贝数、甲基化、miRNA 和测序各自查文件级可访问性。基因层开放派生量与受控原始/胚系文件分开。 | case、样本、分装和 RNA+结局 complete case 分母不同。筛选肿瘤核比例、坏死及诊断时间带来可迁移限制。 |
 
## 当前研究空白与可检验问题
1. **肺转移克隆的出现时间。** 原发/复发横断面与 2 个肺转移样本不能重建同一患者的演化；需同患者治疗前原发、治疗后切除和远处病灶，结合常规 DNA/CNV、单细胞与手工病理并作患者留出验证，报告组织部位、取材过程和失配比例。[Zhou](https://www.nature.com/articles/s41467-020-20059-6)。
2. **巨噬细胞信号是特定细胞邻域，还是组织构成？** 在独立、多患者可用空间图谱限制同一组织区，分析单位为供体，按技术深度/分期/化疗调整、做局部可用组织背景对照，并用原位蛋白验证。只有转录表达或 Visium 共定位不证明接触或因果。[GSE299025](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE299025) / [GSE21257 原文](https://pubmed.ncbi.nlm.nih.gov/21372215/)。
3. **多组学预后分值是否改变临床决策？** 在未知外部结局下锁定输入、门槛和算法，按患者/中心分开训练与验证；与分期、切除、坏死率基线比较校准、增益。治疗预测另需治疗×标志物交互的前瞻性证据。把同源 GEO 重分析排除出“独立验证”。[EURAMOS 预后](https://pubmed.ncbi.nlm.nih.gov/30685685/) / [OLIE](https://pubmed.ncbi.nlm.nih.gov/39418029/)。

核查限制：使用 PubMed、NCI PDQ、EMA, GEO 与指南全文，未下载组学矩阵、未重跑试验统计，不宣称穷尽全网。注意 Onkopedia 2026 文段把 regorafenib 维持列至骨肉瘤附近，但其引试验为非脂肪细胞型软组织肉瘤（PMID40210087），勿转录为骨肉瘤证据。
