# 慢性髓性白血病｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-24。成人 BCR::ABL1 阳性慢性髓性白血病（CML）；区分慢性期、进展／急变以及 Ph 阳性急淋、慢性粒单核细胞白血病和其他髓系肿瘤，不将儿科或妊娠个体处方并入。 不替代面诊、诊断或处方。

## 可用数据集｜按分期、分选门与供者挑数据

GSE47927 是治疗前、按表型分选的 CD34+ 造血细胞亚群表达芯片：3 份正常、6 份慢性期、4 份加速期、2 份急变样本，GEO 有 67 条芯片记录；同一个体贡献多个分选群，正常 HSC 样本 GSM1162510 列有患者编号及压缩 CEL 文件。适合比较同一细胞群在分期之间的表达，不是 67 名患者，也不是未分选全骨髓。GSE76312 将单个细胞的 BCR::ABL1 状态与转录组结合，有 2,289 个 GSM，包含 K562 等对照。系列提供整理好的 RPKM（89.6 MB）和细胞注释（45 KB），并链接 SRA；注释实际包含 Cell、BCR_ABL_status、Patient_id、两个阶段字段、批次、比对质量和反应状态。应按匹配的细胞 ID、患者、时期与融合状态组织；RPKM 不是整数 UMI，不能原样输入假定计数的差异模型。 [GSE47927：治疗前分选造血群体芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47927)；[GSE76312：融合分型、单细胞表达及注释](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE76312)；[同细胞融合分型与全转录组研究](https://pubmed.ncbi.nlm.nih.gov/28504724/)。

## 可用数据集｜初诊骨髓的同细胞 RNA/蛋白与免疫受体

GSE236233：作者自 9 名初诊慢性期患者骨髓分选 Lin−CD34+ 与更原始的 Lin−CD34+CD38− 群做 CITE-seq，库中有 17 个 GSM；按治疗 12 个月时的分子反应回看初诊，不能说对每个人做了 12 个月后单细胞测序。GSM7520162 的处理包实际包含 counts.mtx、genes、cells、metadata；提交说明明确不公开原始测序读段，因此 GSE236233_RAW.tar 不是公开 FASTQ。论文正常参照重用 GSE173076，另用 GSE14671 去卷积，不是本批另招正常对照。GSE241842 则在 5 名 CML、2 名正常供者骨髓上分析免疫微环境，23 条 GSM 涉及全骨髓与 CD3+ 等不同测量；样本 GSM7744314 有 features、barcodes 与 matrix.mtx，条码文件实检 4,173 行，只属于该样本。TCR 克隆扩增反映克隆分布，不能单凭相同受体序列或转录状态判断其识别了白血病抗原。 [GSE236233：初诊骨髓 CITE-seq](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE236233)；[GSM7520162：一份初诊 CITE 样本文件](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7520162)；[Warfvinge 等：初诊 CITE-seq 全文、图 1–6 和数据来源](https://elifesciences.org/articles/92074)；[GSE241842：骨髓免疫表达与免疫组库](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241842)；[GSM7744314：一份 CML 骨髓样本](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7744314)；[CML 骨髓单细胞与 TCR 研究](https://pubmed.ncbi.nlm.nih.gov/40612663/)。

## 可用数据集｜从单个集落 DNA 追溯病程，而不是把病例数写成一千

9 位确诊时 22–81 岁的患者贡献 1,013 个单细胞来源的造血集落，培养后全基因组测序，用体细胞变异重建血细胞谱系树。模型估计 BCR::ABL1 相关克隆快速扩增开始于确诊前 3–14 年（文中不确定区间 2–16 年）；是基于这些人及模型的回溯估计，不是人群筛查窗口，更不是任一患者的真实发病日期。EGA 数据集 EGAD00001015473 归属研究 EGAS00001005095，页面公开、个体级数据由数据访问委员会授权，不在 GEO 免费矩阵中。2026 年的期刊勘误修订的是作者贡献而非研究结果。 [Nature：克隆集落全基因组与发病轨迹](https://pubmed.ncbi.nlm.nih.gov/40205062/)；[EGA 受控数据集 EGAD00001015473](https://ega-archive.org/datasets/EGAD00001015473)；[Nature 2026 勘误：作者贡献说明](https://pubmed.ncbi.nlm.nih.gov/42864482/)。

## 研究路线｜把克隆起源、细胞命运和药效连起来

聚合芯片比较的是按表型预先划分的群；单细胞研究可以在一个群内区分融合阳性、阴性与无法判别的细胞。下一步再问相同的 RNA 状态是否也有表面蛋白支持、是否跨患者重现、是否在用药期间仍存在。全基因组的谱系树则回答共同祖先与时间，不能从一张 UMAP 或克隆大小得出药物因果。急变测序研究分析 216 位患者的 136 份急变及 148 份慢性期材料，捕捉到伴随进展的附加异常；136+148 是标本数不是人数，不能默认所有人都有前后配对。去除背景克隆、区分初诊分期和治疗后进展、明确疗效还是毒性导致换药，才谈得上把组学发现与临床终点相连。 [GSE47927：治疗前分选造血群体芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47927)；[同细胞融合分型与全转录组研究](https://pubmed.ncbi.nlm.nih.gov/28504724/)；[Warfvinge 等：初诊 CITE-seq 全文、图 1–6 和数据来源](https://elifesciences.org/articles/92074)；[急变克隆演化：216 名患者](https://pubmed.ncbi.nlm.nih.gov/33990592/)；[Nature：克隆集落全基因组与发病轨迹](https://pubmed.ncbi.nlm.nih.gov/40205062/)。

## 当前研究空白｜哪些证据会改变现有判断？

① 停药前，残存白血病干细胞与免疫控制分别能增加多少预测价值？需要在达到同一深度缓解且执行相同复测计划的患者中采集标本，按患者或中心独立验证，相对于既有 DMR 持续时间和历次 IS 曲线比较校准，而非把同一患者的细胞随机拆成训练/测试。② 诊断时 RNA/ADT 组成与 12 个月反应的关联，是病理差异还是选药、剂量中断和分选偏差？九人的研究适合提出候选，尚不足以决定一线选药。③ 骨髓悬液的细胞通讯推断缺乏原位邻接与功能证据；应分开验证接触、信号和结局，不能把本页悬液数据说成已有空间图谱。④ 新药需以长期急变、总生存、真实停药、生活质量与罕见毒性验证深分子反应的价值，并区分前线、耐药和不耐受者。2026 ASH 的 ASC4START 耐受性结果是独立随机研究的会议更新，不能填补所有长期结局。 [EURO-SKI 停药研究最终分析](https://pubmed.ncbi.nlm.nih.gov/38471049/)；[Warfvinge 等：初诊 CITE-seq 全文、图 1–6 和数据来源](https://elifesciences.org/articles/92074)；[CML 骨髓单细胞与 TCR 研究](https://pubmed.ncbi.nlm.nih.gov/40612663/)；[ASC4FIRST：第 96 周关键次要终点](https://pubmed.ncbi.nlm.nih.gov/41397287/)；[ASH 2026 摘要 801：ASC4START 更新](https://onlineprogram.hematology.org/paper-details.aspx?pid=684002)；[ASC4START 注册（NCT05456191）](https://clinicaltrials.gov/study/NCT05456191)。

## 证据核查范围｜2026-12-24

按中国和 ELN 指南、试验注册、原始论文及会议摘要分层；标签以可定位的地区版本为准。核对四个 GEO 系列的设计、GSM 数和补充文件字段，读取 GSE76312 细胞注释、GSM7520162 样本包目录及 GSM7744314 的条形码；没有下载全套 FASTQ、重建所有表达矩阵或取得 EGA 个体数据。引用的临床数字是原研究的结局，不是本文重新计算。 [中国 2025 版专病指南（中华医学会血液学分会）](https://cs.medjournals.cn/article/en/doi/full/10.3760/cma.j.cn121090-20250923-00437)；[欧洲白血病网 2025 治疗建议及表 4、6](https://www.nature.com/articles/s41375-025-02664-w)；[美国 FDA SCEMBLIX 标签（2026 年 9 月修订）](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215358s015lbl.pdf)；[GSE76312：融合分型、单细胞表达及注释](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE76312)；[GSM7520162：一份初诊 CITE 样本文件](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7520162)；[GSM7744314：一份 CML 骨髓样本](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7744314)；[EGA 受控数据集 EGAD00001015473](https://ega-archive.org/datasets/EGAD00001015473)。

## 可追溯来源

- [中国 2025 版专病指南（中华医学会血液学分会）](https://cs.medjournals.cn/article/en/doi/full/10.3760/cma.j.cn121090-20250923-00437)
- [欧洲白血病网 2025 治疗建议及表 4、6](https://www.nature.com/articles/s41375-025-02664-w)
- [欧洲白血病网实验室检测指南及表 3](https://www.nature.com/articles/s41375-023-02048-y)
- [WHO 第五版：髓系肿瘤分类](https://pubmed.ncbi.nlm.nih.gov/35732831/)
- [ICC 2022 髓系肿瘤及急性白血病分类](https://doi.org/10.1182/blood.2022015850)
- [Rowley：染色体易位](https://pubmed.ncbi.nlm.nih.gov/4126434/)
- [BCR 与 ABL 形成融合转录本](https://pubmed.ncbi.nlm.nih.gov/2989692/)
- [选择性抑制剂的临床前证据](https://pubmed.ncbi.nlm.nih.gov/8616716/)
- [STI571 慢性期Ⅰ期研究](https://pubmed.ncbi.nlm.nih.gov/11287972/)
- [耐药患者材料：激酶区变异或扩增](https://pubmed.ncbi.nlm.nih.gov/11423618/)
- [IRIS 初治慢性期随机研究](https://pubmed.ncbi.nlm.nih.gov/12637609/)
- [分子检测国际标准化建议](https://pubmed.ncbi.nlm.nih.gov/16522812/)
- [ENESTnd 一线尼洛替尼对照试验](https://pubmed.ncbi.nlm.nih.gov/20525993/)
- [DASISION 一线达沙替尼对照试验](https://pubmed.ncbi.nlm.nih.gov/20525995/)
- [法国 STIM 前瞻性停药研究](https://pubmed.ncbi.nlm.nih.gov/20965785/)
- [PACE：泊那替尼在经治 Ph 阳性白血病中的Ⅱ期研究](https://pubmed.ncbi.nlm.nih.gov/24180494/)
- [深度分子反应的实验室判读](https://pubmed.ncbi.nlm.nih.gov/25652737/)
- [IRIS 十年随访（同一随机队列）](https://pubmed.ncbi.nlm.nih.gov/28273028/)
- [同细胞融合分型与全转录组研究](https://pubmed.ncbi.nlm.nih.gov/28504724/)
- [FESTnd：中国初治氟马替尼随机试验](https://pubmed.ncbi.nlm.nih.gov/32928796/)
- [急变克隆演化：216 名患者](https://pubmed.ncbi.nlm.nih.gov/33990592/)
- [ASCEMBL：多线后阿思尼布随机研究](https://pubmed.ncbi.nlm.nih.gov/34407542/)
- [OPTIC：泊那替尼起始策略研究](https://pubmed.ncbi.nlm.nih.gov/34407543/)
- [奥雷巴替尼Ⅰ/Ⅱ期开放研究（另见期刊勘误）](https://pubmed.ncbi.nlm.nih.gov/35982483/)
- [EURO-SKI 停药研究最终分析](https://pubmed.ncbi.nlm.nih.gov/38471049/)
- [ASC4FIRST：初治第 48 周主要分析](https://pubmed.ncbi.nlm.nih.gov/38820078/)
- [ASC4FIRST：第 96 周关键次要终点](https://pubmed.ncbi.nlm.nih.gov/41397287/)
- [ASCO 2026：ASC4FIRST 第 144 周会议摘要](https://doi.org/10.1200/JCO.2026.44.16_suppl.6583)
- [ASH 2026 摘要 801：ASC4START 更新](https://onlineprogram.hematology.org/paper-details.aspx?pid=684002)
- [ASC4FIRST 注册（NCT04971226）](https://clinicaltrials.gov/study/NCT04971226)
- [ASC4START 注册（NCT05456191）](https://clinicaltrials.gov/study/NCT05456191)
- [POLARIS-2 全球后线研究注册](https://clinicaltrials.gov/study/NCT06423911)
- [美国 FDA SCEMBLIX 标签（2026 年 9 月修订）](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215358s015lbl.pdf)
- [中国奥雷巴替尼适应证注册信息（国家医保局所载申报材料）](https://www.nhsa.gov.cn/attach/Ypsn2024/YPSN202400153/YPSN202400153.pdf)
- [阿思尼布中国首次批准：上市持有人公告](https://www.novartis.com.cn/news/nuohuachuangxinyaowuxinbeiliyansuanasinibupianzaihuahuopikaiqimanlistampjingzhunbaxiangzhiliaoxinshidai)
- [Warfvinge 等：初诊 CITE-seq 全文、图 1–6 和数据来源](https://elifesciences.org/articles/92074)
- [CML 骨髓单细胞与 TCR 研究](https://pubmed.ncbi.nlm.nih.gov/40612663/)
- [Nature：克隆集落全基因组与发病轨迹](https://pubmed.ncbi.nlm.nih.gov/40205062/)
- [Nature 2026 勘误：作者贡献说明](https://pubmed.ncbi.nlm.nih.gov/42864482/)
- [EGA 受控数据集 EGAD00001015473](https://ega-archive.org/datasets/EGAD00001015473)
- [GSE47927：治疗前分选造血群体芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47927)
- [GSE76312：融合分型、单细胞表达及注释](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE76312)
- [GSE236233：初诊骨髓 CITE-seq](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE236233)
- [GSE241842：骨髓免疫表达与免疫组库](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE241842)
- [GSM7520162：一份初诊 CITE 样本文件](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7520162)
- [GSM7744314：一份 CML 骨髓样本](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7744314)
