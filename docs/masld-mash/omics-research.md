# 代谢相关脂肪性肝病（MASLD／MASH）｜多组学：发现、验证与数据复用

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-09。成人 MASLD 谱系；MASH 是其中的炎症亚型，不另计一病。 本页不替代诊断、处方或急诊评估。

研究路径：人群遗传关联 → 组织和细胞类型定位 → 同一供者多模态或独立队列核验 → 功能实验 → 前瞻性临床效用。PNPLA3 I148M 与肝脂肪表型的关联提供遗传线索，不是通用诊断或选药依据；机制解释须考虑祖源、代谢共病和饮酒构成。[Romeo 等原始研究](https://pubmed.ncbi.nlm.nih.gov/18820647/)。

| 研究 | 可用于什么 | 复现与限制 |
|---|---|---|
| [人 MASLD 空间图谱，Nature Genetics](https://www.nature.com/articles/s41588-025-02407-8) | 全研究 61 人（10 对照、17 MASL、34 MASH）；scRNA-seq 子集 29 人（6、7、16），可比较病程分层的细胞状态及区域。 | 61 不是每种模态的分母；[OMIX010136](https://ngdc.cncb.ac.cn/omix/release/OMIX010136) 的 scRNA 和空间处理文件为受控访问，[蛋白质组](https://ngdc.cncb.ac.cn/omix/release/OMIX009117)、[代谢组](https://ngdc.cncb.ac.cn/omix/release/OMIX009098)也需核对权限。勿默认模态全为同一供者或门户支持导出。 |
| [Boesch 等，Nature Genetics](https://www.nature.com/articles/s41588-026-02600-3) | CosMx 取 8 份活检及 2 份终末期移植切除标本，基本面板 1,000 个靶标、另扩 14 个基因；可审视 GPNMB、HLA-DRA、LPL 相关髓系状态。 | [GSE312698](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE312698) 有约 6.1 GB 空间包，snRNA 受控。GeoMx 是另一个采样框架：8 份 F3 活检切片、77 个保留的区域，不是 77 个供者/单细胞。已有公开数据重用不算独立验证。 |
| [FibroNest 原始研究](https://pubmed.ncbi.nlm.nih.gov/40262132/)及[GSE292268](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE292268) | 纤维形貌队列 94 份活检，12 份为合并 HCC；公开 CosMx 是 4 位 F2 MASLD 供者分布于 2 张玻片，可探索星状细胞与门周邻域。 | 不是 94 位 CosMx 供者，不验证 HCC 机制。先核对目标基因实际面板、供者 ID 和细胞标签；HLA-DRA 不能代替 PLA2G2D，面板未测也不代表生物学不表达。 |

**2026-12-10 下载与复现补记。** [Boesch 等，Nature Genetics](https://doi.org/10.1038/s41588-026-02600-3) 的 CosMx 分析包括 8 份活检和 2 份肝移植切除标本。对应 [GSE312698](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE312698) 的分期描述相加为 11，与论文的 10 份尚未对齐。4 个 GSM 对应玻片／导出单元；作者脚本中的 Leuven1–4 不能当作供者编号。按分期汇总前应先核对玻片、视野（FOV）、标本、供者及排除记录。不要把尚未对齐的第 11 条说明写成正式纳入病例。

[Zenodo 18153344](https://zenodo.org/records/18153344) 是另一套 GeoMx 数据：8 份 F3 活检，共测 80 个分区，论文纳入 77 个通过质控的分区。可只取 12.1 kB 分区注释和 7.1 MB 原始计数 ZIP，无须下载整套 TIFF。GeoMx 给的是分区信号，不是单细胞坐标。CosMx 扩展图 5e 展示代表性切片中的 HLA-DRA、GPNMB、LPL，但尚未核实 PLA2G2D 探针和可直接使用的 CD4 T 细胞标签；不能据此验证肝癌中的 PLA2G2D⁺ 巨噬细胞与 CD4 T 细胞邻域。

统计单位用供者而非细胞或 FOV；分开看病理分期、治疗、糖尿病、取材和平台批次。空间相邻不等于有功能性相互作用。已公开的是上述存档入口，不声称已下载重跑。

## 可用数据集与访问状态

2026-12-23 重查已收录原文、GEO 系列与样本记录，实测两个小型 FOV 坐标文件；保留不同平台的独立单位。

| 登记 | 队列与用途 | 访问层级 |
|---|---|---|
| [OMIX010136](https://ngdc.cncb.ac.cn/omix/release/OMIX010136)，[原文](https://www.nature.com/articles/s41588-025-02407-8) | 61 人总体（10 对照、17 MASL、34 MASH），其中 scRNA 29 人（6、7、16）；适于疾病谱系的细胞组成研究。 | 人单细胞/空间受控；蛋白 [OMIX009117](https://ngdc.cncb.ac.cn/omix/release/OMIX009117)、代谢 [OMIX009098](https://ngdc.cncb.ac.cn/omix/release/OMIX009098) 需分别确认访问和跨模态供体映射，未申请或下载。 |
| [GSE312698](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE312698)，[Boesch 原文](https://doi.org/10.1038/s41588-026-02600-3) | 原文 8 活检＋2 终末期移植标本；GEO overall design 列 1 normal、2 MASL、1 F1、4 F3、1 F4、2 explants，合计 11，差异尚待供体/标本清单核对；四条 GSM 不是四人。 | 列公开 CosMx 表达、坐标、形态衍生数据。实取 [GSM9351704](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9351704) FOV 位置表，391 个唯一 Slide/FOV 对，Slide 字段均为 2，尽管记录名为 Leuven1。X_mm/Y_mm 不能直接作每个细胞坐标，不能以 Leuven 数字、FOV 数或 Slide 字段推断病理分期或独立患者。其余表达、分子及 RDS 文件未整包下载。 |
| [GSE292268](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE292268)，[FibroNest](https://pubmed.ncbi.nlm.nih.gov/40262132/) | 四位 F2 人 MASLD，两个玻片，每玻片两位不同患者的活检。原文形态学 94 份标本≠四人 CosMx 子队列。 | [GSM8855042](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8855042) 记录两标本, 有 exprMat、metadata、polygons、tx、RDS。实取 FOV 坐标：64 个唯一 Slide/FOV，Slide 均为 1；不能当 64 位供体。另一个玻片尚未实测，矩阵或面板上的 PLA2G2D 未核。 |
| [Zenodo 18153344](https://zenodo.org/records/18153344) · [Boesch](https://doi.org/10.1038/s41588-026-02600-3) | 同论文 GeoMx 8 份 F3 活检，80 个分区，77 个通过 QC；不是单细胞，不能当独立研究。 | 可用分区注释及计数 ZIP入口，先确认组织/分区和供体，TIFF 非验证分区计数的必要第一步。 |

## 当前研究空白

- **单一分期与组织来源。** F2 CosMx 小样本有空间结构但缺同平台多病程独立病例；晚期外植体与活检的细胞谱可能受取材方式影响。需独立分期、统一平台、多组织/区域患者为随机效应，比较 GPNMB、HLA-DRA、LPL 髓系状态与病理形态，先补 10 vs 11 标本映射再分析趋势。[FibroNest](https://pubmed.ncbi.nlm.nih.gov/40262132/)；[Boesch](https://doi.org/10.1038/s41588-026-02600-3)。
- **纤维化形态与预后。** 横断面空间图谱可定位邻域，却不能证明星状细胞/巨噬细胞互作导致纤维化进展；建立前瞻性患者队列，以基线活检/非侵入性检测和随访肝脏事件为结局，验证候选细胞或蛋白评分对临床分层的增量；严禁把 spot、FOV 或组织分区当独立患者。[人 MASLD 图谱](https://www.nature.com/articles/s41588-025-02407-8)。
- **通往 HCC 与药物干预的缺口。** MASLD 纤维化空间数据不能验证肿瘤中 PLA2G2D⁺ 巨噬细胞/MHC-II–CD4 机制；先核面板基因是否实际测量、邻域与抗原呈递的正交验证、患者病理亚型与对照，再要求独立治疗前后可比较数据和预设结局，不用单组组织关联宣称药物效应。[相关 HCC 专题](https://github.com/bai123350/OmicDoctor/blob/evidence/oncology-foundation/docs/hepatocellular-carcinoma/omics-research.md)；[Boesch](https://doi.org/10.1038/s41588-026-02600-3)。
