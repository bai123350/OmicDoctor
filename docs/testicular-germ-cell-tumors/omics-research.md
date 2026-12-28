# 从发育细胞到耐药残块：睾丸生殖细胞瘤的多组学证据

[专题首页](README.md) · [诊疗全程](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [论文时间轴](paper-discovery-timeline.md)

## 什么样的肿瘤需要什么样的数据？

**遗传易感与体细胞改变是两件事。** 病例–对照 GWAS 在 KITLG 等区域找到生殖细胞瘤风险信号，扩充到更大规模后又找到新的位点；这是出生即可能携带的种系变异与群体风险之间的关联，不是他日肿瘤的确定性预测，更不是组织中有可用药突变。原发肿瘤外显子组则测的是肿瘤获得的变异。一个肿瘤点突变负荷低，仍可能有拷贝数、非整倍性和表观遗传改变。[2009 年 GWAS](https://pubmed.ncbi.nlm.nih.gov/19483681/)；[2021 年遗传荟萃](https://pubmed.ncbi.nlm.nih.gov/34301922/)；[外显子组研究](https://pubmed.ncbi.nlm.nih.gov/25609015/)。

**从整块组织看到分化状态。** TCGA 将病理复核与 DNA、RNA、甲基化等并列，表明不同组织学成分有不同的分子轮廓；精原与非精原的分化及甲基化差异不能压缩成“睾丸癌平均表达谱”。同一块混合瘤可能同时含胚胎性癌和畸胎瘤，bulk 表达变化可能主要反映成分比例、淋巴细胞浸润或正常精曲小管残留。先检查病理、纯度和平台对应，再做表达与结局关系；空间异质性越大，越不能把一个取材块看成病人全部病灶。[TCGA 整合分析](https://pubmed.ncbi.nlm.nih.gov/29898407/)。

**对齐正常发育参照。** 2024 年研究把正常人胎儿、出生后生殖系与精原细胞瘤的转录和染色质状态比较，支持部分肿瘤程序近似原始生殖细胞（PGC），同时存在异常信号通路，并利用带 i(12p) 的体外系统探索剂量效应。这里“像 PGC”是映射到参照轨迹的相似性，不能回推某位患者第几天、哪一个胚胎细胞发生癌变；体外结果也不是人体治疗反应。[发育参照原文](https://pubmed.ncbi.nlm.nih.gov/38861385/)。

**多了坐标以后，问题从“谁在场”变成“谁靠近谁”。** Lu 等将精原肿瘤的 scRNA、染色质可及性和空间测量等互相参照，报道具耗竭特征的免疫亚群更靠近肿瘤区域。scRNA 擅长区分状态但打散组织；Visium 保留坐标但 spot 混合细胞；ATAC 提供调控元件可及性线索，并不是某转录因子已经结合的直接证明。单独发表的四患者 T 细胞研究提示 Treg、Tfh 等亚群随组织型变化，但两项研究不能直接合并计数或证明免疫治疗获益。[Lu 图谱](https://pubmed.ncbi.nlm.nih.gov/38123589/)；[T 细胞研究](https://pubmed.ncbi.nlm.nih.gov/38649788/)。

**从共现走向演化需要时间轴。** 配对转移或复发标本可以探索哪些克隆在治疗压力下占优势，区别于横断面看“耐药样本里某事件更多”。但一个患者四个部位的 18,206 个单细胞仍是一个人；多部位研究能形成候选而不能独立估计人群转移风险。TP53/MDM2 与顺铂耐药的关联同样依赖部位、阶段与取材，不能凭热点改变越过常规一线治疗。[单患者图谱](https://pubmed.ncbi.nlm.nih.gov/35494058/)；[纵向演化](https://pubmed.ncbi.nlm.nih.gov/27905446/)；[耐药基因组队列](https://pubmed.ncbi.nlm.nih.gov/27646943/)。

## 可用数据集：从哪一级材料开始、能回答什么

| 数据/原文 | 人群、组织与观测单位 | 可以做什么／不能做什么 |
|---|---|---|
| [TCGA-TGCT（GDC）](https://portal.gdc.cancer.gov/projects/TCGA-TGCT)；[整合组学原文](https://pubmed.ncbi.nlm.nih.gov/29898407/) | 原文是 137 个原发肿瘤的整合分析，关联病理、突变、拷贝数、转录和甲基化等；各平台成功样本或网站后续文件数不等于这个统一分母。 | 可对照纯精原、胚胎性癌等组分、纯度与甲基化状态。按 case 标识去重和分组，不把不同 aliquot 拆到训练/验证两侧；开放衍生数据和受控原始文件区别申请。不是专为顺铂耐药或复发预测设计。 |
| [GSE8607](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE8607)；[原文](https://pubmed.ncbi.nlm.nih.gov/16158187/) | Affymetrix 表达芯片：40 份纯精原细胞瘤，pT1/2/3 分别 22/14/4；另 3 份正常睾丸。 | 可检查局部分期与群体表达趋势；正常睾丸细胞组成本就不同，不能把差异全归因于肿瘤内在表达。pT 不是按是否转移划分的临床分期。历史探针不是原始 RNA counts。 |
| [GSE228501](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE228501)＋[GSE229823](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE229823)；[Lu 等](https://pubmed.ncbi.nlm.nih.gov/38123589/) | 同一篇精原细胞瘤研究；前者四个单细胞文库（GSM7122854–57），后者三个 Visium 切片 SampleC、J、Z（原文合计 6,403 个 spots）。 | 可检查耗竭相关免疫细胞与肿瘤区域位置；两库是相关模态，非独立验证集。原文列 scRNA [HRA004404](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA004404)、ATAC [HRA004502](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA004502)、Visium [HRA004398](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA004398)、CUT&Tag [HRA006112](https://ngdc.cncb.ac.cn/gsa-human/browse/HRA006112) 及处理数据 [OMIX004217](https://ngdc.cncb.ac.cn/omix/release/OMIX004217)。核对原表映射再做配对；未测试受控访问。 |
| [GSE197778](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE197778)；[原文](https://pubmed.ncbi.nlm.nih.gov/35494058/) | 一位转移性精原患者：原发肿瘤、盆腔淋巴结、肾门淋巴结和外周血四处；作者保留 18,206 个细胞。论文确认盆腔结转移，不能据取材名称宣称两个结均为病理阳性。 | 适合演示同一患者不同部位的细胞状态；不能将人群样本量写作四、把血当正常睾丸或用细胞数估算跨患者效应。 |
| [GSE261811](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE261811)；[原文](https://pubmed.ncbi.nlm.nih.gov/38649788/) | 四名患者四个 scRNA 样本，GSM8152420 为胚胎性癌，2421 与 2423 为精原，2422 为混合瘤（均以 GSM815 为前缀）。 | 可查免疫亚群及跨病例有无重现；不要把另行免疫组化和流式的样本加进 scRNA 分母。非精原亚组只有单例，不能给出可外推的人群效应量。 |
| [GSE256162](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE256162)；[原文](https://pubmed.ncbi.nlm.nih.gov/38861385/) | 含正常发育期、出生后生殖细胞及肿瘤，系列列有 50 个 GSM，跨 scRNA 与 multiome 等；[GSM8086748](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8086748) 为 Se2 精原 scRNA，关联 SRX23677507。 | 可用发育参照解释原始生殖细胞样状态与染色质程序。50 不是独立患者数；同一来源的模态不能拆成病例。Se2 的 GSM 页未列单样本附件，不等于系列没有矩阵；系列页列有 RAW.TAR 和 raw_counts.csv.gz。 |

### 已实际下载的最小实例：矩阵、坐标、条码，而不是只看落地页

- **空间：** [GSM7178570 官方处理 TAR](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM7178nnn/GSM7178570/suppl/GSM7178570_SampleC_processData.tar.gz) 完整下载 **63,149,603 B**，SHA-256 为 `c6f3e4d649f42559218b65a2469e251cce95ffa87dfc1bf791e49a09ee9ad3e3`。GEO 标 SampleC，包内目录为 CXH。解压读取 MatrixMarket 维度：**17,943 个特征 × 1,828 个 spots**，文件头声明 15,317,008 个非零条目；条码唯一数 1,828。位置表共 4,992 行，其中 1,828 个组织内位置与矩阵的条码集合**完全相同**，其余 3,164 个不是表达矩阵中的组织内 spots。包中有缩放参数和组织图片。本核验确认这一张切片能按条码对齐；没有宣称重跑了作者反卷积或证明细胞接触。
- **芯片：** [GSE8607 官方 series matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE8nnn/GSE8607/matrix/GSE8607_series_matrix.txt.gz) 实际下载 **2,019,555 B**，SHA-256 为 `ba5a105199f2d33fb26535b182f5df2556a25185d1620432b75e48a524e01403`。解压所得表达表为 **12,625 个唯一探针 ID × 43 个 GSM 列**，不是 12,625 个经过重新注释的一对一基因。未重做差异分析。
- **核验层级：** 其余条目核对的是原文、系列/样本记录或 GDC 项目入口，并非全部原始 reads 均已下载。需要人类遗传数据授权时按各库条款申请，不绕过审批；公开矩阵的可下载性也不代表临床结局、病理切片或完整随访可同时获得。

## 当前研究空白：还缺哪种证据

1. **微小复发的液体标志物。** 初诊与监测的肿瘤负荷、阳性率和时间窗不同。S1823 中期仅选入部分病例及对照，M371 的监测灵敏度远低于其初诊研究表现。需要预注册检测阈值、定期盲读、包括标志物阴性及畸胎瘤的连续入组队列；终点应含晚期复发、额外检查和补救负担，而不是只比 AUC。[2019 前瞻性研究](https://pubmed.ncbi.nlm.nih.gov/30875280/)；[S1823 中析](https://doi.org/10.1200/JCO.2026.44.17_suppl.LBA5003)。
2. **成熟畸胎瘤及残块：谁能真正免手术？** 区分坏死、畸胎瘤和活癌是三分类问题。仅凭 AFP 正常、M371 阴性或影像缩小不能解决。需要连续手术队列、中央病理检查及多中心外验，同时留意只对手术病例有“金标准”会造成验证偏倚。[残块病理对照研究](https://pubmed.ncbi.nlm.nih.gov/38729824/)。
3. **从空间邻近到免疫机制。** Lu 图谱支持组织空间关联，但一个 Visium spot 可能混合多种细胞，免疫细胞在肿瘤边缘富集不证明抑制或传播。需更多独立患者、多区域取材、蛋白/成像正交验证、区分精原与非精原，按患者而非每个 spot 计算不确定性。[Lu 图谱](https://pubmed.ncbi.nlm.nih.gov/38123589/)；[四病例免疫研究](https://pubmed.ncbi.nlm.nih.gov/38649788/)。
4. **顺铂耐药是原发还是演化？** 单个未治疗原发肿瘤的 TCGA 或单细胞切片缺乏同人的治疗轨迹。需要同患者治疗前、初次进展和多线后样本，标注病理变化、剂量暴露及同时期临床结局；纵隔原发、睾丸原发、取材部位不能混为一个特征。[耐药队列](https://pubmed.ncbi.nlm.nih.gov/27646943/)；[克隆演化研究](https://pubmed.ncbi.nlm.nih.gov/27905446/)。
5. **I 期精原如何减少过度治疗，尤其在中国？** 队列中预测模型的区分度提高不等于在给定阈值上净获益。转院、病理评估、依从性及复发治疗可及性都会改变应用价值。在中国临床人群需要独立前瞻校准，记录错过随访、挽救成本和生育结局，而不是直接搬用国外发生率。[国内多中心回顾](https://pubmed.ncbi.nlm.nih.gov/25921130/)；[2026 模型比较](https://pubmed.ncbi.nlm.nih.gov/42438040/)。
6. **治愈后的几十年。** 仅以短期无复发为成功，可能漏掉心血管、听力、生育、性健康和第二癌的代价；旧放疗年代也不代表今天所有患者。需要含治疗剂量、日历年代、基线和长期对照的队列，分别估计绝对风险与可改变因素。[听力数据](https://pubmed.ncbi.nlm.nih.gov/27354478/)；[第二癌](https://pubmed.ncbi.nlm.nih.gov/29989856/)；[心血管研究](https://pubmed.ncbi.nlm.nih.gov/41678227/)。
