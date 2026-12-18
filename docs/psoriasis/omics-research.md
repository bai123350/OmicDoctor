# 成人银屑病｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-13。以成人寻常型斑块状银屑病为主；合并关节炎、泛发性脓疱及红皮型作识别/转诊说明。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 组学路线：从易感区域到皮肤炎症邻域

**家系 → 人群 GWAS → 细胞归因。** 1997 年连锁支持 HLA 区域；2006 年单倍型测序与 2008 年汉族家系精细定位强调 HLA‑C。2009 年中国 GWAS 报告 LCE 基因簇关联，2010 年欧洲 GWAS 检出 HLA‑C–ERAP1 统计互作，2017 年欧洲祖源汇总把已知位点总数扩展到 63。2025 年 18 个 GWAS（36,466 病例/458,078 对照）报告 109 个独立风险区域；2026 年针对 1,131,685 名欧洲祖源个体的分析报告 125 个独立易感位点（17 个新报告），并将风险信号连到髓系细胞、T 细胞及特定角质形成细胞/内皮亚群，给出 50 个潜在靶基因而不是验证出 50 种疗法。不同论文的“位点”和“新位点”依阈值、队列复用与定义，不可相加。不应把 GWAS 最近基因、表达富集、TWAS 或统计共定位直接等同于致病基因、组织因果或跨祖源预测。[中国 GWAS](https://pubmed.ncbi.nlm.nih.gov/19169255/)；[ERAP1](https://www.nature.com/articles/ng.694)；[2017 汇总](https://pubmed.ncbi.nlm.nih.gov/28537254/)；[2025 汇总](https://pubmed.ncbi.nlm.nih.gov/40021644/)；[Jo 2026](https://pubmed.ncbi.nlm.nih.gov/42802183/)。

**单细胞 → 空间定位 → 功能实验。** Reynolds 2021 比较胎儿皮肤、健康成人、成人银屑病/特应性皮炎，总计逾 50 万细胞，提出成人炎症组织可重新呈现某些发育期的基质或免疫表达程序，不能说银屑病等同于胎儿状态。Ma 2023 使用 33 个 10x 单细胞文库（8 健康、14 皮损、11 患者本人的皮损周边/非皮损），得到 67,378 个细胞；计数不是 33 名独立受试者。用 Visium 和补充的 Seq‑Scope 空间信息定位上棘层 IL‑17A/IL‑36γ 响应。SFRP2⁺成纤维细胞表达 CCL13/CCL19/CXCL12，与相邻受体阳性的髓系、树突和 T 细胞/角质形成细胞构成候选通讯；组织数据与实验共同支持部分 cathepsin S–IL‑36γ 放大机制，不能据共表达就证明每条配体受体边。Fries 2023 结合 scRNA/TCR 与空转，显示 IL‑26⁺ T_H17 中间态在特定条件下可向产生 IL‑17A 的状态分化；TCR 共用或拟时序不是对人体单个细胞的谱系直接跟踪。[Reynolds](https://pubmed.ncbi.nlm.nih.gov/33479125/)；[Ma 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC10261041/)；[单细胞 GSE173706](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE173706)；[Visium GSE225475](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE225475)；[Fries](https://pubmed.ncbi.nlm.nih.gov/37391412/)。

**2026 病理邻域图谱：什么算外部验证？** Steele 等汇总 338 份 scRNA 样本约 170 万细胞，与 129 张 Xenium 5K 皮肤切片约 200 万质控后细胞联合解析，并加用另一队列的 53 张 Visium 切片。包括健康、特应性皮炎和银屑病，不是 129 名银屑病患者；切片与供者不能互换。T 区样邻域中迁移性树突细胞的跨疾病比较可做银屑病研究参考；论文中用 EASI 验证治疗响应的分析属于特应性皮炎，不能写成银屑病 PASI 预测。复现时应记录队列、供者、皮肤部位、切片和技术层级，保留配对对照；疾病比较按供者做伪批量或分层建模，并评估面板覆盖、分割、空间测点混合和批次。重用 Ma 等公共队列的研究不能算成该队列的独立复现。[Steele 2026 原文](https://doi.org/10.1038/s41591-026-04738-3)；[图谱浏览器](https://cellatlas.io/spatial-skin-atlas)；[Jo 2026 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13616972/)。


## 从关联到实验：报告哪一条边被验证

[Ho 等图 4](https://doi.org/10.1038/s41588-025-02301-3)用健康供体激活原代 CD4 T 细胞：抑制 rs887314 所在区域影响 BAD、GPR137、OTUB1，抑制 rs61907765 所在区域影响 ETS1。干预的是区域，不是内源单个等位基因替换；它不能证明患者皮损中的因果，也不能作为临床检测。[GSE297472](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE297472)可核对研究的公开文库；不是所有细胞级数据都直接开放。

[Kanai 等](https://doi.org/10.1038/s41586-026-11078-2)提供跨模态 QTL 框架。[FinnGen R12 广义银屑病端点](https://cascade.finngen.fi/phenotype/L12_PSORIASIS)显示 55 个可信集中的 36 个有共定位，不是 36 个因果基因，也不是斑块型特异。rs748670681–TNRC18 属位置／统计候选；不能拿区域内别的 caQTL 凑成同峰因果链。原文主图 6 示例是严格 IBD 端点，不能改标成银屑病。[Rahimov 等](https://doi.org/10.1038/s41467-025-65277-y)在 FinnGen DF9 图 3c 报告银屑病 OR 1.53（95% CI 1.41–1.65），图 5f/g 的 U937 细胞实验并非皮损细胞验证；DF9 与 R12 也不是独立复制。

相关专题：[类风湿关节炎（RA）](../rheumatoid-arthritis/README.md) · [成人肥胖症](../adult-obesity/README.md) · [高血压](../hypertension/README.md)。

> 数据入口与研究空白核对：2026-12-18。

## 可用的数据集

| 数据来源 | 适合的问题 | 分母、入口与限制 |
| --- | --- | --- |
| [Steele 等，Nature Medicine 2026](https://www.nature.com/articles/s41591-026-04738-3) · [空间图谱浏览器](https://cellatlas.io/spatial-skin-atlas) · [S-BIAD3788](https://www.ebi.ac.uk/biostudies/BioImages/studies/S-BIAD3788) | 以供体和皮层深度为统计单位，查看不同 T 细胞状态、血管和基质邻域；先核组织部位、病变／非病变和检测面板。 | 最终正文分别报告跨病种 129 张 Xenium Prime 5K 切片（约 200 万细胞）；跨 37 项发表研究的 338 个 scRNA 样本（约 170 万细胞）。不是此病供体数。16 张低通量 Xenium 面板另计，不把未测基因当零。仅核对官方访问号与原文，未实测单切片文件下载。 |
| [E-MTAB-17583 · Visium v1](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-17583) · 原论文补表 2–4 | 独立 Newcastle 53 张切片可复核空间深度与局部组织分布；试用前核对图像、矩阵、坐标和切片到供体映射。 | 53 是切片数，不是患者数。Visium spot 不能直接证明细胞接触。论文 Fig. 5 的 17 张额外 Xenium/Akoya 确认为原队列受试者追加材料，只支持跨技术或蛋白佐证，不当作独立供体验证。健康和病变原始样本的制备与厚度不同，非病变皮肤也不是健康供体。 |

## 当前研究空白

- **T 区样邻域能否跨中心复现？** 在制备与皮区匹配、病变与非病变明确的独立供体中，预先指定 T 区样邻域、真表皮分界与深度范围，分别估计供体内邻域富集和表皮/真皮细胞组成。保留同人多切片的相关性；不能借同文特应性皮炎复发序列预测银屑病发作或停药。
- **组织深度变化还是病灶厚度变化？** 同时报告距病理分界的物理距离和归一化组织深度，比较面板交集，并对制备、病灶厚度以及方向偏差做敏感性分析。Visium 适于跨技术深度支持，不能证明两个细胞交换了信号；用独立蛋白/功能测量验证候选。
