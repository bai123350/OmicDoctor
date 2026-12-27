# 特发性肺纤维化（IPF）｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../diseases/README.md)

> 证据草稿，核对 2026-12-27。成人特发性肺纤维化；区分 UIP 形态、继发性纤维化型 ILD、非 IPF 的 PPF，以及 ILD 相关肺高压。 不替代面诊、诊断或处方。

## 可用数据集：从原始分母、数据文件到可重复的第一步

| 数据与入口 | 已核验的对象与分母 | 适合的问题／不能做的推断 |
|---|---|---|
| [GSE136831：单细胞全肺](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136831)；[GSE136831 细胞级元数据（TSV.gz）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE136nnn/GSE136831/suppl/GSE136831_AllCells.Samples.CellType.MetadataTable.txt.gz)；[Adams 等：IPF 异常基底样细胞](https://pubmed.ncbi.nlm.nih.gov/32832599/) | 人肺 scRNA-seq。实际读取全份细胞元数据：312,928 个细胞；按 Subject_Identity 去重为 32 IPF、18 COPD、28 对照，对应 Library_Identity 分别 45、24、38。GEO 的 78 个样本条目、107 个文库身份和细胞数是不同的分母。系列提供稀疏原始计数、条码、基因和元数据，原始序列另有 SRA。 | 按受试者×细胞型聚合计数，用 COPD 作疾病对照看异常基底样上皮或髓系状态是否相对特异；不能以数十万个细胞当独立病例。 |
| [GSE135893：上皮与间质单细胞](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135893)；[GSE135893 细胞级元数据（CSV.gz）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE135nnn/GSE135893/suppl/GSE135893_IPF_metadata.csv.gz)；[Habermann 等：肺纤维化的上皮与间质亚群](https://pubmed.ncbi.nlm.nih.gov/32832598/) | 论文：20 份肺纤维化肺和 10 份非纤维化对照肺，114,396 个细胞。GEO 有 34 个 GSM；实读细胞元数据按 Sample_Name 去重得到 IPF 12、对照 10、NSIP 3、慢性过敏性肺炎 2、其他标为 ILD 1、结节病 2。系列提供 MTX、基因、条码、元数据、另有 Seurat RDS。 | 研究 IPF 应先按 Diagnosis 筛，不可把全体 20 份纤维化肺当 IPF。用 HAS1 高表达成纤维细胞和 KRT5 阴性/KRT17 阳性上皮做跨数据复核；比较前核对平台、取材和细胞注释。 |
| [GSE214085：人肺染色质与转录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE214085)；[TWIST1 与肌成纤维细胞：人肺及动物互证](https://pubmed.ncbi.nlm.nih.gov/37142338/)；另见 [GSE286182：肺微 CT、单核 RNA 及配对多组学](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE286182) | GSE214085 的人肺 snATAC 是 3 IPF 与 2 对照；另外整合 10 IPF、8 对照的 scRNA，系列共 23 个 GSM，并非 23 个有同核 RNA+ATAC 的人，GEO 列 RAW.tar。GSE286182 是另一项目，移植切除 IPF 肺与未用于移植的供肺，含区域微 CT、单核 RNA 和部分配对 Multiome；75 个 GSM 并非 75 位患者。提供在体、精密肺切片（PCLS）等分开的 RDS；其关联的 PMID 40667263 为预印本。[肺纤维化区域重塑的 RNA 与调控研究](https://pubmed.ncbi.nlm.nih.gov/40667263/) | 前者可比较细胞类型特异的可及性和转录，但不是同核测定；后者应先分单模态和配对多模态、在体与离体制备。不得把离体切片的状态变化写成人体自然病程。 |
| [GSE248082：IPF 空间转录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE248082)；[GSM7905760：同片 H5、坐标与配图](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7905760)；[免疫、血管壁与间质细胞空间研究](https://pubmed.ncbi.nlm.nih.gov/39978854/) | 9 位不同 IPF 患者的组织用于空间转录，系列列 17 个 GSM；资源内样本注释和论文的分母不同，不能称“17 名患者”。逐项核对 GSM7905760：同一标本有 filtered_feature_bc_matrix.h5、图像、空间条码坐标与 scalefactors；系列原包约 1.4 GB。 | 看三级淋巴结构中 CCL19 高表达血管壁细胞和相关成纤维细胞的位置。要按切片配图、spot 解卷积，并以患者而非 spot 为重复。无独立非 IPF 肺对照时不能推断鉴别诊断性能。 |
| [GSE276945：空间项目父记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276945) → [GSE250346：含修订版 Xenium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250346)（Xenium）／[GSE276934：Visium 子记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276934)（Visium）；[GSE250346 原作者版本和坐标说明](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE250nnn/GSE250346/suppl/GSE250346_RDS_README.txt)；[Vannan 等：成像型空间转录组与肺泡重塑](https://pubmed.ncbi.nlm.nih.gov/39901013/) | 正式论文的总体是 35 份不同人肺、约 160 万个细胞；Visium 子记录只有 1 个 GSM，早期说明中的 28 个组织芯、6 位未受累与 13 位纤维化供者（其中 7 IPF）不是论文总体。Xenium 子系列提供修订版 Seurat 与分样本转录坐标；作者说明某次输出因视野重叠合并三个组织，另有分拆坐标。 | 可比较同一肺较轻/较重区，以肺泡为单位分析重塑，把受试者作为重复。先核版本、坐标和病理标注，不拼接不同组织计算邻近；靶向面板没有测的基因不等于表达为零。 |
| [GSE70866：BAL 芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE70866)；[支气管肺泡灌洗表达与生存队列](https://pubmed.ncbi.nlm.nih.gov/30141961/) | 人 BAL 芯片，论文总体 212 名 IPF，GEO 该子系列列 196 个样本条目；发现 62 例、验证 50 和 64 例，三个表达队列加 20 健康对照正好 196，不把 212 当作本次下载的病例数。公开系列矩阵与芯片原始包，非测序 counts。 | 按中心拆分、使用不同芯片平台对应探针，辨别死亡预后、气道基底细胞比例与采样差别。存活时间和删失定义需查样本表和原文，不能当用药应答队列。 |
| [GSE47460：LTRC 整肺芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47460)；[人肺细胞图谱 HLCA v1.0（HCA）](https://data.humancellatlas.org/hca-bio-networks/lung/atlases/lung-v1-0)；[Sikkema 等：多队列人肺参考图谱](https://www.nature.com/articles/s41591-023-02327-2) | GSE47460 有 582 名受试者：254 ILD（非全为 IPF）、220 COPD、108 对照；两类芯片及批次、部分技术重复，横断面整肺匀浆。HLCA 为参考图谱，论文整合 49 个数据集／486 人，含健康 core 及疾病扩展；HCA 门户可连接 CELLxGENE 并提供对象格式、用数条款。 | 前者应先筛诊断、平台及重复，再问整肺表达是否复现；后者用于统一细胞注释，需回查来源与发现队列有无重叠，不能默认独立验证，也不能把 486 人描述为 IPF 患者。 |

本轮实读前两行的两份全量注释表，其余核对 GEO 系列或样本的文件清单、研究设计及作者说明；未下载大型表达/图像压缩包、未重算差异表达或药物效应。

## 把遗传、细胞和空间放回肺泡：目前哪些链条站得住？

**上皮层**：两份独立发表的 2020 图谱均在纤维化肺见异位或异常上皮状态。Adams 等以组织染色把异常基底样细胞定位到肌成纤维细胞灶边缘；Habermann 等报告某些 KRT17 阳性、KRT5 阴性的上皮细胞表达基质相关转录本。它们说明正常肺泡上皮状态在病灶改变，却不能从一个时点识别所有细胞的发育谱系，亦不能仅凭转录本证明这些细胞沉积了多数胶原。[Adams 等：IPF 异常基底样细胞](https://pubmed.ncbi.nlm.nih.gov/32832599/) [Habermann 等：肺纤维化的上皮与间质亚群](https://pubmed.ncbi.nlm.nih.gov/32832598/)

**间质层**：成纤维细胞并非同一群。不同亚群在不同位置表达不同的基质程序；TWIST1 研究将人肺 RNA 与染色质可及性结合，并在小鼠模型中验证改变 Twist1 与胶原合成的关系。要分清“人肺中看见哪些细胞”与“在哪个物种做了功能干预”。[TWIST1 与肌成纤维细胞：人肺及动物互证](https://pubmed.ncbi.nlm.nih.gov/37142338/) [Habermann 等：肺纤维化的上皮与间质亚群](https://pubmed.ncbi.nlm.nih.gov/32832598/)

**空间与免疫层**：Vannan 等按单个肺泡的结构及细胞组成，把不同区域排在重塑梯度上；这种排序来自同一时点的组织，不是直接记录某一肺泡几年内变化。另一项研究发现血管周围 CCL19 高表达的壁细胞、与 CXCL12 相关的成纤维细胞、淋巴细胞及浆细胞共同出现在特定区域，并用人组织/离体实验和小鼠干预探索；中和实验减轻的是模型肺纤维化，尚不是人用疗效。连接到药物时必须另找受控干预和临床试验，不能用配体–受体图给患者选药。[Vannan 等：成像型空间转录组与肺泡重塑](https://pubmed.ncbi.nlm.nih.gov/39901013/) [免疫、血管壁与间质细胞空间研究](https://pubmed.ncbi.nlm.nih.gov/39978854/)

## 最新研究追踪：PLPPR4 与免疫–纤维化交叉调控

2026 年 12 月 22 日正式发表的 Park 与 Joo 研究复用 13 个公开整肺表达队列（含 IPF、UIP 或 ILD 原标签，不能称纯 IPF 人群），以名义 P<0.05、log2FC>0.5 探索筛选，报告随机效应合并 log2FC 1.51（95% CI 1.20–1.82），剔除 ILD 与 UIP 标签队列后 1.57（1.20–1.93）。GSE47460 中校正年龄、性别及吸烟后的 DLCO 关联 β=-8.49（95% CI -13.0 至 -4.01），不是个体疾病进展或临床阈值。

单细胞分析复用 GSE135893 与 GSE136831（本专题已列），另核查 GSE132771、GSE122960、GSE128033；不把重用的供体计作新招募。PLPPR4 高表达肌成纤维细胞呈 MHC-II、WNT2、补体相关特征，空间邻近及配体–受体推断不能直接证明抗原呈递、T 细胞激活或因果信号。

敲低 PLPPR4 在 A549（肺腺癌来源上皮样细胞系）及 MRC5 成纤维细胞等实验中加重促纤维化刺激响应；原代人肺成纤维细胞基线与刺激方向不同。泛 HDAC 抑制剂诱导表达，不证明 HDAC1/SP1 在患者细胞内直接调控；作者明确尚无 PLPPR4 依赖的体内干预。应在独立患者的原位组织以供体为统计单位验证细胞来源，区分代偿性保护与致病驱动，并用特异性扰动、救援和原位蛋白/功能测试检验轴线。不得据此选用 HDAC 抑制剂或将 PLPPR4 当已验证的临床标志物。

[正式论文（DOI 10.1038/s12276-026-01908-8）](https://www.nature.com/articles/s12276-026-01908-8) · [作者代码归档（非新患者数据）](https://zenodo.org/records/17930856) · [GSE135893](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135893) · [GSE136831](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136831)

## 当前研究空白：下一份数据要补哪一环

**早期疾病从何处开始？** 移植时的肺组织适合找细胞状态，却高估晚期、可进入移植渠道者。想判断基底样上皮先出现还是由既有纤维化招来，需要来自具有诊断不确定性的早期随访队列，配对标准 HRCT 与肺功能，若临床已有剩余组织再连接病理；同一人的不同肺叶是空间重复，不是时间随访，不应为研究随意重复活检。[Adams 等：IPF 异常基底样细胞](https://pubmed.ncbi.nlm.nih.gov/32832599/) [Vannan 等：成像型空间转录组与肺泡重塑](https://pubmed.ncbi.nlm.nih.gov/39901013/) [2026 中华医学会等：ILD 肺活检共识](https://pubmed.ncbi.nlm.nih.gov/42811563/)

**哪种信号真正区分 IPF？** 将 IPF 对健康人找出的 MMP7、上皮或免疫信号，还要放进纤维化型过敏性肺炎、结缔组织病伴 UIP、吸烟性肺损害等同样可能气促的人群；保留完整诊断和暴露复核、中心和抗纤维化药背景。把阈值锁定在训练集，再在中国及其他不同祖源、不同转诊等级的中心检验灵敏度、特异度、校准和在 HRCT/MDD 基础上的附加价值。[2018 ATS/ERS/JRS/ALAT 诊断指南](https://pubmed.ncbi.nlm.nih.gov/30168753/) [MMP1/MMP7 外周血蛋白研究](https://pubmed.ncbi.nlm.nih.gov/18447576/) [GSE135893：上皮与间质单细胞](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135893) [纤维化型特发性间质性肺炎 GWAS](https://pubmed.ncbi.nlm.nih.gov/23583980/)

**哪些患者从何种治疗额外获益？** 起点 GAP 高、BAL 签名高或 FVC 下降快，说明风险不同，但不是药物相对效果不同。需要可用的基线标志、随机或可比对照、预设治疗×标志交互、独立重复，分开 FVC、生活质量、住院、死亡和移植等终点，并考虑腹泻、停药及脱落处理；只有组学表达而无前瞻治疗标签的图谱不能回答。尤其不能把 IPF/PPF 的合并死亡分析直接套回单一病种。[支气管肺泡灌洗表达与生存队列](https://pubmed.ncbi.nlm.nih.gov/30141961/) [GAP 风险模型：开发与验证](https://pubmed.ncbi.nlm.nih.gov/22586007/) [FIBRONEER-IPF 全随访分析](https://pubmed.ncbi.nlm.nih.gov/41738262/) [FIBRONEER-IPF/ILD 汇总生存分析](https://pubmed.ncbi.nlm.nih.gov/42532543/)

**哪些空间作用可从相关变成因果？** 肺泡边缘的基底样上皮、巨噬细胞和成纤维细胞彼此邻近，既可能互相驱动，也可能是对同一种损伤作出反应。应在未用于发现的患者中进行盲态病理配准，以患者分层复现；区分蛋白定位和转录本、同一病灶和技术重复、人的横断观察和模型干预，再讨论能否使用这些信号作治疗靶点。[免疫、血管壁与间质细胞空间研究](https://pubmed.ncbi.nlm.nih.gov/39978854/) [Vannan 等：成像型空间转录组与肺泡重塑](https://pubmed.ncbi.nlm.nih.gov/39901013/) [TWIST1 与肌成纤维细胞：人肺及动物互证](https://pubmed.ncbi.nlm.nih.gov/37142338/)

## 可追溯来源

- [国家卫健委《罕见病诊疗指南（2019年版）》第55章](https://www.nhc.gov.cn/yzygj/c100068/201902/073540e8f83b4a54a28684d23e2ae2f5/files/1732871139221_41526.pdf#page=347)
- [中华结核和呼吸杂志：2022国际指南摘译](https://rs.yiigle.com/cmaid/1408311)
- [2022 ATS/ERS/JRS/ALAT 指南（开放全文）](https://pmc.ncbi.nlm.nih.gov/articles/PMC9851481/)
- [2018 ATS/ERS/JRS/ALAT 诊断指南｜PMID 30168753](https://pubmed.ncbi.nlm.nih.gov/30168753/)
- [2026 中华医学会等：ILD 肺活检共识｜PMID 42811563](https://pubmed.ncbi.nlm.nih.gov/42811563/)
- [2025 ERS/ATS 间质性肺炎分类声明｜PMID 40774805](https://pubmed.ncbi.nlm.nih.gov/40774805/)
- [肺纤维化基金会影像工作组：薄层 CT 图谱](https://pmc.ncbi.nlm.nih.gov/articles/PMC7977697/)
- [原图：牵拉性支气管扩张](https://pmc.ncbi.nlm.nih.gov/articles/PMC7977697/figure/fig3/)
- [原图：胸膜下蜂窝](https://pmc.ncbi.nlm.nih.gov/articles/PMC7977697/figure/fig4a/)
- [原图：并排比较三种 HRCT 模式](https://pmc.ncbi.nlm.nih.gov/articles/PMC9851481/figure/fig8/)
- [2022 国际指南：管理与随访流程图](https://pmc.ncbi.nlm.nih.gov/articles/PMC9851481/figure/fig11/)
- [中国食品药品国际交流中心：转载国家药监局那米司特批准公告](https://www.ccfdie.org/cn/yjxx/yphzp/webinfo/2025/11/1759929338612739.htm)
- [FDA：成人 IPF 的那米司特批准公告](https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-drug-treat-idiopathic-pulmonary-fibrosis)
- [FDA：Jascayd 2026版标签](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/218764s002lbl.pdf)
- [EMA：Jascayd EPAR 与授权日期](https://www.ema.europa.eu/en/medicines/human/EPAR/jascayd)
- [美国正式标签：Ofev](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=da1c9f37-779e-4682-816f-93d0faa4cfc9)
- [美国正式标签：Esbriet](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=81f17f7d-cb04-4052-8682-dd3e330210ab)
- [美国正式标签：Tyvaso 雾化吸入液](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cbc31ab1-a80f-4b50-a3b1-39910b0fb609)
- [申请人：FDA 受理雾化制剂 IPF 扩适应证申请](https://ir.unither.com/press-releases/2026/09-02-2026-120033661)
- [Bjoraker 等：104例历史活检再分型｜PMID 9445300](https://pubmed.ncbi.nlm.nih.gov/9445300/)
- [2000 年 ATS/ERS 国际共识｜PMID 10673212](https://pubmed.ncbi.nlm.nih.gov/10673212/)
- [家族性肺纤维化的端粒酶变异｜PMID 17392301](https://pubmed.ncbi.nlm.nih.gov/17392301/)
- [MMP1/MMP7 外周血蛋白研究｜PMID 18447576](https://pubmed.ncbi.nlm.nih.gov/18447576/)
- [MUC5B 启动子变异研究｜PMID 21506741](https://pubmed.ncbi.nlm.nih.gov/21506741/)
- [GAP 风险模型：开发与验证｜PMID 22586007](https://pubmed.ncbi.nlm.nih.gov/22586007/)
- [PANTHER-IPF 三联治疗研究｜PMID 22607134](https://pubmed.ncbi.nlm.nih.gov/22607134/)
- [纤维化型特发性间质性肺炎 GWAS｜PMID 23583980](https://pubmed.ncbi.nlm.nih.gov/23583980/)
- [ASCEND 吡非尼酮 III 期｜PMID 24836312](https://pubmed.ncbi.nlm.nih.gov/24836312/)
- [INPULSIS 尼达尼布 III 期｜PMID 24836310](https://pubmed.ncbi.nlm.nih.gov/24836310/)
- [急性加重国际工作组定义｜PMID 27299520](https://pubmed.ncbi.nlm.nih.gov/27299520/)
- [PROFILE 前瞻性血清蛋白研究｜PMID 29150411](https://pubmed.ncbi.nlm.nih.gov/29150411/)
- [PROFILE：CYFRA 21-1 动态及预后｜PMID 35363592](https://pubmed.ncbi.nlm.nih.gov/35363592/)
- [支气管肺泡灌洗表达与生存队列｜PMID 30141961](https://pubmed.ncbi.nlm.nih.gov/30141961/)
- [Adams 等：IPF 异常基底样细胞｜PMID 32832599](https://pubmed.ncbi.nlm.nih.gov/32832599/)
- [Habermann 等：肺纤维化的上皮与间质亚群｜PMID 32832598](https://pubmed.ncbi.nlm.nih.gov/32832598/)
- [肺纤维化基金会遗传检测工作组｜PMID 35337808](https://pubmed.ncbi.nlm.nih.gov/35337808/)
- [外周白细胞端粒长度与无移植生存｜PMID 24948432](https://pubmed.ncbi.nlm.nih.gov/24948432/)
- [人肺细胞图谱 HLCA v1.0（HCA）](https://data.humancellatlas.org/hca-bio-networks/lung/atlases/lung-v1-0)
- [Sikkema 等：多队列人肺参考图谱](https://www.nature.com/articles/s41591-023-02327-2)
- [ZEPHYRUS-1 阴性 III 期试验｜PMID 38762797](https://pubmed.ncbi.nlm.nih.gov/38762797/)
- [Vannan 等：成像型空间转录组与肺泡重塑｜PMID 39901013](https://pubmed.ncbi.nlm.nih.gov/39901013/)
- [免疫、血管壁与间质细胞空间研究｜PMID 39978854](https://pubmed.ncbi.nlm.nih.gov/39978854/)
- [FIBRONEER-IPF 随机 III 期｜PMID 40387033](https://pubmed.ncbi.nlm.nih.gov/40387033/)
- [FIBRONEER-IPF 全随访分析｜PMID 41738262](https://pubmed.ncbi.nlm.nih.gov/41738262/)
- [FIBRONEER-IPF/ILD 汇总生存分析｜PMID 42532543](https://pubmed.ncbi.nlm.nih.gov/42532543/)
- [TETON-2 雾化曲前列尼尔 III 期｜PMID 41812190](https://pubmed.ncbi.nlm.nih.gov/41812190/)
- [TETON-1 与两项试验合并分析｜PMID 42149993](https://pubmed.ncbi.nlm.nih.gov/42149993/)
- [GSE136831：单细胞全肺](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE136831)
- [GSE135893：上皮与间质单细胞](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE135893)
- [GSE248082：IPF 空间转录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE248082)
- [GSM7905760：同片 H5、坐标与配图](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM7905760)
- [GSE276945：空间项目父记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276945)
- [GSE276934：Visium 子记录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276934)
- [GSE70866：BAL 芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE70866)
- [GSE47460：LTRC 整肺芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE47460)
- [GSE136831 细胞级元数据（TSV.gz）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE136nnn/GSE136831/suppl/GSE136831_AllCells.Samples.CellType.MetadataTable.txt.gz)
- [GSE135893 细胞级元数据（CSV.gz）](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE135nnn/GSE135893/suppl/GSE135893_IPF_metadata.csv.gz)
- [GSE214085：人肺染色质与转录](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE214085)
- [TWIST1 与肌成纤维细胞：人肺及动物互证｜PMID 37142338](https://pubmed.ncbi.nlm.nih.gov/37142338/)
- [GSE250346：含修订版 Xenium 数据](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250346)
- [GSE250346 原作者版本和坐标说明](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE250nnn/GSE250346/suppl/GSE250346_RDS_README.txt)
- [1996 年：HRCT 与肺功能随访｜PMID 8628937](https://pubmed.ncbi.nlm.nih.gov/8628937/)
- [GSE286182：肺微 CT、单核 RNA 及配对多组学](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE286182)
- [肺纤维化区域重塑的 RNA 与调控研究｜PMID 40667263](https://pubmed.ncbi.nlm.nih.gov/40667263/)
