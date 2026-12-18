# 肥厚型心肌病｜多组学与数据

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-18。限教育与科研阅读，不替代专科评估。

## 可用数据集
| 数据入口 | 可用层级和分母 | 可比性 |
| --- | --- | --- |
| [Chaffin，SCP1303](https://singlecell.broadinstitute.org/single_cell/study/SCP1303/) · [原始研究](https://www.nature.com/articles/s41586-022-04817-8) | 人左室单核 RNA 处理后数据；原文最终分析 15 HCM、11 DCM、16 非衰竭供体心脏，约 60 万核。先核对下载文件的元数据、供体及 counts 层；未实测下载。 | 移植等高选择性标本不代表早期、一般门诊或未治疗 HCM；这一入口不等于 GSE183852 的另一研究；核数不是患者数。 |
| [Garmany，GSE249925](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE249925) · [原文](https://pubmed.ncbi.nlm.nih.gov/39255898/) | 人心肌 bulk RNA-seq，97 HCM / 23 对照；官方样本页列原始基因计数 TSV，reads 对应 [PRJNA1051135](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1051135)。论文的蛋白/磷酸化组需独立查对应样本与许可；GEO 不等于已匹配全部模态。 | 梗阻型接受手术组织不代表非梗阻及儿童；组织 RNA 不是细胞组成真值。 |
| [Ranjbarvaziri，GSE180313](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE180313) · [原文](https://pubmed.ncbi.nlm.nih.gov/34672721/) | 整项研究 27 HCM、13 供体对照；GEO 列处理后的 readcounts TXT.gz 与 SRA。先核各组学实际可用样本，不能把所有人认为跨模态成套。 | 线粒体应激与能量代谢可作验证问题，手术与供体取材背景存在差异。 |
| [Kramarenko 等 2026](https://www.nature.com/articles/s41588-026-02862-x) · [原文代码](https://doi.org/10.5281/zenodo.23187601) · [GWAS Catalog 入口](https://www.ebi.ac.uk/gwas/studies/GCST90435254) | GWAS 汇总：HCM 5,900 病例/68,359 对照，DCM 9,365/1,199,156；原论文 Data availability 指向 GCST90435254–GCST90435267 多个 HCM、MTAG 及 CMR 入口。按表型和 build 逐条核对，不把整个范围当成一张 HCM 表；代码公开不等于个体资料公开。 | 方向相反是群体遗传效应，整体遗传相关约 −0.58（双变量 LDSC；CC-GWAS 方法所述输入为 −0.56）。不预言同一患者从一个病转成另一个，也不是用药或 PGS 临床试验。 |

## 当前研究空白与可检验问题
1. **疾病特异还是终末期共同重构？** 以独立中心和供体作拆分，按疾病阶段、取样位置、肌节基因型、梗阻与药物调整，分别检验 HCM 对非衰竭和 HCM 对 DCM。供体级 pseudobulk 及组成分析双轨；同数据重新注释不是外部验证，RNA 推断纤维化需匹配组织学/空间蛋白。
2. **跨模态、跨人群能否转化？** Bulk/单核/蛋白/代谢物仅在明确样本键后联测；甲基化、共定位和表达关联只能定位候选。PRS 需祖源匹配、外部独立留出，报告校准、鉴别与超声/家系风险基础模型的增量，不在这些汇总数据上声称临床效用。
3. **治疗机制和反应标记。** 临床功能获益不等于某细胞状态逆转；需固定取样时间和病例型、预注册主动对照或适当匹配，按供体检测基因、蛋白和功能响应；难以重复取心肌时先明确替代终点的验证，不能串联不同机构队列为同人治疗轨迹。未核定可直接下载的配对治疗前后人心肌空间研究。
