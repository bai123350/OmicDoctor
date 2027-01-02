# 可用的数据集与当前研究空白

[专题首页](README.md) · [临床路线](complete-guide.md) · [读报告](biomarker-research.md) · [单细胞与多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md)

以下是与成人 HIV 宿主免疫研究有关的**可访问数据与尚待核实部分**。没有将个人数据、条码、受控原始测序或任何患者级结果复制进网站。本次仅核对文件结构、校验值、组别数和公开论文陈述；未计算临床分类模型或疗效。

|资源、组织与测量|实取或核对的分母|适合回答的问题；不能做什么|
|---|---|---|
|[GSE77939](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE77939)，外周血单个核细胞，Affymetrix GPL15207；[处理后矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE77nnn/GSE77939/matrix/GSE77939_series_matrix.txt.gz)|解压检查：49,395行探针集×21列样本。分组7个治疗后免疫反应差、5个反应好、5个未治疗、4个健康；RMA 处理。分组为 metadata 明示。[对应论文](https://pubmed.ncbi.nlm.nih.gov/32579550/)|可作小样本组间对比、验证宿主表达方向。探针集不是49,395个独立基因；不是同一人治疗前后21次，不能得出个人治疗效果。|
|[GSE143742](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE143742)，Illumina GPL10558；[处理后矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE143nnn/GSE143742/matrix/GSE143742_series_matrix.txt.gz)|47,231行探针×61列样本；标签 IR 17、INR 44。提交说明描述全血；样本字段同时出现 whole blood 与 CD4 T cells；全列均经分位数标准化与 log2 转换。|可核查分组和总体关联；在核清组织/细胞处理差异前，不将其当成纯化 CD4 细胞实验。其 IR/INR 准入阈值与别的队列可能不同。|
|[GSE157829](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE157829)，人外周血 PBMC，单细胞转录组；[GEO 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE157nnn/GSE157829/suppl/filelist.txt)|包清单：7套 matrix/genes/barcodes 共21件，归档122,654,720字节，扩展名 RAW.tar 但内是处理后计数而非 FASTQ。单独完整读取一份健康对照宿主矩阵：32,738特征×6,864条码，8,105,633条非零坐标记录。[原论文](https://pubmed.ncbi.nlm.nih.gov/32954948/)|论文合并分析6例感染者+4例健康者；本系列自产6+1，不能凭这一个 GEO 重建论文全部对照。条码数未经本文 QC，不等于论文保留细胞数。其他6份仅核对目录，未冒称全量重算。|
|[HRA008420，GSA-Human](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA008420)，[论文披露](https://pubmed.ncbi.nlm.nih.gov/40184908/)|论文新做20人（INR/IR/HC=7/9/4），外部复用13人，总33人。另60人做整体转录组（23/37），论文说明与上述人群不重叠。|已核论文的数据可用声明；未获取受控或患者级数据，不把项目编号写成可匿名下载的处理矩阵，也不声称档案包括全部33+60人。|

**文件核验记录（2027-01-02）。** 两份 bulk gzip 都读取到表尾，且每行列数一致。以下是下载的压缩文件 SHA-256；日后仓库如更新，应记录新日期与校验值。对单细胞仅统计形状、记录数并测试 gzip 完整性，不公开细胞级资料。

|对象|压缩字节|SHA-256|
|---|---:|---|
|GSE77939 series matrix|4,937,661|`43708c96669de362bbd763d5cceece1312929fc7a5177f30e2675b88ad4387b3`|
|GSE143742 series matrix|9,258,108|`6cc1150cd5fb50cda68c0f1ad94b71e4e2f40658c9c96b04efb978bf3e7677d9`|
|GSE157829 第一个对照的宿主 MTX|26,367,132|`fd9dbb909c1826b03f8f6131b3c476dadb41a5054325cfbe5cf66af2b19b99a1`|

## 尚不能回答什么；什么资料能推进一步

1. **持续病毒抑制后，免疫恢复不佳是同一状态吗？** 各论文 INR 的阈值、治疗时长、年龄、基线 CD4 不相同；先建立匹配基线、有重复测量、随访机会性感染及生活质量的独立纵向队列。比较模型时应与“仅临床资料”作基准，而不是只报 AUC 显著。[原文局限](https://pubmed.ncbi.nlm.nih.gov/40184908/)、[NIH 指南](https://clinicalinfo.hiv.gov/sites/clinicalinfo/files/guidelines/documents/adult-adolescent-arv/suboptimal-cd4-cell-recovery-adult-adolescent-arv.pdf)。
2. **血中的转录信号代表哪些组织？** 上述公开数据主要来自外周血；缺少同一参与者、同一时间的组织及空间信息，不应绘成“全身器官变化”。组织来源和组织内细胞比例必须分别检验，且获取组织要有临床/伦理依据。[单细胞论文](https://pubmed.ncbi.nlm.nih.gov/32954948/)、[免疫恢复研究](https://pubmed.ncbi.nlm.nih.gov/40184908/)。
3. **当长效药从试验走进门诊，谁真正受益？** PURPOSE 的主要终点是试验随访中的新发感染，不能直接代表长期持续就诊、支付能力、偏远地区或服务中断后的保护。实施研究应报告符合条件、实际启动、按时复诊、退出和新发感染的不同分母，而不仅报告注射次数。[PURPOSE 1](https://pubmed.ncbi.nlm.nih.gov/39046157/)、[PURPOSE 2](https://pubmed.ncbi.nlm.nih.gov/39602624/)、[WHO 实施建议](https://www.who.int/publications/i/item/9789240111608)。
4. **研究性持续状态读数能指导临床吗？** 探索性群体关联不能代替有独立验证及临床终点的检测；不能凭一个多组学得分诊断无药缓解，尤其不宜自行停药。更接近患者需要的结局是长期健康、治疗可及、并发症减少，以及生活质量。[SMART](https://pubmed.ncbi.nlm.nih.gov/17135583/)、[2026 原始研究](https://pubmed.ncbi.nlm.nih.gov/41864210/)。
5. **隐私是纳入和评价的一部分。** HIV 信息敏感；研究应遵守原始同意和访问条件，只发布汇总，避免自由文本、地点、罕见诊断等组合带来的再识别风险，不重建联系网络。观察结果不可成为否定某人服务资格的评分。[国家防治规划](https://www.mee.gov.cn/zcwj/gwywj/202412/t20241212_1098504.shtml)。
