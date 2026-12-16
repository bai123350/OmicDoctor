# 高血压｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取数据 | 怎么用及边界 |
| --- | --- | --- |
| [PRJNA1279170](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1279170) · [Science](https://pubmed.ncbi.nlm.nih.gov/42594205/) | Ang II 小鼠、Dahl 盐敏感大鼠、SHR，六组织；登记 658,013 RNA 与 170,819 ATAC 谱，123 个 SRA 实验、96 个 BioSample、约 1.20 TB 序列索引 | 建动物–组织–时间–文库表，不把实验或核当动物，不混小鼠与大鼠；部分 PBMC 为[整细胞 RNA](https://www.ncbi.nlm.nih.gov/sra/SRX32467101%5Baccn%5D)。处理矩阵/空间坐标未核实 |
| [GSE210898](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210898) | 3 位高血压肾病患者人肾 scRNA；118.3 MB 的公开计数压缩包，不是 FASTQ，未实测整包；对照来自外部数据 | 核候选的肾细胞来源；不同批数据不可将差异全归因高血压 |
| [Keaton GWAS](https://www.nature.com/articles/s41588-024-01714-w) | 1,028,980 名欧洲祖源参与者；[收缩压](https://www.ebi.ac.uk/gwas/studies/GCST90310294)、[舒张压](https://www.ebi.ac.uk/gwas/studies/GCST90310295)、[脉压](https://www.ebi.ac.uk/gwas/studies/GCST90310296)汇总统计，不含个体原始值 | 可做祖源匹配 LD 的共定位/富集，不直接证明中国人群预测或组织表达 |
| [SPRINT BioLINCC](https://biolincc.nhlbi.nih.gov/studies/sprint/) | 9,361 名高心血管风险无糖尿病或卒中史成人随机；需申请临床与 MRI、MIND 等子研究数据 | 诊疗结局不等同组织机制，各子研究分母另列 |

## 当前研究空白与可检验问题

1. **人高血压本身与继发肾损伤难分。** 对三模型共有信号先核动物层重复，再在人肾按同期肾功能、药物和病因分层，用非高血压肾病及非晚期高血压作对照；三份病肾不够建立特异性。[人肾登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210898)
2. **状态是原因、损伤还是药物反应？** 模型时间点与人体动态血压、药物及肾功能纵向记录分别检验先后。有条件用同组织空间 RNA/蛋白验证，不把位置重叠当通讯；SPRINT 无跨器官人体单细胞，不能搭配解释成直接中介证据。[Science](https://pubmed.ncbi.nlm.nih.gov/42594205/) · [SPRINT](https://biolincc.nhlbi.nih.gov/studies/sprint/)
