# 多组学路线：由“谁的信号”走到“同一个人怎样变”

[专题首页](README.md) · [诊断与治疗](complete-guide.md) · [标志物与读报告](biomarker-research.md) · [多组学](omics-research.md) · [数据与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [证据与检索](sources.md) · [肿瘤目录](../oncology/README.md)

**整份骨髓是一种混合物。** 血中IgM、B细胞RNA、浆细胞RNA、肿瘤DNA、骨髓上清蛋白各自的分母不同。早期表达谱与CLL或正常B细胞相近，是在当时所选对照下的转录相似，不是WM源自CLL。换CD25⁻正常细胞为与克隆表型接近的CD25⁺对照后，差异信号变少。阅读后续任何“WM特异基因”时，首问是它对哪类细胞和哪种部位特异。[PMID 16804116](https://pubmed.ncbi.nlm.nih.gov/16804116/) · [PMID 25655603](https://pubmed.ncbi.nlm.nih.gov/25655603/)

**为什么论文会提出不同数目的亚型？** 小批量分选骨髓和血清的多模态研究提出三种免疫/代谢簇；而13位MYD88突变者的单细胞RNA和染色质开放数据，更接近在肿瘤B细胞内部寻找分化阻滞。记忆B样肿瘤显示BCR及PI3K–AKT–mTOR信号，浆细胞样肿瘤更显NF-κB及未折叠蛋白反应。开放峰支持调控候选，但不证明某转录因子在患者体内是疾病驱动；拟时序轨迹也不是按年份追踪个体。另一研究在肿瘤之外看到T/NK细胞对干扰素的低反应；研究终点与临床用药不同。[PMID 36534518](https://pubmed.ncbi.nlm.nih.gov/36534518/) · [PMID 40332467](https://pubmed.ncbi.nlm.nih.gov/40332467/) · [PMID 39929803](https://pubmed.ncbi.nlm.nih.gov/39929803/)

**纵向设计把问题改成“同一个患者的克隆发生了什么”。** 2026年初治WM伊布替尼研究，17名患者贡献74份骨髓，整合B细胞受体/转录与T细胞资料，比较应答或进展患者内的克隆扩张和收缩。作者提出WIP评分并做验证，耐药相关克隆的LYN是候选机制。区分“基线能预测观察队列里的应答”“相对另一治疗的特异获益”和“用评分指导决策改善结局”，后两项不能靠单组材料回答。[PMID 41671559](https://pubmed.ncbi.nlm.nih.gov/41671559/) · [WIP](https://clinicaltrials.gov/study/NCT02604511) · [EGA](https://www.ega-archive.org/studies/EGAS50000001596)

## 可用数据集：先数人，再数标本、文库和条码

均为人源研究。以下只报告公开记录及已实际解压核对的汇总，不复制患者级文件。公开可读不等于可以任意商用或重新分发。

|入口与原研究|取材、对照及可重复的起点|哪些推断不成立|
|---|---|---|
|[GSE171739](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE171739) · [PMID 33921415](https://pubmed.ncbi.nlm.nih.gov/33921415/)|骨髓芯片：36 WM、13 IgM MGUS、7健康。处理矩阵54,675探针×105列：CD19⁺分别36/13/7，CD138⁺分别32/10/7。可比固定细胞组分内的候选表达特征；矩阵值不是原始UMI。|一人可贡献两种分选样本。2025年单细胞文章复用了其中49份病例CD19⁺表达数据，不是额外49位前瞻性随访的患者。|
|[GSE61597](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE61597) · [PMID 25655603](https://pubmed.ncbi.nlm.nih.gov/25655603/)|骨髓分选B细胞处理矩阵33,297行×31列。样本名分组：健康CD25⁻ 9列、CD25⁺ 8列，MGUS 4、冒烟型WM 4、WM 6列。用两种正常对照重估差异是否稳健。|论文综合检测的疾病队列是22/16/11人，不是三类表达矩阵各有22/16/11列。细胞表型位置不同可造成伪疾病差异。|
|[GSE232994](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE232994) · [PMID 36534518](https://pubmed.ncbi.nlm.nih.gov/36534518/) · [PMID 41342175](https://pubmed.ncbi.nlm.nih.gov/41342175/)|原研究32位（7 MGUS、25 WM），涉及骨髓分选细胞、骨髓上清及外周血清多种模态。GEO此系列样本栏为浆细胞；Series Matrix有28列、表达行数0。实下补充Processed-Counts为14,197个特征×28列（23个BM标记、5个NM标记）。|此文件不是32份完整配对多组学，也不是5个栏名就能自动推出每位供体配对关系。后续MYD88野生型表观研究复用该系列，并另引GSE232995及甲基化记录；应按实际样本重叠核对，不视作两个独立验证。|
|[GSE296167](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE296167) · [GSM8966264](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8966264) · [PMID 40332467](https://pubmed.ncbi.nlm.nih.gov/40332467/)|13名MYD88突变WM，骨髓分选B细胞，26个GSM为每位单细胞RNA/ATAC两条记录。以WM65为例，实下条码、特征、MTX三文件：105,445×591,719、40,603,219条坐标；特征文件中36,601行Gene Expression、68,844行Peaks。|这不是105,445个基因或591,719个经质控细胞。先按feature type分层，再核对有效条码和供体；不能把同人的RNA和ATAC当独立人，也不代表MYD88野生型。|
|[dbGaP](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs003787.v1.p1) · [PMID 39929803](https://pubmed.ncbi.nlm.nih.gov/39929803/)|294,206骨髓肿瘤和免疫细胞对应30名无症状/症状性疾病、26名冒烟型骨髓瘤与23名健康供体的综合分析。原研究新生成的scRNA/BCR在phs003787.v1.p1，原始与处理数据需按dbGaP流程申请；补充汇总可读。|部分对照来自既有研究；复用GSE171739进行验证时仅选病人CD19⁺。不能把整合细胞数当作患者数，或将离体IFN刺激等同治疗效果。|
|[EGA](https://www.ega-archive.org/studies/EGAS50000001596) · [EGAD](https://ega-archive.org/datasets/EGAD50000002279) · [PMID 41671559](https://pubmed.ncbi.nlm.nih.gov/41671559/) · [WIP](https://clinicaltrials.gov/study/NCT02604511)|纵向单细胞RNA＋配对BCR/TCR，17位初治患者在伊布替尼试验中有74份连续骨髓抽吸物。EGA数据集记录222份BAM；仅核公开元数据，没有申请或下载受控数据。|无平行随机无药组，重复取样对治疗应答、耐药演变提供顺序证据，不是74位或222个独立病例。|

**文件核验与复用。** [校验清单（含实际下载入口、字节数、SHA-256及维度）](dataset-verification.json)。GSE171739、GSE61597逐行核验每行样本列数；GSE232994区分元数据文件与另发的处理计数；GSM8966264检查矩阵维度与两侧TSV行数一致、坐标记录数与MTX头相同。这是文件可读性与结构核验，未重新完成QC、差异分析或疗效预测。

## 当前研究空白：什么证据才能回答下一步？

1. **识别将来进展，还是识别已经有症状的两组？** 芯片中WM与MGUS分组差异、单细胞中DUSP22/CD9状态均不等于诊断时能预测首次需治疗时间。应在未治疗、病理标准明确的无症状患者中先锁定评分和阈值，用另一中心的患者随访验证；与既有临床风险模型比较校准、判别和决策增益，并考虑非WM死亡。[PMID 33921415](https://pubmed.ncbi.nlm.nih.gov/33921415/) · [PMID 39929803](https://pubmed.ncbi.nlm.nih.gov/39929803/) · [PMID 30990729](https://pubmed.ncbi.nlm.nih.gov/30990729/) · [PMID 40997305](https://pubmed.ncbi.nlm.nih.gov/40997305/)
2. **两种“亚型”能不能一一对应？** 三簇多模态分组、MYD88突变者中MBC/PC样分组和单细胞表达签名，采用的组分与入组不同。可在同一人的分选、未分选骨髓及匹配组织里盲法套用固定模型；以患者为统计单位，把浆细胞含量、变异和平台列入敏感性分析。已有bulk验证不是接受特定药物的获益验证。[PMID 36534518](https://pubmed.ncbi.nlm.nih.gov/36534518/) · [PMID 40332467](https://pubmed.ncbi.nlm.nih.gov/40332467/) · [PMID 39929803](https://pubmed.ncbi.nlm.nih.gov/39929803/)
3. **治疗中克隆改变，是耐药来源还是伴随现象？** 17人的74份纵向材料支持观察先后，不能把同一患者的细胞随机拆到训练与验证，更不能由LYN实验直接推导联合处方。下一步需独立治疗队列、固定采样点和药物暴露记录，同时检验预测是否超越基线负荷与分子型；要证明对某药特异，还需可比较的其他治疗组。[PMID 41671559](https://pubmed.ncbi.nlm.nih.gov/41671559/) · [EGA](https://www.ega-archive.org/studies/EGAS50000001596) · [PMID 38315878](https://pubmed.ncbi.nlm.nih.gov/38315878/)
4. **骨髓生态位与病理空间。** 所核GEO和EGA材料以抽吸、分选为主，没有可将上述每个细胞定位到骨髓切片的匹配坐标。配体/受体共表达不等于接触。要检验浆样状态是否靠近特定间质或免疫区，需按供体匹配未经解离的切片、多重成像或空间组学，预定义邻域、以同一病理区室密度作对照，再跨患者复核；本次未定位到满足这些配对条件的公开资源，不等于该领域没有空间研究。[GSE296167](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE296167) · [PMID 40332467](https://pubmed.ncbi.nlm.nih.gov/40332467/) · [PMID 39929803](https://pubmed.ncbi.nlm.nih.gov/39929803/)
5. **MRD、血清IgM与患者感受，哪项能指导停药？** 外周血比骨髓更常“阴性”，若据血液停药会不会漏掉持续的髓内克隆？记录同一时点两种标本、方法检出限、深缓解和症状量表，在预设策略的前瞻性对照中比较无治疗间期、PFS、感染、神经功能与生活质量；既有单臂试验没有给出这项策略的答案。[PMID 43131428](https://pubmed.ncbi.nlm.nih.gov/43131428/) · [PMID 42477950](https://pubmed.ncbi.nlm.nih.gov/42477950/) · [PMID 37173155](https://pubmed.ncbi.nlm.nih.gov/37173155/)
