# 高血压｜多组学与数据复用

**[可用数据集与研究空白](datasets-and-gaps.md)**

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md)

> 证据草稿 · 更新日期 2026-12-31。成人非妊娠高血压，优先中国基层路径。本文不替代医生诊断、个体化治疗或急诊评估。

## 01｜GWAS 找到什么，又没有找到什么？

Evangelou 等 2018 对逾百万主要欧洲血统参与者整合收缩压、舒张压和脉压，报告 535 个新位点；2024 年另一逾百万人研究报告 113 个新位点并改进血压多基因评分。两篇可以用于追溯发现沿革，不能假定参与者完全独立；位点不等于致病基因，发现祖源和临床验证人群也不可混为一谈。将 PRS 用于另一人群前需独立校准，不能拿研究评分替代袖带读数或诊室确认。[2018 原始研究](https://pubmed.ncbi.nlm.nih.gov/30224653/) · [2024 原始研究](https://pubmed.ncbi.nlm.nih.gov/38689001/)

## 02｜从遗传位点接到人肾，是同一信号还是共享邻域？

人肾遗传推断研究使用多达 700 份人肾样本，将肾组织 RNA/蛋白等分子表型与血压遗传信号连接，并尝试利用三维染色质和肾脏表观信息优先排序。TWAS/PWAS 的模型预测表达不是逐个人测量所得；共定位提示共享统计信号，不证明增加/减少某蛋白能治疗疾病。另一个研究使用 659 份显微分离的人肾样本，以细胞比例与基因型的交互做细胞型 eQTL；这种定位与分选细胞直接验证不同，也不把样本数默认为供体人数。[2024 肾脏跨组学](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950894/) · [人肾细胞型调控原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9338440/)

## 03｜Qiu 等 Science 2026：三种模型，不能当作三组人

模型是血管紧张素 II 处理小鼠、盐敏感大鼠和自发性高血压大鼠。数据仓报告 658,013 个 snRNA-seq 核与 170,819 个 snATAC-seq 核；这是组学观测量，不是动物或独立个体人数，也不把两者总加后称为配对细胞数。读图先看模型、器官、供体和对照，再看细胞比例变化与同一细胞类型内转录变化。多模型方向一致是线索更稳定，仍要区分物种、造模原因以及压力暴露与靶器官损伤；没有人的前瞻性验证，不能称为人的诊断标志物。原文、公开数据和中文原图导读分开记录。[Science](https://doi.org/10.1126/science.aea6187) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42594205/) · [NCBI PRJNA1279170](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1279170) · [作者处理后对象](https://zenodo.org/records/20059464) · [PaperExp 相关解读](https://www.omic.asia/#/paper/cross-organ-hypertension-single-cell-2026)

## 人升主动脉：巨噬细胞的 SPP1 偏高，是否等于纤维化程序整体增强？

[Zhu 等，2026 年 11 月 25 日在线发表](https://pmc.ncbi.nlm.nih.gov/articles/PMC13809694/)研究的是 9 位逝世器官捐献者的升主动脉，不是按时间追踪的血管样本。高血压病史组 5 人，对照 4 人；质控保留 61,767 个细胞，分为 22 个簇、8 大细胞类型。回收的免疫细胞比例较高，不代表整段动脉免疫细胞的绝对数量增加；取材、解离、供体构成与长期用药史缺失都影响解释。

**先看模型推断，再看人是否一致。** 图 8 的 CellChat 在高血压组估计出 SPP1、LIFR、CHEMERIN 相关通讯，而对照网络未检出。不等于正常血管没有这些分子，也不等于高血压组已发生功能性信号传递。作者随后将同一人同一细胞类型的原始计数加总（pseudobulk），至少 20 个细胞才保留该供体–细胞型组合。对从原稿候选中事先选定的 10 项特征检查方向；不是对全基因组做确认性检验。

[补表 S5B、S5C](https://pmc-oa-opendata.s3.amazonaws.com/PMC13809694.1/JCMM-30-e71466-s001.pdf) 可以直接对读：巨噬细胞 **SPP1** 的供体平均表达在高血压组偏高（基因层面 log₂(CPM + 0.5) 组间差 1.363，探索性 P=0.3844）。每次剔除一人，九次方向均不变，但不是九次独立验证，更不代表组间差异显著。相反，**DCN、COL1A1、COL1A2** 构成的巨噬细胞基质评分较低（标准化评分差 −1.235，探索性 P=0.04157）。前者是单基因表达差，后者是评分差，不能直接比较大小；单个 SPP1 升高不等于整体基质程序开启。

SPP1 编码骨桥蛋白 OPN。另一个实验在血管紧张素 II 小鼠与假手术对照中进行，每组 6 只，按动物汇总多个视野；图 S18 的巨噬细胞相关 OPN 染色增加。这支持模型中蛋白定位的变化，不证明人类巨噬细胞驱动高血压，也不能据此选择降压药。

## 04｜复用及证据缺口

分析建议先核对对象的动物 ID、样本重复、物种/组织和测量层；以动物而非核作统计单位，比较同组织、同模型、同细胞型，对小样本比例和稀有群保留不确定性。若再连人群 GWAS，先核对同源基因映射和祖源，分清共定位、纠正多重比较、功能干预与临床外部验证。首版未下载重跑矩阵，未把动物单核和人肾 bulk 样本合并，尚未系统核查人类纵向空间组学或药物前后配对队列；无证据的格子暂不补写。

## 可用数据集与访问状态

| 队列 | 可获取数据 | 怎么用及边界 |
| --- | --- | --- |
| [PRJNA1279170](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1279170) · [Science](https://pubmed.ncbi.nlm.nih.gov/42594205/) | Ang II 小鼠、Dahl 盐敏感大鼠、SHR，六组织；登记 658,013 RNA 与 170,819 ATAC 谱，123 个 SRA 实验、96 个 BioSample、约 1.20 TB 序列索引 | 建动物–组织–时间–文库表，不把实验或核当动物，不混小鼠与大鼠；部分 PBMC 为[整细胞 RNA](https://www.ncbi.nlm.nih.gov/sra/SRX32467101%5Baccn%5D)。处理矩阵/空间坐标未核实 |
| [GSE210898](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210898) | 3 位高血压肾病患者人肾 scRNA；118.3 MB 的公开计数压缩包，不是 FASTQ，未实测整包；对照来自外部数据 | 核候选的肾细胞来源；不同批数据不可将差异全归因高血压 |
| [Keaton GWAS](https://www.nature.com/articles/s41588-024-01714-w) | 1,028,980 名欧洲祖源参与者；[收缩压](https://www.ebi.ac.uk/gwas/studies/GCST90310294)、[舒张压](https://www.ebi.ac.uk/gwas/studies/GCST90310295)、[脉压](https://www.ebi.ac.uk/gwas/studies/GCST90310296)汇总统计，不含个体原始值 | 可做祖源匹配 LD 的共定位/富集，不直接证明中国人群预测或组织表达 |
| [人升主动脉，Zhu 等](https://pmc.ncbi.nlm.nih.gov/articles/PMC13809694/) · [补表 S2–S5](https://pmc-oa-opendata.s3.amazonaws.com/PMC13809694.1/JCMM-30-e71466-s001.pdf) | 9 位逝世器官捐献者，各取 1 份升主动脉；按既往病史分高血压 5 人、正常血压 4 人。10× scRNA-seq 质控后分别 30,529、31,238 个细胞。公开补表含各供体各细胞型计数和组间统计；逐细胞表达矩阵受隐私/伦理限制，论文要求向通讯作者申请 | 可用补表复核分母和方向，不能据此重跑全基因差异或 CellChat；详细长期用药不全，亦非给药前后配对 |
| [SPRINT BioLINCC](https://biolincc.nhlbi.nih.gov/studies/sprint/) | 9,361 名高心血管风险无糖尿病或卒中史成人随机；需申请临床与 MRI、MIND 等子研究数据 | 诊疗结局不等同组织机制，各子研究分母另列 |

**人体药物暴露后的血浆代谢组（2026-12-21）。** [GENRES 原文](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0187729) 采用药物与安慰剂交替的交叉设计，血浆子集为 44 名芬兰男性。氨氯地平 38、氯沙坦 42 个药物期样本不能相加为 80 人。[公开 S1 补表](https://journals.plos.org/plosone/article/file?id=10.1371%2Fjournal.pone.0187729.s001&type=supplementary) 是 617 项代谢物的汇总，不含单人轨迹。第 275 行 C16 棕榈酰肉碱的归一化相对信号，分别相对安慰剂低 6.52% 和 7.04%，名义 P=0.02907 和 0.0001633，均未达到论文筛选阈值约 2×10⁻⁵。不是两药直接对照、绝对浓度、基因表达或人器官机制；需更大、不同性别及独立人群的配对采样和标靶定量确认。[原图 1](https://doi.org/10.1371/journal.pone.0187729.g001)。

## 当前研究空白与可检验问题

1. **人高血压本身与继发肾损伤难分。** 对三模型共有信号先核动物层重复，再在人肾按同期肾功能、药物和病因分层，用非高血压肾病及非晚期高血压作对照；三份病肾不够建立特异性。[人肾登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210898)
2. **状态是原因、损伤还是药物反应？** 模型时间点与人体动态血压、药物及肾功能纵向记录分别检验先后。有条件用同组织空间 RNA/蛋白验证，不把位置重叠当通讯；SPRINT 无跨器官人体单细胞，不能搭配解释成直接中介证据。[Science](https://pubmed.ncbi.nlm.nih.gov/42594205/) · [SPRINT](https://biolincc.nhlbi.nih.gov/studies/sprint/)
3. **巨噬细胞中的 SPP1 偏高，能否在另一批人的血管里重现？** 在独立升主动脉队列记录病程、用药、年龄及取材区室，按供体而非细胞数比较巨噬细胞 SPP1；用组织内蛋白或原位 RNA 验证信号位置，再区分细胞数增多与每细胞表达升高。即使方向一致，也不能由此断言分泌蛋白已结合受体或阻断它可以降压。[原文 Fig. 8、S16–S18](https://pmc.ncbi.nlm.nih.gov/articles/PMC13809694/)

## 给药证据补充｜大鼠肾皮质 RAS 回路

[Harrap 等，Cardiovascular Research 2024，PMID 38501595](https://pubmed.ncbi.nlm.nih.gov/38501595/) 在自发性高血压大鼠 10–14 周龄给予氯沙坦，并在 14 周龄与 20 周龄分别与同龄 SHR 载体组比较。肾皮质 bulk RNA-seq 报告 Ren 在给药中约为对照 6 倍（P < 0.0001）；停药 6 周后则低约 23%（P = 0.03）。肼屈嗪组用于帮助区分单纯降压作用；培哚普利另属 ACE 抑制比较。20 周龄另有甲基化和免疫染色结果，所见共现不证实因果中介。

**研究空白：**这是按年龄取材的组间比较，不是同一只动物反复取肾，不是给药后的单细胞数据。要定位 Ren 来源、区分近球小体颗粒细胞的状态与细胞组成，并判断候选上游甲基化变化，需在合规模型中做分组、同龄对照与细胞层测量，并与匹配人群证据独立核对。不把动物停药观察当作人的停药建议。与上方 Qiu 图谱是两项独立研究，不拼成同一序列。

## 两种降压药的转录响应不同｜心脏内皮

[Nelson 等，Fig. 6C](https://journals.physiology.org/doi/full/10.1152/physiolgenomics.00111.2017)：成年雄性 BPH/2J 小鼠治疗 14 日，分离心脏内皮细胞做靶向 qPCR（载体 4、氯沙坦 3、氨氯地平 4）。相比载体，两药均使 Gdf15 增加；氯沙坦下调 Tbxa2r，氨氯地平组 Lepr 下调；Klf15 方向较低但 P=0.0771，不作显著下调解释，其方向更远离 BPN/3J 正常血压参考。两药在该时间点血压差异未检出，未经等效性设计，不等于疗效相同。仅为小样本、10 个选定转录本，不能把 RNA 当作药物结合、蛋白或纤维化逆转。

同文 [GSE104530](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE104530) 的 9 个 bulk RNA-seq 文库为成年 BPH、幼年 BPH、成年 BPN × 3，仅适合背景比较；尽管数据集摘要提及氨氯地平，样本表没有给药组，不能在该矩阵上直接计算药效。与前一节的 SHR 肾皮质研究不是相同模型、组织或随访。

**补核｜非奈利酮与集合管主细胞（2026-12-19）。** [Abedini 等 JCI](https://www.jci.org/articles/view/157165) 在单肾切除 DOCA–盐大鼠实验中观察到，6 周非奈利酮组的集合管主细胞 Atp1a1 RNA 低于 DOCA + 载体组。这里写的是作者报告的方向，不是 RNA 定量重分析、同一动物连续测量或临床降压效果。药物直接拮抗的是 MR 蛋白（大鼠基因 Nr3c2、人基因 NR3C2），不是 ATPase；[正式标签药理](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=fc726765-5d5a-4d6e-b037-b847bda9fb7c&type=display)与动物 RNA 读数分开。

数据从 [RNA GSE183839](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183839) 入手：22 条肾样本 GSM，1.7 MB 元数据与约 2.1 GB 计数 RDS。GEO 早期设计文字描述 11 条文库子集，应先核实际的给药组、时间及动物键，不推断每组动物数。[ATAC GSE183840](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183840) 与 [bulk RNA GSE183841](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183841) 是独立登记模态，不把 profile 或相加的文库当动物。未下载矩阵或试算效应；[补表 7](https://www.jci.org/articles/view/157165/sd/8) 的二进制内容未核。
