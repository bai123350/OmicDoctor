# 胃腺癌｜从分子分型到组织空间和癌前组学

[专题入口](README.md) · [疾病指南](complete-guide.md) · [标志物](biomarker-research.md) · [论文横向时间线](paper-discovery-timeline.md)

**核对日期：2026-12-07。** 研究图谱回答“有哪些状态、在哪里、是否可复现”；临床检测回答“这份标本是否满足已验证用途”。候选细胞、分子或空间关联不是治疗资格。

## 01｜先找对分母：患者、标本、切片与 spot

| 数据层 | 实际测量与能问的问题 | 最容易误读 |
| --- | --- | --- |
| 肿瘤 bulk 基因组、RNA、甲基化 | 标本级突变、拷贝数与整体转录/甲基化的组合 | bulk 高表达可能是更多该类细胞，而非每个肿瘤细胞表达更高；不能直接定位细胞。 |
| 单细胞 RNA | 解离后的细胞状态，能比较上皮、免疫与成纤维细胞等 | 解离改变组成与空间；数十万细胞仅来自有限患者，不能把细胞当独立患者。 |
| Visium 与空间蛋白 | Spot 内多细胞混合转录；多重 IHC 可根据配准标记更直接定位蛋白阳性细胞 | 去卷积是含不确定性的估计；混合 spot 的两种信号共现不等于两种分子在同一细胞。 |
| 成像质谱及脂质组 | 不同组织区的离子信号；若与 H&E 或空间 RNA 配准，可找区域代谢差异 | 离子峰可能有异构体、加合物及离子抑制；丰度热图不能自动等同绝对浓度、代谢通量或递送方向。 |

