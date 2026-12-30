# 消化性溃疡多组学｜哪种证据能从风险位点走到病灶？

[专题首页](README.md) · [诊疗与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [可用数据集与研究空白](datasets-and-gaps.md) · [研究时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

一个人有溃疡，最直接的证据来自镜下与必要的病理；要问“为什么有些人更容易得病”，才转向遗传与组织测量。不要把两个问题倒过来。

## 四层证据不是四次独立验证

**第一层：病例定义决定信号含义。** [Wu 等](https://www.nature.com/articles/s41467-021-21280-7)把 UKB 胃/十二指肠等溃疡的诊断记录合并，筛到 8 个独立位点，邻近 MUC1、MUC6、FUT2、PSCA、ABO、CDX2、GAST、CCKBR 等。黏蛋白、糖基化和酸分泌轴给出机制方向。临近某基因不等于该基因有致病突变；包含相应用药的广义表型也会捕捉反流等其他用药原因。不同定义的结果不能混成同一病例队列。

**第二层：跨人群复现必须盘点供体重叠。** [He 等](https://www.nature.com/articles/s41588-023-01569-7)合并日本与欧洲队列，报告 25 处新关联区域；比较 DU 和 GU 时，多数风险方向相近，但胃溃疡效应通常更小、异质性更高。论文整合单细胞表达参考后提示生长抑素 D 细胞相关富集；不是给 95 万人各测一次胃组织，更不是 D 细胞数量变化的因果实验证据。要检验独立性，先读工作簿 ST7，再看 ST26–29 的分型和队列比较；不能用论文年份代替独立样本判断。

**第三层：组织转录的变化可能来自“细胞换了”。** 鼠组织中有上皮、免疫、间质等多种细胞；边缘修复细胞多、正常胃腺少，两者都能拉动 bulk 平均表达。以四个损伤组织样本与四个未损伤组织样本比较，是组织层级的模型分析；单个类器官列用来描述，不提供组间重复。不能据此推荐人接受细胞移植。[原始研究](https://pubmed.ncbi.nlm.nih.gov/27990460/)

**第四层：解剖位置本身就是变量。** 胃底和胃窦即使完全健康也有不同的基因和蛋白背景；以癌旁或另一部位作对照，可能把位置和疾病区别颠倒。健康 7 人接受多部位取样的数据，最适合先辨认部位差异；溃疡的纵向变化仍需适配的病例和复镜结局。[原始研究](https://pubmed.ncbi.nlm.nih.gov/40319754/)

## 可用数据集｜从原始论文定位到可读文件

| 数据和用途 | 物种、样本与对照 | 实际可取内容、限制 |
|---|---|---|
| [Wu 2021 UKB](https://www.nature.com/articles/s41467-021-21280-7)：病例对照 GWAS | 人，欧洲祖源；PUD 16,666 例对 439,661 对照，共 456,327 人。依据诊断/记录而非全部胃镜同一标准 | [发布方汇总入口](https://cnsgenomics.com/content/data)；免申请的是汇总统计入口，不是个体基因型。个体数据须申请 UKB。PUD 与“反流或溃疡或相应用药”复合表型 PG+M 不可互代；此次核对论文与下行补表，未下载全量 GWAS |
| [He 2023 跨祖源](https://www.nature.com/articles/s41588-023-01569-7)：部位与祖源异质性 | 人，合并 PUD 52,032 病例与 905,344 对照。日本队列及欧洲 UKB/FinnGen；DU、GU 与同时有两部位溃疡者的分析不都互斥 | [原始汇总补表 ST1–ST42](https://static-content.springer.com/esm/art%3A10.1038%2Fs41588-023-01569-7/MediaObjects/41588_2023_1569_MOESM4_ESM.xlsx)、[GWAS Catalog 首项](https://www.ebi.ac.uk/gwas/studies/GCST90270926)（合集编号 GCST90270926–932）。已读补表 ST7；未复算全基因组结果，也未获个体信息 |
| [GSE73336](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73336)：鼠胃损伤修复 | 小鼠胃 bulk RNA-seq，损伤组织 4 份、未受伤对照 4 份；完整胃组织与衍生类器官各 1 份是另一比较。不是 10 位患者、不是人胃样本或 5 对配对病例 | [处理后计数表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE73nnn/GSE73336/suppl/GSE73336_countsTable.xls.gz) 实测 24,415 个唯一 GeneID × 10 列计数；前 8 列有同样 4 个基因标为 NA（缺失而非 0），其余数值为非负整数。[原始 SRA](https://www.ncbi.nlm.nih.gov/sra?term=SRP064004) 未下载。GEO 同连 [2016 年组织修复研究](https://pubmed.ncbi.nlm.nih.gov/27990460/) 和 [2020 年类器官研究](https://pubmed.ncbi.nlm.nih.gov/32147965/)，归档重用不能算两套独立病例 |
| [GSE250499](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250499)：健康胃解剖参照 | 人，7 名健康年轻志愿者、每人 7 处，49 份活检整合 SWATH-MS 和 RNA-seq。无患者，不能做溃疡预后队列 | GEO 列 68 个 RNA GSM；标题去掉部位编号的重复后缀后可对上 7 人×7 部位的 49 个组合，不把重复记录解释成新增供体。[A 号胃窦单文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE250nnn/GSE250499/suppl/GSE250499_CNHPP_A_an.txt.gz) 有 19,288 个基因行/7 字段；[论文](https://pubmed.ncbi.nlm.nih.gov/40319754/)。GEO 补件是处理后 RNA 表，不因此宣称已取得全套质谱原始数据 |

### 可复制的核验起点

- 小鼠表扩展名是 `.xls.gz`；解压后确为旧式 Excel 工作簿，并非按制表符拆分的纯文本。Sheet1 含表头 24,416 行、11 列。列为 GeneID、ulcerated1–4、uninjured1–4、intact.gz、organoid.gz。主要比较只用前两组 4 对 4；末两列各 n=1，不能立独立差异检验。原下载大小 749,643 字节，SHA-256：`16668289c0bebca9ce6cc9780e9e4bf8d8db1a7098f9e7fb2c532016d39d536c`。
- 人胃 `GSE250499_CNHPP_A_an.txt.gz` 含 gene_id、transcript_id(s)、length、effective_length、expected_count、TPM、FPKM；expected_count 是估计量，不把 TPM/FPKM 当 UMI 整数原始计数。421,087 字节，SHA-256：`27a5b5308c3e4a6d1ca0f85bacd20dcd74e84b7593b86bdbed21a944420315ce`。对胃窦找胃窦参考，不混合胃底和贲门来补样本量。
- He 等补表工作簿 1,151,118 字节，SHA-256：`a8e0594bce85c0e8ef899f0e3c7acfba433ac196e1f2e82f56ef9bb1c1967a78`。ST7 的 UKB-PUD 行恰为上表 Wu 队列；FinnGen R6 的 PUD/GU/DU 分别有 5,627 / 3,601 / 2,151 例，共用 225,008 对照。三组对照不能相加。对应 GRCh38 的 FinnGen 与以 rsID 提供的 UKB 统计应核对版本、效应等位和方向；只看基因名做交集不足以检验复制。未将病例级数据、患者影像或原文章节转存。

## 当前研究空白｜怎样得到比现有研究更强的答案？

| 可以检验的问题 | 现有证据为什么不够 | 合适的样本、比较和终点 |
|---|---|---|
| 跨祖源信号是否特异于 Hp 阳性 DU，而非处方或病例获取方式？ | [跨祖源研究](https://www.nature.com/articles/s41588-023-01569-7)整合部位明确的子型与广义 PUD，且复用 UKB。感染分层、NSAID 暴露和确诊方法不统一 | 用未纳入发现集的东亚中心；按胃镜部位、规范感染检测、暴露时间分层。人是统计单位；外部验证比较效应和校准，不能只看方向相同 |
| D 细胞表达富集究竟是定位线索，还是与人的愈合速度有关？ | GWAS × 参考表达是富集而非病灶实测；[健康图谱](https://pubmed.ncbi.nlm.nih.gov/40319754/)只能控制解剖部位 | 在有随访的独立溃疡人群中测病灶边缘和同患者同部位远处黏膜；预先规定愈合窗口及抑酸暴露，按人建模，不能把切片/细胞作患者 |
| TFF2 相关修复状态能否预测人的持续不愈？ | [小鼠 bulk](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE73336)混合许多细胞，早期修复与长期异常化生不能互换。此次没核到可直接做“人类良性溃疡前后配对”的开放空间队列，不等于从未有人研究 | 确定排除恶性病理，独立患者、配对时点、定位腺体并区分细胞比例与细胞内表达；再看其对复镜愈合的增量，不用胃癌邻近组织替代健康参照 |
| 新抑酸药改善 8 周镜下愈合，是否也降低高危人群的临床再出血？ | [韩国试验](https://pubmed.ncbi.nlm.nih.gov/41540828/)观察愈合；[ESGE](https://www.esge.com/assets/downloads/pdfs/guidelines/2026_a-2863-8314.pdf)对内镜止血后常规 P-CAB 仍无共识。愈合、再出血及死亡是不同终点 | 前瞻比较已成功内镜止血者，按 Forrest 征象、抗栓与病因分层，报告全部随机者、30 天临床再出血、输血和不良事件，失访作为不确定性而非治愈 |
| 根除对长期服阿司匹林者的保护是否持续？ | [HEAT](https://pubmed.ncbi.nlm.nih.gov/36335970/)前后时段风险比不同；[后续报告](https://pubmed.ncbi.nlm.nih.gov/40844182/)是同一研究，不是独立复制 | 在其他地区独立随访 ≥60 岁原已服阿司匹林的患者，检查再感染、后续抑酸或镇痛暴露，按预设时间段比较出血住院或死亡，不用症状或一次阴性呼气代替 |

核查日期 2026-12-30；以“消化性溃疡、胃溃疡、十二指肠溃疡 / peptic, gastric, duodenal ulcer, mucosal repair, expression, genome-wide, single-cell, spatial”为检索线索，查 GEO、期刊原文及补表、GWAS Catalog 和 PubMed。没有把健康胃、胃癌、胃炎、皮肤溃疡或 Hp 阳性自动计作人类溃疡队列。

---

核查：2026-12-30。公开证据教育草稿，非个体医疗建议。
