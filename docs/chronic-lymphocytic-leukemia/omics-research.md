# 多组学、可用数据集与尚未回答的问题

[专题首页](README.md) · [临床路线](complete-guide.md) · [标志物](biomarker-research.md) · [多组学与数据](omics-research.md) · [横轴时间线](paper-discovery-timeline.md)

核查日期：2026-12-25。疾病知识专题；非个体诊断或处方。

## 如何选数据：先确定问题，再找矩阵

比较组织用同一患者配对；比较治疗前后要知道用什么药、从哪一天起算；讨论进展要区分同一人的连续样本和不同人的横断面样本。GSM 是样本记录，不自动等于病人、组织块或生物学重复；单细胞条形码、基因行和空间像素也不是患者。以下实验记录对照了论文和 GEO 样本表；列出的文件类型源于资料库元数据，不代表本站已重新下载运行全部原始数据。

## ① 三个组织的恶性 B 细胞｜GSE21029（表达阵列）

研究使用 24 名未经治疗患者的配对外周血、骨髓或淋巴结，纯化 CLL 细胞，Affymetrix U133 Plus 2.0。GEO 62 条记录＝26 条血＋19 条骨髓＋17 条淋巴结，不是 62 个人，更不是 24 人完整三联配对。[GSE21029](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE21029)；[整理后的 GDS4176](https://www.ncbi.nlm.nih.gov/sites/GDSbrowser?acc=GDS4176)；[原研](https://pubmed.ncbi.nlm.nih.gov/20940416/)。

例：患者 24 的血 [GSM525337](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM525337) 和结 [GSM525373](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM525373)；患者 4 的两条血记录 [GSM525317](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM525317)、[GSM525318](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM525318) 不能当独立个体。GEO 有约 281.2 MB 的原始 CEL 压缩包及处理后表达。建议核照 ID 后以患者为配对因素检验 BCR/NF‑κB 程序；这是分选细胞的 bulk 数据，不能据此重建淋巴结空间距离。

## ② 治疗中的克隆｜GSE165087 与 GSE163579

同一项 9 人纵向研究的不同模态。[GSE165087](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE165087) 含 27 个 RNA 样本记录，涉及血/骨髓，例如 [GSM5025869](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM5025869)；GSE165087_RAW.tar（约 1.1 GB）内是计数矩阵 MTX/TSV，文件名含 RAW 不是 FASTQ。相关 SRA 项目为 [SRP302344](https://www.ncbi.nlm.nih.gov/sra/?term=SRP302344)。[GSE163579](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE163579) 是同研究的线粒体单细胞 ATAC 队列；论文的 163,279 是相关 ATAC 单细胞谱，不能当 RNA 细胞数或独立病人。[研究原文](https://pubmed.ncbi.nlm.nih.gov/34112698/)。

问题：治疗前后是否同一克隆比例变化，还是许多克隆发生相同状态转变？先建患者×时间×组织×治疗×模态对照表，再对有证据的 mtDNA 标记做克隆追踪。RNA 图上两个状态相邻不是祖先–后代关系；测不到一个 mtDNA 变异也可能来自覆盖不足。

## ③ 空间微环境｜GSE261917，分清哪些数据真是 CLL

[GSE261917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE261917)（BioProject [PRJNA1089573](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1089573)）有 14 条 GSM；5 条来自 3 个 CLL 病例标签，其余为 5 条滤泡性淋巴瘤、4 条反应性淋巴结。CLL1 的 [GSM8154135](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8154135)、[GSM8154136](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8154136) 是 CD45 两个分选组，不是两个人；CLL2 同理（GSM8154137/38）；CLL3 为同一记录 GSM8154139。GEO 的约 867.5 MB TAR 是 MTX/TSV，不能据此宣称已取得全套成像空间坐标。

相关研究用组织染色/空间分析及体外干预检查 CCL19⁺ 基质与增殖区生态位。13 份接受指定组织分析的淋巴结不能加作 13 个额外的单细胞供者。GEO 中的反应性淋巴结不是健康志愿者正常组织；分选比例也不能直接代表原组织细胞丰度。本文核实的公开证据版本为预印本，并非治疗靶点临床验证。[Ferreira 等预印本及版本](https://pubmed.ncbi.nlm.nih.gov/42244527/)；[早期 ASH 摘要](https://ashpublications.org/blood/article/144/Supplement%201/43/530800/The-Follicular-Lymphoma-and-Chronic-Lymphocytic)。

## ④ 药物前后染色质与表达变化｜GSE111013 / GSE111015

[GSE111013](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE111013) 是母系列 [GSE111015](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE111015) 的 ATAC 子系列。其 176 条条目来自不同细胞类型、时点、重复和对照；约 19.6 GB 文件是 bigWig/narrowPeak 等处理结果，不是 FASTQ。例：[GSM3020249](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3020249)、[GSM3020250](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3020250) 是第一名患者不同用药时点的同类记录。论文另述 QC 后 43,049 个单细胞转录谱，不能当 176 份 ATAC 样本的细胞数。[Rendeiro 等原研](https://pubmed.ncbi.nlm.nih.gov/31996669/)。

可分析特定细胞类型的治疗早期与随后时点，区分 BCR/NF‑κB 活性变化和各亚群占比；轨迹是观察到的时序，不是证明每个患者都依同顺序进展。报告每个对比的实际配对人数，训练/验证按患者而不是按细胞拆分。

## ⑤ 从 MBL 到 CLL｜2026 新原研与公开子集 GSE295489

[Rathgeber 等，Genome Biology 2026](https://pubmed.ncbi.nlm.nih.gov/41987205/) 用转录组和线粒体单细胞 ATAC 观察病程。主研究 24 人、34 份样本；论文按 P1–6 低计数 MBL、P7–13 高计数 MBL、P14–24 CLL 编号。图谱合计为 301,853 个 scRNA 谱及 168,533 个 mtscATAC 谱；反复取样、检测不同模态的不是额外患者。作者还有独立的低计数 MBL 流式验证，与测序队列不能合计成测序人数。[出版商正式全文](https://link.springer.com/article/10.1186/s13059-026-04072-4)。

[GSE295489](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295489) 仅含 P17、P18 两人的高计数 MBL 与 CLL 时点，各有 RNA/ATAC，共 8 条 GSM（[GSM8951176](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8951176) 至 [GSM8951183](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8951183)）。其约 1.3 GB 下载涵盖 MTX/TSV、BED、CSV 等处理文件。若要覆盖其他数据，还须按正式论文的数据说明联查同一项目的 [GSE295490](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295490)、[GSE295491](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE295491)、[PRJNA1254962](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1254962) 及[作者版本化分析代码](https://doi.org/10.5281/zenodo.19328218)。10 组 HC-MBL→CLL 配对中，论文观察到的表观与转录程序相对稳定，更符合已有克隆增殖而非必然出现全新克隆的解释；不能用两人公开子集声称已独立验证全论文结论。2026-06-02 出版商更正恢复了排版遗漏的利益冲突声明，不是对生物学结果的撤回；阅读正式版本时应一并查看。[Publisher Correction](https://pubmed.ncbi.nlm.nih.gov/42231388/)。

## 可检验的研究空白｜已有证据 → 缺什么 → 如何验证

组织代表性：同人血和组织的状态不同，但诊疗中的采血比反复组织活检常见。想用血预测结内增殖中心状态，需要在临床允许的组织取材人群做配对、预先锁定阈值并以另一中心复核；非配对表达差异和伪时序不能替代。[组织配对](https://pubmed.ncbi.nlm.nih.gov/20940416/)；[淋巴结研究](https://pubmed.ncbi.nlm.nih.gov/35358998/)。

早期进展：病例系列捕捉了 MBL 与 CLL 的细胞差异，单一事件的绝对风险还需未按后续结局挑选的 MBL 队列、未进展者、连续血样及足够随访。应用在高计数 MBL 的模型不能自动外推偶然发现的低计数 MBL。[前诊断样本](https://pubmed.ncbi.nlm.nih.gov/19213679/)；[2026 多模态图谱](https://pubmed.ncbi.nlm.nih.gov/41987205/)。

空间关联与功能：重复观察基质–B 细胞邻近或配体/受体表达，不等于特定信号导致病人进展。需要独立的组织队列、蛋白原位确认、控制细胞密度与分选偏倚，最终才谈与纵向临床终点的联系。[基质预印本](https://pubmed.ncbi.nlm.nih.gov/42244527/)；[GSE261917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE261917)。

MRD 和选择疗程：不同方案在一年血 uMRD5 上差异明显，但 2026 MAJIC 中期尚未有成熟 PFS。应等待主要终点，检查高危亚组的样本量、随访及后续治疗；不宜用早期深度代替对高危人群的存活和生活质量比较。[研究摘要](https://onlineprogram.hematology.org/paper-details.aspx?pid=683767)；[原始注册](https://clinicaltrials.gov/study/NCT05057494)。

克隆与状态：在少数接受特定治疗的样本发现克隆扩张，不等于它是所有治疗失败的共同原因。若要评估可重复性，可按患者留出，按方案/既往暴露分层，再用独立验证集比较；不能把同人血、骨髓、scRNA、ATAC 随机分散到训练与验证。[mtDNA 样本示踪原研](https://pubmed.ncbi.nlm.nih.gov/34112698/)；[药物纵向多组学](https://pubmed.ncbi.nlm.nih.gov/31996669/)。
