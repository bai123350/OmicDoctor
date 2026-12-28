# 胰腺腺泡细胞癌｜从基因组到细胞生态

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [病理与标志物](biomarker-research.md) · [多组学](omics-research.md) · [可用数据与研究空白](datasets-and-gaps.md) · [横向论文路线图](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 为什么不是把 PDAC 的驱动图换一个标题？

同样源自外分泌胰腺区域，组织谱系、基因改变组合和入组人群都可能不同。2000 年 9 例等位基因分析首先看到大段染色体改变；2002 年 21 例的研究中，11p 等位基因缺失是 **6/12 个可判者**，APC/β-catenin 通路改变 **4/17**。两个检测分母不同，不能写成全组半数均有 WNT 突变。23 个切除腺泡分化肿瘤 WES 发现没有单个基因突变超过 30%，但对象包含胰母细胞瘤和混合型，不能拿它当纯 PACC 的患病率。[PMID 11072247](https://pubmed.ncbi.nlm.nih.gov/11072247/) · [PMID 11891193](https://pubmed.ncbi.nlm.nih.gov/11891193/) · [PMID 24293293](https://pubmed.ncbi.nlm.nih.gov/24293293/)

## 五条相互校验的证据链

1. **DNA 修复链：** 2015 年 11 例中 7 例可用于测序评估，3/7 有 BRCA2 截断改变并失去野生型等位基因，其中出现含铂治疗反应个案。2023 配对研究把胚系/体细胞分开，在 WGS 子集 12 人中见 HRD 瘢痕 7 人。前者提供信号，后者支持若干肿瘤存在同源重组缺陷；两者都不是“所有患者 PARP 药有效”的试验。疾病专属试验 4 人可评价、0 人客观缓解进一步界定结论。[PMID 25743105](https://pubmed.ncbi.nlm.nih.gov/25743105/) · [Mandelker 等｜配对胚系–肿瘤研究](https://doi.org/10.1200/JCO.23.00561) · [NCT05286827 注册结果](https://clinicaltrials.gov/study/NCT05286827?tab=results)
2. **融合与通路链：** 2014 年 44 份 PACC 基因组分析报告约 23% 有 RAF 基因组重排；SND1–BRAF 的功能结果是模型证据，文章有[勘误](https://pubmed.ncbi.nlm.nih.gov/25691095/)。纯型 51 人与 4,205 人 PDAC 比较时，29 份 PACC 有 RNA；平均 MAPK 转录信号与间质丰度较低，并不排除单个病例有激活性融合，也不等于单细胞层面所有肿瘤细胞信号都低。[PMID 25266736](https://pubmed.ncbi.nlm.nih.gov/25266736/) · [PMID 37266563](https://pubmed.ncbi.nlm.nih.gov/37266563/)
3. **甲基化与谱系链：** 全基因组甲基化、拷贝数和突变签名提示 DNA 修复缺陷、异常甲基化及多处扩增/丢失；ID3、ARID1A、APC 等在亚组受影响。另项甲基化聚类中纯型、混合型与胰母细胞瘤部分重叠，不能据聚类把三者当成同一诊断。62 个腺泡样本的外部投影模型只提供三类候选（1,872 例 KRAS 突变 PDAC、251 例 KRAS 野生 PDAC、127 例 PanNET 用于训练）；49/62 最接近 KRAS 野生 PDAC，预测类别未见生存关联。这里是“最像哪个参照”，不是组织学被推翻。[PMID 29109526](https://pubmed.ncbi.nlm.nih.gov/29109526/) · [PMID 34969956](https://pubmed.ncbi.nlm.nih.gov/34969956/) · [PMID 41444605](https://pubmed.ncbi.nlm.nih.gov/41444605/)
4. **单细胞与微环境链：** METTL3 研究把小鼠 MeRIP 与单细胞证据联系起来，提示 RNA 甲基化、细胞周期和肿瘤–炎性 CAF 的 PRSS1/IGF1 信号可能相连。MeRIP 富集不是精确到一个核苷酸的功能测量；单细胞表达共现也不是人组织受体结合或给药前后因果。GEO 有两个小鼠单细胞文库，不是人体空间图谱。人 bulk 中 PRSS1、CPA1 等强表达还可能来自正常腺泡混入或组织构成，不能仅靠 bulk 指认「肿瘤细胞分泌→CAF 响应」。[PMID 42562816](https://pubmed.ncbi.nlm.nih.gov/42562816/) · [GSE305530](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305530) · [GSE241226](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241226)

5. **从 RNA 到蛋白与纵向耐药：** 组织质谱的 10 份 ACC 与 11 份胰母细胞瘤在部分翻译/RNA 处理程序上接近，却有不同的候选蛋白谱；17 个 ACC 候选物不能直接变成临床血检。另有 3 位转移患者共 7 份瘤组织 WGS/RNA，提示 HRD 和融合机制，但多时间点不能扩成 7 个独立人。一个 NBN 双等位失活合并 NTRK1 融合病例在治疗后检出恢复读码框的二次变异，随后对选择性 NTRK 抑制剂未应答：一次配对现象不证明所有耐药机制，也说明有靶点不必然有疗效。[PMID 39363045](https://pubmed.ncbi.nlm.nih.gov/39363045/) · [PMID 39731868](https://pubmed.ncbi.nlm.nih.gov/39731868/) · [PMID 38561473](https://pubmed.ncbi.nlm.nih.gov/38561473/)

## 可用数据集：从论文分母到实际可下载内容

| 资源与入口 | 物种、材料与可用文件 | 大小、复用或限制 |
|---|---|---|
| [GSE241226 人类 bulk](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241226) · [原始研究](https://pubmed.ncbi.nlm.nih.gov/37802055/) · [TPM 文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE241nnn/GSE241226/suppl/GSE241226_ACC_tpm.txt.gz) | GEO 系列有 **7 个 GSM**；GSM7719737–39 的标签为腺泡细胞癌，9740–43 为腺鳞癌。下载的 ACC TPM 有 **20,241 个唯一行标识 × 6 数值列**：ACC1–3 / Normal1–3。 | 不把 7 条 GSM 说成 7 个 PACC，也不从列名认定肿瘤正常配对。[肿瘤 GSM 的处理说明](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7719737)列明外部 [GSE120795](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE120795) 的 GSM3415808、GSM3415817、GSM3415824 作健康胰腺对照，不是这三位患者的配对癌旁；需评估跨研究批次。TPM 非整数原始 counts；另一差异表仅 5,800 条已筛选结果。总系列 [GSE241233](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241233) 混有小鼠单细胞，勿合并为人类细胞矩阵。 |
| [JHU / cBioPortal，paac_jhu_2014](https://www.cbioportal.org/study/summary?id=paac_jhu_2014) · [PMID 24293293](https://pubmed.ncbi.nlm.nih.gov/24293293/) | 人类切除腺泡分化肿瘤 WES。公开 API 返回 **23 病人 / 23 肿瘤样本**，[1 个突变 profile](https://www.cbioportal.org/api/studies/paac_jhu_2014/molecular-profiles)。 | 含纯型、混合及胰母细胞瘤；先核临床病理字段。突变事件表不是全体可调用位点或原始 FASTQ；正常样本并未被重复计为独立患者。 |
| [MSK / cBioPortal，paac_msk_jco_2023](https://www.cbioportal.org/study/summary?id=paac_msk_jco_2023) · [Mandelker 等｜配对胚系–肿瘤研究](https://doi.org/10.1200/JCO.23.00561) | 原论文 49 人配对受检；门户 [患者列表](https://www.cbioportal.org/api/studies/paac_msk_jco_2023/patients) 实数 **47**，[肿瘤标本](https://www.cbioportal.org/api/studies/paac_msk_jco_2023/samples) **47**；有体细胞变异、离散 CNA、结构变异 3 类 profile。 | 49、47、WGS 12、RNA 6 是不同范围，不能相加；不能从门户未出现推断病例退出或基因结果阴性。门户体细胞汇总不等于开放个人胚系资料。 |
| [PRIDE PXD036998](https://www.ebi.ac.uk/pride/archive/projects/PXD036998) · [PMID 39363045](https://pubmed.ncbi.nlm.nih.gov/39363045/) | 人类 FFPE 组织质谱：10 份 ACC、11 份胰母细胞瘤、11 份 PDAC、9 份良性组织。原文明确给出 PRIDE 存档号。 | 17 个 ACC 候选蛋白为组织层比较所得，不是血液标记或已验证诊断面板。6 例 ACC 的基因组资料来自既有研究，并非独立复现；未重新定量 RAW。 |
| [EGA EGAS00001002533](https://ega-archive.org/studies/EGAS00001002533) · [遗传与表观组论文](https://www.nature.com/articles/s41467-017-01118-x) | 人类 PACC 整合研究；WES、甲基化芯片与组织蛋白结果回答不同层面，查论文及归档中对应子集。 | 研究索引可查，个体层文件为受控访问；未取得受控文件，不宣称已得到原始序列、完成重算或全模态一一配对。 |
| [GSE203175](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203175) · [PMID 35949061](https://pubmed.ncbi.nlm.nih.gov/35949061/) | 儿童 PACC 单病例，**1 个 GSM6161214** 为人类 SNP 芯片。论文另报告 AGAP3–BRAF 融合。 | 芯片可看拷贝数等线索，不是直接证明融合转录本的 RNA 数据；儿童同年龄常见的胰母细胞瘤是另一个实体。 |
| [GSE305529 小鼠 MeRIP](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305529) 与 [GSE305530 小鼠 scRNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE305530) · [PMID 42562816](https://pubmed.ncbi.nlm.nih.gov/42562816/) | MeRIP 系列 **48 个 GSM**（含 input/IP，涉及瘤与肝）；单细胞为 **GSM9178900、GSM9178901 两个文库**，公开 filtered_feature_bc_matrix H5。 | 48 是文库不是小鼠数，2 个 scRNA 文库不是 2 个具有充分生物学重复的队列。不同类型文件、组织、物种分开计数，不当作人类疗效或空间数据。 |

**小样本实核（2026-12-28）：** 实际下载 GSE241226_ACC_tpm.txt.gz（936,064 字节；压缩文件 SHA-256：`c4113a36d4a967fd0556f76f37b17396f1707a48aa1db621f98bfbb51ab7b35f`），解压检查表头、唯一行名、列数及非整数值；对照七个 GSM 的样本标签；另查两项 cBioPortal 的 patients、samples、molecular-profiles。这里验证的是**文件和分母**，不是差异表达已独立复现，也不是发现了治疗生物标志物。

**人体空间与单细胞现状：** 本轮查 GEO、原文归档、cBioPortal 和 EGA，未确认具有病理可辨的**多患者人类 PACC 单细胞队列**，亦未确认带原始切片及空间坐标的独立人类 PACC 空间队列。此为检索边界，不是断言全世界没有。检索词包含 “pancreatic acinar cell carcinoma / pancreatic acinar carcinoma / scRNA-seq / snRNA-seq / spatial / Visium / Xenium”；例如 [GSE208536](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208536) 为 PDAC 相关空间研究，正常胰腺里的 acinar cells 也不等于 acinar cell carcinoma。

## 现在的研究空白：缺哪一步证据？

| 已有观察 | 真正缺失的比较 | 可证伪的下一步与必须控制的偏差 |
|---|---|---|
| 胚系 BRCA2/HRD 在测序转诊队列富集；疾病专属 PARP 单臂 4 例未缓解。[Mandelker 等｜配对胚系–肿瘤研究](https://doi.org/10.1200/JCO.23.00561) · [NCT05286827 注册结果](https://clinicaltrials.gov/study/NCT05286827?tab=results) | 胚系与体细胞、单/双等位缺陷、瘢痕、铂敏感性及疗效未在同一前瞻性 PACC 队列中充分关联。 | 前瞻登记病理核准、药物线别、铂反应、RECIST 与进展时间；报告筛选失败及分型缺失，与明确的合适对照比较，而非拿 POLO 当历史对照。 |
| 历史混合型标签不一致，INSM1/突触素可与腺泡谱系共现。[PMID 42373833](https://pubmed.ncbi.nlm.nih.gov/42373833/) · [PMID 42697596](https://pubmed.ncbi.nlm.nih.gov/42697596/) | 没有足够多、盲法双阅并按新版定义重分的多中心标本来估计一致性及结局。 | 以患者为单位记录独立组分或紧密混杂、标记比例和取材大小；比较配对活检与切除、原发与转移的一致性，避免把多块组织当独立人。 |
| 小鼠 METTL3–PRSS1/IGF1 与 CAF 信号；人 bulk n 很小。[PMID 42562816](https://pubmed.ncbi.nlm.nih.gov/42562816/) · [GSE241226](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241226) | 尚缺核过 accession 的人类纯型、多病人、带组织坐标与对照的独立验证。 | 配对病理标注区、转移灶与对照，区分正常腺泡、恶性细胞和间质；先按病人汇总，再跨中心验证。表达或空间邻近不能独立证明传播方向或受体结合。 |
| 多个回顾性研究提示铂、伊立替康或辅助治疗活性。[PMID 33370026](https://pubmed.ncbi.nlm.nih.gov/33370026/) · [PMID 34994405](https://pubmed.ncbi.nlm.nih.gov/34994405/) | 缺按可切除性、线别和耐受分层的前瞻比较；真实世界缓解、生活质量、毒性和停药原因未充分并列。 | 为同一治疗起点构建队列，记录暴露开始、交叉换药和影像时间；用患者而非疗程作主要分母，警惕存活到第二线的选择偏倚。 |
| 36 例影像分型与切除后复发相关，日本 108 份病理子集显示 AFP、Ki-67 与预后有关。[PMID 42470481](https://pubmed.ncbi.nlm.nih.gov/42470481/) · [PMID 43033256](https://pubmed.ncbi.nlm.nih.gov/43033256/) | 缺独立中心固定阈值验证，缺完整随访、并行标准病理和功能状态的校准。 | 明确基线和结局、保留外院病例作验证、报告区间和校准；不能用发现队列的 HR 给个人开复查计划。 |
