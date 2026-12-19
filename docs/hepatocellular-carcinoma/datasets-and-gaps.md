# 肝细胞癌｜可用数据集与研究空白

[专题 Markdown 首页](README.md) · [专题离线入口](index.html) · [多组学专章](omics-research.md)

> 核对日期：2026-12-16。只列与本专题有关、可追溯的公开登记、开放文件或申请入口。未标明实测的文件未做整包下载。开放不等于可任意转载；受控文件应按项目申请。

## 可用数据集与访问状态

| 队列 | 可获取数据 | 怎么用及边界 |
| --- | --- | --- |
| [GSE326201](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE326201) | 人 HCC 10 位患者、18 个肿瘤或癌旁 10x 文库；232.7 MB 过滤 H5 计数矩阵包，不是 FASTQ；逐 H5 核对 18 个均有 PLA2G2D 计数 | 先核患者和组织配对，再按患者和细胞类型做 pseudobulk；癌旁不等于健康肝，整体检出不代表巨噬特异 |
| [GSE149614](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE149614) | 人 10 位、21 标本、逾 7 万细胞，含原发、癌栓、转移淋巴结或癌旁；公开计数、归一化与更新注释；[原始测序 EGA](https://ega-archive.org/studies/EGAS00001004468) 按权限申请 | 核独立病例和组织覆盖，非每人四种标本；无原位坐标 |
| [HCC CODEX](https://doi.org/10.6084/m9.figshare.26539345) · [原文图 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC12258040/) | 公开细胞层分割与坐标/抗体信号，约 493.95 MB；41 标记。53 位原发切除与 55 位栓塞后残存瘤患者，不是同一人配对 | 可检 HLA-DR⁺ 巨噬与常规 CD4、Treg 邻域；未核实可测 PLA2G2D，不能称其空间验证 |
| [TCGA-LIHC](https://portal.gdc.cancer.gov/projects/TCGA-LIHC) · [原文](https://pubmed.ncbi.nlm.nih.gov/28622513/) | 363 例外显子及拷贝数，196 例还纳入 RNA、miRNA、甲基化和蛋白研究；按 GDC 文件级开放/受控权限 | 可查总体变异、临床相关或生存；bulk 共变不证明同一细胞共表达或免疫治疗预测 |

## 当前研究空白与可检验问题

1. **细胞来源未充分建立。** 先在 GSE326201 和 GSE149614 核对供体、组织、深度、环境 RNA、双细胞和注释，再检验 PLA2G2D 与 MHC-II 程序是否在供体层稳定，避免每细胞伪重复。
2. **空间邻近与抗原呈递是两件事。** CODEX 目前只支持代理变量邻域；需同片实测 PLA2G2D、巨噬与 MHC-II 及常规 CD4/Treg，按肿瘤核心/边缘和 TLS 分层并保留零邻接，独立病例与功能验证分别做。[CODEX](https://pmc.ncbi.nlm.nih.gov/articles/PMC12258040/)
3. **预后不等于免疫治疗增益。** TCGA 生存关联和栓塞后截面比较都不回答治疗交互；需预设结局、治疗对照、病因/肝功能/分期及独立纵向验证。[TCGA](https://pubmed.ncbi.nlm.nih.gov/28622513/)

**蛋白证据补核（2026-12-19）。** [Yue 等组织级 DIA-MS](https://doi.org/10.1038/s41586-026-10660-y) 的 [HPA ProteinTalks 肝细胞癌面板](https://www.proteinatlas.org/ENSG00000117215-PLA2G2D/cancer/liver%2Bcancer) 对应 38 对肿瘤/癌旁，PLA2G2D 页面两组均显示 0/38。该展示经过[重处理和筛选](https://www.proteinatlas.org/humanproteome/cancer/method)，不是独立复现或肽段级原始阴性结果。不能据此排除少量巨噬细胞中的蛋白，也不能检验巨噬细胞来源、抗原呈递或 MHC-II/CD4 互作。未下载原始质谱。
