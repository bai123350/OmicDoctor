# 成人原发性 IgA 肾病｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-19。限成人原发性 IgA 肾病；不将 IgA 血管炎肾炎、继发性沉积、儿童或移植后复发混作同一治疗人群。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 可用数据集与访问状态

|数据与原文|物种、材料和设计|可拿到什么；不能怎么数|
|---|---|---|
|[GSE171314](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE171314) · [Tang 等](https://pubmed.ncbi.nlm.nih.gov/33936064/)|人肾活检，scRNA-seq；本次登记 4 名 IgAN、1 名对照，5 个 GSM。|GEO 列 36.5 MB TXT 汇总包和 SRA SRP313266，包名 RAW.tar 不表示 FASTQ。先核样本与细胞条形码；单个对照不足以刻画健康个体差异。|
|[GSE311745](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE311745) · [原文方法](https://pmc.ncbi.nlm.nih.gov/articles/PMC13625424/)|人肾小球 GeoMx；韩国单中心，3 名 E0、4 名 E1、4 名肾肿瘤切除者的病理正常组织对照。选择肾功能保留、未接受免疫抑制的病例，明显萎缩/间质纤维化及相关新月体病例被排除。|34 条区域记录并非 34 人，亦非每个细胞。GEO 列 raw_count.csv.gz（461 KB）、Slide_Assignment.xlsx（11 KB）及 SRA；先核区域、切片、供体、病理标签。展示的区域表达不是全切片单细胞坐标。|
|[GSE141295](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE141295) · [原文](https://pubmed.ncbi.nlm.nih.gov/32954852/)|人肾小球手工显微切割 bulk RNA-seq；14 名较保留肾功能的 IgAN 患者（eGFR ≥60、UPCR <3 g/g）和 10 份肾癌切除非瘤皮质对照。|GEO 列处理 TXT 汇总包 5.6 MB，SRA SRP234438 另查测序文件；bulk 混合多个细胞，肿瘤切除对照不等于随机健康供体。不可与 GeoMx 的对照直接拼作同一批。|

本轮核对研究及公开归档清单，未下载矩阵、保护性原始资料或重跑差异分析。三项不是同一个人的三种模态；没有证据可将人一一匹配。在上述队列中未核实跨研究供体去重键。优先在各自设计内比较，再做方向或效应量迁移。

## 当前研究空白与可检验问题

1. **E1 的信号是细胞增多，还是同类细胞状态改变？**GeoMx 的肾小球选区混合多种细胞，且 E1 组仅 4 名供体。先做供体层面汇总并留一供体检验，比较经过炎性细胞密度校正的差异；用另一中心同类病理与染色或原位表达验证。Tang 的单细胞图谱可供注释，不可当成同一病灶的直接定位或药物验证。[GeoMx](https://pubmed.ncbi.nlm.nih.gov/42410511/)；[单细胞](https://pubmed.ncbi.nlm.nih.gov/33936064/)。
2. **组织信号能否在既有指标之上更早预测肾功能下降？**以基线蛋白尿、eGFR、血压、MEST 和治疗暴露为参照，对未参与发现的人群预先锁定候选和随访终点；按患者而不是每条 ROI 或每个细胞计算效应。肾功能保留的切割队列不能直接外推晚期患者；先核临床结局可得性。[切割队列](https://pubmed.ncbi.nlm.nih.gov/32954852/)；[国际预测工具](https://pubmed.ncbi.nlm.nih.gov/30980653/)。
3. **治疗反应标志物能否区分通路，而非仅反映基线风险？**比较前先对齐患者、采样时间、背景治疗及检测方法；用具备相应随机对照和纵向样本的研究验证预设的治疗×标志物交互。这三个组织归档并非 APPLAUSE 或 ORIGIN 3 的配套随机生物标志物队列；不能拼出给药前后的“虚拟病人”，亦不能用不同试验的 eGFR 斜率给药物排名。[APPLAUSE](https://pubmed.ncbi.nlm.nih.gov/41910396/)；[ORIGIN 3](https://pubmed.ncbi.nlm.nih.gov/42911181/)。
相关专题：[慢性肾脏病](../chronic-kidney-disease/README.md) · [高血压](../hypertension/README.md) · [系统性红斑狼疮（SLE）](../systemic-lupus-erythematosus/README.md)。
