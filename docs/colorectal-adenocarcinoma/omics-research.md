# 结直肠腺癌｜多组学：从组织到细胞和空间

[返回疾病指南](complete-guide.md) · [重大论文时间线](paper-discovery-timeline.md)

## 01｜bulk CMS 分型同时看到了癌细胞和间质

Guinney 等汇总六套分类提出 CMS1 至 CMS4。CMS1 与免疫活化和微卫星不稳定相联系，CMS4 体现基质、血管生成等特征；这里的分类来自混合组织表达，因此来自细胞比例和来自肿瘤细胞内程序的贡献可能交织。不能仅凭 CMS4 三个字推断某名患者的恶性细胞已完成间质转化。[CMS 原始分类](https://pubmed.ncbi.nlm.nih.gov/26457759/)

## 02｜Joanito 等：先分离上皮表达，再回到 bulk 复核

该研究整合 63 名患者、189 份样本的 373,058 个单细胞转录组，其中 49,155 个为上皮细胞。先通过单细胞识别上皮状态，再汇总并在 15 个 bulk 数据集的 3,614 个肿瘤转录组中检查对应特征。iCMS3 包含 MSI-H 及部分 MSS，说明上皮状态不是 MSI 的同义词。病人数、样本数、细胞数不能混用；已有公共队列也需去重，不能把它们当新招募的前瞻性临床检验。[原文 Fig. 2–3](https://www.nature.com/articles/s41588-022-01100-4)

## 03｜空间免疫是互补维度，不是替代 MSI 的新诊断

Pelka 等将单细胞结果和原位组织信息结合，看是否存在共同富集的免疫与基质细胞邻域。合理的下一步是在独立病例按原发部位、分期与 MMR 分层，确认空间特征能否超越已知病理变量；有空间邻域不等于该邻域能预测免疫治疗获益。[Pelka 等原始研究](https://pubmed.ncbi.nlm.nih.gov/34450029/)

**证据边界：** 研究关联、独立验证、临床适用性分开标注；未重跑原始数据。

## 可用数据集与访问状态

核对日期：2026-12-23。检索人类结直肠腺癌的 GEO/HTAN、原论文及发表后补遗。按“想回答什么”选资料：单细胞找细胞来源，原位成像查位置，带随访的大队列评估复发风险；不能把它们拼成同一患者的治疗轨迹。

| 数据入口与体系 | 患者、标本和对照 | 可用层级和复用边界 |
|---|---|---|
| Lee 等的 [SMC / GSE132465](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132465) 与 [KUL3 / GSE144735](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE144735)；[原始论文](https://pubmed.ncbi.nlm.nih.gov/32451460/)。人类手术组织的 3′ 单细胞 RNA。 | SMC：23 人、23 份原发癌和 10 份同患者正常黏膜；KUL3：6 人、肿瘤中心/边缘及匹配正常黏膜。直接核对两份公开小型标注表，分别有 63,689 和 27,414 个唯一细胞 Index、33 和 18 个 Sample、23 和 6 个 Patient。不是所有 SMC 患者都有正常对照。 | [SMC 文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE132nnn/GSE132465/suppl/)与[KUL3 文件](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE144nnn/GSE144735/suppl/)均列 UMI 计数、log TPM 和标注。两种表达值含义不同；本轮只实读标注，没有重算表达。Joanito 整合再次使用 SMC/KUL3；对其 iCMS 签名，这两队列不算独立外部验证。 |
| [Pelka / GSE178341](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE178341)；[原始论文](https://pubmed.ncbi.nlm.nih.gov/34450029/)。适合检验与错配修复状态有关的细胞程序。 | 初治原发结直肠癌与邻近黏膜，28 位 MMR 功能正常（MMRp）、34 位缺失（MMRd），共计 371,223 个细胞。这是 62 位患者的组织比较，不是比较两种药物或观察治疗应答。 | [GEO 文件目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE178nnn/GSE178341/suppl/)有表达 H5、cluster 和 metatables 压缩表；原始读段走 [dbGaP phs002407.v1.p1](https://www.ncbi.nlm.nih.gov/projects/gap/cgi-bin/study.cgi?study_id=phs002407.v1.p1)受控访问。与[作者程序浏览器](https://portals.broadinstitute.org/crc-immune-hubs/)是同一研究；GEO 单细胞表达矩阵本身没有组织空间坐标。 |
| [Lin 等 Harvard Tissue Atlas](https://www.tissue-atlas.org/atlas-datasets/lin-wang-coy-2021/)；[作者数据与代码说明](https://github.com/labsyspharm/CRC_atlas_2022)。按 H&E/多重循环免疫荧光看浸润前沿。 | CRC1 是一个标本的连续切片三维重建并配合 GeoMx 和单细胞资料；CRC2–17 是另 16 个标本的二维全切片；组织芯片使用 CRC2–93 的 92 个肿瘤，包含前述 16 个编号。三维病例不是 92 例三维验证，三组数字也不能直接相加。 | 门户可浏览 Minerva 图像，作者列有全分辨率图像、分割及细胞表入口；先在一个病例核查病理注释和分割比例尺，再选图像批量处理。本轮只查门户及原文设计，未下载 TB 级图像或重新配准。 |
| [Marisa / GSE39582](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE39582)；[PLOS Medicine 原始研究](https://doi.org/10.1371/journal.pmed.1001453)。适合做结肠癌群体中的 bulk 预后分析。 | 法国 7 中心 750 位 I–IV 期结肠癌手术患者中，566 例肿瘤通过 RNA 质控（443 发现、123 留作验证）；GEO 另含 19 份非肿瘤黏膜。不可把 585 条记录均写成肿瘤患者，也不可外推到直肠新辅助治疗。 | Affymetrix 芯片，不是转录组测序。[目录](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE39nnn/GSE39582/suppl/)列约 4.4G 的 RAW.tar，抽查首个成员为 CEL.gz，并非 FASTQ。[CMS 原文](https://pmc.ncbi.nlm.nih.gov/articles/PMC4636487/)明确使用这套数据选取分类特征；对源自 CMS 的模型，它不能充当全新检验集。 |

**发表后核查：两个项目名，并不等于两批新患者。** 2026-12-15，[Koncina 等补遗（PMID 43193512）](https://pubmed.ncbi.nlm.nih.gov/43193512/)澄清其 [IL1R1⁺ 癌相关成纤维细胞研究](https://doi.org/10.1038/s41467-023-39953-w)原先把 Lee/KUL3 与 Qian 的一部分病例当成独立。作者比对查明同 5 位患者：完整归档可对上 15 份组织，而原分析实际重复计入 10 份标本、16,406 个细胞。排除 KUL3 后作者报告原结论不变；在 Joanito 汇总中，原本的 SMC/KUL3 仍非新增，KUL5、SG1、SG2 才是补充的非重叠队列。作者二次筛选及汇总后的 63 人／126 个患者-组织单元／313,940 个细胞，与上文 Joanito 原始图谱口径不同，不应相加。补遗还指出同患者同标本一对高重叠肿瘤样本只保留一份，Fig. 2B 的成纤维分析为 63 人／125 个患者-组织单元／43,669 个成纤维细胞；不能将其与全图谱细胞数混算。补遗改变的是**独立验证的计数**，既不是撤稿，也不是 IL-1 通路治疗已获临床验证。

## 当前研究空白

1. **同一条细胞状态，换一批患者是否还在？** 检验 IL1R1⁺ 成纤维细胞程序时，根据[作者补遗全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC13874459/)先建队列—供体—取材部位映射，保留来源而非只按细胞条码去重；按患者聚合、在肿瘤与配对黏膜间比较，锁定签名后用不共享患者的队列估计方向及效应量。不要用全量 Joanito 来“验证”由 SMC 选出来的基因。
2. **肿瘤边缘的免疫邻域是局部切面现象，还是可重复的组织结构？** [Pelka](https://pubmed.ncbi.nlm.nih.gov/34450029/)和[三维图谱](https://www.tissue-atlas.org/atlas-datasets/lin-wang-coy-2021/)能分别给出候选细胞程序与病理位置。先区分肠腔面和深部浸润面，盲法标注区域，按同患者不同切面评估抽样误差；只有在多个独立病例内复现才报告普遍性。不同成像面板未测到的 RNA 或蛋白不是零；没有治疗对照的邻近信号不能叫作免疫药获益指标。
3. **上皮内在状态能否比 MMR 和病理分期多解释复发？** 将[Joanito 上皮分型](https://doi.org/10.1038/s41588-022-01100-4)和 [Marisa 结肠癌随访](https://doi.org/10.1371/journal.pmed.1001453)作为定义问题的起点，而不是当作现成的外部验证。先查发现集清单，选另一个有复发随访且从未参与选基因的患者队列；预先锁定基因、评分、结局窗口和失访处理，区分结肠/直肠与治疗阶段，比较加入评分前后的校准与判别力，并报告置信区间。复发风险的增量解释，不等于改变辅助治疗就有获益。
