# 弥漫大 B 细胞淋巴瘤｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-15。成人 DLBCL NOS 主线；特定大 B 细胞实体按病理分流。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 同组织切片、数据复用和真正外部验证

| 队列 | 实际分析单位及访问入口 | 判读边界 |
| --- | --- | --- |
| [Diaz-Herrero 2026](https://doi.org/10.1080/2162402X.2026.2660418) · [GSE276542](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276542) | 10 活检/8 人，另 4 对照切片；GEO 5 个肿瘤 capture area +4 对照，多活检可能同一捕获区。面积 3/GSM8500536 含 _5/_7，4/GSM8500537 含 _9/_8/_4，5/GSM8500538 含 _6/_3/_2 | [原始 ID 示意](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE276nnn/GSE276542/suppl/GSE276542_Biopsies_ID_capture_areas.pdf)只直接映射 8 个活检 ID，不足以确认剩余 ID、每人配对或机器可用掩膜；按人聚合，不能把捕获区当病例 |
| [Yang 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13668564/) · [GSE182434](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE182434) | 复用五个 DLBCL 区和四个对照捕获区；单细胞 DLBCL 为 14,368 细胞/8 标本/4 人 | V2 区域 4–7 的 22 基因方案中 9 个 HLA 未测，只能做 13 基因残余分数。非独立空间复制 |
| [Dai 2025](https://doi.org/10.1038/s41588-025-02353-5) · [GSE289194](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289194) | 1000-plex+20 自定 CosMx 的 GEO 记录为 78 LBCL、5 对照、6 TMA | 不把这组分母用于 6K 或其他模态；spot/segment 与患者分开 |
| [CAR-T 前 57 人](https://pubmed.ncbi.nlm.nih.gov/41071708/) · [GSE267097](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE267097) | DLBCL 的治疗前血液与抗 CD19 输注产物 | 不是肿瘤内定位，也不是已验证临床选人标准 |
| [空间抗原研究](https://pubmed.ncbi.nlm.nih.gov/42144261/) | 32 例 B 细胞 NHL，24 DLBCL；空间部分为选定 5 份治疗前活检 | 不把局部关联报为全队列临床验证 |
| [LymphGen-Sig](https://pubmed.ncbi.nlm.nih.gov/42715516/) | 训练资料 764，特定可分型类别纳入，POLARIX 存档 RNA 子组 678 | 同临床试验再分析，非独立前瞻分层；重新聚类的 bulk 生存关联不能当作冻结分类器验证 |

研究计划应固定人、时间点、活检 ID、capture area、实际分析 ROI 等键，核对所有缺失靶点与未匹配行。预测的 C1q 巨噬与恶性 B 细胞空间邻近应与背景区域、总细胞密度和供体差异对照；组织共定位之外仍要考虑细胞来源、靶向扰动和外部组织验证。此页核对公开描述和地图，不等同运行 Seurat 或重新分区。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GSE276542](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276542) · [原文](https://doi.org/10.1080/2162402X.2026.2660418) | GEO 5 个 DLBCL 加 4 个对照捕获区；原研究 10 份肿瘤组织来自 8 人。先下载登记的处理空间包并用原病理映射拆不同组织，未实测全文件 | 可检 C1q⁺ 髓系邻域，捕获区不能代替人 |
| [GSE289194](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289194) · [原文](https://doi.org/10.1038/s41588-025-02353-5) | 人 CosMx 1000-plex+20 自定义子集，78 LBCL、5 对照、6 张 TMA 是该登记口径；在 GEO 逐核表达、分割与坐标入口 | 不把子集数当其他面板或 DLBCL 专属人数；以 FOV/TMA/病例键拆层 |
| [GSE267097](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE267097) · [原文](https://pubmed.ncbi.nlm.nih.gov/41071708/) | 57 位 DLBCL 的 CAR-T 前血液与产品；核公开记录是否能逐人匹配，不把产品当肿瘤切片 | 探索治疗上下文中的细胞状态及数量，不能验证肿瘤原位定位 |

## 当前研究空白与可检验问题

- **平台覆盖与独立验证。** 复用 GSE276542 的文章不算第二次空间复现。Visium V2 未测的 HLA 不填零；用不同受试者、同一病理亚型和实际共有检测面板比较邻域，缺测基因与阴性表达分开。[复用研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13668564/)
- **预后分层到 CAR-T 选择之间仍缺直接证据。** 肿瘤邻域、生存相关和产品表型并非同一测量；需治疗前配对组织、治疗状态与应答、独立病例及适当治疗比较，不能将低风险关联当药物预测。[CAR-T 队列](https://pubmed.ncbi.nlm.nih.gov/41071708/)
