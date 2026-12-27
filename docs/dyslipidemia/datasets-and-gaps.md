# 血脂异常｜可用数据集与研究空白

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据索引](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

| 资源、原始来源 | 人体组织、模态与统计分母 | 实际可用的文件与不能得出的结论 |
|---|---|---|
| [GLGC 2021 原论文](https://pubmed.ncbi.nlm.nih.gov/34887591/) · [下载目录](https://csg.sph.umich.edu/willer/public/glgc-lipids2021/) | 201 项研究、合计 1,654,960 人，五个遗传祖源组。血脂表型涵盖 LDL-C、HDL-C、TG、TC、非 HDL-C；每项分析的有效人数要查文件，不能给每个位点填 165 万。 | 作者提供分祖源/跨祖源汇总统计、可信集合及 LDL-C 评分权重。公开的是效应量等汇总，不是参与者的基因型、病历或药物暴露；未下载大文件。不同切片和分祖源结果可来自同一研究人群。 |
| [GSE6054](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6054) · [Mosig 原文](https://pubmed.ncbi.nlm.nih.gov/19040724/) | 人外周血分离单核细胞，Affymetrix GPL570。4 份纯合 FH、6 份杂合 FH、13 份对照，共 23 份。不是单细胞测序。 | 已下载并解码 Series Matrix，54,675 探针集 × 23 样本；官方另列原始 CEL 包。归一化强度不能直接输入面向整数计数的负二项模型。不具有长期给药前后配对结构。 |
| [GSE6088](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE6088) | 同团队，同平台，外周 T 细胞 3 份纯合 FH、7 份杂合 FH、13 份对照，也有 23 份。 | 实际矩阵同为 54,675 × 23，样本描述和组织与上行不同。GEO 未列对应 PMID；不能因样本数相同便将两矩阵按顺序拼成 23 对组织，亦不能在缺少供体对应表时宣称完全独立。 |
| [GSE159677](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE159677) · [原始单细胞论文](https://pubmed.ncbi.nlm.nih.gov/36224302/) | 3 位接受颈动脉内膜切除的患者，钙化斑块核心 AC 和同人近端邻区 PA 各一份，6 GSM；比较单位为人而非细胞。 | GEO 列聚合后的滤过特征×条码矩阵、单样本补充文件及 SRA。GSM4837523/24 即患者 1 的 AC/PA；本轮核对索引未重算。邻区不是健康志愿者，不能从 3 人推出按血脂高低的患病风险。 |
| [GSE315246](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE315246) · [同论文 CITE-seq](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE314596) · [原文](https://pubmed.ncbi.nlm.nih.gov/41610194/) | 人冠脉 Xenium；实际读取 17 个区域记录，跨四个采集标识（各 6、3、5、3 个 Region）。全研究报告 27 条冠状动脉，不等于本子集 27 位患者或 17 个独立供体。 | 已解码 GEO 元数据，系列列出整合 RDS 和 RAW.tar；未下载大型坐标包，未重建供体映射。CITE-seq 属同一研究而非外部复现。人空间邻接与小鼠谱系/干预证据分开。 |


### 当前研究空白：把问题改成可验证的比较

1. **FH 外周免疫改变来自遗传、暴露还是既往治疗？** GSE6054 的单核细胞表达及功能实验支持脂质摄取与外排改变，横断面观察不能拆开 LDLR 变异、长期高 LDL 和药物。可在独立中心招募基因分型明确的 FH、LDL-C 匹配的非单基因高胆固醇者、血脂正常对照；以人作单位，事先指定脂质摄取/外排终点，记录既往基线、他汀和分离治疗时间。再在各组转入治疗前后纵向设计；不要把探针当作重复人次。[原文](https://pubmed.ncbi.nlm.nih.gov/19040724/) · [FH 测序队列](https://pubmed.ncbi.nlm.nih.gov/27050191/)
2. **祖源间的 LDL 多基因分数能否改善中国人群的实际决策？** GLGC 的跨祖源精细定位和评分迁移进步，不是针对任一中国医院的校准证明。冻结评分、等位基因对齐和阈值，选择未进入发现样本的中国队列，分别比较年龄、家族史、用药与基线 LDL 模型和加分数模型；同时检验校准斜率、绝对风险、决策净获益。LDL 回归预测与未来 ASCVD 事件必须设不同任务；重复利用 UKB 或同批东亚参与者不能称外部复现。[GLGC 方法和表格](https://pubmed.ncbi.nlm.nih.gov/34887591/)
3. **斑块内哪些信号随降脂改变？** GSE159677 和 GSE315246 来自病变血管的不同解剖部位，衡量的是切除时的局部状态，不是血脂异常诊断队列。可先在病理标注的同类区室内，按患者聚合 SPP1/基质或平滑肌状态，再按有无高强度治疗和治疗前 LDL 匹配；空间邻域用每例内部置换，并在独立患者复核。没有纵向或随机治疗对照，不能把 FAP 或斑块转录改变解释为某药导致；单张切片的数千邻域不是千人研究。[颈动脉原文](https://pubmed.ncbi.nlm.nih.gov/36224302/) · [冠脉原文](https://pubmed.ncbi.nlm.nih.gov/41610194/)
4. **蛋白浓度既然下降，事件为何没有？** Lp(a)HORIZON 的二级预防阴性结果留下早期干预、持续时间、终点类型等问题。下一步需预注册人群与临床终点、按同一校准体系检测并独立随机验证，而不能在阴性试验中事后筛出“响应”亚组即宣称有效。[Lp(a)HORIZON](https://pubmed.ncbi.nlm.nih.gov/43001734/)。类似地，TG、胰腺炎和 ASCVD 也要分别设计样本量与观察期。[CORE](https://pubmed.ncbi.nlm.nih.gov/41211918/) · [PROMINENT](https://pubmed.ncbi.nlm.nih.gov/36342113/)
