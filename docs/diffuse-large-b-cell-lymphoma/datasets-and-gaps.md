# 弥漫大 B 细胞淋巴瘤｜可用数据集与研究空白

[多组学正文](omics-research.md) · [专题离线入口](index.html)

> 核对：2026-12-16。未标明实测的文件没有整包下载；原始文件和受控申请按登记核对。

## 可用数据集与访问状态

| 数据集 | 实际文件与分母 | 能回答什么 |
| --- | --- | --- |
| [GSE276542](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE276542) · [原文](https://doi.org/10.1080/2162402X.2026.2660418) | GEO 5 个 DLBCL 加 4 个对照捕获区；原研究 10 份肿瘤组织来自 8 人。先下载登记的处理空间包并用原病理映射拆不同组织，未实测全文件 | 可检 C1q⁺ 髓系邻域，捕获区不能代替人 |
| [GSE289194](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE289194) · [原文](https://doi.org/10.1038/s41588-025-02353-5) | 人 CosMx 1000-plex+20 自定义子集，78 LBCL、5 对照、6 张 TMA 是该登记口径；在 GEO 逐核表达、分割与坐标入口 | 不把子集数当其他面板或 DLBCL 专属人数；以 FOV/TMA/病例键拆层 |
| [GSE267097](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE267097) · [原文](https://pubmed.ncbi.nlm.nih.gov/41071708/) | 57 位 DLBCL 的 CAR-T 前血液与产品；核公开记录是否能逐人匹配，不把产品当肿瘤切片 | 探索治疗上下文中的细胞状态及数量，不能验证肿瘤原位定位 |

## 当前研究空白与可检验问题

- **平台覆盖与独立验证。** 复用 GSE276542 的文章不算第二次空间复现。Visium V2 未测的 HLA 不填零；用不同受试者、同一病理亚型和实际共有检测面板比较邻域，缺测基因与阴性表达分开。[复用研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC13668564/)
- **预后分层到 CAR-T 选择之间仍缺直接证据。** 肿瘤邻域、生存相关和产品表型并非同一测量；需治疗前配对组织、治疗状态与应答、独立病例及适当治疗比较，不能将低风险关联当药物预测。[CAR-T 队列](https://pubmed.ncbi.nlm.nih.gov/41071708/)
