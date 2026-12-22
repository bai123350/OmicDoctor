# 精神分裂症｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-22。以成人精神分裂症为主；首次精神病性发作是评估起点，并非最终诊断。精神分裂症不等于分离性身份障碍。与分裂情感性障碍、心境障碍及物质或躯体疾病导致的症状分开。核查截至 2026-12-22。 不替代面诊、诊断或处方。

## 可用数据集：从问题选材料，不用细胞数替代人数

| 数据与原始论文 | 人群、组织、技术及比较 | 实际可用层级与边界 |
|---|---|---|
| [GSE53987](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE53987) / [Lanz](https://pubmed.ncbi.nlm.nih.gov/31123247/) | 人脑尸检；精神分裂症、双相障碍、重性抑郁、对照各 19 位的来源设计，前额叶、海马、纹状体芯片。实读 [Series Matrix 表头](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE53nnn/GSE53987/matrix/GSE53987_series_matrix.txt.gz) 的 205 条组织记录：按“病例／对照”，海马 15／18、前额叶 BA46 15／19、纹状体 18／18；其余为双相或抑郁。不要把 19 人的来源设计误写成每脑区每组都 19。 | GEO 样本 GSM1304884（对照海马）列出约 4.5 MB 的 CEL.gz。为组织平均信号而非单细胞；配组不等于同一供体，分析跨脑区要按供体去重。 |
| [GSE21138](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE21138) / [Narayan](https://pubmed.ncbi.nlm.nih.gov/18778695/) | 人尸检前额叶 BA46，病例按病程长短分层，各层配年龄、性别相近对照。实读 [Series Matrix 表头](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE21nnn/GSE21138/matrix/GSE21138_series_matrix.txt.gz) 共 59 条 BA46 芯片记录；按“病例／对照”，短病程 8／7、中病程 14／14、长病程 8／8。对照为匹配分组，不是“有该病程的健康人”。实际配对键需再核，不能从顺序推断。 | GSM528884 列有长病程及组织 pH、CEL.gz。不是一个人从首发随访至慢性期，也不是药前药后比较。 |
| [单核原始论文](https://doi.org/10.1126/science.adg5136) / [原归档 DOI](https://doi.org/10.7303/syn25922167) | 人尸检前额叶：McLean 病例 24、对照 24；Mount Sinai 病例 41、对照 51，合计 65＋75 位供体。10x 单核 RNA 测序；两个组织库分别建队列，神经元及胶质细胞可分层比较。 | PsychENCODE 已将历史数据迁至 NIMH NDA；个体数据看具体 collection 及授权，公开汇总与可申请的供体级数据分开。未核到每个具体文件的权限或下载完整矩阵；重复发表于联盟门户不代表第二次验证。 |
| [2026 跨祖源 GWAS 论文和汇总浏览器](https://www.nature.com/articles/s41586-025-10000-6) | 含美国退伍军人 MVP 等群体，按祖源分层与联合分析；基因型和电子病历并不是脑组织转录组。 | 文章列分祖源的 LocusZoom 结果供浏览；汇总效应不是个体原始表型，也不能直接预测门诊转归。不同联盟研究可能复用样本，独立性应以队列清单为准。 |

本轮核对论文、归档和文件条目，通过两个 GEO 压缩矩阵的公开表头复核组织／诊断计数，未下载整套表达数据、重算表达差异或转载患者矩阵。 [GSM1304884：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1304884)；[GSM528884：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM528884)；[PsychENCODE 项目现行数据访问说明](https://www.psychencode.org/data)。

## 单核结果怎样与整块组织相互解释

整块皮层的表达均值既受各细胞类型数量影响，也受每类细胞表达水平影响。Ruzicka 等在两个队列中都分析人类前额叶，发现兴奋性神经元的转录差异突出，涉及神经发育、突触相关通路。某类型显著基因多，不等于“每个患者该类细胞都受损”或可测出患病时间。可先在一队列按供体、细胞类型汇总表达，另一队列以相同注释和基因集合复核方向；处理脑区、年龄、死后间隔、药物暴露、性别等差异，把组内变异与跨队列一致性同时展示。 [Ruzicka 等：两个独立队列的单核转录组](https://doi.org/10.1126/science.adg5136)；[PsychENCODE 项目现行数据访问说明](https://www.psychencode.org/data)；[Lanz：三脑区四诊断组比较](https://pubmed.ncbi.nlm.nih.gov/31123247/)。

## 当前研究空白：如何区分病程、治疗暴露与取材效应

脑库样本只有死亡时的一个时间点。GSE21138 的短病程组与长病程组不是同一人；病例的年龄、治疗史或死亡前状态可能不同。一个可检验问题是：BA46 的候选表达差异能否在独立脑库、年龄和组织质量相近的供体中复现？先登记基因集合和比较方向，再按供体检验，不能把单核拆成数万个独立受试者。如需推断首发后的轨迹，应另外招募首发队列纵向测量，并说明可重复采集的血液指标不是直接测得的脑组织表达。 [GSE21138：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE21138)；[Narayan：不同病程的脑组织研究](https://pubmed.ncbi.nlm.nih.gov/18778695/)；[Ruzicka 等：两个独立队列的单核转录组](https://doi.org/10.1126/science.adg5136)。

## 当前研究空白：从跨祖源发现到临床可用还缺哪一步

在一个人群的病例对照研究里，基因评分能区分部分病例和对照，并不等于可以筛查普通人群或区分首发躁狂、物质相关精神病和精神分裂症。在新的独立临床中心，纳入连续就诊的首发精神病性症状人群，按人而非按样本拆分，冻结评分并对照常规病史评估，追踪最终诊断和功能，报告校准、阳性预测值、误诊代价及不同祖源结果。未经这一层验证，不将多基因或 CNV 信号用于常规筛查、筛选生育或给患者分配药物。 [东亚与欧洲人群比较 GWAS](https://pubmed.ncbi.nlm.nih.gov/31740837/)；[PGC 287 个位点](https://pubmed.ncbi.nlm.nih.gov/35396580/)；[东亚人群罕见 CNV 研究](https://pubmed.ncbi.nlm.nih.gov/42728386/)。

## 当前研究空白：急性量表变化能否预测长期功能

5 周安慰剂对照可回答短期症状是否平均改善。EMERGENT-5 则是 52 周无随机对照的开放研究，566 人至少接受一次研究药；其结果可描述随访与耐受性，但药物选择、退出及缺失可能影响估计。要比较长期复发、功能恢复和患者重视的副作用，应在相似基线、真实疗程和明确对照下做前瞻性研究。既往组学样本不含这些入组者的配套疗效数据，不能把两套数据拼成伴随诊断或“药后脑细胞图”。 [EMERGENT-3 随机试验](https://pubmed.ncbi.nlm.nih.gov/38691387/)；[EMERGENT-5 开放随访](https://pubmed.ncbi.nlm.nih.gov/41506001/)；[RAISE-ETP 首发综合照护](https://pubmed.ncbi.nlm.nih.gov/26481174/)。

## 可追溯来源

- [国家卫健委《精神障碍诊疗规范（2020年版）》](https://www.nhc.gov.cn/cms-search/downFiles/763f4289c2304524a429b79370cb56f3.pdf)
- [中华医学会精神医学分会《中国精神分裂症防治指南（2025版）》出版信息](https://detail.youzan.com/show/goods?alias=36430o2aznwarvk&from_source=gbox_seo)
- [WHO ICD-11 临床描述与诊断要求](https://iris.who.int/bitstream/handle/10665/375767/9789240077263-eng.pdf)
- [NICE CG178 成人精神病和精神分裂症诊疗建议](https://www.nice.org.uk/guidance/cg178/chapter/recommendations)
- [美国 VA/DoD 首次精神病性发作和精神分裂症指南](https://healthquality.va.gov/HEALTHQUALITY/guidelines/MH/scz/VA-DoD-CPG-Schizophrenia-CPG_Finalv231924.pdf)
- [VA 难治性精神分裂症随机试验](https://pubmed.ncbi.nlm.nih.gov/9295240/)
- [InterSePT 自杀行为研究](https://pubmed.ncbi.nlm.nih.gov/12511175/)
- [CATIE 慢性精神分裂症试验](https://pubmed.ncbi.nlm.nih.gov/16172203/)
- [RAISE-ETP 首发综合照护](https://pubmed.ncbi.nlm.nih.gov/26481174/)
- [ISC 多基因风险与双相障碍](https://pubmed.ncbi.nlm.nih.gov/19571811/)
- [PGC 108 个风险位点](https://pubmed.ncbi.nlm.nih.gov/25056061/)
- [补体 C4 遗传结构研究](https://pubmed.ncbi.nlm.nih.gov/26814963/)
- [东亚与欧洲人群比较 GWAS](https://pubmed.ncbi.nlm.nih.gov/31740837/)
- [PGC 287 个位点](https://pubmed.ncbi.nlm.nih.gov/35396580/)
- [SCHEMA 十个外显子组风险基因](https://pubmed.ncbi.nlm.nih.gov/35396579/)
- [Narayan：不同病程的脑组织研究](https://pubmed.ncbi.nlm.nih.gov/18778695/)
- [Lanz：三脑区四诊断组比较](https://pubmed.ncbi.nlm.nih.gov/31123247/)
- [EMERGENT-3 随机试验](https://pubmed.ncbi.nlm.nih.gov/38691387/)
- [EMERGENT-5 开放随访](https://pubmed.ncbi.nlm.nih.gov/41506001/)
- [东亚人群罕见 CNV 研究](https://pubmed.ncbi.nlm.nih.gov/42728386/)
- [Ruzicka 等：两个独立队列的单核转录组](https://doi.org/10.1126/science.adg5136)
- [论文原归档标识 syn25922167](https://doi.org/10.7303/syn25922167)
- [PsychENCODE 项目现行数据访问说明](https://www.psychencode.org/data)
- [跨祖源精神分裂症 GWAS 及汇总结果入口](https://www.nature.com/articles/s41586-025-10000-6)
- [GSE53987：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE53987)
- [GSE21138：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE21138)
- [GSM1304884：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM1304884)
- [GSM528884：GEO 官方记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM528884)
- [FDA 批准 Cobenfy 用于成人精神分裂症](https://www.fda.gov/news-events/press-announcements/fda-approves-drug-new-mechanism-action-treatment-schizophrenia)
- [FDA 取消氯氮平 REMS 的安全公告](https://www.fda.gov/drugs/drug-safety-communications/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine)
- [上市许可方公布中国批准信息](https://zailab.gcs-web.com/zh-hans/news-releases/news-release-details-85)
