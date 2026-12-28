# 特应性皮炎｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-15。成人主线，儿童另列指南；不等同所有湿疹，也不以过敏检测确诊。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 人体组学的可复查数据路线

| 数据 | 分母与技术 | 可以与不可以解读 |
| --- | --- | --- |
| [FLG 2006](https://pubmed.ncbi.nlm.nih.gov/16550169/) · [2015 GWAS](https://pubmed.ncbi.nlm.nih.gov/26482879/) | 多祖源发现 21,399 病例/95,464 对照，复制 32,059/228,628 | FLG 屏障线索与 GWAS 免疫区域独立论证；病例定义、变异可见性和祖源不一 |
| [2024 多祖源 GWAS](https://pubmed.ncbi.nlm.nih.gov/38946956/) | 12 队列，56,146 病例/602,280 对照、101 个位点 | 角质形成细胞功能提供候选，不把所有位点都理解为致病基因；先核是否复用早年队列 |
| [GSE153760](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE153760) · [Bangert GSE158432](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE158432) | 人皮肤单细胞与组织间液/多重蛋白监测；治疗后可见成熟 DC、Th2A、Tc2 状态 | 治疗变化和残余状态并存，不推治疗失败或单一细胞必致复发；不要把治疗样本计成已知完全配对 |
| [Mitamura](https://doi.org/10.1111/all.15781) · [GSE197023](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE197023) | Visium 两类皮肤各 7，来自同 7 名患者，另 6 健康供体；COL18A1 间质、CCL13/18 巨噬和 LAMP3/CCR7 树突条件 | 20 切片不是 20 名患者；邻近和配体推断需独立验证；配对非病灶不等于健康 |
| [2026 整合复用](https://pubmed.ncbi.nlm.nih.gov/42876554/) | 汇集 25 标本、66,846 细胞，后续限制到 19 个吸疱来源；另用 GSE197023 空间 | 同一空间队列非复制，亚集和原全集分母不同。去卷积、互作与免疫染色各有证据限度 |

拟开展 WGCNA/去卷积/差异分析时先冻结患者、组织来源、病灶状态、取样点和治疗。按患者对非病灶和病灶配对，健康则独立；保持空间覆盖与阴性 spot。公开入口与文章分母已核，未运行整合或验证新诊断签名。

相关专题：[成人银屑病](../psoriasis/README.md) · [哮喘](../asthma/README.md)。

> 数据入口与研究空白核对：2026-12-18。

## 可用的数据集

| 数据来源 | 适合的问题 | 分母、入口与限制 |
| --- | --- | --- |
| [Steele 等，Nature Medicine 2026](https://www.nature.com/articles/s41591-026-04738-3) · [空间图谱浏览器](https://cellatlas.io/spatial-skin-atlas) · [S-BIAD3788](https://www.ebi.ac.uk/biostudies/BioImages/studies/S-BIAD3788) | 以供体和皮层深度为统计单位，查看不同 T 细胞状态、血管和基质邻域；先核组织部位、病变／非病变和检测面板。 | 最终正文分别报告跨病种 129 张 Xenium Prime 5K 切片（约 200 万细胞）；跨 37 项发表研究的 338 个 scRNA 样本（约 170 万细胞）。不是此病供体数。16 张低通量 Xenium 面板另计，不把未测基因当零。仅核对官方访问号与原文，未实测单切片文件下载。 |
| [E-MTAB-17583 · Visium v1](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-17583) · 原论文补表 2–4 | 独立 Newcastle 53 张切片可复核空间深度与局部组织分布；试用前核对图像、矩阵、坐标和切片到供体映射。 | 53 是切片数，不是患者数。Visium spot 不能直接证明细胞接触。论文 Fig. 5 的 17 张额外 Xenium/Akoya 确认为原队列受试者追加材料，只支持跨技术或蛋白佐证，不当作独立供体验证。健康和病变原始样本的制备与厚度不同，非病变皮肤也不是健康供体。 |

## 当前研究空白

- **生态位是否早于复发？** 文中深度和生态位结果及选择性的长期缓解／复发样本不足以证明预测价值。需在独立受试者同一皮区于缓解时固定生态位定义与阈值，再纵向随访复发，报告供体级校准、病情严重度和治疗背景的增量。非病变部位不能代替健康人，取样时未复发也不等于没有未来事件。
- **区分制备与病理。** 优先使用同一 FFPE/OCT 流程、组织厚度和皮区的病例对照，并核验标注与成像范围，按供体而非切片/细胞重抽样。检查在限定检测面板和保留供体条件下，邻域结果是否复现；空间近邻不足以证明配体–受体功能。

## 2026-12-25 增量：TenK10K：外周血 CD14 单核细胞的 TAPBPL 候选

该研究于2026-12-23发表。作者把湿疹（eczema）GWAS 与外周血单细胞 eQTL（影响表达量的遗传位点）整合。在染色体12的6.3–6.6 Mb区间，CD14单核细胞有5个邻近基因都通过 MAGMA 筛选，它们的最强遗传信号高度相关。结合孟德尔随机化和共定位后，只有 TAPBPL 同时得到这些方法支持：MR 的 P=2×10⁻⁵，局部假发现率0.02；传统共定位和允许多信号的 SuSiE 共定位，支持共享变异的后验概率分别为0.95和0.97。后验概率不是“药物有效的概率”，也不证明该基因在皮损中驱动炎症。

分母不能混用：该文方法所述资源覆盖5,920,025个 PBMC、28类免疫细胞，eQTL研究人群为1,925名欧洲祖源供者；配套队列论文明确质量控制后用于其分析的是5,438,679个细胞。不是1,925名确诊皮炎患者，也不是每个基因、每个细胞型都测试了592万个细胞；两篇文章复用同一项目，不作独立复制。

可用数据：作者公开 TenK10K Phase 1 汇总结果，主文件 tenk10k_phase1_effector_genes.v5.parquet（878.5 MB）按基因、细胞类型和性状提供 MR、敏感性和共定位结果。可先核对 TAPBPL／CD14 单核细胞／eczema 这一个组合及同位点其他基因，再比较其他血细胞类型；本稿核对官网和 Fig. 3，未下载或重算整张表。它不是皮肤空间表达矩阵，也不包含可直接还原这些人的临床随访。

下一步验证：独立祖源和严格定义的特应性皮炎病例可检验关联能否复现，再用配对血液、病变与非病变皮肤定位转录和蛋白。血中遗传预测表达与宽泛湿疹表型的关联，不能替代皮肤局部机制、发作时间的纵向关系，或按该标志选择药物的干预证据。

[正式论文 Fig. 3](https://www.nature.com/articles/s41588-026-02876-5#Fig3) · [TenK10K 队列分母](https://www.nature.com/articles/s41586-026-10721-2) · [作者汇总数据 Zenodo](https://zenodo.org/records/23406585)


### 2026-12-28｜TAPBPL 五基因共定位：可核对的汇总级复核路线

作者复现脚本锁定 `pheno_id=eczema`、`cell_type_id=CD14_Mono`，比较五个 Ensembl 基因 ID：

| 基因 | Ensembl ID |
| --- | --- |
| TAPBPL | ENSG00000139192 |
| CD27-AS1 | ENSG00000215039 |
| VAMP1 | ENSG00000139190 |
| MRPL51 | ENSG00000111639 |
| NCAPD2 | ENSG00000010292 |

作者性状元数据指向 Budu-Aggrey 等特应性皮炎 GWAS 的欧洲祖源发现部分（40 队列，60,653 病例/804,329 对照），不是将全部多祖源分析纳入此 MR。下载指定 [Zenodo v5](https://zenodo.org/records/23406585) 的 Parquet，先核仓库公布的 MD5 `17edcee59e9b7185d7835ce119a5498f`，按上述条件筛选五个基因各 1 行，确认唯一、保留 NA 而不补零；核对数据字典的 `p_msmr`、`lfdr_msmr_pheno`、`coloc_pp_h4`、`coloc_susie_pp_h4`；不要用 `top_instrument_p_smr` 替代多工具变量结果。论文 Fig. 3 的 TAPBPL 报告约 2e-5、0.02、0.95、0.97（四舍五入）；此轮仅核代码及字典，未下载该 878.5 MB 汇总矩阵、未实测五行数值。作者复现完整 LD 图需非公开 LD 输入，不能宣称开放汇总表能够独立重建 MR 或原图。

[作者 Fig. 3 脚本](https://github.com/powellgenomicslab/tenk10k-effector-genes/blob/main/scripts/4-comparison/mr_example.R) · [性状元数据](https://github.com/powellgenomicslab/tenk10k-effector-genes/blob/main/metadata/trait.tsv) · [研究原文](https://www.nature.com/articles/s41588-026-02876-5#Fig3) · [欧洲祖源 GWAS 原文](https://doi.org/10.1038/s41467-023-41180-2) · [字段字典](https://zenodo.org/records/23406585/files/tenk10k_phase1_effector_genes.v5.md?download=1) · [受限 LD 输入说明](https://github.com/powellgenomicslab/tenk10k-effector-genes/blob/main/scripts/4-comparison/README.md#restricted-inputs)
