# 胆囊癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 证据草稿，核对 2026-12-20。以胆囊原发浸润性腺癌为主；胆管、壶腹、胆囊转移瘤与特殊组织型另议。胆囊颈/胆囊管交界须交代原发中心及分类。 不替代面诊、诊断或处方。

## 可用数据集与访问状态

1. **单细胞、突变及空间图谱**：[Zhou等，Nat Genet 2025](https://www.nature.com/articles/s41588-025-02236-9)，[HRA009841](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA009841)标为Open access；CNP0004660及[Zenodo 15400138处理数据](https://zenodo.org/records/15400138)均属同一项目。正式发表图谱为102名受试者、1,117,245细胞；登记摘要的1,144,951与发表数不同，勿混用。队列含炎症、癌前和多种恶性组织型，不是102例全为腺癌、更不是102例均有空间测序。筛原发腺癌、标清癌旁与肝侵犯/淋巴结/远处转移及供者，才可检验GM16与AREG阳性免疫细胞的邻域关联。不能把横断面人群排序当逐患者病程。
2. **蛋白基因组与磷酸化组**：[中国四院手术队列，Cancer Cell 2026](https://www.sciencedirect.com/science/article/pii/S1535610825005483)；WES/RNA原始数据为[PRJCA037941](https://ngdc.cncb.ac.cn/bioproject/browse/PRJCA037941)下的[HRA011141](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA011141)，登记Controlled access；蛋白层为[PRJCA038692](https://ngdc.cncb.ac.cn/bioproject/browse/PRJCA038692)；[PDC000606总蛋白](https://pdc.cancer.gov/pdc/study/PDC000606)与[PDC000607磷酸化](https://pdc.cancer.gov/pdc/study/PDC000607)是同一研究两层。肿瘤各层WES 167、RNA 135、蛋白193、磷酸化193。论文摘要概括195个肿瘤/135个癌旁组织；正文整合质控名单另报195/166，分析配对须按补表S1的病例、标本和模态核算，不能按195组完整配对计。[NCI核实PDC入口](https://dctd.cancer.gov/about/news-events/news/2026-news/gallbladder)；[OMIX009823](https://ngdc.cncb.ac.cn/omix/release/OMIX009823)的.raw文件逐项标为Controlled，需要申请。分库或多切片都不是独立患者。
3. **配对bulk RNA作方向复核**：[GSE139682](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE139682)为10例手术病人肿瘤及配对非肿瘤组织，20个GSM，不是20位患者。作者公开文件GSE139682_all.rpkm.txt.gz约3.0 MB；SRA SRP227857，BioProject PRJNA586879。RPKM非整数counts，可按病人配对可视化，不能据此证明细胞来源、早筛价值或药效。以上核验为论文/入库与访问状态，未下载矩阵或重分析。

**空间样本复用核对（2026-12-21）。** [Shi 图 6D](https://pmc.ncbi.nlm.nih.gov/articles/PMC13380166/pdf/#page=12) 和 [Zhou 的固定版本分析代码](https://github.com/JulieBaker1/GBC_analysis/blob/559e58d07c57808a0701a0c48d9ef2263876b893/5.%20figure_epithelial/3.%20st_analyais.R#L136-L145) 均出现 GBC_025、GBC_055，并引用同一 HRA009841/CNP0004660 来源；这两个案例不能充作独立复现，尚未证明两个分析用了逐字节相同的文件或队列完全重叠。空间 spot 打分相关也不能证明细胞接触。Shi 所列外部 HRA005117 与 Rao 原始论文及 [CNCB 示例 SAMC3033120](https://ngdc.cncb.ac.cn/biosample/browse/SAMC3033120)、[SAMC3033170](https://ngdc.cncb.ac.cn/biosample/browse/SAMC3033170) 的 PRJCA010613/HRA005325（受控）未能对上；复用前须核标本映射与访问许可。

## 当前研究空白与可检验问题

- **空间邻域能否预测将来发生转移？** 限治疗前原发腺癌，预先锁定GM16、AREG细胞状态与邻域半径，以术后远处复发为结局；按患者训练/验证并整中心外部留出，调整原发位置、分期、切缘和组织面积。无随访时只报告共定位，不写成预测或因果。
- **ERBB2拷贝、蛋白和药效为何不一致？** 在同一原发及配对转移灶，盲法对照IHC、ISH、肿瘤细胞比例和蛋白/磷酸化；独立验证必须有真实经治用药、基线组织和盲审RECIST结局。手术队列、类器官敏感及相关分型不能替代临床疗效验证。
- **一线联合治疗在不同胆囊患者中有多大绝对获益？** 分层原发部位、既往辅助治疗、PS、梗阻/胆道感染、HER2与转移负担，在独立胆囊队列或预设随机试验报告风险差、毒性与治疗交互的不确定性。混合BTC总体OS不能当胆囊癌效应；胆囊亚组不显著也不证明无效。
