# 年龄相关性黄斑变性｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-17。成人 AMD：非新生血管性、地图样萎缩与新生血管性分型 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 单细胞、空间和人群遗传如何组成证据链

**1. 建立组织与供体层级。**[GSE230348](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE230348) 和 [GSE203499](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE203499) 有人供体神经视网膜和 RPE/脉络膜材料，可按黄斑/周边拆分；独立性先用 donor/eye、GSM、BioSample、发表补表核对，不能从两个 GSE 或多个 punch 推断独立复现。比较病例与对照需分清眼、区域、病例分期、同一供体的配对、死亡到保存时间、细胞/细胞核协议与组织混入。

**2. 从转录表达走向候选机制。**[Menon 人视网膜单细胞](https://pmc.ncbi.nlm.nih.gov/articles/pmid/31653841/)把 GWAS 相关性与胶质、血管细胞、视锥等细胞类型联系起来，这是统计富集而非因果定位。[Orozco 多组学](https://doi.org/10.1016/j.xgen.2023.100302)结合分期人供体黄斑 RPE/脉络膜 bulk RNA 和甲基化（85 眼）以及 6 AMD / 7 对照供体的单核 RNA/ATAC，发现 AMD 相关 Müller 胶质状态等线索；两个单核模态的数十万核不等于同等人数，也不等于外部验证。[公开数据与代码](https://doi.org/10.5281/zenodo.7532115)。区域/类型内以供体为统计单位做表达伪 bulk，并报告供体数、效应和一致性；细胞比例变化与同类型表达变化分开。

**3. 病灶空间证据独立读。**[Voigt 空间原文](https://pubmed.ncbi.nlm.nih.gov/37878301/)与 [GSE234047](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE234047)支撑人 MNV 病灶局部转录研究：一位病例供体和一位对照供体，多个切片不是多位供体；区域和去卷积提示血管相关候选通路，不是稳定的人群病灶标志物，更不是直接的细胞间信号验证。先核对病灶边界、病理分层、spot 是否混合多个细胞，再作供体/切片分层的空间统计；用独立人供体和原位成像确认定位。

**4. GWAS → 细胞 → 基因是假设链，不是处方。**[Fritsche](https://pubmed.ncbi.nlm.nih.gov/26691988/)在 16,144 病例与 17,832 对照中报告 34 个位点、52 个独立关联变异；用精细定位、开放染色质、共定位和等位基因功能实验逐步缩小候选范围，结论受祖源、连锁不平衡、组织/分期及样本量限制。尤其 ARMS2/HTRA1 区域不能用最近基因直接定因果。[Wang 等正式论文](https://doi.org/10.1016/j.celrep.2025.116814)替换了同一研究的 2025 年预印本。14 只眼来自 9 人；其中干性 AMD 为 3 人的 4 只眼。联合 RNA/ATAC 结合染色质互作和报告实验优先排序位点，不能把报告活性当作内源调控。图 5B 的感光细胞和胶质细胞信息来自既有视网膜资料；脉络膜信号不区分黄斑和周边。TIMP3 的广泛表达只反映这些样本中的表达分布，不验证特定临床亚型或细胞间调控。TIMP3 或补体候选在某群表达、统计富集、空间邻近，不能互相替代。2026 年 [Zouache 等人](https://www.nature.com/articles/s41525-026-00634-4)研究已发生 MNV 的 260 眼/202 人，观察到 3 型偏向 ARMS2/HTRA1、1 型偏向 CFH–CFHR5，多数影像标志物未显示相同区分；只支持该病例样本的表型关联，不能用于人群筛查或预测抗 VEGF 应答。


## 基质蛋白与细胞来源是两件事

[Molins 等表 5](https://doi.org/10.1111/acel.70501)比较 4 位年轻和 4 位老龄非视网膜病供体的去细胞 Bruch 膜；TIMP3 老龄／年轻为 16.81 倍（P=0.015），SOSTDC1 为 8.66 倍（P=0.027）。这不是 AMD 病例对照；信号可能来自蛋白在基质中滞留，不能判断是哪个细胞上调。整体基质影响体外 RPE 的结果也不是单个 TIMP3 的扰动。

数据复用时，[GSM6173992](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM6173992)标题含 0122、文件名含 1022mRet，GEO 年龄 89 岁而 [Liu 表 1](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2022.1079498/full)为 86 岁，保留各自来源，不能据文件名或年龄自行重配。汇总 [GSE291614](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE291614)复用了 GSE203499 和 GSE230348，不能作为这两个原始队列的独立验证。

相关专题：[原发性开角型青光眼](../primary-open-angle-glaucoma/README.md) · [2 型糖尿病](../type-2-diabetes/README.md)。

## 可用数据集与访问状态

| 数据与来源 | 范围及访问状态 | 使用边界 |
| --- | --- | --- |
| [GSE230348](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE230348) | 人黄斑/周边视网膜及脉络膜。示例同前缀 GSM7441350/1351 的两区室不能当两供体；GSM7622362 存在人源与 mm10 表头冲突，先核特征和物种。 | 按供体、区室和部位匹配；不以重复对象夸大 n。 |
| [GSE262151](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE262151) · [GSE312791](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE312791) · [GSE318037](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE318037) | 扩展数据入口；优先查看 GSE312791 的供体配对；GSE318037 不用于 TIMP3 测量。未逐文件下载。 | 比较同一供体部位差异，先核面板覆盖。 |
| [PXD080419](https://proteomecentral.proteomexchange.org/cgi/GetDataset?ID=PXD080419) | iProX 登记；4 名非病变供体、8 个配对 RPE–脉络膜外植体。培养液合并上下侧；未复核单蛋白检出和单文件可下载。 | 基线区域蛋白参考，不是 AMD 队列或细胞来源证据。 |

### 补体蛋白的实测与 RNA 推断不能互换（2026-12-22 核对）
 
[Jensen 等预印本](https://pubmed.ncbi.nlm.nih.gov/42818647/)在 4 只老年人供体眼的 RPE／脉络膜样本同时读取转录本和抗体标记蛋白，对应细胞表面补体终末复合物 MAC、CD55、CD59 等；观察到 MAC 信号在巨噬细胞谱系、平滑肌细胞及周细胞较强，并以免疫组织化学定位脉络膜毛细血管周细胞。读数可用于解释组织信号来自哪里，不能把 CLU RNA 当作 MAC 沉积量，也不能用年龄样本推断 AMD 病例效应、临床疗效或某一患者的用药。PubMed 标为预印本，本轮未确认可直接获取并重分析的独立矩阵。下一步需要组织学分期与同区室独立供体对照，分别检验抗体信号、转录信号和沉积位置，而非按细胞数增加独立样本量。

## 当前研究空白与可检验问题

1. **能否把 TIMP3 的基质滞留与 RPE 来源分开？** 以患者和区域为单位配对，用独立 AMD 组织验证转录与蛋白位置，再检验 MMP14 活性；不能以健康外植体合并培养液或转录推断证实成纤维细胞响应。[蛋白组登记](https://proteomecentral.proteomexchange.org/cgi/GetDataset?ID=PXD080419)

证据与数据访问本轮核对：2026-12-17。
