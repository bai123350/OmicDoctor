# 胰腺导管腺癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。本版限成人胰腺导管腺癌；神经内分泌肿瘤、腺泡细胞癌、壶腹癌和胆管癌属不同路线。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从 bulk 分型到单细胞与空间图谱

- 多组学：TCGA-PAAD 的低肿瘤纯度、切除样本及组成污染限制亚型泛化；从 bulk classical/basal-like 到单细胞共表达，不强制一个病人只有一个状态。研究数据用 donor/specimen/section/ROI/cell 层级分开，细胞不是人；同病例 sc/snRNA 和空间不能当独立验证。先做患者级 pseudobulk，区分纤维化、治疗暴露与部位；配对同位点，单核对难解离组织有益但有核质偏差。空间 spot 多细胞、解卷积比例为估计；组织共定位、配体受体推断不等于功能；mIF、空间 RNA 和独立队列验证分开定级。明确 CNV 推断 vs DNA 检测；测序发现基因不等于临床报告。实验探索不替代病理或治疗。

- **Moffitt 虚拟显微切割**：提出癌细胞 classical/basal-like 与不同基质亚型；计算分量不等同于实测空间身份。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/26343385/)
- **Bailey 基因组分类**：456 例 PDAC，squamous、pancreatic progenitor、immunogenic、ADEX；研究分类，不同组织成分影响可重复性。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/26909576/)
- **TCGA-PAAD 综合基因组**：150 例 PDAC，多平台与肿瘤纯度整合，KRAS/TP53/CDKN2A/SMAD4 等；TCGA 门户样本总数不同不应直接替代论文分析集。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/28810144/)
- **Peng 单细胞图谱**：57,530 个细胞，肿瘤上皮与间质异质性；图谱轨迹不等于真实纵向进化。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/31273297/)
- **Elyada 抗原呈递型 CAF**：与 myCAF/iCAF 区分出 apCAF，含 MHC-II 程序；模型功能不支持将患者 CAF 按该标志用药。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/31197017/)
- **Moncada 早期 ST+scRNA**：微阵列式 ST 与 scRNA 整合画出肿瘤基质生态；老平台 spot 不是单细胞，算法映射不是独立病例重复。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/31932730/)
- **Hwang 新辅助与空间社区**：43 个原发癌标本，包括接受/未接受新辅助；神经样祖细胞程序治疗后富集为关联。[GSE202051](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202051) 74 个 GEO 样本条目含重复、不是 74 人；不要将切片和同标本 snRNA 当外队列。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/35902743/)
- **个体化 RNA 新抗原疫苗**：单中心一期联合治疗，16 名接种者中 8 名观察到新抗原特异免疫应答；与复发关联不能归因于疫苗。2025 同队列追踪 https://doi.org/10.1038/s41586-024-08508-4 属延长观察、不是独立 RCT。 [原始来源](https://doi.org/10.1038/s41586-023-06063-y)
- **静脉侵犯空间分析**：8 名未治疗患者 95 份组织样本；样本/区域数量不能当人，观察到侵袭区程序不是术前血检。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/40991729/)
- **克隆异质性与空间亚群**：Kalfakakou 等，62 个原发肿瘤收集 443,451 个细胞，11 个肿瘤有配对空间、53,236 spots；结合 mIF 的克隆相关沟通证据仍不等于有临床用药获益。DOI 10.1038/s41588-026-02779-5。 [原始来源](https://pubmed.ncbi.nlm.nih.gov/42869988/)
- **KRAS G12D 靶向降解探索**：setidegrasib 在既往治疗的 KRAS G12D 晚期实体癌探索，单臂早期，不能与接下来多选择性 RAS 抑制剂审批混用。 [原始来源](https://doi.org/10.1056/NEJMoa2600752)

## 数据仓储与复用

- Peng [GSA CRA001160](https://ngdc.cncb.ac.cn/gsa/browse/CRA001160) 原始项目 PRJCA001063；仓储注明 2021-01-14 替换 8 个 run，重跑应以新 accession 和校验文件为准；后续引用不能计为独立样本。
- Elyada [GEO GSE129455](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE129455) 与 [PRJNA531464](https://www.ncbi.nlm.nih.gov/bioproject/531464) 为小鼠部分，不能理解成包含全部人体队列；人样本作证据摘要时以作者原文为限。
- Kalfakakou [作者数据可得性](https://www.nature.com/articles/s41588-026-02779-5)：开放 processed scRNA [Zenodo 20329097](https://doi.org/10.5281/zenodo.20329097)，开放 processed ST [Zenodo 14907947](https://doi.org/10.5281/zenodo.14907947)，原始 scRNA/ST [dbGaP phs004079.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004079.v1.p1) 受控，勿写成可直接开放下载，不把这两个同源处理数据集当两套独立队列。此节覆盖原 2026 克隆异质节点的未核验说明。
- Wu 等 2025 [iScience DOI 10.1016/j.isci.2025.112681](https://pubmed.ncbi.nlm.nih.gov/40538442/) 整合单细胞、空间转录和空间代谢；空间代谢图实测离子分布与转录状态/解卷积、scMetabolism 的推断应分别标出；使用公开 Peng, Moncada 数据不能当独立复制。

## 可用数据集

核查于 2026-12-25。表中列的是公开记录或原作者数据声明，不代表已下载、重跑或取得受控文件授权。

| 数据与原始研究 | 患者、标本与比较 | 文件、访问状态及限制 |
| --- | --- | --- |
| [GSE202051](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE202051)；[Hwang 等](https://pubmed.ncbi.nlm.nih.gov/35902743/) | 人原发 PDAC 切除组织，43 份肿瘤（18 未治疗、25 新辅助治疗），另有 2 份非恶性标本。74 个 GSM 中有重复文库；论文的空间分析为数字空间区室测量，不是 74 个空间切片。 | GEO 系列列出总组织处理对象 GSE202051_totaldata-final-toshare.h5ad.gz；另列的 010nuc、010orgCRT 对象是患者来源类器官，不应并入 43 份组织。按同一标本合并技术重复；本次核文件清单，未下载大矩阵。 |
| [单细胞处理数据](https://zenodo.org/records/20329097)、[空间处理数据](https://zenodo.org/records/14907947)；[Kalfakakou 等](https://pubmed.ncbi.nlm.nih.gov/42869988/) | 人原发 PDAC 62 个肿瘤、443,451 个细胞；其中 11 个有匹配的空间转录组（53,236 spots），另有 6 个肿瘤的化疗前后标本。各子集重叠，不相加作患者数。 | Zenodo 两个开放处理档对应同一研究；空间对象按标本提供 Seurat RDS，存在同前缀 T/LN 标本。单细胞与空间转录组原始测序数据依论文说明通过 [dbGaP](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs004079.v1.p1) 申请，不在此转存。 |

## 当前研究空白

### 治疗使细胞转变，还是原有耐受细胞被选中？

Hwang 的主要比较是不同治疗暴露的切除标本；不是同一个人用药前后的连续影像。可先以同一肿瘤贡献一次配对差值，检查 Kalfakakou 的配对子集，再按方案和取材部位在独立前瞻人群复核。治疗后相对比例增加，不能独自区分诱导、选择与细胞损失。[原始论文](https://pubmed.ncbi.nlm.nih.gov/35902743/)、[原始论文](https://pubmed.ncbi.nlm.nih.gov/42869988/)。

### 克隆相关的空间信号能否预测而非描述？

同一病例的细胞、spots、免疫荧光图像是互补证据。预先锁定基因集与阳性邻域判定，以切片内同区室且细胞密度相近的位置作参照；在未用于选基因的整组患者中比较它相对于分期、治疗史的预测增益，再讨论是否改变治疗。[原始论文](https://pubmed.ncbi.nlm.nih.gov/42869988/)。
