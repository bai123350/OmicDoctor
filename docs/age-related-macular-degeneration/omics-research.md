# 年龄相关性黄斑变性｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-12。成人 AMD：非新生血管性、地图样萎缩与新生血管性分型 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 单细胞、空间和人群遗传如何组成证据链

**1. 建立组织与供体层级。**[GSE230348](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE230348) 和 [GSE203499](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203499) 有人供体神经视网膜和 RPE/脉络膜材料，可按黄斑/周边拆分；独立性先用 donor/eye、GSM、BioSample、发表补表核对，不能从两个 GSE 或多个 punch 推断独立复现。比较病例与对照需分清眼、区域、病例分期、同一供体的配对、死亡到保存时间、细胞/细胞核协议与组织混入。

**2. 从转录表达走向候选机制。**[Menon 人视网膜单细胞](https://pmc.ncbi.nlm.nih.gov/articles/pmid/31653841/)把 GWAS 相关性与胶质、血管细胞、视锥等细胞类型联系起来，这是统计富集而非因果定位。[Orozco 多组学](https://doi.org/10.1016/j.xgen.2023.100302)结合分期人供体黄斑 RPE/脉络膜 bulk RNA 和甲基化（85 眼）以及 6 AMD / 7 对照供体的单核 RNA/ATAC，发现 AMD 相关 Müller 胶质状态等线索；两个单核模态的数十万核不等于同等人数，也不等于外部验证。[公开数据与代码](https://doi.org/10.5281/zenodo.7532115)。区域/类型内以供体为统计单位做表达伪 bulk，并报告供体数、效应和一致性；细胞比例变化与同类型表达变化分开。

**3. 病灶空间证据独立读。**[Voigt 空间原文](https://pubmed.ncbi.nlm.nih.gov/37878301/)与 [GSE234047](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE234047)支撑人 MNV 病灶局部转录研究：一位病例供体和一位对照供体，多个切片不是多位供体；区域和去卷积提示血管相关候选通路，不是稳定的人群病灶标志物，更不是直接的细胞间信号验证。先核对病灶边界、病理分层、spot 是否混合多个细胞，再作供体/切片分层的空间统计；用独立人供体和原位成像确认定位。

**4. GWAS → 细胞 → 基因是假设链，不是处方。**[Fritsche](https://pubmed.ncbi.nlm.nih.gov/26691988/)在 16,144 病例与 17,832 对照中报告 34 个位点、52 个独立关联变异；用精细定位、开放染色质、共定位和等位基因功能实验逐步缩小候选范围，结论受祖源、连锁不平衡、组织/分期及样本量限制。尤其 ARMS2/HTRA1 区域不能用最近基因直接定因果。[Wang 多组学预印本](https://pmc.ncbi.nlm.nih.gov/articles/PMC11974679/)结合 RNA/ATAC、染色质互作和报告实验，供体有限且此链接是预印本；报告活性不保证内源机制。TIMP3 或补体候选在某群表达、统计富集、空间邻近，不能互相替代。2026 年 [Zouache 等人](https://www.nature.com/articles/s41525-026-00634-4)研究已发生 MNV 的 260 眼/202 人，观察到 3 型偏向 ARMS2/HTRA1、1 型偏向 CFH–CFHR5，多数影像标志物未显示相同区分；只支持该病例样本的表型关联，不能用于人群筛查或预测抗 VEGF 应答。

相关专题：[原发性开角型青光眼](../primary-open-angle-glaucoma/README.md) · [2 型糖尿病](../type-2-diabetes/README.md)。
