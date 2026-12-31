# 高血压｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-31。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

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

**补核｜非奈利酮与集合管主细胞（2026-12-19）。** [Abedini 等 JCI](https://www.jci.org/articles/view/157165) 在单肾切除 DOCA–盐大鼠实验中观察到，6 周非奈利酮组的集合管主细胞 Atp1a1 RNA 低于 DOCA + 载体组。这里写的是作者报告的方向，不是 RNA 定量重分析、同一动物连续测量或临床降压效果。药物直接拮抗的是 MR 蛋白（大鼠基因 Nr3c2、人基因 NR3C2），不是 ATPase；[正式标签药理](https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=fc726765-5d5a-4d6e-b037-b847bda9fb7c&type=display)与动物 RNA 读数分开。

数据从 [RNA GSE183839](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183839) 入手：22 条肾样本 GSM，1.7 MB 元数据与约 2.1 GB 计数 RDS。GEO 早期设计文字描述 11 条文库子集，应先核实际的给药组、时间及动物键，不推断每组动物数。[ATAC GSE183840](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183840) 与 [bulk RNA GSE183841](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183841) 是独立登记模态，不把 profile 或相加的文库当动物。未下载矩阵或试算效应；[补表 7](https://www.jci.org/articles/view/157165/sd/8) 的二进制内容未核。
