# 肝外胆管癌｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-14。肝门部与远端在同一专题分轨；不含肝内胆管癌、胆囊癌及壶腹癌。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 一篇论文不等于同一组数据的又一次验证

|来源|哪些人、什么测量|用途与限制|
|---|---|---|
|[Montal 2020](https://pubmed.ncbi.nlm.nih.gov/32173382/) · [GSE132305](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132305)|182 肝外肿瘤与 38 非肿瘤胆管 FFPE 标本；数组表达加靶向 DNA。GEO 公开 CEL/已处理结果。|整块组织的几个分子类别不是单细胞定位，正常标本数量也不是独立肿瘤队列。|
|[Liu 2025](https://pubmed.ncbi.nlm.nih.gov/40551145/)|28 人包括 8 肝内、9 肝门、4 远端及 7 炎性对照；109,071 单细胞。组织原位和类器官支持 LY6D+ 祖样状态/ISG15 候选轴。|肝外两部位各自样本小；RNA 原位不等于公共全转录组切片；HRA010272 的实际读段访问状态未核。|
|[HERIZON 最终随访](https://jamanetwork.com/journals/jamaoncology/fullarticle/2841674)|混合晚期胆道癌，依 IHC 分层的药物队列，不是单细胞、空间或点位样本。|有临床响应不代表已阐明组织空间机制；不能拿疾病选择的队列估普遍人群阳性率。|

### 如何做跨病种、跨组学对照
以原发部位分开比较 pCCA、dCCA、iCCA，先核对非肿瘤参照是健康还是炎性、是否同一患者。用切片、采集区和受试者三层索引避免重复。表达聚类看关联，原位探针看特定分子定位，类器官是实验支持，无法用其中一项替换人群独立临床验证。未查到公开、具足够病例的肝门与远端成对空间转录组，保留为后续检索缺口。

## 可用数据集

**核查 2026-12-26。** 建议先选解剖部位，再选择测量：配对组织 miRNA、患者级整体表达、单细胞区室是三种不同数据。

| 数据与对象 | 可得到什么 | 如何避免用错 |
|---|---|---|
| [Montal 等](https://pubmed.ncbi.nlm.nih.gov/32173382/)；[GSE132305](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132305) | 国际多中心分子研究总计 189 例；GEO 收录手术 FFPE 的 Affymetrix HG-U219 表达芯片，182 个肝外胆管癌和 38 个非肿瘤胆管，220 个 GSM。可查 CEL 包、系列处理值和样本属性。 | 220 是表达样本而不是论文患者数，GEO 芯片也不是靶向 DNA 测序。原文外部验证集为 181 个胆道肿瘤，不能全部当作肝门或远端独立验证。芯片强度不宜输入要求整数读数的计数模型。 |
| [GSE215146](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE215146)；[BioProject](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA888987)；[处理后工作簿](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE215nnn/GSE215146/suppl/GSE215146_Processed_data.xlsx) | 3 位肝门部、3 位远端病例，均有肿瘤/对应邻近组织，12 个 GSM 归档为人组织 miRNA 测序。样本记录能按标题识别，例如[肝门 1 号癌旁](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6623493)与[同编号肿瘤](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6623500)。 | 本次打开公开 XLSX：一张表，含表头 1,205 行、34 列，列有 T/N 均值、标准化及 raw 信号。表内 N1–N6、T1–T6 的编号**不可仅按排序猜测部位/GSM**；先取得逐列映射，再做患者内比较。原库未列正式论文 PMID，本表以作者原始存档为依据，不当作已验证的临床 miRNA 检测。 |
| [Liu 等原文和补表](https://pmc.ncbi.nlm.nih.gov/articles/PMC12186425/)；[HRA010272](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA010272) | 研究自己的 28 人图谱有 9 肝门、4 远端 eCCA；另 8 iCCA 与 7 炎性肝外胆道。论文所报 109,071 个细胞是全体，而非 13 位 eCCA 的细胞数。 | 作者指向 HRA 原始 FASTQ，其他材料按文中条件申请；未验证匿名文件下载。另整合的既往 eCCA 资料不能再作为完全独立的同一标志物验证。 |
| [加拿大 POG / EGA](https://ega-archive.org/datasets/EGAD00001016542) | 官方目录标为 1 例肝门部肝外胆管癌患者的基因组/转录组测序、1 条样本记录。可作单病例的跨模态研究线索。 | 档案为受控、项目特定用途，未申请、未读取个体资料。没有病例系列分母或独立对照，不能估计某基因阳性比例或药物有效率。 |

## 当前研究空白

1. **四种 bulk 分子类型是否在肝门、远端都可重现？** [Montal 原文](https://pubmed.ncbi.nlm.nih.gov/32173382/)提出代谢、增殖、间质、免疫特征。新队列须锁定签名后按解剖部位、分期和肿瘤纯度分别校准；同一手术标本的多块组织要留在同一数据分组。淋巴细胞丰富不直接证明免疫治疗敏感。
2. **miRNA 候选是共同癌变信号还是取材部位所致？** [GSE215146](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE215146)每类仅 3 人，宜先报告配对效应及个体差异，再到未参与特征选择的队列验证。若拟用于临床鉴别，应纳入与恶性狭窄容易混淆的良性炎性狭窄，组织内差异不自动适用于血液或刷检。
3. **祖样上皮和邻近免疫细胞是否真的有功能联系？** [Liu 等](https://pmc.ncbi.nlm.nih.gov/articles/PMC12186425/)已有组织定位与类器官支持，不是仅靠计算推断。缺口是在新患者内以定量原位方法验证部位特异关系，再把功能实验和规范随访连接；胆管炎及有无梗阻会改变组织组成，不能用一张切片的细胞数抵作独立复制。
