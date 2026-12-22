# 胸腺癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-22。成人胸腺原发癌，以鳞状细胞癌为主要示例。不收录 B3 型胸腺瘤、胸腺神经内分泌肿瘤，亦不把肺等部位的转移癌误计为胸腺原发。证据核对至 2026-12-22。 不替代面诊、诊断或处方。

## 可用数据集：先选病例，再选模态

| 数据和链接 | 谁、取哪里、测什么 | 能取得什么；不能证明什么 |
|---|---|---|
| [GSE228033](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228033)；[Direder 等](https://www.nature.com/articles/s41467-026-72760-7) | 人胸腺组织 10 条 GSM：4 胸腺瘤、4 真性胸腺增生、2 胸腺癌（GSM7113048/49）；10x 单细胞 RNA。增生不是健康基线。 | GEO 列有 252.2 MB 的 MTX/TSV 打包处理矩阵及 SRA 原始数据入口；[单一癌标本的文件](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7113049)列出 23.3 MB matrix 和配套特征。未下载重算。原文 53 个数据集、453,727 个细胞是全图谱整合数字，不能作为癌病例数或独立验证。 |
| [GSE181815](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE181815)；[He 等](https://pubmed.ncbi.nlm.nih.gov/34622229/) | 既往帕博利珠单抗试验的 10 位人胸腺癌患者，5 应答、5 不应答；FFPE 肿瘤表达和肿瘤/正常外显子信息。30 条 GSM 不等于 30 人。 | GEO 列有带注释的 countMatrix CSV（941.9 KB）；用样本前缀及模态匹配，逐文件核对是否可用。本轮未下载个体序列。不能把这 10 人再当成验证原临床试验的新队列。 |
| [TCGA-THYM](https://portal.gdc.cancer.gov/projects/TCGA-THYM)；[原始整合研究](https://pubmed.ncbi.nlm.nih.gov/29438696/)；[扩展队列](https://doi.org/10.1158/0008-5472.CAN-24-4977) | 人原发胸腺上皮肿瘤，表达、拷贝数、序列等；原研究 117 人中胸腺癌仅 10 人。后续整合总数 137（124 胸腺瘤＋13 胸腺癌），其中 117 来自同一 TCGA。 | GDC 可筛项目、病理和数据类型；下载权限按每个文件的 access 区分，样本/病例/分装条码不可混用；未测试下载或每一模态覆盖。两个研究不能相加作外部验证。 |

## 如何避免把胸腺瘤的空间证据移植给胸腺癌

图谱观察到两类癌相关上皮状态（Carc_TEC_1/2），出现在特定样本不等于每位患者都有，也不等于克隆谱系。2026 年扩展组学论文利用 8 份胸腺瘤空间标本讨论免疫检查点分布；这不是 8 名胸腺癌患者的验证。另有胸腺癌切除组织 Visium HD、免疫荧光和 bulk RNA 的 KRT5 会议摘要，属于有空间研究线索，不等于本轮拿到可用的空间计数、坐标、组织图和配对随访。另篇 CDH3 原始研究有胸腺癌类器官，但混合 TET 预后评分不是经独立纯胸腺癌人群校准的常规检测。[图谱](https://www.nature.com/articles/s41467-026-72760-7)；[8 份空间标本出处](https://doi.org/10.1158/0008-5472.CAN-24-4977)；[空间会议摘要](https://doi.org/10.1200/JCO.2026.44.19_suppl.298)；[Feng 等](https://pubmed.ncbi.nlm.nih.gov/42603286/)

## 当前研究空白：如何把候选信号变成可验证的问题

① 癌相关上皮状态能否独立于组织亚型、坏死比例和取样位置重现？GSE228033 可用于提出候选，验证应在未参与建图的胸腺癌患者中用病理标注切片和空间/蛋白定位；按人留出，报告每位患者的阳性区和阴性区，不把数千细胞或空间格点当独立人。[GEO 研究](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228033)；[空间初报](https://doi.org/10.1200/JCO.2026.44.19_suppl.298)。

② PD-L1/CYLD/BAP1 是所有病例的一般预后线索，还是改变特定药物相对获益的预测指标？GSE181815 的 5 对 5 选择设计无从给出阳性预测值。下一步需独立入组、事前固定阈值和测量方法，比较不同治疗并检验治疗×标志物的交互；同步记录严重自身免疫事件，而非只报缩瘤。[分子研究](https://pubmed.ncbi.nlm.nih.gov/34622229/)；[原单臂试验](https://pubmed.ncbi.nlm.nih.gov/29395863/)。

③ 原发、铂后复发和免疫治疗后是否发生相同变化？TCGA 大多是治疗前原发灶；跨队列拼接不同人不能还原病程。更有说服力的是同一人、明确部位和采样时点的配对设计，以非应答/复发对照区分治疗效应和自然演化，记录未得到二次活检的偏倚。[TCGA 原文](https://pubmed.ncbi.nlm.nih.gov/29438696/)；[扩展组学及限制](https://doi.org/10.1158/0008-5472.CAN-24-4977)。

## 检索口径与未完成核验

2026-12-22 以「胸腺癌／胸腺鳞状细胞癌／thymic carcinoma／thymic squamous cell carcinoma」结合 staging、diagnosis、clinical trial、single-cell、spatial、GEO 检索 CACA、ESMO、ITMIG、PubMed、GEO、GDC、期刊原文和日本监管资料。对 PECATI 查了终报，对混合队列查了复用关系。未独立复算效应量、未逐文件测试权限，未确认胸腺癌专属且同时开放配对空间坐标和治疗结局的独立序列。本次未取得中国相应药品扩展适应证的说明书，不据国外研究推定。

## 可追溯来源

- [中国抗癌协会 2025 版目录](https://cacaguidelines.cacakp.com/pdflist?guide_id=1009)
- [中国指南可核对全文](https://med.amegroups.org/article/view/8683/html)
- [ESMO 2026](https://doi.org/10.1016/j.esmoop.2026.108635)
- [ITMIG TNM9](https://itmig.org/about-thymic-tumors/staging/)
- [日本 PMDA 审评](https://www.pmda.go.jp/files/000283185.pdf)
- [GDC TCGA-THYM](https://portal.gdc.cancer.gov/projects/TCGA-THYM)
- [GSE228033](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228033)
- [GSE181815](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE181815)
- [单细胞原文](https://www.nature.com/articles/s41467-026-72760-7)
- [扩展多组学](https://doi.org/10.1158/0008-5472.CAN-24-4977)
- [PECATI 最终分析](https://pubmed.ncbi.nlm.nih.gov/43025701/)
- [胸腺癌空间会议摘要](https://doi.org/10.1200/JCO.2026.44.19_suppl.298)
