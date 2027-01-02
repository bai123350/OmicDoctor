# 阿尔茨海默病｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](../../index.html) · [多组学专章](omics-research.md)

> 核对日期：2027-01-02。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取与适合问题 | 先排除的误读 |
| --- | --- | --- |
| [ADNI / LONI IDA](https://adni.loni.usc.edu/data-samples/adni-data/) | 申请及同意数据使用协议获批后取 MRI、PET、认知量表、体液及部分遗传数据；适合 Tau PET 与纵向认知/海马变化 | 扫描不是患者，按 RID 和访视时间配对。参与者不是普通社区样本，扫描仪及示踪剂要分层 |
| [ROSMAP / AMP-AD](https://www.synapse.org/Synapse:syn3219045) | 纵向认知与死后病理，脑表达、染色质、遗传或蛋白；按文件核公开层或[申请受控层](https://www.synapse.org/Synapse:syn2580853/discussion/threadId=5570) | 先核供体、脑区和实际模态交集；同一供体在不同论文不能算外部复现 |
| [SEA-AD](https://portal.brain-map.org/atlases-and-data/rnaseq/human-mtg-10x_sea-ad) · [原文](https://www.nature.com/articles/s41593-024-01774-5) | 颞中回 84 名死后供体（33 男、51 女），公开处理 snRNA，其他测量按[释放版本](https://sea-ad-single-cell-profiling.s3.amazonaws.com/MTG/RNAseq/Changelog.html)查 | MTG/DFC/MEC 有同一组 84 供体，其他区域有 43 人子集，不是独立样本；伪病程不等于纵向 |
| [GSE138852](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE138852) · [原文](https://www.nature.com/articles/s41593-019-0539-4) | 内嗅皮层 6 例 AD、6 对照，13,214 个质控核；用作不同脑区的候选复核，注册文件未逐件下载 | 小供体数与脑区差异不能用核数弥补 |
| [GSE220442](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE220442) | 人颞中回 Visium 6 份组织；公开列计数与图像包（451.4 MB）和元数据（487.4 kB）；未实测整包 | 用于定位皮层层次；点不是细胞或独立供体 |
| [GSE352519](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE352519) · [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13826996/) | P80 雌鼠 WT、WT-CXCL14、AD、AD-CXCL14 各3只海马 snRNA（12）；BV2 与原代小胶质分别处理/对照各3重复，共12 bulk 文库。GEO 24 GSM 为两类实验总和。实下载 GSM10167118 BV2 对照：55,414 唯一 ENSMUSG ID，2列无表头含零计数；194,961 B，SHA-256 d741e300be0673c0a5105c59bdbc5d0cce575cd44b9b975173af152c5233b99c。 [实测文件](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM10167nnn/GSM10167118/suppl/GSM10167118_Con-1.counts.txt.gz) | 分开两种实验，以动物、培养生物重复为单位；未重跑作者结果。不把转基因小鼠比对作人体药效。 |
| [ROSMAP 空间 syn53141470](https://www.synapse.org/Synapse:syn53141470) · [Ng 等原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13841537/) | 21 女性、78 DLPFC 切片、13 AD/8 NCI；作者声明原始及归一矩阵依 Synapse 访问条件，未实下载受控文件。 | 与同文 424 人 snRNA、1,049 人 bulk 均为 ROSMAP 的不同既有数据，未核供体交集；脑区域 spot 不是独立患者。 |
| [Zenodo 22967143](https://doi.org/10.5281/zenodo.22967143) | 公开 CC BY 4.0；实下载 iTF_Microglia_RNAseq_counts.txt 6,096,980 B，SHA-256 4fe8719b0da0aab0c19c5202d44a908ce4f504d0c5d2e04f52202ee560ca6e94；62,703 唯一带版本 ENSG 行×12 样本，另有 geneID/genename/length 3注释列。sampleInfo.csv 精确匹配12列，四条件均3重复。README 写 .csv，实际为 .txt（逗号分隔）。 | kallisto 估计计数有小数（243,658 个非整数），不可直接当 UMI 整数；同一 iPSC 细胞系的重复不等于12人，不是患者治疗组。未重跑作者统计。 |

**未来资源（非当前可下载）**：UKB-PRISM（计划／分阶段访问，2026-12-27 核对）：NULISA Neuro 将测量 221 种蛋白，约 8 万份血样而非 8 万人；7.5 万基线样本包括随机、后续 MRI、罕见变异及帕金森病／痴呆富集分层，另有约 5 千份同人约五年重复血样。约 3,400 例随访新发痴呆是该资源总量，非 AD 特异病例或有效腕部活动数据交集。影像多在血液采集后数年，不能当同步检测。当前只核实项目规划与 Data Discovery Award 早期访问途径，尚未核实普遍开放日期、具体测定蛋白清单或下载权限。可研究中年蛋白与随后影像、认知或 AD 发生的关联，但应先核实按参与者 ID 的模态交集、病例定义、采样时序及选择概率；与既有 UKB 项目存在同队列重叠，不当外部独立验证。 [队列设计](https://www.alzheimersresearchuk.org/wp-content/uploads/2026/12/UKB-PRISM-cohort-overview.pdf) · [访问公告](https://www.alzheimersresearchuk.org/grants/data-discovery-award/)

## 当前研究空白与可检验问题

1. **细胞变化与 Tau 的先后未解。** SEA-AD 的 SST 神经元变化来自不同死后个体排序；先用独立原位标记和同层病理核实，再与预先设定的纵向影像/体液轨迹对照，不把空间邻近当因果。[SEA-AD](https://www.nature.com/articles/s41593-024-01774-5)
2. **血检/影像的外部校准。** 用 ADNI 固定访视窗口、参照和纳排后，应到独立社区与专科队列按平台、共病、肾功能和前验风险评估阈值、预测值与校准。队列内分类不证明大众筛查或单项确诊。[专科指南](https://pubmed.ncbi.nlm.nih.gov/40729527/)
3. **病理特异性。** 在 ROSMAP 核血管共病、混合退行病理与脑区；同时设置非 AD 病理对照，按供体汇总。同一人多脑区能做配对，不是独立验证。[ROSMAP](https://www.synapse.org/Synapse:syn3219045)
4. **CXCL14 作用能否在人脑不同病理阶段复现？** 独立人供体中控制脑区、脑层、病理与斑块距离，分开阳性比例与阳性细胞内部表达；供体为独立单位，spot/细胞为嵌套。Lau GSE157827 与 Chen GSE220442 不当新队列。GSE352519 用鼠层 pseudobulk 验证基因型×转基因交互，培养按来源分组；人源模型验证 CXCR4 依赖与 CXCL12 关系，尚未证明人体安全、药效和临床效用。 [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13826996/)
5. **OIP5-AS1 的脑区上调与微胶质炎症之间是否存在细胞特异性作用？** 先在独立男女死后供体的相同 DLPFC 区域比较表达和病理、再用定位原位 RNA 与细胞标记校验；Zenodo 12列须按三个生物重复阻断并区分转染对照/未转染，两个 ASO 分别验方向，不能增加供体数；多 iPSC 系与神经元、星形胶质共培养验证。Aβ 吞噬阴性及短时扰动不能推出治疗益处。 [原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13841537/)

## 高龄血浆参考曲线：哪些数字能直接复核？

[Cooper 等原文图 1、表 1](https://alz-journals.onlinelibrary.wiley.com/doi/full/10.1002/alz.72044) 给出 480 位经筛选的加拿大高龄参与者的四项血浆标志物分布，以及基于 CHMS 实测 2,500 人建立的年龄百分位。表中可直接重算：Aβ42/40 高于第 95 百分位为 (40＋48＋20)/480；p-tau181 低于第 3 百分位为 (65＋59)/480。公开表格是各标志物的汇总，不是每人的四项联合记录，不能据此还原个体数据或做联合预测模型。[CHMS 官方获取说明](https://www.statcan.gc.ca/en/statistical-programs/document/5071_D5_V2) 列明通过研究数据中心访问微观数据；未取得本研究的个体级标志物文件，也不假定能在 CHMS 平台领取另一独立队列的样本。

**研究缺口：** CHMS 参考样本年龄止于 79 岁；80–105 岁曲线为外推，不能替代实测一般高龄人的校准。优先在含常见共病的独立高龄人群复测，核查冻存、平台与入组差异，并与同一个人的病理参照和随访分开评估。这里是人群分布研究，不是无症状筛查适应证或个体诊断标准。[标志物专章](biomarker-research.md) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/43133761/)（本条核验 2027-01-02）
