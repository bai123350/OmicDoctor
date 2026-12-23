# 成人创伤后应激障碍（PTSD）｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-23。成人创伤后应激障碍（PTSD）；区分急性应激、复杂性 PTSD、一般临床诊断与职业病认定。儿童和青少年另循发育适配路径。 不替代面诊、诊断或处方。

## 可用数据集：先选组织、对照和统计单位

| 来源与入口 | 实际设计、分母与技术 | 可直接开始做什么／不能做什么 |
|---|---|---|
| [人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y)；[作者数据包：Zenodo 15186498](https://zenodo.org/records/15186498)；[作者分析代码 PTSDsnDLPFC](https://github.com/mjgirgenti/PTSDsnDLPFC) | 人死后背外侧前额叶，111 位供体：36 PTSD、36 重性抑郁（MDD）、39 两者均无。多种测定及队列合计逾 200 万核；发现组单核 RNA 935,371、ATAC 473,033、多组学 119,431，不是每位供体对每种测定均有相同数量。Xenium 验证为 18 份（4 PTSD、4 MDD、10 对照），仅测选定的 366 基因。 | 已查 Zenodo 文件清单：RNA、ATAC、Multiome 三份计数压缩包和一份代码，合计约 18.5 GB；此记录无单列 Xenium 坐标包，不能当作空间数据已下载。可先从论文补表和代码建立供体–测定映射，用核计数做供体内细胞类型聚合。此处未下载大压缩包或重算结果。 |
| [海马 snRNA-seq：GSE313257](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313257)；[人海马单核图谱｜PMID 41550935](https://pubmed.ncbi.nlm.nih.gov/41550935/) | 人死后海马：3 位 PTSD、3 位年龄匹配对照；六个 10x snRNA 样本，论文区分 10 大细胞类群。 | GEO 列出约 2.3 GB 的 Seurat RDS，原始序列入口 SRA/PRJNA1378836；已核文件列项，未载入对象。同为脑并非前额叶的独立同脑区验证；每组仅 3 人，不应用核数量当样本量。与其他脑库的供体重合未核定。 |
| [全血表达：GSE81761](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE81761)；[GSE81761 官方 Series Matrix（gzip）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE81nnn/GSE81761/matrix/GSE81761_series_matrix.txt.gz)；[Rusch：军人血液芯片｜PMID 31039430](https://pubmed.ncbi.nlm.nih.gov/31039430/) | 人外周血 Affymetrix GPL570。基线 39 PTSD、27 无 PTSD；另有随访。实读该矩阵表头的 109 列，样本来源标识映射出 66 列时间点 1、43 列时间点 2，只有 42 个 Subject 编号在两时点均出现。 | 表中是芯片处理表达而非 RNA 原始 counts；可用供体编号、时间点与病例标签建配对表。总共 67 个不同来源编号不能直接写成 67 位完成随访者；剩余仅随访编号是否重编码未核实。两次测量不能拆入训练与验证两边。 |
| [PGC 2024 多祖源 GWAS｜PMID 38637617](https://pubmed.ncbi.nlm.nih.gov/38637617/)；[PGC 研究数据申请入口](https://pgc.unc.edu/for-researchers/data-access-committee/data-access-portal/) | 合并 GWAS 的欧洲祖源部分共 1,222,882 人、其中病例 137,136；另 58,051 名混合祖源个体中病例 13,624。来自既往研究、MVP 与生物样本库，并非均用同一访谈或均有同一创伤暴露。 | 补表可辅读位点和基因优先级；队列级汇总统计及个体基因型按 PGC 数据访问规则申请。不能把原合并样本的子集当独立复制；本轮未取得受控基因型，未检验该分数在中国临床人群中的效用。 |

## 从组织混合信号到细胞与空间：三个证据层次

早期四个前额叶亚区的 bulk RNA 研究观察到抑制性中间神经元相关转录网络变化，并把 ELFN1 推为交汇线索；混合组织信号同时取决于细胞组成与细胞内表达。后来背外侧前额叶单核 RNA/ATAC 研究把线索进一步定位到抑制性神经元、血管内皮及小胶质细胞，区分了 SST 神经元相关变化与内皮中较强的糖皮质激素相关变化。开放染色质位点提示调控可能；不等于已在活体患者中测到持续的激素刺激或证实了干预方向。[Girgenti：死后前额叶转录组｜PMID 33349712](https://pubmed.ncbi.nlm.nih.gov/33349712/) [人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y)

目标空间面板可询问 SST、FKBP5 等候选的变化是否落在相应组织位置，但 366 基因来自预选，未入面板不是“无表达”；空间位置、细胞丰度和单细胞内表达要区别。原论文与早期小型单核资料比较时明确部分供体重叠，不能称全独立验证。六脑区甲基化研究共 171 名各诊断组供体、约 106.6 万位点；其中的细胞型归属借助单核 RNA 参考推断，不是每个细胞已测甲基化。与其他研究的脑库来源需逐项去重。[人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y) [六个脑区 DNA 甲基化研究｜PMID 41192574](https://pubmed.ncbi.nlm.nih.gov/41192574/)

## 当前研究空白：如何才算把“相关”往前推了一步？

1. **易感性还是患病后的改变？** 死后横断面差异无法分辨最初的脑状态、反复暴露、睡眠、抑郁和药物影响。同等暴露人群需在病程早期设时间零点，重复访谈，并记录用药和睡眠；可用既有供体伪 bulk 筛出候选，再由不重叠人群检验关联。不能把多个脑区或多个核算成多个患者。[人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y) [Gilbertson：同卵双生子研究｜PMID 12379862](https://pubmed.ncbi.nlm.nih.gov/12379862/) [后续双生子研究｜PMID 33168198](https://pubmed.ncbi.nlm.nih.gov/33168198/)
2. **脑与血是否测到同一件事？** 血液芯片中的症状改善同步变化可能是睡眠治疗、白细胞组成或时间效应。先在确实配对的编号内评估，再在另一队列比较“创伤暴露但未患病”和“有抑郁但无 PTSD”等对照，并显式调整细胞组成；没有同一个体同步脑、血和纵向症状数据，不能倒推出脑内表达。[Rusch：军人血液芯片｜PMID 31039430](https://pubmed.ncbi.nlm.nih.gov/31039430/) [GSE81761 官方 Series Matrix（gzip）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE81nnn/GSE81761/matrix/GSE81761_series_matrix.txt.gz) [TSPO PET 与独立脑组织对照｜PMID 32398677](https://pubmed.ncbi.nlm.nih.gov/32398677/)
3. **空间复现是否超出已选基因？** 检验前额叶的特定细胞类型信号，需相同解剖层、独立脑库、预注册面板与方向；按供体而非视野推断。海马 3+3 可检验跨区方向是否一致，不足以取代同区复制。[人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y) [海马 snRNA-seq：GSE313257](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313257)
4. **研究能否真正帮助选治疗？** 预后模型应同“暴露、基线严重度、共病及社会支持”等临床信息比较，在外部人群验证校准和净效益。若主张某标志物能选 PE 而非 CPT，得在有两种治疗的研究里检验治疗与标志物交互；单组治疗前后分差或与成像变化相关，只是初步线索。[Schnurr：PE 与 CPT 主动对照｜PMID 35044471](https://pubmed.ncbi.nlm.nih.gov/35044471/) [DBR 对候补名单的随机试验及 7 T 成像，2026-12-11](https://www.nature.com/articles/s44220-026-00756-9) [PGC 2024 多祖源 GWAS｜PMID 38637617](https://pubmed.ncbi.nlm.nih.gov/38637617/)

2026-12-23 核对范围：国内规范与专科指南出版记录、职业标准、WHO、VA/DoD、NICE、FDA、PubMed/Europe PMC 原始研究、GEO、Zenodo 和注册记录。检索词包括“创伤后应激障碍／PTSD、急性／复杂性、CAPS、imaging、GWAS、single-nucleus、spatial、randomized、correction/retraction”。大矩阵、受控样本、原图像未下载复算；本节不证明所有可用资料均已穷尽，也不提供个人诊断。

## 可追溯来源

- [国家卫健委：精神障碍诊疗规范（2020 年版），印刷页 240–247](https://www.nhc.gov.cn/cms-search/downFiles/763f4289c2304524a429b79370cb56f3.pdf)
- [人卫：中华医学会精神病学分会《中国创伤后应激障碍防治指南（2024版）》书目](https://wap.pmphmall.com/gdsdetail/653453-332050)
- [中国职业卫生标准 GBZ 337—2025 原文](https://www.nhc.gov.cn/wjw/pyl/202504/cc79eb35af324488bc1ba698cd868d85/files/1746003003172_89544.pdf)
- [WHO：创伤后应激障碍](https://www.who.int/news-room/fact-sheets/detail/post-traumatic-stress-disorder)
- [WHO：ICD-11 临床描述与诊断要求（CDDR）](https://www.who.int/publications/i/item/9789240077263)
- [美国国家 PTSD 中心：DSM-5 与 DSM-5-TR](https://www.ptsd.va.gov/professional/treat/essentials/dsm5_ptsd.asp)
- [美国国家 PTSD 中心：PTSD 的诊断沿革](https://www.ptsd.va.gov/professional/treat/essentials/history_ptsd.asp)
- [美国国家 PTSD 中心：PCL-5 的用途与计分](https://www.ptsd.va.gov/professional/assessment/adult-sr/ptsd-checklist.asp)
- [美国国家 PTSD 中心：CAPS-5 的施测和解释](https://www.ptsd.va.gov/professional/assessment/adult-int/caps.asp)
- [美国 VA/DoD 2023 指南、流程与患者材料](https://www.healthquality.va.gov/guidelines/mh/ptsd/)
- [美国国家 PTSD 中心：药物证据与标签边界](https://www.ptsd.va.gov/professional/treat/txessentials/clinician_guide_meds.asp)
- [英国 NICE NG116：建议原文](https://www.nice.org.uk/guidance/ng116/chapter/recommendations)
- [FDA 分类决定 DEN250013：Modius Spero](https://www.accessdata.fda.gov/cdrh_docs/pdf25/DEN250013.pdf)
- [中国社区流行病学调查｜PMID 37290364](https://pubmed.ncbi.nlm.nih.gov/37290364/)
- [美国全国共病调查｜PMID 7492257](https://pubmed.ncbi.nlm.nih.gov/7492257/)
- [Bryant：急性应激障碍随机试验｜PMID 9803707](https://pubmed.ncbi.nlm.nih.gov/9803707/)
- [Brady：舍曲林随机试验｜PMID 10770145](https://pubmed.ncbi.nlm.nih.gov/10770145/)
- [Gilbertson：同卵双生子研究｜PMID 12379862](https://pubmed.ncbi.nlm.nih.gov/12379862/)
- [后续双生子研究｜PMID 33168198](https://pubmed.ncbi.nlm.nih.gov/33168198/)
- [女性军人 PE 对比主动治疗｜PMID 17327524](https://pubmed.ncbi.nlm.nih.gov/17327524/)
- [汶川震后社区筛查和精神科访谈｜PMID 23337407](https://pubmed.ncbi.nlm.nih.gov/23337407/)
- [ENIGMA-PGC 多中心 MRI｜PMID 29217296](https://pubmed.ncbi.nlm.nih.gov/29217296/)
- [PACT 哌唑嗪随机试验｜PMID 29414272](https://pubmed.ncbi.nlm.nih.gov/29414272/)
- [Girgenti：死后前额叶转录组｜PMID 33349712](https://pubmed.ncbi.nlm.nih.gov/33349712/)
- [Rusch：军人血液芯片｜PMID 31039430](https://pubmed.ncbi.nlm.nih.gov/31039430/)
- [Schnurr：PE 与 CPT 主动对照｜PMID 35044471](https://pubmed.ncbi.nlm.nih.gov/35044471/)
- [PGC 2024 多祖源 GWAS｜PMID 38637617](https://pubmed.ncbi.nlm.nih.gov/38637617/)
- [PGC 研究数据申请入口](https://pgc.unc.edu/for-researchers/data-access-committee/data-access-portal/)
- [人脑 DLPFC 单核转录、染色质与空间研究｜PMID 40533550](https://www.nature.com/articles/s41586-025-09083-y)
- [作者数据包：Zenodo 15186498](https://zenodo.org/records/15186498)
- [作者分析代码 PTSDsnDLPFC](https://github.com/mjgirgenti/PTSDsnDLPFC)
- [人海马单核图谱｜PMID 41550935](https://pubmed.ncbi.nlm.nih.gov/41550935/)
- [海马 snRNA-seq：GSE313257](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE313257)
- [全血表达：GSE81761](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE81761)
- [GSE81761 官方 Series Matrix（gzip）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE81nnn/GSE81761/matrix/GSE81761_series_matrix.txt.gz)
- [六个脑区 DNA 甲基化研究｜PMID 41192574](https://pubmed.ncbi.nlm.nih.gov/41192574/)
- [DBR 对候补名单的随机试验及 7 T 成像，2026-12-11](https://www.nature.com/articles/s44220-026-00756-9)
- [DBR 原试验注册 NCT04317820](https://clinicaltrials.gov/study/NCT04317820)
- [TSPO PET 与独立脑组织对照｜PMID 32398677](https://pubmed.ncbi.nlm.nih.gov/32398677/)
