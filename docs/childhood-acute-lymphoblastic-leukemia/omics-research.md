# 一个患儿的白血病里，为什么会同时存在不同细胞状态？

[专题首页](README.md) · [诊断治疗](complete-guide.md) · [看报告与标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与研究空白](datasets-and-gaps.md) · [论文时间线](paper-discovery-timeline.md) · [证据来源](sources.md) · [肿瘤目录](../oncology/README.md)

### 1. 基因组辨“亲缘”，转录组辨“状态”

初诊时占多数的异常克隆与复发时占多数的克隆，不一定是直线祖孙关系。初诊/复发配对的拷贝数与体细胞突变有助于推断共同祖先及分支；若不带非肿瘤对照，遗传性变异容易被误当作后天进化。在61名儿童的配对研究中，复发可失去部分初诊主体克隆拥有的拷贝数改变；在2026年的AALL1331研究，183人有初诊/初复发/胚系三联标本，另105人有初复发等资料，总是288人；41份二次复发标本不是另外41名独立患者。**同一试验的治疗分析和测序分析不能假装成两批外部验证。** [PMID 19039135](https://pubmed.ncbi.nlm.nih.gov/19039135/) [PMID 33651090](https://pubmed.ncbi.nlm.nih.gov/33651090/) [PMID 42970619](https://pubmed.ncbi.nlm.nih.gov/42970619/)

表达谱则回答细胞此刻在运行什么程序。2,754名儿童ALL全基因组、外显子与转录组整合说明，不同亚型的附加病变和内部结构不同；这批人不是均属B系，也不等于每人三种实验齐全。Ph样特征需要用具体驱动解释；重复区或隐匿结构变异要靠合适方法确认。训练分类器时，应先按患儿而非样本切分，再看新中心/新平台是否仍能分型。[PMID 12086872](https://pubmed.ncbi.nlm.nih.gov/12086872/) [PMID 25207766](https://pubmed.ncbi.nlm.nih.gov/25207766/) [PMID 30643249](https://pubmed.ncbi.nlm.nih.gov/30643249/) [PMID 36050548](https://pubmed.ncbi.nlm.nih.gov/36050548/)

### 2. 单细胞不是把一管骨髓拆成数万名“患者”

Caron等比较6例B-ALL（ETV6::RUNX1或高超二倍体）、2例T-ALL及3名健康儿童骨髓。论文计39,375个单细胞转录组，部分患者内存在转录亚群；用健康参考映射后，推断成熟状态与核糖体蛋白表达相关。GEO公开细胞注释实核为38,922个唯一标识，两数相差453；未获作者逐细胞流失表，不能自行指认为某个质控步骤。从标签看，B-ALL部分只有6个病例，每个有数千细胞也不足以把小样本结果解释为适用于所有亚型。[PMID 32415257](https://pubmed.ncbi.nlm.nih.gov/32415257/) [GSE132509](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE132509)

另一研究联合scRNA与BCR测序分析初诊、残留、复发的161,986个转录组。RNA相似不代表来自同一克隆，BCR克隆信息可辅助追踪但同样存在检测缺失；残留的转录状态比简单的“都退回幼稚阶段”更复杂。低氧信号在残留等条件下富集，体外和体内模型支持抑制相关通路可提高药敏；**没有因此得到改善儿童临床生存的证据**。同理，拟时序是表达排序，不是每个细胞被纵向录像。[PMID 35145224](https://pubmed.ncbi.nlm.nih.gov/35145224/)

### 3. 蛋白、开放染色质与三维接触回答不同问题

|读出|儿科证据|不足以证明|
|---|---|---|
|质谱流式，多种表面/信号蛋白|60份初诊样本、35种蛋白，按B细胞发育位置比较信号特征，找出与复发相关的组合。[PMID 29505032](https://pubmed.ncbi.nlm.nih.gov/29505032/)|实验室预测器可以直接替换临床分层；与流式MRD并非同一检验。|
|ATAC加序列/表达|复发儿科B-ALL研究发现亚型相关及等位基因不同的开放区，配对初诊/复发可看时间差。[PMID 37880218](https://pubmed.ncbi.nlm.nih.gov/37880218/)|一个可及峰就代表指定转录因子已结合，或其靶基因已经被激活。|
|Hi-C＋ATAC＋RNA|配对研究将三维区室/环、结构改变和表达联系起来，对部分候选进行功能验证；有限队列中的共同变化是后续研究线索。[PMID 39198446](https://pubmed.ncbi.nlm.nih.gov/39198446/)|某两个位点接触即导致复发，或有精确药物可供该患儿使用。|
|膜抗原、转录及药敏|另有研究连接EBF1调控、CD22表达和InO敏感性，提供蛋白/RNA/药敏分层的例子。[PMID 40435412](https://pubmed.ncbi.nlm.nih.gov/40435412/)|临床能仅凭一次RNA测量决定是否用抗CD22药；检测阈值和验证人群仍是缺口。|

### 4. 把证据连接起来时先保留断点

取样时间、骨髓/外周血、冻存状态、正常造血细胞混入、分子亚型和既往用药都会改变样本组成。治疗前后差异可能是同一克隆表达改变，也可能是不同细胞存活比例变化；没有克隆锚定、重复供者及适当对照，只能报告关联。外部验证应同时报告病人数量、每期采样比例、用哪种方案，以及“能预测何时复发”之外，结果是否改变决策并改善结局。[PMID 19039135](https://pubmed.ncbi.nlm.nih.gov/19039135/) [PMID 32415257](https://pubmed.ncbi.nlm.nih.gov/32415257/) [PMID 35145224](https://pubmed.ncbi.nlm.nih.gov/35145224/) [PMID 42970619](https://pubmed.ncbi.nlm.nih.gov/42970619/)


## 可用数据集与研究空白（正文核验明细）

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
