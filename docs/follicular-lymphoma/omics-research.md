# 从免疫表达签名到空间转化：数据集、分母与研究空白

[专题首页](README.md) · [病程与诊疗](complete-guide.md) · [标志物与报告](biomarker-research.md) · [多组学、数据集与空白](omics-research.md) · [论文时间轴](paper-discovery-timeline.md)

**一个关键词的歧义：** bulk RNA 看到“免疫信号升高”，可能是淋巴结里某类细胞更多，也可能是每个细胞表达更多。单细胞能拆开细胞类型，但解离后丢失相对位置；空间技术保留位置却不必然达到单细胞分辨率。病人在两个结区的克隆构成也可能不同，取样位置是信息而不是应一律消除的批次。[PMID 15548776](https://pubmed.ncbi.nlm.nih.gov/15548776/) [PMID 30591526](https://pubmed.ncbi.nlm.nih.gov/30591526/) [PMID 33728464](https://pubmed.ncbi.nlm.nih.gov/33728464/) [PMID 42550967](https://pubmed.ncbi.nlm.nih.gov/42550967/)

## 可用数据集｜公开层级写到文件，不把记录数当患者数

|入口与出处|组织、技术、分母与对照|可获取什么；推荐用途和限制|
|---|---|---|
|[GSE16131](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE16131)；[PMID 19471018](https://pubmed.ncbi.nlm.nih.gov/19471018/)；早期队列 [PMID 15548776](https://pubmed.ncbi.nlm.nih.gov/15548776/)|人，未治疗 FL 冻存活检；184 人用 Affymetrix U133A 与 U133B 两块芯片，GEO 有 368 条 GSM。易位阴性 17 人；原文另有 84 例免疫组化验证，不是又 84 张双芯片。|平台分开核对探针注释，按人配对 A/B；有 RAW.tar 和 Series Matrix。来源于已发表队列，不能把 Dave 的 191 份和这个 184 人系列当作两套独立 OS 验证。老治疗年代、治疗异质，外推现代免疫治疗需更新。|
|[GSE66166](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE66166)；[PMID 26256760](https://pubmed.ncbi.nlm.nih.gov/26256760/)|人，BC Cancer 队列 FFPE，用 Illumina DASL 测 RNA；138 个表达样本中有 106 人属于文章的验证队列。论文临床基因模型另以 151 例 R-CHOP 训练、107 例 R-CVP 验证。|元数据列出 RAW.tar 及未标准化表达文件；不是 138 人的测序突变表。分析 m7-FLIPI 需真实基因突变与临床信息，不能以 RNA 丰度替代等位基因。|
|[GSE261917](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE261917)；[提交者会议报告](https://ashpublications.org/blood/article/144/Supplement%201/43/530800/The-Follicular-Lymphoma-and-Chronic-Lymphocytic)|人淋巴结：FL1–3、CLL1–3、Reactive1–3，14 条分选/混合文库记录。FL1/2 各正、负两份，FL3 在一条记录内含两类。反应性对照不是健康未受刺激组织；Reactive2 明记弓形虫病背景。|SRA 与处理档各有入口；按同一来源合并技术分份。比较 FL、CLL、反应性时应分别建模、标记分选批次，不能把 CD45 阴性细胞比例当原组织比例。此处实际逐一核对 GSM 标题/特征，不声称重跑全库。|
|[GSE242756](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE242756)；[PMID 37695745](https://pubmed.ncbi.nlm.nih.gov/37695745/)|人，FL 与 DLBCL 淋巴结、非恶性扁桃体对照，FACS 预选 CD4 T 细胞。Run1–3 每次各有 RNA/CITE 与 TCR 记录，GSM7770080–85 共 6 条是模态/运行，不是 6 位 FL 患者。|公开处理 TAR；GEO 明记未在该记录提供原始读段。原文方法为 3 位 FL、3 位 DLBCL、3 位扁桃体供体，质控后共 18,771 个 CD4 T 细胞，其中 FL 5,712 个；须用 hashtag 和供体表解混，不估计总体细胞比例。可研究活化 Treg 状态与受体谱。|
|[GSE303546](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303546)，例 [GSM9130427](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9130427)；[PMID 42550967](https://pubmed.ncbi.nlm.nih.gov/42550967/)|人，5 份同时含惰性与转化区的 FFPE 活检，Visium HD；同一切片内比较而非逐人随时间采样。提交摘要称整项多模态 85 份，正式论文写 95 份，二者都不是这 5 个空间样本的患者数。|系列补充 TAR 包含矩阵、坐标、组织图；单个 GSM 可单取。正式论文另给 [CODEX 数据与分析代码](https://doi.org/10.5281/zenodo.15690757) 及受控 dbGaP phs004175.v1 的 RNA 读段入口，不能把多模态重复当独立验证。本轮只核小文件和两份大文件头部（下节）。|

### 一个真的打开过的数据样本：FL14

在 [GSM9130427](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM9130427) 的 11 项附件里，读取并解压了 [features](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM9130nnn/GSM9130427/suppl/GSM9130427_FL14_features.tsv.gz)、[barcodes](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM9130nnn/GSM9130427/suppl/GSM9130427_FL14_barcodes.tsv.gz) 与 [scale factors](https://ftp.ncbi.nlm.nih.gov/geo/samples/GSM9130nnn/GSM9130427/suppl/GSM9130427_FL14_scalefactors_json.json.gz)。分别有 **18,085 个特征、582,846 个 bin 条码**；标尺文件给出 bin_size_um = 8.0。对矩阵做 HTTP 范围读取，Matrix Market 头与上述行列一致；坐标压缩流解码以 Parquet 的 PAR1 开头。没有下载整幅矩阵或完成坐标 join，不能声称已做差异分析。8 µm 方格不是“582,846 个细胞”。[GSE303546](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303546)

复现时先读完整组织坐标，与条码按完整字符串连接，核查唯一键、方向、组织掩膜及 scale factors，再由病理标记同一组织中的 FL、转化、边界和坏死区。保留样本名和像素坐标的原点，不拼接未配准切片。按活检/供体分别汇总同一组织内的局部差异，再跨供体评估方向一致性；不能拿数十万 bin 做独立患者检验。这是基于上述文件布局的建议，不是替作者补出的病理标签。[PMID 42550967](https://pubmed.ncbi.nlm.nih.gov/42550967/)

## 从三类实验建立证据链

1. **病灶内异质性。** 六个原发 FL 肿瘤的 34,188 个细胞在同病人内部也显示恶性 B 与非恶性 B 细胞的不同表达状态；同标本的流式信息支持细胞类型判读。靶标共表达不等于药物有效。Bulk 预后签名还可能混合治疗差异和采样偏倚。[PMID 30591526](https://pubmed.ncbi.nlm.nih.gov/30591526/) [PMID 15548776](https://pubmed.ncbi.nlm.nih.gov/15548776/)
2. **病灶之间。** Haebe 等同时从 10 位 FL 患者各取两个淋巴结，联合 scRNA、BCR、TCR 与流式。某些患者两处共享肿瘤亚克隆，另一些的 BCR 分支以单一部位为主；CD40/CD40LG 表达提示肿瘤 B–Tfh 互作假设。配对是“同时间、不同部位”，不能推成年序演化；配体/受体表达也不能证明两细胞接触或方向性信号。[PMID 33728464](https://pubmed.ncbi.nlm.nih.gov/33728464/)
3. **转化时的微环境。** 2026 年研究将单细胞、组织空间、蛋白成像、血浆信号结合：转化区富集 GPNMB 阳性巨噬细胞及重塑基质的成纤维细胞，滤泡树突细胞与 CCL21 阳性网状成纤维细胞减少。组织区域相关、作者功能实验与临床预测是三个不同层级；同一活检上两种检测相互印证，不是独立临床人群。[PMID 42550967](https://pubmed.ncbi.nlm.nih.gov/42550967/) [GSE303546](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE303546) [CODEX 数据与分析代码](https://doi.org/10.5281/zenodo.15690757)

## 当前研究空白｜设计什么对照才有可能回答？

- **空间重塑是转化前预警，还是转化后的伴随改变？** 混合活检说明两种组织区有系统差异，不能确定先后。应在转化前的连续样本预先定义 GPNMB/CCL21 邻域，加入同时间窗未转化、相似治疗及炎症对照；患者为划分和检验单位，终点由盲法病理确认。只在混合切片中随机划分 bin 会泄漏同一病人的组织特征。[PMID 42550967](https://pubmed.ncbi.nlm.nih.gov/42550967/)
- **一处淋巴结的信号能代表全身吗？** 借同一病人双部位 BCR 与表达比较，估计跨部位重复性；随后在不同医院留出的患者中检验能否预报某处残留/进展，控制取材部位及肿瘤占比。原研究的 10 对资料不能按 20 独立个体统计。[PMID 33728464](https://pubmed.ncbi.nlm.nih.gov/33728464/)
- **临床上是否值得依赖血浆提前改变治疗？** 先固定取血、检测、MMPM 定量与阈值，在中国独立前瞻性队列检验校准及在 FLIPI24 之上的增量；再比较以检测结果决策与常规路径，统计不必要活检、毒性、PFS、生活质量，不能只报一条 AUC。基线 GALLIUM 血浆、PET、试验主文有来源重叠。[PMID 42021704](https://pubmed.ncbi.nlm.nih.gov/42021704/) [PMID 41329901](https://pubmed.ncbi.nlm.nih.gov/41329901/) [PMID 30309758](https://pubmed.ncbi.nlm.nih.gov/30309758/)
- **T 细胞状态能否预测哪一种免疫治疗更适合？** CD4 分选实验不覆盖完整 TME，扁桃体与反应性淋巴结也不是可互换对照。用治疗前独立样本固定状态定义，区分区室和 CD4 数量，检验“生物标志物×随机治疗组”交互；仅观察某亚群与预后相关不能选出双抗受益者。[PMID 37695745](https://pubmed.ncbi.nlm.nih.gov/37695745/) [PMID 41371238](https://pubmed.ncbi.nlm.nih.gov/41371238/)
- **旧队列评分能否迁移到今天的药物？** 老双芯片、FFPE DASL 与当前免疫化疗人群的组织保存及治疗时期不同。须先按人识别重用，再分平台校准；报告缺失结局和删失机制，不能把对既往 OS 的拟合转成个体停药规则。[PMID 19471018](https://pubmed.ncbi.nlm.nih.gov/19471018/) [PMID 26256760](https://pubmed.ncbi.nlm.nih.gov/26256760/) [PMID 29475724](https://pubmed.ncbi.nlm.nih.gov/29475724/)

核查日期 2026-12-27。除上述 FL14 明示的文件与目录元数据，未导出任何患者序列、未获取受控数据，未进行患者级结局复算。本轮未确认同一受试者有完整连续空间、基线血浆、影像以及随机治疗结局的公开可自由下载整合库。

[数据集与研究空白直达页](datasets-and-gaps.md)（与多组学正文同步）。
