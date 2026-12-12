# 前列腺癌论文深读：PRG4⁺ 成纤维细胞的空间证据，和 PSMA 治疗的临床证据

[返回疾病指南](complete-guide.md) · [多组学专题](omics-research.md)

这篇深读补充前列腺癌指南的多组学与治疗两条路线。两条证据解决不同问题：一条从肿瘤基质发现候选机制，一条用随机临床试验评价放射配体治疗。不能从基质空间结果推定适合 PSMA 治疗。核对日期：2026-12-12。

[返回肿瘤专题总入口](../oncology/README.md)

![PRG4⁺ 空间证据和 PSMA 随机试验的两条证据线](images/prostate-prg4-psma-evidence.svg)

## 01｜空间观察从单细胞亚群开始，不是从临床试剂开始

Zhang 等在 2026 年 10 月 30 日在线发表的正式论文中，将 GSE141445 单细胞表达、空间转录与整块组织表达结合，用来拆分前列腺癌相关成纤维细胞（CAF）。PRG4⁺ 亚群表现出和囊泡运输相关的转录特征；MIF–CD74/CD44 是配体与受体表达推断的候选通信轴。转录程序不能当作对囊泡运动的直接测定，计算通信也没有验证蛋白分泌、受体活化或细胞接触。[期刊正式版与补图入口](https://tau.amegroups.org/article/view/162525/html) · [DOI](https://doi.org/10.21037/tau-2026-0822) · [GSE141445](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE141445)

## 02｜外部 Visium：统计信号与效应大小要分别报

正式论文在示例图之外，用外部 GSE278936 的 17 张未治疗切片、41,921 个保留 spot 检验空间关系。GEO 整个项目同时有其他疾病和治疗状态；这里的分母是作者选入空间验证的切片，不能写成 17 位独立患者。作者将 PRG4、VIT、CHRDL1、MIF、CD74 等基因留出 Tangram 映射并观察其原始 RNA 信号。不过，细胞类别权重仍是模型估计，不是直接数出的细胞。一枚 spot 可含多种细胞；留出基因也不能自动证明独立的人群验证。[论文空间结果与图 S10–S11](https://tau.amegroups.org/article/view/162525/html) · [GSE278936 样本目录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE278936) · [原始 Visium 研究](https://doi.org/10.1038/s41467-024-54364-1)

紧邻 PRG4⁺ 映射区域的髓系相对权重在 15/17 张切片里方向为升高；较局部的零模型下，切片间中位比值为 1.0191，跨切片 q=0.00112，逐切片校正后 6/17 达 q<0.05。比值接近 1，说明方向一致但效应幅度小。邻近的合并恶性上皮权重则在 16/17 张切片呈下降方向。两种结果并不证明 CAF 招募髓系细胞，也不证明 MIF 信号已经激活；而不同细胞的相对权重可能受组成约束和区域结构共同影响。复现时应保留各张切片的方向、对照定义与多重校正，不能仅报告显著性或将 spot 当作患者重复。[论文空间方法与结果](https://tau.amegroups.org/article/view/162525/html)

### 另一个证据层：两份标本的单细胞 RNA 对照

另有一层与上述空间切片不同的单细胞 RNA 对照。[GSE157703](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE157703) 包含两位前列腺癌患者的标本（GSM4773521、GSM4773522）。389 个原先广义标注为成纤维细胞的细胞中，外部第 0 群有 97 个，两份标本分别贡献 44 和 53 个。作者按供体平衡，排除 PRG4 本身后，在 270 个共有签名基因上计算 Spearman 相关：**第 0 群**与 PRG4⁺ 状态为 0.837，与次高 DKK1⁺ 状态为 0.722。这是跨基因的表达谱相似度，不是跨患者的临床预测性能；两人 RNA 对照也不能证实蛋白定位、囊泡运输或 MIF 功能。[原始补图 S6](https://cdn.amegroups.cn/star/documents/b3eb8173-8ffe-4613-986b-ed997c9191be/tau-2026-0822-Supplementary.pdf#page=6)

比较图谱时另查[scTME 数据来源](../oncology/shared-sctme-reference.md)，不要把发现系列的重复出现算成新样本。

## 03｜读正式版 Figure 7C、S15：内部生存分层不等于外部验证

Figure 7C 的 TCGA-PRAD 分层属于模型开发端；S15 中 GSE116918 只呈不显著趋势，GSE46602 未见一致分离。GSE116918 原始归档描述放疗后的生化失败、转移结局；GSE46602 原始归档强调生化复发。原队列有哪些终点，不等于 Zhang 的外部曲线一定用了这些终点；曲线实际使用的事件字段尚未核实。方法段列出 TCGA-PRAD 与两个外部队列，却写用四个队列的平均 C-index 选模。 [图 S15A](https://cdn.amegroups.cn/star/documents/b3eb8173-8ffe-4613-986b-ed997c9191be/tau-2026-0822-Supplementary.pdf#page=13) 的热图及图注只列出上述三个队列。S15B/C 虽将纵轴标为 Overall survival，标签本身不能核实事件字段；S15B 时间轴标作年却达到约 1250，实际单位暂不推断。第四个队列及各队列在选模中的角色尚未核实。在弄清哪些队列参与选模、固定系数后在哪些人测试之前，不把这两个队列称作完全独立的验证。如果要称为外部总生存（OS）验证，还需核对每例的事件含义、随访起点、删失与平台；不能把生化复发、转移和死亡混成同一结局。本次未下载个体级数据或重跑风险评分。[正式论文模型方法与 Figure 7/S15](https://tau.amegroups.org/article/view/162525/html) · [GSE116918](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116918) · [GSE46602](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE46602)

## 04｜平行的临床节点：PSMAddition 验证的是治疗策略，而非 CAF 候选机制

PSMAddition 将 1,144 名符合条件的 PSMA 阳性转移性、雄激素通路调节初治或敏感前列腺癌患者随机分为两组。试验比较在雄激素剥夺及雄激素受体通路抑制剂（ARPI）背景下加或不加 ^177Lu-PSMA-617。预设中期分析中，影像学无进展生存的风险比为 0.72（95% CI 0.58–0.90），即该分析中影像进展或死亡的相对瞬时风险较低；不能解读为每人延长 28% 的寿命。美国 FDA 于 2026 年 7 月 31 日批准了该特定联合场景，审评时总生存数据未成熟。随机试验发表与美国批准属于同一证据链，不是独立复现，也不等于中国批准或可及性。[随机试验原文](https://pubmed.ncbi.nlm.nih.gov/42561994/) · [美国 FDA 决定](https://www.fda.gov/drugs/cancer-approvals/fda-approves-lutetium-lu-177-vipivotide-tetraxetan-androgen-receptor-pathway-inhibitor-therapy)
