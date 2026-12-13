# 多发性硬化（MS）｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-13。成人多发性硬化；区分复发型、进展型与视神经脊髓炎谱系病/MOGAD，不覆盖儿童及围产期处方。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 多组学证据分三问：谁容易得病、哪类细胞受影响、证据能否迁移

**易感遗传与严重程度是两个结局。** IMSGC 2019 汇总 47,429 病例与 68,374 对照（含发现与后续阶段），提示外周免疫细胞与小胶质细胞相关遗传信号；关联位点不等于已确认因果基因。2023 年严重度 GWAS 在 12,584 病例发现、另 9,805 病例复制 DYSF–ZNF638 区域 rs10191329 的关联；纯合风险等位基因者达到需要行走辅助的时间中位数早约 3.7 年。它是病例内群体估计，不用于按基因预言个人何时残疾。[IMSGC 易感性](https://pubmed.ncbi.nlm.nih.gov/31604244/)；[严重度 GWAS](https://pubmed.ncbi.nlm.nih.gov/37380766/)。

**日本队列不是“中国人群验证”。** Fujimoto 等 2026 日本 GWAS 688 病例、205,199 对照；四种祖源的汇总为 29,374 病例、1,843,563 对照，报告 22 个新易感位点（按作者口径）。其外周血单细胞为 20 名病人、163,541 个细胞；重用的皮质下病灶单核图谱为 74,686 个核。Fig. 3a–d 通过 scDRS 观察 CD4 辅助/调节 T 细胞和病灶内皮等富集；Fig. 3e–g 的 gsMap **只接入欧洲祖源 GWAS**，比较 8 张活动、4 张非活动病灶切片（不是 12 名已确认供体），部分图中的组合 P 值未作多重比较校正。同一时间轴上的组织病理类别不等于同一患者的纵向变化。日本样本只是东亚的一部分；不能把汇总代码表视为统一临床诊断，也不能把遗传富集的细胞当作用药靶点已经被验证。部分合作生物样本库的个体级遗传/表型需申请；作者将 GWAS 汇总和 PBMC 数据列在日本 [NBDC hum0197](https://humandbs.biosciencedbc.jp/en/hum0197)，皮质下的单核和空间复用数据在 [UCSC Cell Browser](https://cells-test.gi.ucsc.edu/?ds=ms-subcortical-lesions)。[Fujimoto 2026 全文、Data availability 和 Fig. 3](https://www.nature.com/articles/s41588-026-02741-5)。

**尸检取样告诉我们“这里出现过什么”，不是谁一定会发展成这样。** Schirmer 2019 获取 10 名进展型 MS 供体的 12 块脑组织，另有 9 名对照的 9 块组织；质控后 48,919 个核。图 2 的 CUX2 上层皮质兴奋投射神经元易损与局部脑膜炎症有关，多重原位杂交可定位；图 5 在小胶质中检测到与吞噬相关的髓鞘 RNA，读到 MBP/PLP1 不自动说明小胶质在转录髓鞘细胞程序。独立单位是供体，多个组织块不等于多个患者。[Schirmer 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC6731122/)；[PRJNA544731](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA544731)。

**慢性活动性病灶边缘的互作假说。** Absinta 2021 分别取 5 名进展型 MS 尸检供体和 3 名健康对照，各病灶核心、边缘和病灶旁不合并作同一组织条件；Fig. 1C 为 66,432 个核。淋巴细胞、小胶质与星形胶质状态及补体表达在病灶边缘关联；人的组织定位、不同比较的干预证据与动物实验分层解读，不能把网络推断当成人体抑制 C1q 已证实有疗效。GEO 有处理矩阵，原始数据访问以记录说明为准。[Absinta 2021](https://pubmed.ncbi.nlm.nih.gov/34497421/)；[GSE180759](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE180759)。

**同一供体做两种测量，互补而非独立复现。** Feng 等 2025 在 14 名 MS 供体的尸检病灶中观察慢性活动病灶；图 1 的 MERFISH 包含 401,794 个脑组织细胞，配套单核 GEO 系列为 14 名 MS 和 3 名健康对照、306,731 个核。人脑病灶边缘的 CD8 T 细胞邻近干扰素应答和脂质代谢改变的小胶质。MERFISH 直接测定的是预设面板；作者借相邻切片单核数据补充推断的基因不等于在原空间中直接测到。细胞邻近不证明配体受体跨细胞激活；后续小鼠材料与人组织配对分析不同。复用前核对供体/切片/区域和原始访问权限，不把同一个人的不同切片当作独立。仅链接原图和公开登记，不复制人源影像，文献开放许可也不自动代表个体数据或第三方材料许可。[Feng 论文和图 1](https://pub.dzne.de/record/282602/files/DZNE-2025-01360.pdf#page=3)；[MERFISH GSE284005](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE284005)；[snRNA GSE301908](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE301908)。

**用相同设计检验而非看点图下结论。** 合理的再分析会保留 donor、切片和核心/边缘/邻近白质标签，区分供体内匹配和供体间对照，用供体层汇总与外部研究核对关联方向；先对 MERFISH 面板、区域面积和细胞分割做质控。独立对照队列、样本取得方式和活体诊疗预测仍是缺口。
相关专题：[缺血性卒中（脑梗死）](../ischemic-stroke/README.md) · [偏头痛](../migraine/README.md) · [原发性开角型青光眼](../primary-open-angle-glaucoma/README.md)。
