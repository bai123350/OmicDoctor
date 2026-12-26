# 男性雄激素性脱发｜单细胞、空间、多组学与研究空白

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向研究时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 核对：2026-12-26。限成人男性雄激素性脱发；科普与科研证据草稿，不替代诊断或个人处方。

## 从毛囊中的位置，读到分析中的“细胞类型”

生长期毛囊是分层器官。隆突（bulge）含干细胞群，毛球中的毛母质围绕真皮乳头，毛母质细胞及其后代参与形成毛干和内根鞘；外根鞘和外围结缔组织鞘不同。整块头皮还含成纤维细胞、血管、免疫及表皮细胞。一个组织中某基因变高，可能是单个细胞表达上升，也可能只是来源细胞在所取样本中更多。[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)、[Luo 研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464553/)、[Michel 等，2017](https://pubmed.ncbi.nlm.nih.gov/28403520/)

**第一条证据链：机械环境。** Li 等把患者内额部/枕部、患者/不同人健康额部这两个比较分开，观察生长期早期微小化毛囊。图 2 以染色定位上隆突 CD200 富集的干细胞和下隆突 CD34 富集的祖细胞；RNA velocity 对状态流向的推断不是人类谱系示踪。后续证据来自离体人毛囊及人源化小鼠模型：结缔组织鞘（CTS）收缩与机械敏感通道 PIEZO1、祖细胞凋亡及毛母质/外根鞘增殖受抑有关；抑制收缩在模型中改善毛囊生长。**对照是模型系统，不是患者随机对照试验**，不能把 ML-7 写成已获批生发药。[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)、[Li 等，2026](https://pubmed.ncbi.nlm.nih.gov/41748637/)

**第二条证据链：分子微环境。** Luo 等以三位患者的前额/枕部毛囊绘图，区分毛囊内层、毛母质和外层状态；图 3D–G 结合标志物、富集和推断轨迹。文中比较提示 WNT5A 信号降低，相关 ATF3/FOSB 转录程序改变；功能保护证据出自模型，不代表可以用外周血 WNT5A 决定患者疗法。其 BG（隆突）注释和 Li 论文按上下隆突分群的分辨率不同，同一个 CD34 不能让两个图谱的标签自动一一对应。[Luo 研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464553/)、[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)

**怎样读别人给的标签。** HFSCs 常指毛囊干细胞；HG-like progenitors 是“毛芽样祖细胞”，并不是被实际追踪到的细胞命运；HM 在 Li 文中指 hair matrix（毛母质）。导入别人对象时先查原文标签字典、物种、毛囊周期和解剖来源，再检查多个标志物与供者分布。不要凭缩写将某数据集的三群串成已证实的“HFSC → HG → HM”。单细胞推断的配体–受体也只提示候选通信，不等于蛋白接触。[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)、[Luo 研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464553/)

## 可用数据集与访问状态

优先从下表的两个小型芯片系列比对设计：一个是同人两个部位，另一个是相同部位的不同人。两者不能通过“统一样本名”变成同一对照设计。原始序列、处理矩阵、研究登记、形态图和元数据各自列出；公开网页不等于患者级原始数据可下载或可商用。

| 研究／入口 | 物种、组织、人数与技术 | 现在能获取什么；如何正确使用 |
|---|---|---|
| [GSE36169](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE36169) · [Garza 等，2012](https://pubmed.ncbi.nlm.nih.gov/22440736/) | 人，5 位 AGA 患者，头皮有毛区与秃发区各 1 份，**10 张 Affymetrix GPL96 芯片**。不是 5 名患者加 5 名健康对照。 | 已实际解压并核对 [GSE36169 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE36nnn/GSE36169/matrix/GSE36169_series_matrix.txt.gz)：12,785 探针行 × 10 列；元数据中每个受试者号出现两次。先按受试者配对、正确映射探针，然后估计部位差；是组织表达强度，不能直接用 DESeq2。 |
| [GSE90594](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE90594) · [Michel 等，2017](https://pubmed.ncbi.nlm.nih.gov/28403520/) | 人，单中心、年轻白人男性，头顶穿刺：14 例早发进展性 AGA 与 14 位无明显脱发对照；**28 名不同人**，病例在脱发边缘取材，非同人配对。Agilent GPL17077。 | 已实际解压 [GSE90594 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE90nnn/GSE90594/matrix/GSE90594_series_matrix.txt.gz)：50,683 探针行 × 28 列；样本按 alopecia／healthy 各 14。有处理表达与原始补充档；本轮仅核处理矩阵。2026 血浆蛋白论文复用这一批**芯片**，其局部验证不是另一批新增供者，也不是 RNA-seq counts。[UKB 血浆蛋白研究](https://pubmed.ncbi.nlm.nih.gov/41752186/) |
| [HRA005629（受控）](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA005629) · [Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/) | 人生长期毛囊：4 位男性患者各取前额受累区和枕部非秃区（8 份）；另 4 位健康男性额部（4 份），共 **12 个 scRNA 样本／76,368 个质控后细胞**。 | 单细胞数据由 GSA-Human 标为受控，须按 DAC 条件申请，未申请、未下载。患者内 B–NB 兼有额/枕的部位差；B–健康额部则是不同人比较。不能将 12 个样本当作 12 个独立患者。 |
| [HRA012638](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA012638) · [Li 原文数据可用性（第 16 页）](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/pdf/#page=16) | 同一论文但不同模态：**一位健康男性**额部含生长期毛囊头皮的 Stereo-seq，并非 AGA 病灶空间队列。 | 原文列出归档号；本轮未核文件清单、表达矩阵、坐标或开放许可，不声称已获原始文件。单细胞用于空间注释，不是独立患者重复。不能把这张切片做“患病与健康”的空间差异。 |
| [PRJNA1252963](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1252963) · [Luo 等，2026](https://pubmed.ncbi.nlm.nih.gov/42584938/) · [Luo 作者代码与样本表](https://github.com/KeFang2004/ScRNAseq-of-AGA) | 人，3 名 AGA 患者植发时的前额/枕区毛囊配对，6 份 10x 单细胞记录；“不秃部位”来自同一患者，不是健康供者。 | NCBI 登记 **6 SRA experiments、6 BioSamples，约 0.22 TB 原始数据**；[作者主脚本](https://github.com/KeFang2004/ScRNAseq-of-AGA/blob/main/Main_scRNA_analysis.R)读取六份矩阵。有样本表和代码，不等于计数或现成 Seurat 注释对象已经公开核验；本轮不下载 reads。细胞内重复不是生物重复。 |
| [GSE212447](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE212447) · [Ober-Reynolds 等，2023](https://pubmed.ncbi.nlm.nih.gov/37500727/) · [头皮染色质图谱代码](https://github.com/GreenleafLab/scScalpChromatin) | **参考资料而非 AGA 病例**：人头皮，RNA 子系列 10 GSM：4 活动性斑秃、3 健康穿刺、3 手术边缘对照。全研究还做 scATAC，不应将所有模态的设计人数搬进此 RNA 表。 | 已读取 [GSE212447 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE212nnn/GSE212447/matrix/GSE212447_series_matrix.txt.gz)，有 10 个样本列但表达表为 **0 行**；真正逐样本的 MTX、features、barcodes 在补充文件中，合计 TAR 标示约 510.2 MB。可先看 [GSM6532924 健康头皮穿刺 RNA](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6532924)。同研究有新鲜/冻存差异及分选影响，不直接转移细胞比例。 |
| 人群血浆／临床：[UKB 血浆蛋白研究](https://pubmed.ncbi.nlm.nih.gov/41752186/)、[UK Biobank 访问申请](https://www.ukbiobank.ac.uk/enable-your-research/apply-for-access/) | UKB 24,069 名成年男性，4 档自报脱发，2,911 蛋白；不是 24,069 份头皮活检或前额–枕部配对，外部转录比较采用上文 GSE90594。 | UKB 个体表型/蛋白数据按项目申请，不转存。本轮核对论文方法和结果，未获取个体数据、未独立重跑模型。表型是否可迁移到年轻男性、医生分级或治疗反应需另验。 |

**文件级复核（2026-12-26）。** 两套芯片与斑秃子系列的压缩 series matrix 实收分别为 643,101、3,491,165、3,930 字节；在解压表头与表尾之间数探针记录，并检查 GEO 表型、平台和配对列。探针数不是独立基因数；行不是 UMI，不能取整冒充原始 counts。未重做差异表达、合并两套芯片或搬运患者级文件。[GSE36169 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE36nnn/GSE36169/matrix/GSE36169_series_matrix.txt.gz)、[GSE90594 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE90nnn/GSE90594/matrix/GSE90594_series_matrix.txt.gz)、[GSE212447 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE212nnn/GSE212447/matrix/GSE212447_series_matrix.txt.gz)

## 当前研究空白：可以怎样验证

1. **病变效应能否同正常解剖差异分开？** 额部 B 与枕部 NB 的同人配对控制了人，但没控制解剖部位。独立招募分级明确的病例和匹配健康人，各自在额部与枕部取材，记录毛囊周期、药物和技术批次；以供者为独立单位，用部位×病种交互比较。现有健康额部参照只能部分解除混杂，不能补出健康枕部。[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)、[Luo 研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464553/)
2. **“祖细胞减少”是状态改变、分离偏倚还是解剖缺失？** 解离后的 RNA 簇比例随取材深度、毛囊周期、活细胞选择和总分母改变。应在独立患者同一毛囊相邻截面测定位蛋白，按毛囊长度/区带量化，并在有供者标识的单细胞数据上成对比较；切面和细胞不能当作独立患者。健康 Stereo-seq 单张不足以回答病区空间是否变形。[Garza 等，2011](https://pubmed.ncbi.nlm.nih.gov/21206086/)、[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)
3. **CTS–PIEZO1 与 WNT5A–ATF3–FOSB 是并行、上下游还是独立现象？** 两篇分别从机械鞘、干细胞生态位切入。先在新供者中盲法定位候选状态，报告相同部位、周期和严重度下的复现方向；再把离体/动物的作用终点与人群随访分开。尚无据以选择个体治疗的前瞻性人群证据，不将两篇拼成同一条已证实因果链。[Li 单细胞／空间全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13062005/)、[Luo 研究全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13464553/)
4. **血浆信号预示进展还是只是与年龄和基线严重度同行？** 用医生分级、固定部位重复照片和时间明确的血浆复测，预注册主终点；以人而非蛋白为分母，按基线年龄、药物、祖源作外部校准并与仅用分级的模型比较。GSE90594 对部分 RNA 的方向支持不等于独立血浆样本验证或对治疗获益的预测。[UKB 血浆蛋白研究](https://pubmed.ncbi.nlm.nih.gov/41752186/)、[GSE90594](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE90594)
5. **短期靶区毛数是否转化为持续、患者重视的改善？** 不同试验的面积、次要照片分析、等级和主观满意度并不相同。预设持续治疗/停药后的时间窗、患者感受及长期安全，分别报告所有随机者与完成者；不要把 24 周无差异的罕见风险推成无风险，也不要只报告应答者延伸期。[欧洲喷雾剂 III 期试验](https://pubmed.ncbi.nlm.nih.gov/34634163/)、[中国喷雾剂 III 期试验](https://pubmed.ncbi.nlm.nih.gov/40090937/)、[Penha 等，2024](https://pubmed.ncbi.nlm.nih.gov/38598226/)、[SCALP 2 登记 NCT05914805](https://clinicaltrials.gov/study/NCT05914805)


## 检索与更新范围

截至 2026-12-26 核查中文指南（雄激素性秃发／男性型脱发）、PubMed/Europe PMC（androgenetic alopecia、male pattern baldness、single-cell、spatial、plasma proteomics）、GEO、GSA-Human、SRA BioProject、作者代码，以及试验注册和中美欧药物信息。优先读原始研究、方法、原始归档和勘误；部分早期临床论文仅核摘要及标签，不作未见亚组推断。没有系统评价式穷尽检索，不以未取得受控文件推断数据不存在。后续优先补新患者空间供者、跨祖源验证、纵向成像与监管说明书版本。
