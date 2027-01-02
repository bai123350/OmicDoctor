# 可用数据集与当前研究空白

[专题首页](README.md) · [诊断治疗](complete-guide.md) · [看报告与标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [证据来源](sources.md) · [肿瘤目录](../oncology/README.md)

## 可以拿什么、能问什么

|资源|分母、读出与实核程度|适用问题；不能拿来做什么|
|---|---|---|
|[GSE132509](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132509)，配套论文[PMID 32415257](https://pubmed.ncbi.nlm.nih.gov/32415257/)|GEO系列11个GSM。已实际下载[作者注释TSV](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE132nnn/GSE132509/suppl/GSE132509_cell_annotations.tsv.gz)：38,922行、38,922个唯一cell_id，11个样本键；有UMI数、来源、周期、坐标、作者celltype。另有RAW.tar，本次未解包重建表达矩阵。|按作者标签比较6例B-ALL和3名健康对照，2例T-ALL应另列；细胞数不是病例数；含混合“T cells + NK”“B cells + Mono”标签，不宜直接当成精细细胞类型。|
|[GSE28460](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE28460)，配套论文[PMID 21921043](https://pubmed.ncbi.nlm.nih.gov/21921043/)|已完整下载[Series Matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE28nnn/GSE28460/matrix/GSE28460_series_matrix.txt.gz)：54,675个探针行×98个表达列，所有行等宽；匿名标题的49个同人键各一列初诊D和一列复发R，未公开个人信息。|做患者内配对差异或按复发间隔分层；这是**确已复发**人群，缺不复发对照，不能用本系列估算初诊患儿复发概率。表达列为已处理芯片值，不是原始计数。|
|[GSE11877](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE11877)，配套论文[PMID 19880498](https://pubmed.ncbi.nlm.nih.gov/19880498/)|系列元数据和GSM数已核：207份治疗前诊断样本、207个GSM，高危COG P9906；研究者描述使用探针掩蔽、MAS5等处理。此轮未重算CEL。|适于考察高危组内表达分型与MRD；不代表所有前体B-ALL。若重用P9906与其他COG研究，必须先核队列是否重叠，不能把重复患者叫外部测试。|
|[GSE67684](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE67684)，配套论文[PMID 29808917](https://pubmed.ncbi.nlm.nih.gov/29808917/)|系列设计为210人、420份初诊和第8天的骨髓或外周血，两个Affymetrix平台；逐项核系列层GSM=420。本轮未检验所有患者去向、结局或重预处理。|适合研究早期反应随时间变化；血/骨髓及平台差异可能比真实响应更强，不能把两时点当作420名独立人，也不能不分谱系直接当作纯B-ALL队列。|

**下载核验可复现。** GSE132509注释压缩文件3,341,185字节，GSE28460矩阵压缩文件30,935,117字节。分别读取表头和每一条记录；为保护隐私仅公布汇总。SHA-256、原始链接、统计和未完成步骤保存在[核验记录](dataset-verification.json)。文件可达证明可用于核查，不证明任何生物学效应已复现。版本或压缩格式变化时应重新计算。[GSE132509](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132509) [GSE28460](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE28460)

## 当前真正未解决的问题

1. **初诊的哪类少数细胞会造成今后的临床复发？** 初诊存在不成熟表达状态，不等于该状态就是复发祖先。需要同人纵向克隆与状态对照，同时覆盖未复发儿童、治疗方案和足够随访；稀有克隆在取样时未检出不能当作不存在。资源：初诊状态GSE132509、配对表达GSE28460；二者不是同一批儿童，不能硬拼成一条病程。[PMID 19039135](https://pubmed.ncbi.nlm.nih.gov/19039135/) [PMID 32415257](https://pubmed.ncbi.nlm.nih.gov/32415257/) [PMID 42970619](https://pubmed.ncbi.nlm.nih.gov/42970619/)
2. **更深的MRD阳性何时真的该改变干预？** 检测更深可重新分层，但分析灵敏度升高不等于改变用药就能改善净结局。需要固定时点、方法和风险亚型，前瞻比较按新阈值改变决策与原策略，并同时追踪治疗毒性。[PMID 29284596](https://pubmed.ncbi.nlm.nih.gov/29284596/) [PMID 18388178](https://pubmed.ncbi.nlm.nih.gov/18388178/)
3. **免疫治疗的长期获益与负担如何平衡？** AALL1731和AIEOP-BFM回答了不同人群中的早期DFS/EFS。需要更长随访观察复发部位、抗原逃逸、继发肿瘤、神经认知及生活质量，并独立验证婴儿、唐氏综合征和资源有限中心。不能把一次完全缓解、MRD清除、长期EFS和治愈互换。[PMID 39651791](https://pubmed.ncbi.nlm.nih.gov/39651791/) [PMID 42748428](https://pubmed.ncbi.nlm.nih.gov/42748428/) [PMID 37099340](https://pubmed.ncbi.nlm.nih.gov/37099340/) [PMID 36108252](https://pubmed.ncbi.nlm.nih.gov/36108252/)
4. **发现的通路能否成为可用的临床标志物？** 单细胞低氧相关状态、三维染色质重排、EBF1/CD22药敏关联都是具体候选；分别需要跨中心复测、校准、以病人为单位的外部验证，以及能否改善决策的证据。模型验证、真实世界药物暴露和随机比较不能互相替代。[PMID 35145224](https://pubmed.ncbi.nlm.nih.gov/35145224/) [PMID 39198446](https://pubmed.ncbi.nlm.nih.gov/39198446/) [PMID 40435412](https://pubmed.ncbi.nlm.nih.gov/40435412/)
5. **从基因组关联走到本地临床可及性。** 中国CCCG与欧美方案的风险名称、治疗骨架和随访不完全同义，药物本地批准也并非同人群均可负担和获得。跨队列比较要统一入组时点、事件定义、支持治疗和失访；公开系列多不含完整经济负担或终身神经认知资料，这些结局不能靠补算表达矩阵得出。[PMID 34329606](https://pubmed.ncbi.nlm.nih.gov/34329606/) [PMID 42748428](https://pubmed.ncbi.nlm.nih.gov/42748428/) [国家药监局：普基奥仑赛附条件批准](https://cfdi.org.cn/cfdi/resource/newsmobile/16550.html)
