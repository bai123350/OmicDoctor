# 胃肠间质瘤｜多组学

[专题首页](README.md) · [临床与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向时间线](paper-discovery-timeline.md) · [分类总目录](../oncology/README.md)

> 证据草稿，核对 2026-12-24。以人胃肠间质瘤（GIST）为主，区分局限、晚期与罕见分子亚型；不等同胃腺癌、平滑肌瘤或全部消化道肉瘤。 不替代面诊、诊断或处方。

## 可用数据集｜按供者、取材部位和测量层级选数据

| 数据与直接入口 | 已核实的独立单位 | 有哪些文件，适合什么、不能证明什么 |
|---|---|---|
| [GSE254762 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254762)；[GSE254762 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE254nnn/GSE254762/suppl/filelist.txt)；[Liu：耐药单细胞图谱、图 1 与补充资料](https://www.nature.com/articles/s41419-024-06571-3) | 晚期 GIST 7 人、9 份手术样本：耐药 3 人/4 样本，敏感 4 人/5 样本；原发、腹膜及肝灶；编号 01 与 07 均贡献两份 | 9 个 GSM；系列 TAR 456,151,040 字节，包含各标本处理后归档，而不是整批原始 FASTQ。适合按供者分层比较细胞组成或状态；须区分未治疗原发 D842V、获得性耐药和转移部位，不能当作九个独立患者的配对干预实验。另 20 人作免疫组化验证，不是另 20 个单细胞文库。 |
| [GSE203612 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203612) 中的 GIST 子集；[GSM6177606 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177606)、[GSM6177607 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177607)、[GSM6177608 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177608)、[GSM6177609 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177609)；[Barkley：泛癌细胞状态与空间定位](https://pubmed.ncbi.nlm.nih.gov/35931863/) | 跨癌种系列共 31 条样本记录，其中 GIST1 和 GIST2 两个肿瘤编号各有一条 inDrop 和一条 Visium；这 4 个条目不是 4 个独立肿瘤 | GIST2 空间包给出过滤表达 H5、坐标、比例尺与组织 PNG。适合把细胞状态投影回原发胃肿瘤切片；同一编号的两种技术不作独立验证，泛癌系列中的小鼠胰腺癌材料也不是人 GIST 对照。 |
| [GSE225978 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE225978)；[GSE225978 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE225nnn/GSE225978/suppl/filelist.txt)；[高危原发 GIST 的染色体、细胞周期与复发](https://pubmed.ncbi.nlm.nih.gov/37622176/) | 21 位高危、可切除病例，在治疗前取得原发标本；比较辅助伊马替尼完成后 3 年内转移与随访超过 5 年无复发两种结局 | GEO 为 NanoString 人 miRNA v3 的 21 个 GSM，RCC 原始仪器计数与样本处理值；此系列不是 RNA-seq FASTQ，也不等于论文所有 DNA/miRNA 数据均在这个 accession。筛入结局两端，不能直接估一般人群复发率。 |
| [GSE8167 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE8167)；[GSE8167 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE8nnn/GSE8167/suppl/filelist.txt)；[未治疗胃/小肠 GIST 的表达谱研究](https://pubmed.ncbi.nlm.nih.gov/18757323/) | 未治疗胃/小肠 32 份新鲜冻存手术肿瘤；保守按标本计 | 芯片 CEL 归档 154,900,480 字节及样本处理值，可研究原发部位相关表达。平台为探针组而非单细胞；不同部位可能同时具有不同基因型。 |
| [GSE51697 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE51697)；[GSE51697 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE51nnn/GSE51697/suppl/filelist.txt)；[人 GIST 的髓系细胞与治疗状态研究](https://pubmed.ncbi.nlm.nih.gov/24323358/) | 分选人 GIST 巨噬细胞的实验设计列出未治疗 12、敏感 5、耐药 4 份肿瘤，不能据此断言同一批人纵向取样 | 有 CEL 和 MAS5 处理文件、附录归档 44,298,240 字节。可与单细胞髓系信号做方向性验证；分选群体的平均表达，不是每个细胞的测量。 |

## 空间数据如何落在组织上：一次确实打开过的坐标表

以 [GSM6177609 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177609)（NYU_GIST2_Vis，原发胃间质瘤）为例：已读取[GIST2 组织坐标表（CSV.GZ）](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6177nnn/GSM6177609/suppl/GSM6177609_NYU_GIST2_Vis_processed_spatial_tissue_positions_list.csv.gz)，共 4,992 行阵列位置，其中 2,493 行的 in_tissue=1；过滤表达文件的前 2,048 字节可读取，文件头为 HDF5，整文件标称 7,545,036 字节。组织内 spot 数不是细胞数，更不是患者数；这里未核算表达矩阵行列、未把 2,493 当作已配准的表达列数。复用时用完整 barcode 连接坐标与表达，按比例尺对应组织图，以病理阅片确认坏死、肿瘤边界和免疫浸润区域。先在 GIST1 与 GIST2 分别查看，再谈是否在**另一批患者**复现；不要把来自两个编号的数千点用于伪造几千次独立的药物疗效比较。[Barkley：泛癌细胞状态与空间定位](https://pubmed.ncbi.nlm.nih.gov/35931863/)

## 免疫与表观组学的研究路线：观察、定位和干预要分层

Liu 等将耐药样本中 Treg 增多、IDO1 阳性树突状细胞及 TIGIT–NECTIN2 等配体受体候选联系起来。解离后单细胞共表达和染色支持“哪些细胞可能参与”，不直接证明两个蛋白在体内结合，更不证明阻断该轴可延长 GIST 患者生存。另一路线针对 SDH 缺陷：肿瘤内的 DNA 高甲基化与 CTCF 边界占位变化相关，Flavahan 等在 GIST 模型中扰动局部边界，观察到增强子邻域和 FGF4 表达改变。它提供代谢异常与染色质三维结构之间的机制证据，不能替代人的 FGFR 药物随机试验。临床分型先用成熟病理及分子标志；探索层则分别标记是 RNA、蛋白定位、甲基化、结构或功能实验。[Liu：耐药单细胞图谱、图 1 与补充资料](https://www.nature.com/articles/s41419-024-06571-3)；[Flavahan：SDH 缺陷、染色质边界与 FGF4](https://pubmed.ncbi.nlm.nih.gov/31666694/)

## 当前研究空白｜若要把一个发现变成临床决策，还缺哪些对照？

**① 谁真的从延长辅助治疗获益？** 6 年试验研究的是已坚持完 3 年、复发风险较高且可继续治疗者；仍需长期 OS、生活质量，以及按破裂、基因型、耐受和较低风险分层的证据，不应用术后 3 年的幸存者反推所有初诊者。[IMADGIST：术后总疗程 6 年对 3 年](https://pubmed.ncbi.nlm.nih.gov/39241959/)

**② 晚期双药是否改善长期结局、能否适用本地人群？** PEAK 的 PFS 改善已支持美国批准；尚需成熟 OS、交叉用药后结局，以及不同继发变异、基础肝功能和后续治疗顺序下的安全性及净获益。不可把美国适应证或试验组中位数当作中国单一患者预期寿命。[美国 FDA：2026-11-24 PEAK 联合方案获批](https://www.fda.gov/drugs/cancer-approvals/fda-approves-bezuclastinib-combination-sunitinib-advanced-gastrointestinal-stromal-tumors)；[FDA：Ekitna 正式说明书及肝毒性黑框警告](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/221283s000lbl.pdf)

**③ 细胞状态是耐药原因，还是转移部位/治疗史的印记？** 单细胞 7 人包含同一个人的多部位病灶，也包含未治疗的原发耐药者。下一步应独立、多中心收集有基因型和药物史记录的同人配对标本；以人为统计单位，联合空间定位与蛋白层验证，区分先存在的状态与治疗后出现的状态，再谈干预。[Liu：耐药单细胞图谱、图 1 与补充资料](https://www.nature.com/articles/s41419-024-06571-3)；[Barkley：泛癌细胞状态与空间定位](https://pubmed.ncbi.nlm.nih.gov/35931863/)

**④ SDH 亚型与液体活检如何避免选择偏倚？** SDHx 胚系变异与 SDHC 甲基化不能视为同类病因；需分层自然史对照和预设疗效终点，避免把长期稳定全归于药物。晚期血浆可检出浓度与术后低病负荷不同，若要将 ctDNA 用于术后增减药，须有明确检测下限、锁定阳性界值、较影像提前多久，以及按结果改变治疗能否改善结局的前瞻验证。[NIH 野生型 GIST 专病队列](https://pubmed.ncbi.nlm.nih.gov/27011036/)；[奥雷巴替尼 SDH 缺陷人群 Ib 期](https://pubmed.ncbi.nlm.nih.gov/41184234/)；[INTRIGUE 基线血浆 ctDNA 探索分析](https://pubmed.ncbi.nlm.nih.gov/38182785/)

## 证据核查范围（2026-12-24）

按论文首次在线/首次发表年份列时间线，另明确标记监管决定；如 GRID 与风险模型纸刊年份不同，不人为拆成两个发现。中国依据病理、外科和小 GIST 专家共识，另核对亚洲更新、国内研究和公开适应证；英国/GEIS 用于比较，不视作中国行政规定。公开数据核至 NCBI GEO SOFT 元数据、文件清单和一个空间样本的坐标文件/表达文件头。未全量下载矩阵、未重跑表达分析、未核验医院能否配药；无独立证据时不将研究标记写成获批诊断或疗法。

## 可追溯来源

- [中国病理诊断指南（2022）](https://pubmed.ncbi.nlm.nih.gov/36207907/)
- [中国外科共识（2025）](https://pubmed.ncbi.nlm.nih.gov/40866315/)
- [CSCO 小 GIST 中国专家共识（2025）](https://pubmed.ncbi.nlm.nih.gov/41363821/)
- [亚洲共识（2025 版，2026 发表）](https://link.springer.com/article/10.1007/s10120-026-01773-4)
- [GEIS 指南：诊断、病理与随访](https://pmc.ncbi.nlm.nih.gov/articles/PMC10467260/)
- [英国肉瘤协作组指南](https://www.nature.com/articles/s41416-024-02672-0)
- [Hirota：KIT 驱动](https://pubmed.ncbi.nlm.nih.gov/9438854/)
- [Joensuu：转移性 GIST 首例药物反应](https://pubmed.ncbi.nlm.nih.gov/11287975/)
- [Demetri：晚期伊马替尼试验](https://pubmed.ncbi.nlm.nih.gov/12181401/)
- [Heinrich：PDGFRA 驱动突变](https://pubmed.ncbi.nlm.nih.gov/12522257/)
- [Heinrich：驱动基因与药物反应](https://pubmed.ncbi.nlm.nih.gov/14645423/)
- [West：DOG1 组织芯片](https://pubmed.ncbi.nlm.nih.gov/15215166/)
- [Miettinen：1,765 例胃 GIST](https://pubmed.ncbi.nlm.nih.gov/15613856/)
- [Miettinen：906 例空肠/回肠 GIST](https://pubmed.ncbi.nlm.nih.gov/16625094/)
- [舒尼替尼随机试验](https://pubmed.ncbi.nlm.nih.gov/17046465/)
- [Choi：强化 CT 与 FDG-PET](https://pubmed.ncbi.nlm.nih.gov/17470865/)
- [ACOSOG Z9001](https://pubmed.ncbi.nlm.nih.gov/19303137/)
- [MetaGIST 患者级合并分析](https://pubmed.ncbi.nlm.nih.gov/20124181/)
- [Joensuu：术后风险模型与独立验证](https://pubmed.ncbi.nlm.nih.gov/22153892/)
- [SSG XVIII/AIO：术后 3 年对 1 年](https://pubmed.ncbi.nlm.nih.gov/22453568/)
- [GRID 原始 III 期试验](https://pubmed.ncbi.nlm.nih.gov/23177515/)
- [NIH 野生型 GIST 专病队列](https://pubmed.ncbi.nlm.nih.gov/27011036/)
- [Flavahan：SDH 缺陷、染色质边界与 FGF4](https://pubmed.ncbi.nlm.nih.gov/31666694/)
- [SSG XVIII/AIO：十年随访](https://pubmed.ncbi.nlm.nih.gov/32469385/)
- [NAVIGATOR：D842V 亚组](https://pubmed.ncbi.nlm.nih.gov/32615108/)
- [INVICTUS：经多线治疗的 GIST](https://pubmed.ncbi.nlm.nih.gov/32511981/)
- [INTRIGUE 全球 III 期](https://pubmed.ncbi.nlm.nih.gov/35947817/)
- [INTRIGUE 基线血浆 ctDNA 探索分析](https://pubmed.ncbi.nlm.nih.gov/38182785/)
- [IMADGIST：术后总疗程 6 年对 3 年](https://pubmed.ncbi.nlm.nih.gov/39241959/)
- [BFR14：晚期停药与持续治疗长期随访](https://pubmed.ncbi.nlm.nih.gov/39127063/)
- [奥雷巴替尼 SDH 缺陷人群 Ib 期](https://pubmed.ncbi.nlm.nih.gov/41184234/)
- [POLARIS-3 注册（单臂 III 期）](https://clinicaltrials.gov/study/NCT06640361)
- [中国随机 II 期：伊马替尼后的瑞派替尼与舒尼替尼](https://pubmed.ncbi.nlm.nih.gov/37980854/)
- [中国 II 期同一队列的更新](https://pubmed.ncbi.nlm.nih.gov/41363834/)
- [国家医保局公示：阿伐替尼企业申报说明书适应证](https://www.nhsa.gov.cn/attach/Ypsn2025/YPSN202500131/YPSN202500131.pdf)
- [美国阿伐替尼 GIST 标签](https://www.accessdata.fda.gov/drugsatfda_docs/nda/2020/212608Orig1s000lbl.pdf)
- [欧盟 Ayvakyt 产品资料](https://www.ema.europa.eu/en/documents/product-information/ayvakyt-epar-product-information_en.pdf)
- [再鼎：中国获批瑞派替尼原始公告](https://zailab.gcs-web.com/zh-hans/news-releases/news-release-details/china-nmpa-approves-qinlockr-ripretinib-treatment-advanced/)
- [美国 FDA：2026-11-24 PEAK 联合方案获批](https://www.fda.gov/drugs/cancer-approvals/fda-approves-bezuclastinib-combination-sunitinib-advanced-gastrointestinal-stromal-tumors)
- [FDA：Ekitna 正式说明书及肝毒性黑框警告](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/221283s000lbl.pdf)
- [INSIGHT 分子筛选随机试验注册](https://clinicaltrials.gov/study/NCT05734105)
- [Liu：耐药单细胞图谱、图 1 与补充资料](https://www.nature.com/articles/s41419-024-06571-3)
- [Barkley：泛癌细胞状态与空间定位](https://pubmed.ncbi.nlm.nih.gov/35931863/)
- [高危原发 GIST 的染色体、细胞周期与复发](https://pubmed.ncbi.nlm.nih.gov/37622176/)
- [人 GIST 的髓系细胞与治疗状态研究](https://pubmed.ncbi.nlm.nih.gov/24323358/)
- [未治疗胃/小肠 GIST 的表达谱研究](https://pubmed.ncbi.nlm.nih.gov/18757323/)
- [GSE254762 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE254762)
- [GSE203612 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203612)
- [GSM6177606 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177606)
- [GSM6177607 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177607)
- [GSM6177608 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177608)
- [GSM6177609 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6177609)
- [GSE225978 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE225978)
- [GSE8167 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE8167)
- [GSE51697 存档](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE51697)
- [GSE254762 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE254nnn/GSE254762/suppl/filelist.txt)
- [GSE225978 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE225nnn/GSE225978/suppl/filelist.txt)
- [GSE8167 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE8nnn/GSE8167/suppl/filelist.txt)
- [GSE51697 文件清单](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE51nnn/GSE51697/suppl/filelist.txt)
- [GIST2 组织坐标表（CSV.GZ）](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM6177nnn/GSM6177609/suppl/GSM6177609_NYU_GIST2_Vis_processed_spatial_tissue_positions_list.csv.gz)
