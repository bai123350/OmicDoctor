# 高血压｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2027-01-02。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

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

## GSE183839｜大鼠肾：先分清核、文库与动物，再看药物效应

[Abedini 等原文](https://www.jci.org/articles/view/157165)与[RNA 登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183839)对应的是雄性 Sprague–Dawley 大鼠肾，不是患者队列。这里实读了[处理后逐核元数据（gzip）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE183nnn/GSE183839/suppl/GSE183839_EXPORT_snRNAseq_metadata.txt.gz)、[GEO 逐样本 SOFT（gzip）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE183nnn/GSE183839/soft/GSE183839_family.soft.gz)和[作者补表 7](https://www.jci.org/articles/view/157165/sd/8)。[目录中](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE183nnn/GSE183839/suppl/)约 2.1 GB 的计数 RDS 未在这次核验中下载；没有重跑差异表达。

| 组别 | 元数据 RK 标签数（全时点） | 总核数（全时点） | 广义 PC 核数（全时点） | SOFT 标为 6 周的 GSM 数 |
| --- | ---: | ---: | ---: | ---: |
| 假手术对照 | 5 | 46,857 | 3,204 | 5 |
| DOCA + 载体 | 5 | 47,264 | 3,234 | 4 |
| DOCA + 非奈利酮 | 5 | 118,238 | 3,488 | 4 |
| DOCA + 螺内酯 | 5 | 76,607 | 4,089 | 4 |
| DOCA + 阿米洛利 | 2 | 21,316 | 1,326 | 2 |
| **合计** | **22** | **310,282** | **15,341** | **19** |

元数据按含后缀的完整核标识查重，归入 16 种细胞注释；22 个 RK 标签均有 PC，每个 30–2,127 个。表前三个数字列来自处理后文件，最后一列按 GEO 逐样本记录**独立**统计；二者不能按排列顺序一对一对齐。GEO 早期设计文字中的 11 个文库不是完整清单。实际 22 个 GSM 中，3 周记录为 GSM6918464（DOCA）、GSM6918465（螺内酯）、GSM6918466（非奈利酮），其余 19 个标为 6 周。22 个 BioSample、36 个 SRA run 也不是动物数量。[ATAC GSE183840](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183840) 和 [bulk RNA GSE183841](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE183841) 是同一研究的其他模态，不作独立验证队列。

**能核验哪一步？** 对 6 周细分 PC 中的 Atp1a1，[补表 7 下载](https://dm5migu4zj3pb.cloudfront.net/manuscripts/157000/157165/JCI157165.sdt7.xlsx) 的亚群表分别给出 DOCA 对假手术对照 +1.068279（校正 P=4.10148 × 10⁻²⁴）和非奈利酮对 DOCA −0.580002（校正 P=1.39507 × 10⁻⁷）的 avg_log2FC。广义 PC 的 15,341 个核不是该亚群该时间窗的检验分母。两组比较与检出率的读法见[多组学专章](omics-research.md)。

**仍缺什么？** 公开核表只有 RK 标记、处理、细胞型和核标识；BioSample 的 strain、tissue、age、treatment 等注释没有逐只动物 ID，SRA 表的 Subject_ID、LibraryName 也为空。若要按独立动物汇总计数（pseudobulk），须先取得 RK → GSM → 动物及时间的实验对应表，明确同一动物是否被重复制库。不能靠处理组名相同、核条码后缀或样本排序臆配。现有数字不是同一动物随访，更不能作为人体排钠、血压或用药效果的预测。本次核验：2027-01-02。
