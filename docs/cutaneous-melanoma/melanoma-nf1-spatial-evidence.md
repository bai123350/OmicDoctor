# 皮肤黑色素瘤论文深读：NF1、Xenium 空间邻域与复现边界

这是皮肤黑色素瘤专题的研究补充，尚未替代完整疾病正文。NF1、组织芯评分或空间邻域都不能凭下述研究视为临床选药检测。核对日期：2026-12-03。

[返回肿瘤专题总入口](../oncology/README.md)

![从患者和组织芯到 Xenium 空间邻域与复现边界](images/melanoma-nf1-evidence.svg)

## 01｜Figure 1：32 人、42 枚上机组织芯、39 枚保留组织芯

Ebrahim 等利用来自 32 位患者的两套 FFPE 肿瘤组织微阵列，覆盖 17 位 NF1 变异和 15 位野生型患者。42 枚组织芯做 Xenium 5K 靶向空间 RNA 检测，质控后保留 39 枚：变异 20 枚、野生型 19 枚，合并对象为 1,003,604 个细胞。17 对 15 和 20 对 19 回答的是不同分母。Xenium 5K 是预选基因面板；对任一基因说「没有表达」前，要先确认是否在面板中及检测是否足够。[原文图 1](https://link.springer.com/article/10.1186/s12943-026-02781-9#Fig1) · [GEO 项目](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE316387)

## 02｜Figure 3：细胞比例、空间邻近和细胞状态是三层证据

作者把细胞注释及表达程序映射回组织芯，用细胞中心和 40 μm 邻域描述局部结构。这回答的是哪些被注释的细胞在组织中较常相邻，未直接测到细胞接触、信号传递或抗原呈递功能。解读时分开看芯内肿瘤结构、CAF／髓系环境和 CD8 细胞内部表达。关联到免疫逃逸或耐药的解释仍需要功能及独立人群验证，不能由邻域结果直接转成个体治疗决策。[原文 Figure 3 与空间方法](https://link.springer.com/article/10.1186/s12943-026-02781-9#Fig3)

## 03｜复现 Figure 3F–G：字段叫 patient_id，实际按组织芯分析

固定版 v1.0.1 脚本先选指定 CD8 亚群，再把元数据的 **patient_id** 当 **core_id** 聚合原始 RNA 计数；代码明确保留 16-275 和 16-275_2 等后缀不同的芯。DESeq2 模型为 **~ NF1**；Figure 3F 六个标志基因显示的是**芯级双侧 Wilcoxon P 值**，不是 DESeq2 的调整 P 值。复画原图就追溯该版本的设置；如果要做新的患者层推断，先独立核对每枚芯和供体的映射，再做患者聚合或统计处理重复芯相关性，并报告独立患者数，不能只根据字段名称或后缀猜测供体关系。[固定版本 R 脚本](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/scripts/05_spatial_distance/04_cd8_core_pseudobulk_de.R) · [图到代码映射](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/docs/FIGURE_TO_CODE.md)

## 04｜公共文件能走到哪一步

GEO 区分两个对象：39 个单芯对象列表共 1,086,037 个细胞；过滤后的合并对象为 1,003,604 个细胞。不要把两个分母互换。固定版 README 还显示 Figure 5C／S6A 预期另有一个本地治疗应答表；代码和公共处理对象并不能证明这两个面板可完全公开复现。本次核对原文、代码和 GEO 文件说明；未下载或读入分析对象，未取得应答表或供体映射，也未运行原作者分析。[GEO 文件说明](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9451444) · [v1.0.1 README](https://github.com/miladebrahim-afk/xenium-spatial-analysis-ffpe-melanoma/blob/v1.0.1/README.md)

## 05｜临床对照：随机治疗策略与术后预后不是同一问题

SWOG S1801 比较术前加术后帕博利珠单抗与单纯术后策略；NADINA 则在可切除宏观 III 期比较术前双免疫、术后按病理应答分流与单纯术后纳武利尤单抗。两项试验各自在规定情境检验事件无生存（EFS），不是两个术前方案的头对头。[SWOG S1801](https://pubmed.ncbi.nlm.nih.gov/36856617/) · [NADINA](https://pubmed.ncbi.nlm.nih.gov/38828984/)

2026 年 INMC 汇集 26 个中心的 1,038 人，959 人有病理应答资料；全队列中位随访 2.6 年，五年数据是生存曲线估计，不是所有人均有五年随访。无复发生存（RFS）只分析已手术者；随机策略的 EFS 可计入术前进展等影响手术的事件，分母与时间起点均不同。应答较深与后续结局较好说明预后关联，不能认为达到应答就可以省略手术或治疗。[INMC 正文和表 2](https://www.nature.com/articles/s41591-026-04677-z) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/42823486/)
