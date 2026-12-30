# 缺铁性贫血｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

> 证据草稿 · 核对 2026-12-15。以普通成人为主，老年、妊娠、儿童、肾病和慢性炎症边界单列。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 遗传、功能研究和真实临床证据

| 来源 | 队列/机制 | 可以和不可以说的结论 |
| --- | --- | --- |
| [Hepcidin–ferroportin](https://pubmed.ncbi.nlm.nih.gov/15514116/) | 基础分子结合与内吞研究 | 支持血液铁转运反馈；不是用单项肽水平筛查全人群 |
| [TMPRSS6 IRIDA](https://pubmed.ncbi.nlm.nih.gov/18408718/) · [ERFE](https://pubmed.ncbi.nlm.nih.gov/24880340/) | 罕见家系研究与鼠红系调节实验 | 稀有病机制与模型提示研究路线，不能将普通月经失血或营养性缺铁说成遗传病 |
| [2014 铁稳态 GWAS](https://pubmed.ncbi.nlm.nih.gov/25352340/) | 11 发现研究、8 复制队列，共最多 48,972 人；生化指标是表型 | HFE/TMPRSS6 等关联铁状态，不代表 IDA 患者诊断或补铁疗效 |
| [Bell 2024](https://pubmed.ncbi.nlm.nih.gov/39643614/) | hepcidin、sTfR 等关联，292 个结局 MR 的综合研究样本口径 1,492,717 人 | 基因拟长期暴露不是口服/静脉铁随机试验；要考虑工具强度、祖源、多效性与因果方向 |
| [FIRM 嵌套机制](https://pubmed.ncbi.nlm.nih.gov/30518682/) | 两制剂总 1,997 人；FGF23 等内分泌亚组 98/87 | 生化机制是同一试验子集；不能推定所有静脉铁制剂风险一样 |
| 人体单细胞/空间证据缺口 | 本轮未定位到足以验证普通成人 IDA 诊断或疗效的独立患者空间队列 | 不用正常骨髓图谱或诱导细胞冒充 IDA 历程，待确认病例、铁指标、治疗时点及公开矩阵 |

若复用 GWAS，应带表型列名、实验室单位、祖源、样本重叠及方向；不要用血铁、铁蛋白与 IDA 二分类互相替代。想研究细胞来源应选择独立分层人群，并以人而不是细胞为生物重复。

相关专题：[慢性肾脏病](../chronic-kidney-disease/README.md) · [乳糜泻（麦胶敏感性肠病）](../celiac-disease/README.md)。

## 可用数据集：人群铁状态、患者黏膜与肿瘤研究中的贫血对照

下面三类数据都有“缺铁”字样，适用问题完全不同。一个只有低铁蛋白而血红蛋白正常的人，不能仅凭“缺铁”就归到缺铁性贫血（IDA）病例。

| 资源与来源 | 真实分母、材料、访问状态 | 可做的比较与陷阱 |
|---|---|---|
| 美国 [NHANES 2017–2018 铁蛋白](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2017/DataFiles/FERTIN_J.htm)、[血常规](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2017/DataFiles/CBC_J.htm)、[hs-CRP](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2017/DataFiles/HSCRP_J.htm)、[人口资料](https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2017/DataFiles/DEMO_J.htm) | 美国横断面社区调查，不是确诊队列或测序数据。实读四个公开 XPT，各表 SEQN 唯一：铁蛋白 7,332 条、血常规及 hs-CRP 各 8,366 条、人口资料 9,254 条。按 SEQN 一对一内连接得 7,332 人；Hb、铁蛋白、hs-CRP 三者非缺失 6,422 人，其中年龄 ≥20 岁 4,885 人。这是可分析记录数，不是 IDA 病例数或患病率。 | 分析前定义目标人群、年龄/性别/妊娠条件、贫血与铁缺乏标准，分开报告三种实验室指标及缺失。铁蛋白仅对 1–5 岁及 ≥12 岁受检者开放检测。全国估计应考虑该周期适用的体检权重、分层和 PSU；不能将未经加权的计数外推为中国人群发生率。 |
| [Agrawal 等 2026 十二指肠黏膜研究](https://doi.org/10.3389/fnut.2026.1836940) · [PRJNA1062572](https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1062572) · [ENA 运行清单](https://www.ebi.ac.uk/ena/browser/view/PRJNA1062572) | 印度单中心有消化不良、接受内镜的 18–40 岁女性，论文报告 11 名 IDA、9 名非贫血参照，取十二指肠黏膜做宿主 RNA 与 16S。方法段给出上述完整项目号；文末数据声明少一位。本轮按方法号读取 ENA 清单：39 个 run（20 RNA-Seq、19 AMPLICON），39 个不同 BioSample；每条列有 FASTQ 路径，未下载大文件。扩增子标题为 11 IDA、8 Control，不是论文全组 20 例。 | 两种模态用了不同 BioSample 编号，不能把 39 当人数，不能按 run 序号猜 20 对。例：一条 RNA run 的 sample_alias 和 library_name 分别带 NA 与 A；一条 16S run 的 alias 带 NA 但标题标 IDA。需按原样本记录/补表核对病例、样本和跨模态对应，歧义样本先排除并报告。同现的转录与菌群信号不能证明吸铁障碍由菌群所致或预测补铁失败。 |
| [GSE103828：AML 对照研究](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE103828) · [原文](https://pubmed.ncbi.nlm.nih.gov/29220122/)；[GSE208782：骨髓瘤对照研究](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE208782) · [原文](https://pubmed.ncbi.nlm.nih.gov/38079253/) | 人骨髓单个核细胞芯片；两项各 10 份（5 IDA 参照、5 相应恶性血液病病例），没有健康骨髓组。公开 [AML 处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE103nnn/GSE103828/matrix/GSE103828_series_matrix.txt.gz) 61,046 行 × 10 列；[骨髓瘤处理矩阵](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE208nnn/GSE208782/matrix/GSE208782_series_matrix.txt.gz) 7,420 行 × 10 列，平台目标不同。 | 两批 IDA 记录的五个样本标题代码重叠，部分年龄字段又不一致；不能认定是十名独立参照，也不能据此作个体匹配。可复核肿瘤与该组 IDA 标本间的候选差异，不能把与肿瘤相反的表达解释为 IDA 的特异诊断标志，亦不能用作独立疗效验证。 |

## 当前研究空白：低铁储备、炎症性铁限制与补铁响应

1. **实验室定义会改变纳入谁？** NHANES 能检验相同 Hb 下，不同铁蛋白与炎症水平如何影响研究分类，但没有统一病因与补铁响应的金标准。可先在相同非缺失人群中作阈值敏感性分析，再用独立、明确失血/吸收障碍及炎症病因的队列验证。年龄、妊娠、基础疾病与化验批次不能忽略；一次血样也不是每个人的长期铁状态。
2. **黏膜 RNA 或菌群变化能预测补铁无效吗？** 十二指肠队列取材时比较已有 IDA 与参照；没有按临床结局验证预测。先解决两种测序的样本标签，再以人为单位、在不同中心按年龄及基础铁状态复核；对后续 Hb、铁储备恢复、持续失血与依从性使用预设终点。补铁前后同一个人的样本要配对，并用其他病因贫血作疾病对照；跨组相关不是治疗机制。
3. **异常信号位于哪种细胞？** 骨髓单个核细胞芯片及整块十二指肠 bulk 不能区分红系比例、免疫浸润与细胞内变化。需要经可靠表型确认的 IDA、非贫血铁缺乏、炎症性贫血及适合的非贫血参照，并有血液指标、取样时间和标本组织学。2026-12-30 按 iron deficiency anemia、marrow、duodenal biopsy、single-cell、spatial 检查 PubMed、GEO、ENA 与 CDC，本轮未核实一个可把普通成人 IDA 疗效与纵向单细胞/空间读数直接对应的独立开放队列；不是断言此类研究不存在。

本页仅复核公开资料与文件结构，不上传逐人记录、不提供个体诊断或治疗建议，未重跑组学差异检验。

[可用数据集与当前研究空白](datasets-and-gaps.md)
