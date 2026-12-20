# 成人慢性自发性荨麻疹｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿，核对 2026-12-20。成人慢性自发性荨麻疹（CSU）：从单个风团与整体病程的区别、血管性水肿鉴别，到抗组胺治疗后仍有症状时的证据和人源组学。不把慢性诱导性荨麻疹、食物过敏或缓激肽性水肿混入同一队列。 不替代面诊、诊断或处方。

## 可用数据集与访问状态

| 记录 | 材料、分母与组织方式 | 文件与可检验问题 |
|---|---|---|
| [GSE57178](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE57178) | 人皮肤Affymetrix芯片，招募8例历史诊断CIU与6名健康者；质控保留18张芯片：6病灶、7本人非病灶、5健康。按GSM标题可辨6对完整配对，另1病例只有非病灶 | CEL归档74.5 MB。先在同一患者内比较病灶，再以健康皮肤作另一个对照；“Patient…control tissue”不是健康对照。[原文](https://pubmed.ncbi.nlm.nih.gov/26302730/) |
| [GSE72540：皮肤](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE72540)、[GSE72541：血](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE72541) | 同一Barcelona研究共20例活动性中重度CSU、10名健康者，跨组织61份样本。皮肤子记录列31个GSM；血与皮肤同属[GSE72542](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE72542) | 皮肤Agilent原始信号TXT归档382.9 MB，不是FASTQ。核对组织、患者编号及实际配对，不能把父记录或血液子系列当独立验证队列。[原文](https://pubmed.ncbi.nlm.nih.gov/28407332/) |
| [GSE167882](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE167882) | 外周血纯化嗜碱性粒细胞；21条记录=8例CSU治疗前、其中7例奥马珠治疗期间及6名无CSU对照。组内ID可与另一组重号 | CEL归档24.7 MB，另列两张标准化XLS.gz（7.8/7.1 MB）。配对分析仅7人；无CSU对照不是安慰剂组；联合键用“组别+受试者”，先核查标准化批次 |
| [GSE261424 / PRJNA1086921](https://www.ncbi.nlm.nih.gov/bioproject/1086921) | 本研究流式队列55例CSU和22份对照；实际单细胞部分仅8例CSU、4名健康者，治疗前的外周血分选细胞。两类分选群按1:1回混，同一次BD Rhapsody检测中标记复用12份样本；NCBI列1个SRA实验不等于1名供者 | 公开描述包括RNA、AbSeq与样本标签、DBEC_MolsPerCell UMI表及sample-tag calls、Sample_info；BioProject列GEO补充约28 MB。需要先还原条码→供者→临床组；分选/回混决定了不能由全库比例推回天然PBMC组成。[原文](https://pubmed.ncbi.nlm.nih.gov/38634175/) |

本次核实的是公开记录、样本名单或项目描述及所列文件；未整包下载、重跑质控或重新估计效应。这里的皮肤芯片、嗜碱细胞芯片和治疗前单细胞测量不同材料，不能拼成同一患者的时序资料。

## 当前研究空白与可检验问题

1. **低总IgE联合高IgG抗TPO能否识别IIb型，而不只是伴发甲状腺自身免疫？** 另建多中心受试者队列，预先规定三类功能/抗体判据、检测平台和阈值；按合并甲状腺病分层，报告灵敏度、特异度及独立中心的校准结果，而不只报告组间均值。[PURIST](https://pubmed.ncbi.nlm.nih.gov/31228881/)
2. **风团中的表达改变来自细胞比例还是细胞状态？** 记录皮损出现至活检的小时数，同一患者配对病灶/非病灶并独立设置健康对照，将跨芯片复现的候选与多重蛋白或空间定位对照；以患者而非切片或细胞作为生物学重复。p16或炎症转录关联不证明致病因果。[GSE57178](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE57178)；[模型去卷积对照](https://pubmed.ncbi.nlm.nih.gov/42436760/)
3. **治疗前外周祖细胞或嗜碱细胞特征能否指导选药，而不只是预测整体预后？** 固定特征后，在有对照的独立前瞻性队列按既往奥马珠暴露分层，检测“标志物×治疗”的交互，区分90天控制、24周风团/瘙痒、水肿及停药后复发。单臂改变与跨RCT间接比较均不能替代。[祖细胞研究](https://pubmed.ncbi.nlm.nih.gov/38634175/)；[研究A/B](https://pubmed.ncbi.nlm.nih.gov/38431226/)；[头对头设计](https://pubmed.ncbi.nlm.nih.gov/41854973/)
