# 多组学｜同一驱动背景下，为什么细胞状态和患者结局仍不同？

[专题首页](README.md) · [临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [证据目录](sources.md)

## 基因组：结构改变与点突变回答的问题不同

IG::MYC 将 MYC 置于免疫球蛋白调控背景，使增殖相关转录程序异常。它是一条重要线索，却不能独立解释为什么一些病例复发，也不能把“蛋白量高”翻译为“已检出这种易位”。外显子测序主要覆盖编码区的单核苷酸与小插缺，不能自动排除复杂或非编码断点。WGS 加表达谱可把结构变异、拷贝数、表达和突变谱互相参照；不同检测覆盖范围应写入阴性结果的解释。[中华医学会血液学分会、CSCO：伯基特淋巴瘤诊断与治疗中国专家共识](https://cs.medjournals.cn/article/en/doi/full/10.3760/cma.j.cn121090-20260410-00186) [Schmitz 等：结构与功能基因组学识别协同通路](https://pubmed.ncbi.nlm.nih.gov/22885699/) [Love 等：BL 的突变图谱](https://pubmed.ncbi.nlm.nih.gov/23143597/) [Grande 等：儿童 BL 全基因组与 EBV 状态](https://pubmed.ncbi.nlm.nih.gov/30617194/)

ID3 对转录因子 TCF3 有制约作用；部分 BL 中这一制约削弱或 TCF3 活性发生改变，加上 B 细胞受体相关生存信号与 CCND3 等细胞周期异常，可协助维持克隆生长。不同团队的 ID3 阳性比例并不一致：一种按分子定义入组的扩展队列检出 36/53 个潜在损伤性改变，不能把这个数作为通用诊断灵敏度，更不能因发现突变就常规开具某种通路抑制剂。[Schmitz 等：结构与功能基因组学识别协同通路](https://pubmed.ncbi.nlm.nih.gov/22885699/) [Richter 等：ID3 反复突变](https://pubmed.ncbi.nlm.nih.gov/23143595/) [Love 等：BL 的突变图谱](https://pubmed.ncbi.nlm.nih.gov/23143597/)

## 遗传亚群是机制线索，还不是治疗说明书

Thomas 等用全基因组比较儿童和成人 BL 及 DLBCL。三类以 BL 为主的分组分别称 DGG-BL（以 DDX3X、GNA13、GNAI2 等为特色）、IC-BL（ID3、CCND3）、Q53-BL（整体改变相对少、TP53 特征）。**“以……为特色”不是必须同时检出所列全部基因**。不同年龄中部分亚群与结局关联有差别；若想按类选药，仍须将分类器锁定，在独立人群控制年龄、治疗、EBV 状态与地区后检验是否存在治疗效应差异。[Thomas 等：儿童与成人 BL 遗传分组](https://pubmed.ncbi.nlm.nih.gov/36201743/)

2019 儿童全基因组和转录组研究发现，肿瘤 EBV 状态与异常体细胞高突变及部分驱动变异的分布有关；地理分类不是肿瘤 EBER 的替代读数。数据库中的“来自某地区”“HIV 阳性”和“EBV 阳性”应存三列，未测填未知。把这些标签合并会让中心或人群差异被误写成疾病机制。[Grande 等：儿童 BL 全基因组与 EBV 状态](https://pubmed.ncbi.nlm.nih.gov/30617194/) [中华医学会血液学分会、CSCO：伯基特淋巴瘤诊断与治疗中国专家共识](https://cs.medjournals.cn/article/en/doi/full/10.3760/cma.j.cn121090-20260410-00186)

## 单细胞：先确定肿瘤 B 细胞，再解释 TPM2

GSE240252 的 11 名儿童均为散发、EBV 阴性 BL，治疗前共 12 份标本。肿瘤和正常 B 细胞来自相似谱系，只看 MS4A1 或 CD79A 不能区分。研究将单细胞表达和免疫球蛋白 V(D)J 克隆信息结合，得到 21,649 个肿瘤细胞和 14,751 个非肿瘤细胞。多个患者可共享细胞周期和生发中心相关程序，一个患者内也有多个状态；UMAP 上靠近不表示两个细胞之间有直接祖先关系。[Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) [GSE240252：儿科 BL 单细胞表达与免疫受体信息](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE240252)

作者所称非应答者为 3 名，另 8 名有持续应答；TPM2 等信号值得验证。由于 8 份标本是积液、4 份是淋巴结标本，“成纤维细胞比例不同”必须结合取材、解离和患者构成。病例内成千细胞是重复观测，不会将 3 名患者变为几千个独立阴性病例。以患者为单位计算表达或丰度，检查每个人的分布，才能看出结论是否由一个特殊样本推动。结果不能直接套用成人、EBV 阳性或首次复发病例。[Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) [GEO：GSE240252 补充文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE240nnn/GSE240252/suppl/)

## DNA 谱系树：空间分布、时间推断与真实随访要分开

2026 年 Steemers 等把 332 个初始单细胞基因组筛至 250 个合格的正常及恶性 B 细胞基因组，加上 21 份 bulk WGS 及既有健康 B 细胞克隆资料，利用共享突变推断演化谱系。不同分支可反复出现相似改变，支持趋同选择。研究比较多处解剖取材，可推断扩散关系；**不是逐日追踪同一细胞，更不是带空间坐标的组织转录组**。分支长短受所测突变和技术灵敏度影响，单个携带某改变的亚克隆不能独立证明其耐药。[Steemers 等：BL 单细胞全基因组与趋同进化](https://doi.org/10.1038/s41467-026-74121-w) [EGA：EGAD50000002411（EGAS50000001681）](https://ega-archive.org/datasets/EGAD50000002411)

## 现在可用的数据与不能跨过的证据缺口

| 想回答 | 可以从哪里开始 | 必须补充的证据 |
|---|---|---|
| 治疗抵抗信号在哪一类细胞？ | GSE240252：公开肿瘤/非肿瘤 UMI、条码、V(D)J 表，先按患者分层。[GSE240252：儿科 BL 单细胞表达与免疫受体信息](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE240252) [GEO：GSE240252 补充文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE240nnn/GSE240252/suppl/) | 扩大非应答者数、区分实体与体液、独立定量蛋白；若要断言预测某种治疗获益，需要有治疗对照。 |
| 旧的表达签名能否区分成熟侵袭性 B 肿瘤？ | GSE4475 与 GSE4732；标签同时保留形态、FISH 与研究时的分子判断。[GSE4475：成熟侵袭性 B 细胞肿瘤表达芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE4475) [GSE4732：BL 与 DLBCL 混合表达芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE4732) | 重新按现行分类复核、独立平台验证；避免用原分类器输出同时当输入和金标准。 |
| 地区差异是不是 EBV 或年龄效应？ | GSE26673、儿童测序原文、GDC 发表页。[GSE26673：BL 淋巴结表达芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE26673) [Grande 等：儿童 BL 全基因组与 EBV 状态](https://pubmed.ncbi.nlm.nih.gov/30617194/) [NCI GDC：Thomas 发表数据入口](https://gdc.cancer.gov/about-data/publications/CGCI-BLGSP-2022-1) | 同一中心有交叉人群和可靠的 EBER、年龄、治疗与取材信息；受控数据需获批。 |
| 耐药细胞局部邻近哪些细胞？ | 单细胞和多部位 WGS 能提出候选，但两者都没有组织上的细胞级坐标。[Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) [Steemers 等：BL 单细胞全基因组与趋同进化](https://doi.org/10.1038/s41467-026-74121-w) | 需病理确认的完整切片、空间坐标、细胞归属、病人级重复。当前列出的数据集不能回答距离或邻接，不能用不同癌种的空间图代填。 |

所有文件地址、核验范围与数据层级在[数据集专页](datasets-and-gaps.md)。本文不发布个体数据或受控下载凭据。

## 数据实查：从患者到标本到文件

以下保留可直接复核的文件、分母、使用限制和待证问题，读多组学正文不必另开目录。核验文件的 SHA-256、下载范围及 HTTP 状态见[公开核验清单](dataset-verification.json)。

### 1. GSE240252：初诊儿童 BL 的单细胞转录组和 BCR

[系列页](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE240252) · [文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE240nnn/GSE240252/suppl/) · [条码注释](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE240nnn/GSE240252/suppl/GSE240252_barcodes.tsv.gz) · [Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/)

- **设计**：11 名儿童，12 份治疗前 EBV 阴性散发性 BL 标本；8 份胸／腹腔积液、4 份淋巴结肿块。治疗后分为 8 名应答、3 名非应答；入组并非连续的全人群筛查。
- **实读**：公开条码压缩文件 188,381 字节，解压表头为 `Barcode / Sample / Patient / Tumor`。按完整条码去重为 36,400 个；按 Tumor 标记分别为 21,649 和 14,751；按 Patient 为 11，按 Sample 为 15。**15 是该文件内的标签数，不覆盖“12 份生物标本”的定义。** 访问时应先核对文件级标签与标本，再汇总到患者。未公开展示个体逐行资料。
- **文件类型**：目录提供两类细胞各自的表达计数（压缩目录约 67M／32M），另有肿瘤细胞的 V(D)J 表。这是处理后矩阵，不能按 FASTQ 或空间坐标解释；不同文件不能仅按行号拼接。两份表达矩阵分别实际读取首 262,144 个压缩字节并解出完整列头：21,649 和 14,751 个条码各自与注释表对应类别的条码集合完全一致；这不是全量表达值重算。
- **如何复用**：保留原始条码后缀；用完整条码检查唯一性及键的交集，分别整理恶性与非恶性成分。用患者内伪 bulk 或患者级细胞比例做比较，按取材部位分层；验证时整名患者留出。不能在细胞随机切分后以“准确率”宣布验证新患者治疗反应的能力。

### 2. GSE4475：经典表达分类的混合疾病队列

[系列页](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE4475) · [矩阵目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE4nnn/GSE4475/matrix/) · [Hummel 等：用表达和基因组定义 BL](https://pubmed.ncbi.nlm.nih.gov/16760442/)

- **分母**：研究纳入 220 个成熟侵袭性 B 细胞淋巴瘤，有 8 个严格满足当时诊断的核心病例；并非对 220 个 BL 训练分类器。GEO 为 221 个阵列。
- **实读**：对 series matrix 取压缩前 65,001 字节的范围响应并解开前段，`ID_REF` 后有 221 个 GSM；文件中 Molecular.Diagnosis 为 44 个 mBL、48 个 intermediate、129 个 non-mBL。存在 Morphologic.diagnosis、MYC.Partner、Training.Test 等不同标签。仅验了文件头／部分数据，不宣称完整矩阵校验。
- **复用边界**：形态分组不等于表达分组；历史诊断不能全部重新命名为当代实体。不要用“分子诊断”做特征，再用同列作标签；不要把随访与经治差异误解成某个基因造成疗效差异。

### 3. GSE4732：历史 BL／DLBCL 分类的另一平台

[系列页](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE4732) · [矩阵文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE4nnn/GSE4732/matrix/GSE4732_series_matrix.txt.gz) · [Dave 等：BL 的分子诊断](https://pubmed.ncbi.nlm.nih.gov/16760443/)

- 实际下载并完整解压当前 **GPL3706** series matrix：1,874,789 压缩字节、2,745 个探针行、303 个阵列列。原文 303 份侵袭性淋巴瘤活检，包含其他类型；不能写成 303 例 BL。表达分类器识别出原研究全部 25 例经病理确认的经典 BL，不代表在任何新平台上灵敏度为 100%。
- 最终病理、提交诊断、最终芯片分类不是一回事。GEO 的样本注释行在不同列可能出现不同字段；解析时按每个样本字段的语义，不以第几行固定赋值。跨 GSE4475 / GSE4732 要统一探针到基因的映射、明确一对多探针的处置；先保留各数据集独立验证，而非简单合并后随机划分。

### 4. GSE26673：地方性、免疫缺陷相关及散发病例的表达

[系列页](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE26673) · [公开矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE26nnn/GSE26673/matrix/GSE26673_series_matrix.txt.gz) · [Piccaluga 等：不同背景 BL 的表达比较](https://pubmed.ncbi.nlm.nih.gov/21245480/)

完整 gzip 实读 4,436,047 压缩字节；表头 16 个 GSM，54,675 个探针行，样本来源均为淋巴结活检。实际文件为 13 个地方性、2 个免疫缺陷相关及 1 个散发 BL；年龄字段为 13 个儿童、3 个成人。研究论文比较的材料比这个公开系列更广。不要把 1 个散发样本视作人群对照或用 2 个 HIV 相关样本建立通用分类器；地区与年龄在这个系列高度重合，不能从组间差异拆出独立的年龄、EBV 或地区效应。

### 5. CGCI-BLGSP：基因组遗传分组（发表清单≠整个项目）

[NCI GDC：Thomas 发表数据入口](https://gdc.cancer.gov/about-data/publications/CGCI-BLGSP-2022-1) [Thomas 等：儿童与成人 BL 遗传分组](https://pubmed.ncbi.nlm.nih.gov/36201743/)。Blood 正式摘要为 230 个 BL、295 个 DLBCL 肿瘤；GDC 发表介绍写 230 与 252，不可把两个 DLBCL 数相加，或假定门户子集就是论文全部比较材料。应按补表、采样来源、文件与数据版本建立队列流程图。适合探索结构变异、EBV 状态及遗传聚类；门户分开放和受控类别，受控原始数据需按 GDC 授权流程申请，本次只核对公开页面。它与既往儿童 BL 测序研究可能有来源重叠，独立验证前需逐队列核查。

### 6. EGAD50000002411：单细胞 DNA 谱系，而不是表达矩阵

[研究目录 EGAS50000001681](https://ega-archive.org/studies/EGAS50000001681) · [EGA：EGAD50000002411（EGAS50000001681）](https://ega-archive.org/datasets/EGAD50000002411) [Steemers 等：BL 单细胞全基因组与趋同进化](https://doi.org/10.1038/s41467-026-74121-w)。元数据列出 332 个单细胞 WGS、7+14 个 bulk 肿瘤标本及匹配对照；分析纳入 250 个通过质控的单细胞基因组，不能当成 250 名患者。受控 BAM/CRAM 必须由 EGA 数据访问委员会批准；本次没有申请或下载。若想查看不涉个体的汇总图与源数据，先看正式论文的补充资料，不能把 EGA 的网页可见理解成序列可匿名下载。

## 当前研究空白：可用什么证据检验，而非笼统说“样本不够”

| 尚未回答的问题 | 现有证据的具体局限 | 更有判别力的下一项证据 |
|---|---|---|
| TPM2 能否在现有 BL-IPI 之外指导哪一种治疗？ | 单细胞发现只有 3 位非应答患儿；后续组织验证提示关联，并非随机比较治疗受益。[Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) [Olszewski 等：BL-IPI 开发和外部验证](https://pubmed.ncbi.nlm.nih.gov/33502927/) | 锁定染色标准、阈值与临床模型；多中心按年龄、EBV、组织部位分层，独立评估校准和治疗交互。 |
| 单细胞亚克隆与复发是否同一脉？ | 初诊单细胞基因组树反映遗传亲缘，不是亲眼追踪复发；单细胞 RNA 状态又可能可逆。[Steemers 等：BL 单细胞全基因组与趋同进化](https://doi.org/10.1038/s41467-026-74121-w) [Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) | 来自同一人的初诊、残留及复发标本，配对 DNA、转录和治疗信息；与独立人群复现。 |
| 空间微环境会不会参与局部耐药？ | 积液无原组织邻接关系，bulk 未保留坐标；不同器官取样只提供粗粒度位置。[Corinaldesi 等：儿童 BL 单细胞与治疗抵抗](https://pubmed.ncbi.nlm.nih.gov/39424708/) [Steemers 等：BL 单细胞全基因组与趋同进化](https://doi.org/10.1038/s41467-026-74121-w) | 有切片坐标、形态、病理确认与治疗结局的独立 BL 队列；以患者而非空间点为检验单位。 |
| 血液诊断可否转向中国散发型 BL 或无症状人群？ | 东非有症状就诊者的外部验证不等于低患病率人群；错分需按当地病理谱复核。[东非疑似淋巴瘤：血液标志物与组织标准的诊断准确性比较](https://pubmed.ncbi.nlm.nih.gov/41857199/) [中华医学会血液学分会、CSCO：伯基特淋巴瘤诊断与治疗中国专家共识](https://cs.medjournals.cn/article/en/doi/full/10.3760/cma.j.cn121090-20260410-00186) | 外部前瞻队列、预先固定阈值与参照标准，记录不可判定比例、周转时间、费用及漏诊后的行动。 |
| 基线 CNS 阳性者哪种免疫化疗获益最大？ | 直接比较骨架的关键 RCT 排除基线 CNS 受累，美国观察队列又存在治疗分配偏倚。[Chamuleau 等：HOVON/SAKK 两种成人免疫化疗的比较](https://pubmed.ncbi.nlm.nih.gov/37922925/) [Zayac 等：成人 BL 的中枢受累](https://pubmed.ncbi.nlm.nih.gov/33538152/) | 区分脑实质／脑膜、记录系统和鞘内治疗交付，纳入“过早恶化未能治疗”的患者，报告 CNS 控制与治疗相关死亡。 |
