# 成人慢性乙型肝炎｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据索引](datasets-and-gaps.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 中文证据草稿，最近核对 2026-12-25。适用于理解成人慢性乙型肝炎病毒感染，不把急性乙肝、单纯代谢性脂肪肝或已确诊肝癌混为同一对象。不是个人诊断或处方。

## 可用数据集：先数人，再数样本，最后才数细胞
| 数据及论文 | 生物学分母与对照 | 能用到的文件、用途和限制 |
|---|---|---|
| [GSE84044](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE84044)；[原始研究](https://pubmed.ncbi.nlm.nih.gov/28262670/) | 124 名慢乙肝患者的 124 份人肝活检；按 Scheuer 炎症级别 G、纤维化分期 S 描述，而非设有 124 份健康肝对照。 | Affymetrix HG-U133 Plus 2.0 全组织芯片；GEO 登记 515.8 MB 的 CEL 归档及处理值。适合问同一炎症等级中瘢痕相关信号是否仍与 S 相关，不是单细胞计数。|
| [GSE182159](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE182159)；[原始研究](https://pubmed.ncbi.nlm.nih.gov/35361683/) | 原研究 23 人，46 份肝/血样本，约 243,000 个细胞；6 名原文所谓免疫耐受期、5 名活动期、3 名急性恢复、3 名慢性恢复、6 名未感染对照。不是 23 名活动性患者。 | 处理表达 TXT 压缩归档约 2.4 GB；尽管名为 RAW.tar，提交者明确 GEO 不提供原始测序文件。先按原论文核对组织、状态、供者和重复文库，不要用 GSM 数倒推独立病人数。|
| [GSE243367](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE243367)；[论文](https://pubmed.ncbi.nlm.nih.gov/37968095/) | 18 位受试者肝活检：4 位 HBeAg 阳性、5 位 HBeAg 阴性、6 位在治、3 位已清除 HBsAg。9 条 GEO 样本各含两位研究对象的组织，论文报告 13,059 个组织内空间点。不是 9 人，也不是 13,059 人。 | Visium 宿主基因表达 MTX、条码、特征、组织坐标、图像和比例尺；系列归档 220.6 MB。适合核查宿主炎症/纤维化表达的局部分布。一个点可混合多种细胞；没有对供者区域的可靠归属时不能做供者级推断。|

## 一个空间数据最容易做错的连接
[GSM7784330](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7784330) 标题同时有 EP1 与 EN1，对应两名来自不同临床组的人。如果把整张表都标记为“阳性组”，会把另一人的组织也归过去。同理，[GSM7784336](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7784336) 同时有 OT5 与 OT6，即便组别相同，也不是一位患者的两次独立随访。该条目列出 MTX、barcodes、features、组织位置 CSV、比例尺 JSON 和组织影像。先确认**同一文库内**表达列与坐标条码的一一关系，再回到原始组织图和作者的区域说明建立“点→组织块→人”映射；不能只按坐标左右或标题顺序猜。若作者映射不足，该图可用于空间可视化，不纳入跨人检验。本轮实际读取 OT5/OT6 的两份公开压缩小文件：[位置表](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7784nnn/GSM7784336/suppl/GSM7784336_OT5OT6_tissue_positions_list.csv.gz)与[表达条码表](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7784nnn/GSM7784336/suppl/GSM7784336_OT5OT6_barcodes.tsv.gz)。坐标表 4,992 个阵列位置，其中标为组织内的 1,574 个不同条码，与表达条码表的 1,574 个不同条码完全一致。这个连接只证实条码层，不等于我们已区分 OT5 与 OT6 的组织轮廓，也不是 1,574 个细胞；未下载全表达矩阵或重做原论文统计。

## 大样本芯片能补什么，单细胞又补什么？
在 [GSM2226302](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM2226302)，病理描述为 G1S2。G 是局部炎症，S 是积累的瘢痕，两者不是纵向采样时间。可在 124 人中先检验宿主细胞外基质表达是否独立于 G，再用空间组织定位；比较时仍需调整批次及临床差异。bulk 表达提高可能是成纤维细胞比例改变，而不是每个肝细胞都提高。同一个 GSE 被多篇预测模型论文复用时，换算法不构成新患者验证。[系列记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE84044) [芯片论文](https://pubmed.ncbi.nlm.nih.gov/28262670/)

肝内与血中免疫细胞的状态并不对等。单细胞研究报告某些肝内 CD8 细胞状态的丰度与 ALT 和组织炎症相关；同一队列同时采集两种组织，正好用来询问“血能否代表肝”，却不能用其中一组织当作完全独立人群。先区分急性恢复与慢性恢复，再按供者、组织和细胞类型统计；少量供者的亚组要显示个体分布。分群表达、空间邻近和配体受体计算只是关联层，均不能推出已验证的免疫治疗方案。[肝血单细胞原始研究](https://pubmed.ncbi.nlm.nih.gov/35361683/)

## 当前研究空白：可以怎样检验？
**① 相似 ALT、不同组织瘢痕，血液标志能否改善分流？** 活检芯片含病理而肝血图谱含配对组织，不能把它们当作同一批人的所有检测。更合适的是独立、前瞻性招募有明确活检指征者，以相近 ALT、年龄和既往治疗状态作分层，比较现有血清/弹性指标与增加候选标志后，对显著纤维化的校准和漏诊。以患者而非检测次数为单位；不能从只纳入需活检者的性能直接推到社区筛查。[纤维化队列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE84044) [肝血队列](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE182159)

**② 空间分布究竟代表炎症活动、取材区域，还是结局？** 现有资料中 HBsAg 清除组仅 3 人。不同患者和组织切面间差异可与分组混杂；即使有大量点，不能替代更多供者。先在有组织标注的切片中比较宿主炎症信号在门管区及肝实质的差异，再在独立患者、相同预设区域和盲法分级中重复；较强荧光/表达或邻近不能当作药效。[空间原始研究](https://pubmed.ncbi.nlm.nih.gov/37968095/) [数据登记](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE243367)

**③ 功能性治愈在日常诊疗中能持续多长，代价是什么？** 两项 III 期的限定入组者与真实世界存在年龄、合并病、药物依从性和监测能力的差别。应分开记录第 72 周达到终点、随后复阳、需重新治疗、安全事件、住院、肝硬化/肝癌等时间结局；用足够随访和相似基础风险的比较人群，不把药后实验室终点外推成必然延寿。清除后随访的 172 人研究不能作 III 期试验的长期对照，且复阳仅 6 例，不宜据此拟合多因素临床规则。[III 期](https://pubmed.ncbi.nlm.nih.gov/42206582/) [清除后队列](https://doi.org/10.3389/fcimb.2026.1897350) [FDA 安全要求](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/221276Orig1s000lbl.pdf)

**④ 风险模型可否迁移到当代中国治疗者？** PAGE-B 的原始外部验证仍是欧洲白人治疗人群。需要用独立的中国治疗队列，按入组年代、肝硬化和既往方案分层，同时报告五年绝对风险校准和失访；模型排序正确并不保证患者看到的风险概率正确。[原模型](https://pubmed.ncbi.nlm.nih.gov/26678008/) [中国指南](https://pmc.ncbi.nlm.nih.gov/articles/PMC12677433/)

## 检索边界与数据伦理
核对日期 2026-12-25。检索中英文“慢性乙型肝炎／慢性乙肝／chronic hepatitis B／HBV fibrosis／single-cell／spatial transcriptomics”，覆盖中国学会、WHO、美国和欧洲、亚太指南、监管公告、PubMed、ClinicalTrials.gov、GEO 公开页面。论文首先服务于解读原研究，限于已定位的全文、摘要或登记字段，各自标明证据角色；不是所有研究清单。未访问患者身份资料，未解包人源原始序列，未核实所有地区的许可、计费或中国新药完整说明书。数据再利用遵守提交方及当地要求；公开记录不是原始数据已下载或获得商用授权。
