# 乳腺癌｜TCR、BCR 与 TLS：克隆变化和组织位置分别怎么验证

[返回乳腺癌专题](README.md) · [对照：TAILORx 与空间 CD8](tailorx-spatial-cd8-evidence.md)

TCR 是 T 细胞受体，BCR 是 B 细胞受体。测序能用受体序列定义克隆型，观察共享、扩张和收缩；仅凭序列共享，通常不能确认识别了什么抗原。TLS 是出现在肿瘤等组织中的局部淋巴样结构。想判断某种克隆在 TLS 内还是外，需要空间或病理证据，不能从解离后的单细胞图直接读出位置。

![受体克隆和 TLS 空间证据对照](figures/repertoire-and-tls-evidence.svg)

*原创示意图；原始论文图请见下方来源。*

## 01｜先按患者和时间点看，而不是把活检当成独立患者

Altinönder 等研究局部晚期 ER 阳性、HER2 阴性乳腺癌。NeoLetExe 采用来曲唑与依西美坦的开放标签交叉设计：25 位患者共取 73 份活检，治疗前 25、交叉时 24、结束时 24。66 份活检得到高质量单细胞 TCR 数据，有 19 位患者三个时点都有可用于 TCR 轨迹分析的数据。探索性较好／较差反应分组用到临床病理和单细胞信息，部分特征来自治疗之后。这个分组用来回看差异，不是已验证的治疗前预测工具。

[原文 Fig. 1、Fig. 3 与补表](https://pmc.ncbi.nlm.nih.gov/articles/PMC13754576/)

## 02｜Fig. 4 读 TCR；扩展数据图 8 单独读 BCR

Fig. 4a–c 先看哪些 T 细胞状态富集有可用 TCR 的细胞与较大克隆；4d 是基线比较，读图时要问分母是总细胞数、成功测到 TCR 的细胞数，还是每份活检的克隆数。4e–i 用克隆轨迹和每位患者的比例比较基线→交叉、基线→结束。作者发现较好反应组中扩张比例较高、较差组中收缩比例较高；这不是测得了某个抗原特异性，也不能排除不同部位取材和测序深度对未检出克隆的影响。

扩展数据图 8a–c 对照 BCR：较差组更多收缩、较好组更多扩张，但两组强扩张未见差异；作者提醒成功测到 BCR 的细胞相对少。不能把 TCR 的强扩张结论移到 BCR。

[原始图和图注（出版 PDF）](https://www.nature.com/articles/s41588-026-02811-8.pdf) · [原文全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13754576/)

## 03｜复现入口：归档条目不等于纳入 Fig. 4 的样本

论文和医院资料均指向 EGA 研究 EGAS50000001362。受控归档列出 73 个 scRNA、71 个 scTCR、71 个 scBCR、58 个顺式调控元件数据条目。71 是 TCR 归档数，66 是过质量筛选的活检数，19 是三时点齐全、用于上述纵向分析的患者数。不要互换。

只想看转录状态，可以从奥斯陆大学医院公开入口的表达浏览器或过滤计数开始；表达计数不能还原克隆。要尝试 Fig. 4，应先核对代码读取的 repertoire RDS、患者与时点字段、纳入表和受控访问条件。仓库 README 另列了未能核实为本研究入口的 ID，不用它替代已验证的 EGA。这里检查了归档与图代码，没有申请原始数据或重跑。

[EGA 归档](https://ega-archive.org/studies/EGAS50000001362) · [医院数据入口](https://ous-research.no/home/tekpli/Data-Access) · [固定版本 Fig. 4 R 脚本](https://github.com/Tekpli-lab/NeoLetExe/blob/7f4dabce9cc4a66e187c636bc937b982a8d890af/Figures/Figure_4.r)

## 04｜TLS 内外的位置证据来自另一项研究

Huang 等在新辅助治疗后的乳腺癌组织用空间转录组、空间蛋白和 TCR 证据，报告耗竭前体 T 细胞（Tpex）出现在 TLS 内、附近有 B 细胞，克隆相关的终末效应 T 细胞见于 TLS 外。克隆相同或相关支持细胞状态的联系，不等于在同一人身上追踪了一个细胞从 TLS 内迁出去。也不能把这项研究的空间信息当作 NeoLetExe 解离活检的空间标签。

蛋白质组归档 PXD063420 列有 24 个原始文件，不能写成 24 名患者，也不包含已经匹配好的 TCR—空间坐标。本文把这项研究作为空间互补案例，不据此推荐选药或把 TLS 当作已验证的疗效预测指标。

[Huang 等原文摘要](https://pubmed.ncbi.nlm.nih.gov/42339989/) · [MS 数据 PXD063420](https://proteomecentral.proteomexchange.org/ui?pxid=PXD063420)

## 05｜复现时从一位患者开始：先分清 TLS、普通聚集区与切片身份

另有一套独立的乳腺癌 TLS 与高内皮微静脉（HEV）作者数据归档。它提供病理标注、处理后表达数据，并有单独的 H&E／免疫组化图像和配准入口。登记表列出 32 位患者的 33 张 Visium 原发癌切片、7 张匹配的未受累淋巴结切片，另有 4 份 Visium HD 肿瘤样本和 6 份 Xenium 肿瘤样本。不要把切片、平台和匹配淋巴结加在一起当成患者人数。数据库描述的 HEV 与 TLS 成熟度关系是观察性线索，此处以数据归档为来源，未核实对应的同行评审论文。

用一位患者做最小检查：P29 有两张标准 Visium 切片（P29_Vis_Rep1、P29_Vis_Rep2），也有 P29_HD 和 P29_Xe5k。先用病人、组织部位、切片编号和配准信息核对对应关系，再分别把病理标记的 TLS 与普通淋巴聚集区叠在 H&E 上；在相同尺度解释同类区域，不直接把不同切片的坐标当作同一物理点，也不把同一人的跨平台结果算作独立重复。Visium 的 cell2location 值和 Xenium 的 Tangram 标签是模型结果，不是病理诊断标签。此处核对了档案入口和样本清单，未下载矩阵或重跑配准。

[作者数据和标注清单](https://zenodo.org/records/18917100) · [GEO 处理数据入口](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE351850) · [图像与配准 BioImage Archive](https://doi.org/10.6019/S-BIAD3080) · [EGA 受控原始数据记录](https://ega-archive.org/studies/EGAS00001008558)