这些区别贯穿 [TCGA](https://pubmed.ncbi.nlm.nih.gov/25079317/)、[Kumar 单细胞](https://pmc.ncbi.nlm.nih.gov/articles/PMC9394383/)、[Gao 空间图谱](https://www.nature.com/articles/s41467-026-68612-z) 与 [Sun 空间代谢](https://pmc.ncbi.nlm.nih.gov/articles/PMC10172194/)。

## 02｜2014–2015：TCGA 与 ACRG 是两套分类，不是一套标签的翻译

TCGA 对 295 份原发胃腺癌的基因组、转录与表观等资料作整合，将其分为 EBV、MSI、基因组稳定（GS）、染色体不稳定（CIN）。EBV 类见特定高甲基化与拷贝数特征；MSI 类以高突变为特点；GS 富集弥漫型和若干 RHOA 相关改变；CIN 可有非整倍体与受体酪氨酸激酶局灶扩增。富集不等于一一对应：弥漫型≠所有 GS，CIN≠所有 HER2 阳性，新个案不能仅凭图上的一个基因分 subtype。[TCGA Nature 原文](https://doi.org/10.1038/nature13480) · [GDC STAD 项目](https://portal.gdc.cancer.gov/projects/TCGA-STAD)

ACRG 以 300 个胃癌队列组织分子亚类（MSI、MSS/EMT、MSS/TP53 活性不同的两类），并观察分组与复发结局差异。论文中的 MSS/EMT 复发频率较高，但预后关联不等于用某药获益；这四类与 TCGA 不可逐标签互换。若建跨库模型，先记录入组来源、原发部位、样本类型、测序平台和标签计算办法。[ACRG 原文](https://pubmed.ncbi.nlm.nih.gov/25894828/) · [GSE62254](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE62254)

## 03｜单细胞测到状态，组织配准才能回到位置

Kumar 等发表了 **31 名患者、48 份标本、超过 20 万细胞**的胃腺癌图谱（2021 首次在线，2022 卷期）。比较病理亚型、阶段与细胞状态，并用组织证据帮助解释组成差异。GSE183904 标本数不等于独立患者数。一个患者多个区域要留同一患者键；验证同类成纤维细胞程序时，应在患者层做汇总而不是多算技术重复。Wu 2026 的整合大量复用了这份资源（细胞 74.58%，样本 64.29%），不能将整合结果和 Kumar 的结果算作完全独立证据。[Kumar Figure 1 与数据声明](https://pmc.ncbi.nlm.nih.gov/articles/PMC9394383/) · [GSE183904](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183904) · [Wu 方法与结果](https://onlinelibrary.wiley.com/doi/10.1155/humu/2370955)

Lee 等在 **9 份原发癌样本**做 Visium，并用实验评估 CCL2⁺ 成纤维细胞与 STAT3 激活巨噬细胞相关的免疫抑制；这是不同于免疫治疗选人试验的功能证据。Wu 图 2 从同系列复用 4 张切片并用 RCTD 估计 CAF 空间丰度；图 5A–C 的 PRJEB23709 与 5D–F 的 GSE91061 原始人群都是**黑色素瘤免疫治疗**。因此胃癌来源评分在两批黑色素瘤中的反应关联，不能写作“已在胃癌免疫治疗队列外部验证”。CTHRC1⁺ 和 POSTN⁺ 两类 CAF 均可表达 MMP11，不宜只借一条基因命名临床亚型。[Lee Gut](https://doi.org/10.1136/gutjnl-2024-332901) · [GSE251950](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE251950) · [Wu 图 5 队列逐一追踪](caf-omics-cohort-audit.md)

## 04｜免疫聚集区：表达、接触及独立验证是三道证据

Gao 等的发现性单细胞部分为 **27 名未经治疗供者、470,609 个细胞**，样本来自肿瘤、邻近、淋巴结、外周血，不能把四类样本当四个人群重复。空间部分保留 **19 份肿瘤的 33 张切片、61,035 个 Visium spot**。先以单细胞参照和病理注释回到空间区域，在富含淋巴细胞区域提出 CD70⁺LAMP3⁺ 与特定 CD8⁺ 状态的近邻关联。

- **图 4f：** 多重 IHC 画出近邻实例；主队列的观察和另一个队列的观察要标明来源，不以同一个病例的多张图冒充多例复现。[论文图 4](https://www.nature.com/articles/s41467-026-68612-z/figures/4)
- **图 4h：** 距离分析选主队列 10 份标本的 19 个聚集区，将选定的 PD1⁺CD27⁺CD8⁺ 表型与 DAPI 参考相对于 CD70⁺LAMP3⁺ 细胞比较。统计单位和比较对象具体；区域数不等于 19 名患者。近邻本身不能证明功能信号或临床可用于选药。不同免疫染色指标的发现/验证比例不能混为一次同分母复现。[全文图 4、补充数据 8/10](https://pmc.ncbi.nlm.nih.gov/articles/PMC12948980/)
- **复现入口：** 正式 HTML 与 GEO 相符的是 [Visium GSE270678](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270678)、[bulk GSE270679](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270679)、[scRNA GSE270680](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270680)。有版本的 PDF 写 GSE267078，NCBI 登记显示它属于不相干的 RNA 加工研究，不用它下载胃癌。“验证一张图”可先看 [D12T2/GSM8349874](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8349874) 的 filtered count H5，再核对坐标、scalefactors、H&E 与条码；从 mIF 重做距离需要分割细胞坐标，不是拿 Visium 坐标代替。[作者代码固定归档](https://zenodo.org/records/12622632) · [处理对象](https://data.mendeley.com/datasets/559mchb37p/1)。这里只核到来源与方法，没有下载受限数据或重跑模型。

## 05｜癌前状态：拟时序不是对同一个人的长期追踪

Sun（2026）以 **8 份内镜切除标本、4 个 Visium FFPE 捕获区域**，在胃炎、萎缩/肠化、早癌区域结合病理、空间 RNA 及 IHC/多重免疫荧光；IM-crypt 的 OLFM4⁺ 过渡状态处于腺体与增殖性化生隐窝之间。图 2 的混合 spot 区域特征和图 3 拟时序提示候选演化路径，不能当作单一细胞克隆的纵向测量，也没有定义临床筛查阈值。公开图源数据与 HRA008753 受控原始数据分开。[IM-crypt 原文、图 2–3 和数据声明](https://pmc.ncbi.nlm.nih.gov/articles/PMC13369935/)

2026 年 Cancer Cell 的另一项研究在中国两个中心的多阶段标本分析染色质开放性，**439 名供者、650 份标本**横跨正常、炎症、萎缩、肠化与胃癌；它报告癌前状态与酸性相关的免疫治疗反应研究线索。bulk 开放程度也受细胞组成影响，横断面的分期序列不是患者内演化轨迹；该专题依据出版网页能核到的研究设计，不主张 RNA/ATAC 来自同一细胞，也不将亚型当作伴随诊断。[Cancer Cell 出版社全文条目](https://www.sciencedirect.com/science/article/pii/S1535610826004010) · [PMID 42838052](https://pubmed.ncbi.nlm.nih.gov/42838052/)

## 06｜空间代谢和蛋白：配准看到共现，干预才检验功能

Sun（2023）把空间代谢、脂质质谱与 Visium 空间 RNA 结合，比较肿瘤、纤维基质、边界和淋巴相关区。论文图中的部分组间比较用同一患者编号 0602 的 6 个区域；整篇图注写的 7 份代谢/脂质组织样本不能套到所有面板。GLS 转录、谷氨酸离子信号与空间变化共同提供区域线索，不能将共现读作直接定量的细胞间通量。复核想聚焦边界时，先确认切片是否连续、是否同一组织类型、矩阵和影像如何配准，再对每位患者组内比较；如果要进一步验证转运或代谢通量，需要额外的不同证据路径。[原文图 1、图 4 与方法](https://pmc.ncbi.nlm.nih.gov/articles/PMC10172194/) · [DOI](https://doi.org/10.1038/s41467-023-38360-5)

蛋白组亦可回答癌前状态。2025 年研究比较临朐 166 与北京 99 件不同阶段的组织蛋白数据并引入 18 的单细胞转录组学分母，另用临朐随访与 UKB 蛋白数据做相关验证。组织与血浆并非同一个检验，作者报告的 15 项组织蛋白面板对进展的 OR 7.22（95% CI 1.31–39.72），估计区间很宽；不能拿它替代风险人群胃镜。复用以前先查各队列的受试者、组织和取样时间分母，不拿关联预测值当评估筛查净获益。[原始蛋白—单细胞研究](https://pubmed.ncbi.nlm.nih.gov/40923140/)

## 07｜把证据分开保存，下一篇才不会重复验证

同一个真实样本在论文、GEO、后续跨队列整合和同队列回访里常有多个名字。每次记录 DOI、项目号、患者/标本/切片/细胞键、处理矩阵与原始资料开放范围；留出独立中心，并将技术验证、患者预后关联、治疗反应预测和按标志物分配后临床获益四件事分别核对。若队列来自其他癌种，只标作外部探索；看补充的患者交叉表再说是否独立。[临床标志物专章](biomarker-research.md) · [CAF 队列核对](caf-omics-cohort-audit.md)

## 可用数据集与访问状态

核对：2026-12-19。以下文件大小取自登记，未下载矩阵或重跑。

| 数据入口 | 人群与标本 | 访问和上手检查 |
| --- | --- | --- |
| [GSE183904](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183904) | Kumar 等胃癌单细胞图谱，31 位患者、48 份标本 | `RAW.tar` 是压缩的处理后计数，不是 FASTQ；[GSM5573477](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5573477) 的 1.8 MB 压缩 CSV 可查行列和条码。记录称因隐私未提交原始测序；GSE275648 有数据复用。 |
| [GSE270678](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE270678) | Gao 空间图谱；[GSM8349874](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8349874) 仅为供体 12 的一张 II 期弥漫型肿瘤切片 | H5、坐标、缩放参数和组织图约 8.3 MB，可先核条码连接与 H&E 坐标；一个切片不能验证人群差异。 |
| [Wang 等，Cancer Cell](https://www.sciencedirect.com/science/article/pii/S1535610826004010) | 多阶段患者来源 ATAC/RNA 图谱 | 论文标注 HRA007722；档案权限与原始文件未实测，图谱规模不是伏诺拉生比较的分母。 |

## 当前研究空白与可检验问题

1. **固定 MMP11+mCAF 的分数后，能否在独立胃癌供体中区分 CAF 状态？** 以独立供体按病理亚型、组织区及处理方案分层，做供体层 pseudobulk。分别比较 CAF 相对比例、状态内表达及测序深度；Visium 近邻只提供定位线索，不能证明单细胞共表达或配体机制。
2. **PG 分型是否能预测新辅助治疗获益？** [作者说明](https://jflab.ac.cn/zh/site/web_show_876.shtml)中伏诺拉生用药史的 55.6% 比 14.3% 属事后比较，终点是主要病理缓解，而非病理完全缓解。[NCT05515796 的前瞻单臂报告](https://pubmed.ncbi.nlm.nih.gov/39495175/)和[复用该试验治疗组的回顾性分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC11518689/)不能作为伏诺拉生效果的独立复制；与 Wang 子组的逐人重叠未核实。应在独立中心冻结分型与终点，药物增量效果另需恰当的前瞻对照，不能由体外和动物证据替代。
