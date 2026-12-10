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
