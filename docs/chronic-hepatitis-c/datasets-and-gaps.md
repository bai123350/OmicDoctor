# 慢性丙型肝炎｜数据与空白

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [研究时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

## 可用数据集：先区分供体、标本、实验记录和测量单位

|公开入口与对应原文|物种／组织／计数单位|资料层级、适用比较及限制|
|---|---|---|
|[GSE150305](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE150305) · [PMID 33398179](https://pubmed.ncbi.nlm.nih.gov/33398179/)｜宿主 CD8 T 细胞单细胞表达|人；慢性感染阶段 6 位患者，疗后样本来自其中 2 位。26 个 GSM 跨多块板/分选记录，不是 26 人；元数据标题表明 Pat3 与 Pat6 各有治疗前、后记录。|GEO 列出处理表达 CSV 压缩包与 SRA；**实测处理包**见下。不把该集合当作无偏 PBMC 普查、全部肝内细胞或六对纵向。作者的数据用于比较记忆样和终末耗竭状态，不直接预言个体再次感染。|
|[SCP2407](https://singlecell.broadinstitute.org/single_cell/study/SCP2407/single-cell-atlas-of-the-liver-myeloid-compartment-before-and-after-cure-of-chronic-viral-hepatitis) · [PMID 36972796](https://pubmed.ncbi.nlm.nih.gov/36972796/)｜肝髓系图谱|人；23 位基因 1a 型受试者，18 位进行单细胞测序，7 位另有 PBMC 比较；全 23 位有血清检测。基线无肝硬化，多数轻微或无纤维化。|作者链接为可视化、下载处理计数的门户（本轮只核到原文入口，未实测门户下载）。Smart-seq2 肝细针样本，治疗前与停药后 12 周；并非每个阶段和区室都有全部 23 人。细针余材无完整空间坐标。|
|[GSE15654](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE15654) · [PMID 23333348](https://pubmed.ncbi.nlm.nih.gov/23333348/) · [PMID 25143343](https://pubmed.ncbi.nlm.nih.gov/25143343/)｜长期组织表达|人；意大利单中心 216 位 HCV 相关 Child-Pugh A 肝硬化患者，无基线 HCC，石蜡固定针芯肝组织；中位随访 10 年。后续论文重复使用同一 216 人训练，另有独立美国 145 人。|GEO 有处理表达值/样本表；本轮未下载全矩阵或核到完整时间结局联表。先检查去标识临床随访对照字典及缺失，不从样本名猜结局。适合检验早期硬化的预后签名；不是 DAA 后成对样本，也不要误计美国验证组为本 GSE 供体。|
|[GSE211345](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE211345) · [PMID 37146715](https://pubmed.ncbi.nlm.nih.gov/37146715/)｜肝 DNA 甲基化|人；论文比较 SVR 后无 HCC 21 人与有 HCC 28 人，并加入 23 例治疗前 CHC 与 10 份正常肝对照；GEO 82 个记录。不要由分组标签自行建立 23 组纵向前后配对。|Illumina 450K 芯片。GEO 列出处理表 165.5 MB、raw matrix 176.6 MB、RAW.tar 183.1 MB，本轮核验记录、未下载。甲基化信号不是转录水平；病例选择、肝硬化和细胞组成均可能影响 TMEM164 关联。|
|[GSE34798](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE34798) · [PMID 22278598](https://pubmed.ncbi.nlm.nih.gov/22278598/)｜移植后组织随访|人；57 位受者、111 份移植后纵向肝活检；另有多个混合正常肝 RNA 批次作为参照。459 条平台实验记录不代表 459 次独立活检。|Agilent 表达芯片处理值在样本表，另有约 2.6 GB 原始 TXT 文件包；未下载。重复测量按受者标识聚类，分开移植时程、免疫抑制背景与混合参照；不能代替非移植患者的治愈队列。|

### 一个实测入口：为什么扩展名和“RAW”都可能误导

2026-12-27 从 [GEO 原始归档地址](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE150nnn/GSE150305/suppl/GSE150305_RAW.tar) 读到 6,082,560 字节，SHA-256 为 `9e69d06f700251d15c62b17eb2931e9b889db3e02cd557fb717dabbb2cd0115d`。包内有 26 个压缩表；例如 [GSM4546497](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM4546497) 的文件名结尾为 `.coutt.csv.gz`，实际为**制表符分隔**，首列 `GENEID`，12,807 行特征 × 192 个编号测量列，含非整数。这是处理过的人体细胞表达表；不因包名 RAW 就当作 FASTQ、整数 UMI 或 192 个通过质控的独立样本。第二块板（GSM4546498）是 12,208×192，特征集合大小也不同。试读只检验格式，不是复现生物学结论。

可复用步骤：先按 GEO 元数据建立「供体编码→时间点→GSM→板内列」对照；为同名数字列加上 GSM 前缀，不能按全局列号合并。按特征标识对齐而非按行号拼接；先查筛选规则，某板缺一行不自动填成生物学零。对于“疗前与疗后差异”先报告那两名有配对资料者的方向和离散程度；无配对的另四人能描述基线异质性，不能制造四个疗后时间点。非整数矩阵不要四舍五入后冒充原始 counts。未下载患者个体级临床资料、未检测项目商用权，站内不转存任何矩阵。

## 当前研究空白：下一项研究必须比原数据多回答什么？

1. **疗后肝癌：还有多少信息超出“本来就有肝硬化”？** GSE211345 观察的是已经分好 HCC 与非 HCC 的组织，不能证明测量早于肿瘤。可在确认 SVR12、当时无 HCC 的独立肝病队列预先锁定候选指标，按肝硬化分层，在相同时间窗比较年龄、FIB-4、肝硬度构成的基础模型与加上甲基化后的校准/决策净获益，处理死亡和移植的竞争风险；最终要检验是否比标准监测路径改善早诊，而不仅是区分已有肿瘤。[PMID 37146715](https://pubmed.ncbi.nlm.nih.gov/37146715/) · [PMID 31356807](https://pubmed.ncbi.nlm.nih.gov/31356807/) · [PMID 39817915](https://pubmed.ncbi.nlm.nih.gov/39817915/)
2. **免疫状态是真实的长期残留，还是组成变化？** 特异性 CD8 数据只有两位有治疗前后资料；肝髓系图谱不包含硬化患者。研究应在独立来源患者配对取样，预定义细胞类型，区分每种状态的相对数量与同种细胞内表达变化，加入年龄、治疗前纤维化相近的非 HCV 肝病对照。以人为分析单位，不把数千个细胞当作数千次重复。[PMID 33398179](https://pubmed.ncbi.nlm.nih.gov/33398179/) · [PMID 36972796](https://pubmed.ncbi.nlm.nih.gov/36972796/)
3. **空间定位是否在瘢痕而非非特异肝损伤区？** 针吸单细胞不能还原肝小叶空间关系；450K 的平均甲基化也不能量出邻居。可用病理复核且配准的空间切片，比较同人纤维隔旁、非瘢痕区以及不同病因的同等分期对照；供体留出验证，不以相邻切片充当独立患者。本轮未核到与上述两组供体一一对应、含纵向 SVR 与 HCC 结局的公开空间数据，不等于全球无此模态。[PMID 36972796](https://pubmed.ncbi.nlm.nih.gov/36972796/) · [PMID 37146715](https://pubmed.ncbi.nlm.nih.gov/37146715/)
4. **从药“有效”到人群“真正治愈”少了哪一步？** 云南监测系统与西北 12 中心分别显示抗体→核酸→用药→疗后复查的流失。不同中心的 SVR12 完整病例率不可直接排名。应预先规定所有 RNA 阳性者或所有启动者作为分母，报告死亡、转诊、重复报告、未复测及原因；按医疗点比较同次采血反射检测与转介流程的差异，并明确中国结果与美国急诊随机筛查的适用场景不同。[PMID 42159424](https://pubmed.ncbi.nlm.nih.gov/42159424/) · [PMID 42813846](https://pubmed.ncbi.nlm.nih.gov/42813846/) · [PMID 40632510](https://pubmed.ncbi.nlm.nih.gov/40632510/)

> 证据核对：2026-12-27。医学教育资料，不用于个人确诊、开药或自行调整随访。
