# 数据复用与研究空白｜原发中枢神经系统淋巴瘤

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学证据](omics-research.md) · [可用数据集与研究空白](datasets-and-gaps.md) · [论文发现时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 可用数据集：能打开什么，谁才是独立分母？

|原始数据与论文|人群、材料和分母|已核实的对象、合适问题及限制|
|---|---|---|
|[GSE34771](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE34771) · [PMID 22908096](https://pubmed.ncbi.nlm.nih.gov/22908096/)|人脑PCNSL组织，GEO列34位患者；原论文用于表达发现的是32例，另43例验证是免疫组化。无健康对照。|实读GPL570处理矩阵54,675个唯一探针ID × 34个GSM。连续强度非UMI；不可假定34例均进入原模型或将验证43例拼作RNA训练集。做预后必须核实时间、事件和治疗，保存探针注释版本。|
|[GSE11392](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE11392) · [PMID 18184868](https://pubmed.ncbi.nlm.nih.gov/18184868/)|人肿瘤芯片：13 PCNSL、19脑外结外DLBCL、11结内DLBCL。对照是恶性淋巴瘤，不是正常脑。|实读41,059个唯一探针标识 × 43列，含控制探针。共用参考、没有染料互换；组织来源本身改变表达，不能据此将所有差异归于恶性B细胞。|
|[GSE203552](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203552) · [PMID 36153593](https://pubmed.ncbi.nlm.nih.gov/36153593/)|人活检液、血液、脑脊液；2位患者5份样本，共73,896单细胞转录组；4位患者有空间切片（含上述2人）。|实读MINiML的22条GSM：RNA、BCR、重复分装和空间测量不是不同病人。P1/P2有匹配活检液和血，只有P1有CSF；P1/P2/P3/P7有空间。GSM6176208实读首张Visium坐标，4,992条唯一条码，其中1,083个in_tissue=1，6个字段；这是spot而非单细胞，本轮未对齐全部H5/图像。|
|[HRA006122](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA006122) · [HRA002475](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA002475) · [PMID 41298346](https://pubmed.ncbi.nlm.nih.gov/41298346/)|组织基因组：中国发现58、内部验证82，再以既有外部中国36重分析。|HRA006122的归档说明有数据访问委员会，入口公开不等于原始人基因组可任意下载；HRA002475是外部36人来源，不是把HRA序列与论文当成另一批。未申请、未测试FASTQ。|

**可复查的小起点（核验 2026-12-31）：** [GSE34771处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE34nnn/GSE34771/matrix/GSE34771_series_matrix.txt.gz)（压缩文件 10,310,512 字节，SHA-256 `c65f8184e0fe6405a670e3e690fac5e5d389a22603def7747f87f474deede8fe`）；[GSE11392处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE11nnn/GSE11392/matrix/GSE11392_series_matrix.txt.gz)（7,833,860 字节，`e2d6a9247e21dfcc1ebd60e2fe7eb8aaf18b3795f7a56af9197a3eee7612c2fa`）；[GSM6176208位置表](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6176nnn/GSM6176208/suppl/GSM6176208_tissue_positions_list_p1_visium.csv.gz)（61,716 字节，`9eff0986874ae8bcbb6cd02d61b2860c4edd0e866847548fc95bf82925cc80db`）。仅核结构与访问，未复现生存模型或重做表达分析。

## 当前研究空白：怎样的资料才能缩小不确定性？

1. **谁能真正免活检？** 高特异度来自特定病例谱，并不直接回答“所有疑似患者用此策略会不会漏诊”。应在连续疑似病例中盲法锁定检测阈值，以病理或规范随访为参照，保留采激素前后、感染/炎症对照、出血性腰穿、样本不足及无法活检者的失访率，报告错分的实际后果。统计单位是人而非检测管数。[PMID 33620087](https://pubmed.ncbi.nlm.nih.gov/33620087/) · [英国 BSH 指南](https://doi.org/10.1111/bjh.71031)
2. **耗竭标志是在接触中产生，还是细胞组成不同？** 原始4张空间切片中只有2人与单细胞匹配；同一spot可含多种细胞。先用病理区室、固定半径和保持切片内细胞密度的置换作对照，再用不同患者留出和多重蛋白染色核实邻近；方向性信号和治疗有效性仍需不同的功能与临床证据。不能把4,992个坐标当作4,992次临床验证。[PMID 36153593](https://pubmed.ncbi.nlm.nih.gov/36153593/) · [GSE203552](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203552)
3. **分子亚型是否改变决策而非仅关联OS？** 在采样前锁定BMI/E3/UC规则，同一外部中心比较“临床分层”与“临床+分子”，报告校准、缺测和随访；WGS/WES深度、无配对正常、移植选择及类固醇暴露均影响解释。若问题是预测某治疗额外获益，应检验随机治疗×标志物交互，而不是分别在两组做显著性检验。[PMID 41298346](https://pubmed.ncbi.nlm.nih.gov/41298346/) · [PMID 42252624](https://pubmed.ncbi.nlm.nih.gov/42252624/)
4. **复发应答能否改善生存及功能？** PROSPECT没有同时期随机对照，FDA的加速批准以缓解和持续时间为基础。把入组时的体能、既往线次、感染风险及神经认知作为预设变量；关注对照研究的PFS、OS、生活质量，而不是把单臂ORR与不同试验历史应答硬比。IGNITE 登记号 NCT07104032 是比较设计，不是结果。[PMID 42821736](https://pubmed.ncbi.nlm.nih.gov/42821736/) · [美国 FDA 公告](https://www.fda.gov/drugs/cancer-approvals/fda-grants-accelerated-approval-tirabrutinib-primary-central-nervous-system-lymphoma) · [PMID 42317052](https://pubmed.ncbi.nlm.nih.gov/42317052/) · [IGNITE](https://clinicaltrials.gov/study/NCT07104032)

**检索范围与边界：** 2026-12-31，中英文 PCNSL / primary CNS lymphoma / primary vitreoretinal lymphoma / 原发性中枢神经系统淋巴瘤，结合 guideline、trial、CSF、genomics、Visium、数据集等检索 PubMed/Europe PMC、GEO、GSA-Human、CACA、BSH、监管及试验登记；优先正式出版而非会议摘要。中国2027版共识的登记不是发布版正文。此非穷尽式系统综述；表中的“未实测”不是“无数据”。[指南登记](https://www.guidelines-registry.org/guide/9c6ec1fd-3449-44aa-a980-188194a89dc2) · [CACA](https://cacaguidelines.cacakp.com/pdflist?guide_id=1034) · [英国 BSH 指南](https://doi.org/10.1111/bjh.71031)
