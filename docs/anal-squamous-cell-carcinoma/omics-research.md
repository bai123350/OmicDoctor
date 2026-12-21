# 肛管鳞癌｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-21。肛管原发浸润性鳞癌；不与低级别或高级别癌前病变、肛缘皮肤病变、直肠腺癌混合。 不替代临床面诊、诊断或处方。

## 可用数据集与访问状态

|入口|样本和用途|实际可以取到什么及边界|
|---|---|---|
|[GSE253560](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE253560)；[原文](https://insight.jci.org/articles/view/180907)|人肛门活检，70 位参与者，涵盖 LSIL、HSIL 和浸润癌，混有不同 HIV/HPV 状态；bulk RNA-seq，不是单细胞，也不是同一个人连续进展。|本轮实际流式解压[2.5 MB 的处理后计数](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE253nnn/GSE253560/suppl/GSE253560_raw_counts.txt.gz)，28,395 个数据行，首列 EntrezID、其后 70 标本列；没做重比对或差异分析。原文结果段 LSIL 分母与图分组叙述有差异，须逐样本回配元数据；另篇[miRNA 再分析](https://pubmed.ncbi.nlm.nih.gov/40559621/)复用 70 份活检，不计独立验证。|
|[GSE254331](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254331)；[德国三中心研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC11039690/)|人局限病治疗前 FFPE 活检 bulk RNA，98 例；同项目 IHC 130、外周血流式 47、血清 35，分母不能加总。所有人均接受以 5-FU/丝裂霉素为基础的放化疗。|核读[官方文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE254nnn/GSE254331/suppl/filelist.txt)：GSE254331_RAW.tar 为 16,187,432,960 字节，98 个 BigWig 覆盖文件，**不是** FASTQ 或基因计数矩阵。整包未下载。结局联系为预后相关；无未放化疗对照，不能把炎症评分直接称为治疗选择标志物。|
|[2023 GeoMx 空间 RNA/蛋白原文](https://doi.org/10.3390/cancers15061701)；[面板补充材料](https://www.mdpi.com/article/10.3390/cancers15061701/s1)|治疗前局限肛管鳞癌 FFPE，按放化疗后复发 23 人与未复发 25 人比较，富集抽样，不代表一般门诊复发率。区分上皮与微环境；多个区域属于同一患者。|补充材料 S1/S2 为蛋白和 84-plex RNA 面板，未核实完整逐区域原始计数公开可下载。复发者部分蛋白（如肿瘤区域 p-AKT、间质免疫检查点蛋白）呈差异；本研究未观察到显著 RNA 差异。区域蛋白富集不证明单细胞激活或细胞接触。|
|[转移肛管鳞癌来源 PDX 单细胞研究](https://pubmed.ncbi.nlm.nih.gov/40256931/)|单个转移癌标本建立患者来源异种移植；单细胞发现上皮亚群 FGFR1/2 等转录差异，模型中抑制 FGFR 后肿瘤生长减慢。|本轮定位到研究与 DOI，未核到可直接下载的标注矩阵；不能作为多患者初治人体图谱，更不是人体干预有益证据。|

## 当前研究空白

1. **哪种早期病灶会真正进展？** GSE253560 的跨病级对照是横断面相关。按患者而非按标本切分验证，外部队列应比较相同起点的 HSIL、记录治疗与 HIV/HPV 状态，再前瞻性观察是否出现浸润；不能用「癌 vs LSIL」分类准确率替代预测未来进展。[原始队列](https://insight.jci.org/articles/view/180907)
2. **炎症信号来自哪些细胞、是否真能选择方案？** 德国 bulk 队列可提供放化疗后复发关联，GeoMx 仅能定位到区域，两者不是患者级匹配数据。先在独立中心按供体留出，联合病理、p16、肿瘤大小、N 分期及 HIV 状态核增益；如需证明预测特定药物获益，必须有治疗比较与交互检验。不能用 PDX 一例或空间富集替代人体证据。[德国队列](https://pmc.ncbi.nlm.nih.gov/articles/PMC11039690/)；[GeoMx](https://pubmed.ncbi.nlm.nih.gov/36980587/)
3. **ctDNA 能否指导临床而不造成过度治疗？** 固定治疗结束与之后的采样窗口，区分持续阳性、清除与重新出现；同一患者多管血不能算多个独立病例。应检验 ctDNA 引导策略与标准随访对挽救治疗机会、侵入性检查、生活质量和生存的影响，而不只是出现阳性比影像早多久。[HPV 检测](https://pubmed.ncbi.nlm.nih.gov/39873618/)；[肿瘤知情检测](https://pubmed.ncbi.nlm.nih.gov/41748568/)

本轮核对原始论文和登记，未声称下载、重分析个体数据或独立验证。
