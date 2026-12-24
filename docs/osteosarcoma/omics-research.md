# 骨肉瘤｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿 · 核对 2026-12-24。限教育与科研阅读，不替代专科评估。

## 可用数据集与访问状态
| 数据入口 | 公开范围及可做的问题 | 边界 |
| --- | --- | --- |
| [GSE152048](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE152048)，[Zhou 原文](https://www.nature.com/articles/s41467-020-20059-6) | 11 份人骨肉瘤，7 原发、2 复发、2 肺转移；论文质控后 100,987 个细胞。GEO 列每标本 UMI 矩阵，可先读 BC21（54.5 MB）或 BC11（72.2 MB）。 | 不能把 GSM 或细胞当供体；不是一一配对的进展序列。恶性身份须结合病理及 CNV 线索，不能只看成骨标志。未下载矩阵。 |
| [GSE299025](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE299025)，[Taylor 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC12248827/) | 两名患者治疗前原发 FFPE 活检的 10x Visium；[BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1272124)并列原始测序入口。先查补充包内计数、spot 坐标、H&E 与缩放系数是否齐全。 | 2 人不是人群验证；FFPE 探针覆盖有限，spot 不等于细胞或直接接触。原文整合既发表 scRNA；不能把整合后的全体都算新的独立队列。未下载补充包。 |
| [GSE293065](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE293065)，[PRJNA1242735](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1242735)，[Moquin-Beaudry 2026](https://pubmed.ncbi.nlm.nih.gov/42399228/) | 人骨肉瘤 FFPE Visium V1：19 名患者、26 份标本（9 原发、17 转移或局部复发），54,588 spots；含 5 对原发/复发标本及同患者重复取材。BioProject 列 26 个 SRA 实验和约 469 MB GEO 补充数据。可研究肺转移灶的破骨谱系及免疫空间分布。 | 免疫浸润区域比较仅限 9 份合适的转移标本；spot 中的 ICA 细胞组成估计不是直接测得的单细胞数量。不是全队列纵向配对；需按患者分层，并区分原发、复发、转移及同病灶切片。GEO 入口本次复查遇浏览器验证；未下载、重分析矩阵。 |
| [GSE21257](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=gse21257)，[原文 PMID21372215](https://pubmed.ncbi.nlm.nih.gov/21372215/) | 53 份化疗前活检表达芯片，5 年内发生转移组 34、未发生组 19。由官方矩阵及样本特征核对探针和结局。 | 不是 RNA-seq、不是肺转移标本或人群基线患病率。检查基线转移状况和可用随访，不能重定义终点作外部验证。 |
| [NCI TARGET-OS](https://www.cancer.gov/ccg/research/genome-sequencing/target/studied-cancers/osteosarcoma)，[GDC](https://portal.gdc.cancer.gov/projects/TARGET-OS)，[dbGaP](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs000468.v23.p8) | 官方描述 93 完整表征发现病例，另有其他层不等于同一分母；表达、拷贝数、甲基化、miRNA 和测序各自查文件级可访问性。基因层开放派生量与受控原始/胚系文件分开。 | case、样本、分装和 RNA+结局 complete case 分母不同。筛选肿瘤核比例、坏死及诊断时间带来可迁移限制。 |
 
### 破骨细胞谱系：单细胞与空间证据
- [Moquin-Beaudry 等，Nat Commun 2026](https://doi.org/10.1038/s41467-026-74603-x) 的 Fig. 4–6 将骨肉瘤中的髓系空间分布与原位蛋白染色结合，支持肺转移组织存在不同分化状态的破骨谱系。空间共定位、推断的配体–受体及 IC 组成不等于细胞分化谱系追踪、直接受体结合或治疗效果。
- [Lei 等，2026，Fig. 5](https://doi.org/10.3389/fcell.2026.1914698) 利用同一个 GSE293065 的 26 切片做再分析，匹配 53,083/54,588 spots；调整测序深度、基质及成骨/软骨肿瘤组成后，74 基因程序分值与成熟破骨细胞估计组成在 17/19 患者中呈正向关联（患者层面效应中位数 0.074，bootstrap 95% CI 0.032–0.254）；去除与原破骨细胞成分重叠的 11 个基因后仍为 16/19。属于同一空间队列的二次研究，不能重复计为新患者或独立空间验证；并非直接测量每个细胞的表达或药物反应。

## 当前研究空白与可检验问题
1. **肺转移克隆的出现时间。** 原发/复发横断面与 2 个肺转移样本不能重建同一患者的演化；需同患者治疗前原发、治疗后切除和远处病灶，结合常规 DNA/CNV、单细胞与手工病理并作患者留出验证，报告组织部位、取材过程和失配比例。[Zhou](https://www.nature.com/articles/s41467-020-20059-6)。
2. **巨噬细胞信号是特定细胞邻域，还是组织构成？** 在独立、多患者可用空间图谱限制同一组织区，分析单位为供体，按技术深度/分期/化疗调整、做局部可用组织背景对照，并用原位蛋白验证。只有转录表达或 Visium 共定位不证明接触或因果。[GSE299025](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE299025) / [GSE21257 原文](https://pubmed.ncbi.nlm.nih.gov/21372215/)。
3. **多组学预后分值是否改变临床决策？** 在未知外部结局下锁定输入、门槛和算法，按患者/中心分开训练与验证；与分期、切除、坏死率基线比较校准、增益。治疗预测另需治疗×标志物交互的前瞻性证据。把同源 GEO 重分析排除出“独立验证”。[EURAMOS 预后](https://pubmed.ncbi.nlm.nih.gov/30685685/) / [OLIE](https://pubmed.ncbi.nlm.nih.gov/39418029/)。

4. **破骨细胞程序究竟来自何种细胞、是否改变转移行为？** 以 GSE152048 的单细胞分群和 GSE293065 的空间成分为互补参考，避免把多核破骨细胞的捕获比例当作真实组织比例。利用独立患者的高分辨率原位 RNA/蛋白、组织形态和功能性骨吸收实验分离细胞组成与每细胞表达效应；验证基质相关候选基因需要功能干预与外部样本，而非把同一 Visium 队列的重分析算作独立验证。[原始空间研究](https://pubmed.ncbi.nlm.nih.gov/42399228/) / [二次分析](https://doi.org/10.3389/fcell.2026.1914698)。

核查限制：使用 PubMed、NCI PDQ、EMA, GEO 与指南全文，未下载组学矩阵、未重跑试验统计，不宣称穷尽全网。注意 Onkopedia 2026 文段把 regorafenib 维持列至骨肉瘤附近，但其引试验为非脂肪细胞型软组织肉瘤（PMID40210087），勿转录为骨肉瘤证据。
