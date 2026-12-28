# 心力衰竭（心衰）｜多组学

[专题首页](README.md) · [临床指南与报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [论文时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md) · [可用数据集与当前研究空白](datasets-and-gaps.md)

> 证据草稿 · 核对 2026-12-10。成人心衰，区分急慢性及国内外射血分数分类。 本专题用于健康教育，不替代面诊、处方或急诊评估。

## 人体图谱、分型遗传与蛋白组

- HERMES 47,309病例+930,014对照，11个位点；共现冠心病、房颤、左室功能信号，整体HF混表型。<https://pubmed.ncbi.nlm.nih.gov/31919418/>

- Litviňuková 14供体6解剖区域，487,106人类心脏细胞/细胞核，参考图谱不是HF病例对照，细胞和核提取及区域造成组成差异。原文图1与补表1 <https://doi.org/10.1038/s41586-020-2797-4> ; PMID32971526

- Chaffin，11 DCM、15 HCM、16非衰竭左室，约60万核；有激活成纤维细胞亚群，体外TGFβ1刺激下干预仅部分候选基因影响肌成纤维转换，并非药效试验。图3–4、按人作pseudobulk、关注末期与正常组组织来源差异。<https://doi.org/10.1038/s41586-022-04817-8> ; <https://pubmed.ncbi.nlm.nih.gov/35732739/> ; 处理矩阵 <https://singlecell.broadinstitute.org/single_cell/study/SCP1303/>

- Kanemaru 25名无已知心脏病/心律失常的移植供体、8区域、sc/snRNA、snATAC、空间转录组，窦房结/房室结生态位及开放染色质仅作为正常对照，不是HF患者空间验证。图1/ED2；项目入口 <https://www.heartcellatlas.org/index.html> ; <https://pubmed.ncbi.nlm.nih.gov/37438528/>

- Njoroge 两个老年人群CHS/AGES-RS，血浆蛋白前瞻性分析，关联到未来HF及亚型，不是已验证临床检测；统计学关联和遗传工具推断分开，不把不同组学当外部检验。<https://pubmed.ncbi.nlm.nih.gov/41636061/>

- HeartMap 9项研究、209人/485标本、240万核，8解剖区、7健康/疾病状态；评估跨研究DCM一致信号，不把整合原队列与SCP1303同时当“独立验证”。processed text/metadata <https://singlecell.broadinstitute.org/single_cell/study/SCP3689/> ; <https://pmc.ncbi.nlm.nih.gov/articles/PMC13368614/> ; 最终论文PMID42362693，不把预印本PMID41278689另计。
## 怎样选外部队列

以供体×解剖区×细胞类型为分析单位，先分病因、LVEF、病程，再检查时点、用药、平台和样本的重复。HeartMap 整合与其来源研究不能当独立验证；空间共现也不能直接作因果。这里未重跑原始数据。[跨祖源分型研究](https://pubmed.ncbi.nlm.nih.gov/42722677/)包含 38,781 例 HFrEF、38,163 例 HFpEF 和 526,135 对照；关联位点 46 对 3，统计功效/表型定义不同，不意味着 HFpEF 无遗传基础。
相关专题：[高血压](../hypertension/README.md) · [慢性肾脏病](../chronic-kidney-disease/README.md) · [心房颤动（房颤）](../atrial-fibrillation/README.md) · [慢性冠脉综合征（稳定期冠心病）](../chronic-coronary-syndrome/README.md)。

## 可用数据集：先确定心室、病因和取材时的病程

| 数据与原始研究 | 人群、组织和统计单位 | 可以取得什么、能回答什么 |
|---|---|---|
| [GSE5406：GPL96 芯片](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE5406) · [原始研究](https://pubmed.ncbi.nlm.nih.gov/16952980/) | 人左室心肌。逐项读 210 个芯片记录：移植时晚期缺血性收缩性心衰 108、特发性扩张型心肌病 86；16 份来自未用于移植、左室功能正常的供心。研究排除了机械辅助装置。 | 公开的 [series matrix 与样本字段](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE5nnn/GSE5406/matrix/)；提交者说明一起用 RMA 标准化。按病因分别与供心比较，不能拿移植/取供心时的单次测量画出一般门诊病人的进展轨迹。210 是芯片记录，不用细胞数扩大分母。 |
| [GSE116250：左室 bulk RNA-seq](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116250) · [PMID 30419824](https://pubmed.ncbi.nlm.nih.gov/30419824/) | 64 份人左室标本，37 扩张型、13 缺血型、14 非衰竭；样本表提供病因、年龄、性别。不同个体组间对照，不是治疗前后配对。 | 实读公开 [RPKM 表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE116nnn/GSE116250/suppl/GSE116250_rpkm.txt.gz)。57,974 行，两个注释列之外 64 个样本；首列只有 57,849 个不同标识，不能假定每行为唯一基因。64 个列名与 GEO 标题集合完全一致，但次序不同。按标识连接；不要把小数取整冒充原始 reads。 |
| [SCP1303：Chaffin 人单核](https://singlecell.broadinstitute.org/single_cell/study/SCP1303/) · [HCA 镜像](https://explore.data.humancellatlas.org/projects/85c0d6fa-f117-4d76-b01a-5d5e8f5f9188) · [原文](https://pubmed.ncbi.nlm.nih.gov/35732739/) | 11 颗扩张型、15 颗肥厚型、16 颗非衰竭心脏，左室近 60 万个核。同一研究的两个入口，肥厚型不能直接等同于所有舒张性心衰。 | 可定位处理后单核数据与心肌/成纤维等注释入口；本轮核研究分母与入口，未下载全矩阵或测个体临床附件。按心脏×细胞类型汇总，不把对单核表达的体外扰动解释成有患者结局的药物试验。 |
| [HeartMap：整合门户 SCP3689](https://singlecell.broadinstitute.org/single_cell/study/SCP3689/) · [PMID 42362693](https://pubmed.ncbi.nlm.nih.gov/42362693/) | 9 项研究、209 人、485 份标本，约 240 万个核，多解剖区/疾病状态。与单中心左室研究的范围不同。 | 可查处理表达与样本注释；先分原队列与区域，去掉与训练集重合的来源。既往研究纳入整合图谱不等于得到新的外部受试者；本轮未重建全量供体对应。 |

**从文件到分析：** 用 GSE116250 表头去掉基因注释两列，再按样本名关联疾病分组，先检查连接前后都是 64 个不重复的样本。对重复基因标识先查注释版本，保留处理规则并作敏感性分析，不能任意留第一行。同型方向在另一平台重现是可检验的目标；未核实两库供体去重以前，不称独立验证，也不直接合并 RPKM 与芯片强度。[样本字段](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE116nnn/GSE116250/matrix/)

## 当前研究空白：什么证据还不能从移植心肌读出来？

1. **晚期收缩性心衰的分子信号也存在于 HFpEF 吗？** 上述左室数据富集终末期心肌病。Hahn 研究的取材却是右室室间隔：41 位 HFpEF 可用于测序，比较 30 位移植时 HFrEF 与 24 位供心对照；其部分上调基因受 BMI 差异影响。更合适的验证应按心室、病因、肥胖和肾功能匹配或分层，在独立、明确表型的人群检验预先固定的基因集，而非把缺少 EF 的心肌病样本倒推成 HFpEF。[Hahn 原文](https://doi.org/10.1161/CIRCULATIONAHA.120.050498)
2. **纤维化是细胞比例变化，还是同种细胞表达变化？** 用 SCP1303 分别估计每个供体的成纤维细胞比例、成纤维细胞内部的表达，再与同部位组织病理定量对应；在 HeartMap 中按来源留一整项研究作外部检验，排除重用，不能用随机分核的高准确率代替跨人复现。该步骤没有测量药物是否逆转心衰。[原研究](https://pubmed.ncbi.nlm.nih.gov/35732739/) · [整合研究](https://pubmed.ncbi.nlm.nih.gov/42362693/)
3. **组织变化能比常规评估更早预测恶化吗？** 供心和移植时的组织没有建立「提前测量、之后发生事件」的顺序。需要独立门诊队列在治疗调整前预先采血，比较已经含年龄、肾功能、NT-proBNP 和 EF 的模型与加入候选蛋白后的校准、住院及死亡风险；按病因与 EF 报告，不用同一数据选蛋白再宣称临床增益。[前瞻性血浆蛋白研究](https://pubmed.ncbi.nlm.nih.gov/41636061/)

本次核对：2026-12-28，GEO、原始论文、Broad 与 HCA；实际读取样本元数据及上述 RPKM 文件。未重跑原始序列或临床预测，未把研究入口当作个体用药依据。
