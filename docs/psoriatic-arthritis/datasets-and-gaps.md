# 银屑病关节炎：可用数据集与当前研究空白

[专题首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据与空白](datasets-and-gaps.md) · [研究时间线](paper-discovery-timeline.md) · [常见病目录](../diseases/README.md)

## 可用数据集与实际可读程度

核对日期 2026-12-29。这里的“已读矩阵”指实际解压并检查行列或 Matrix Market 内容；“已核元数据”不代表跑过差异分析、验证疗效，或已下载全部测序原始文件。**滑液（SF）不是滑膜组织（ST），培养／分选的 T 细胞也不是原始组织中所有细胞的无偏样本。**

| 数据集／原文 | 独立单位、材料与可回答的问题 | 这次实际核对了什么？不能做什么？ |
|---|---|---|
| [GSE137510](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE137510)；[Tc17 研究](https://pubmed.ncbi.nlm.nih.gov/31677365/) | 3 名 PsA，各 3 种滑液分选细胞：CD8 IL‑17A+、CD8 IL‑17A−IFNγ+、CD4 IL‑17A+。适合做供者内的亚群比较 | 从 [NCBI 下载计数表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE137nnn/GSE137510/suppl/GSE137510_Counts_per_gene.txt.gz)，解压读到 **58,288 行 × 11 列**：2 个注释列（Ensembl-gencodeID、Gene Name）＋9 个样本计数列。9 GSM≠9 名患者；文件中 IFN 字段显示问号，按样本元数据校核，而非凭列名猜。无健康对照，不是单细胞 UMI 矩阵 |
| [GSE161500](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE161500)；[蛋白酶／巨噬细胞](https://pubmed.ncbi.nlm.nih.gov/33763056/) | 3 名 PsA 的滑液，10x 单细胞 RNA。适合查哪些细胞转录特定蛋白酶／受体，不能仅由 RNA 判定酶活 | 解包 [官方 TAR](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE161nnn/GSE161500/suppl/GSE161500_RAW.tar)（16,896,000 字节），含 3 套 MTX、features、barcodes。GSM4908802、03、04 依次 **33,538 特征 × 1,283、1,040、350 条码**，各矩阵列与条码行、矩阵行与 features 行一一对齐；共 2,673 条码≠2,673 名患者。无对照、每人获细胞量不同；TAR 文件名有 RAW，但内容是处理过的稀疏计数矩阵，不是 FASTQ |
| [GSE277596](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE277596)；[难治髓系](https://pubmed.ncbi.nlm.nih.gov/40478933/) | 主要滑液比较 41 名 PsA＋9 名 OA；资源也含血液及不同分选。可检验同一髓系亚群内的免疫蛋白酶体表达，不能视为前瞻择药试验 | 读 Series Matrix 的 635 个 GSM 列和两份公开注释表表头：[q 表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE277nnn/GSE277596/suppl/GSE277596_metadata_q.txt.gz) 含 Diagnosis、Gating、Tissue、Sample、PID、Populations 等；[i 表](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE277nnn/GSE277596/suppl/GSE277596_metadata_i.txt.gz) 含孔、板、受试者、条码等。SF 和 Synovial fluid (SF) 同指滑液，且存在不同对象与筛选阶段；用论文纳入／排除表对齐后再按人计数，不将 635 或裸 PID 去重数充作主要队列人数。未重算全计数 |
| [GSE250242](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250242)；[滑液与滑膜文](https://pubmed.ncbi.nlm.nih.gov/38973560/) | 血、滑膜、滑液；炎性关节病 5 名 PsA 和 1 名 RA，配对转录组／免疫受体。适合分析同人 T 细胞跨部位克隆共享 | 系列矩阵为 21 个 GSM（GEX、表面蛋白／标签、VDJ，且有分拆文库）；GEO 的通用组织字段同时列出多个部位，须结合样本标签与配对原文，不按整个项目的单一字段填所有细胞。RA 对照仅 1 人不支持广泛比较 |
| [GSE250243](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250243)＋[GSE250242](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE250242)；[皮肤／关节文](https://pubmed.ncbi.nlm.nih.gov/40528683/) | 2025 论文中 6 名 PsA：前 4 名数据在 GSE250242，后 2 名在 GSE250243。scRNA 与 TCR 联看；文中另有空间实验 | GSE250243 的 6 个 GSM 实为**2 人各 3 种模态**；不能把两个系列视为两个独立的 6 人验证队列。论文明确 PsA 1–4 另文复用；两份研究及数据库内相似标签不自动表示其余受试者相同。论文中的空间结果**不是**此系列一定提供空间坐标或切片图的承诺 |
| [GSE216914](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE216914)；[17 型驻留 T 细胞文](https://pubmed.ncbi.nlm.nih.gov/37195862/) | 滑液记忆 CD8 T 细胞，含 GEX、表面蛋白／标签和 VDJ 文库；适合看富集群体中的状态及克隆 | 已读系列表头、GSM 标题与 tissue/cell type，未解包所有矩阵。原文包含 RA 比较与其他实验，不据此假定每个比较组都在该 RNA 系列。跨伦敦团队研究独立性需核入组时间／供者映射 |

## 从入口到可复用的分析

1. **确定问题与对照。** 比较两类分选 T 细胞选 GSE137510；比较滑液／滑膜 TCR 选 GSE250242；问“谁比谁更易发病”不能选全是已确诊者的病例系列。
2. **核对单位。** 计数矩阵的 gene ID 保留版本和原始列，不要以重复的 gene symbol 静默覆盖；10x 三件套按 GSM 分开，条码前加样本标识。按论文分别计“人、组织、文库、细胞／条码”，多模态的 GEX、CSP、VDJ 不是三个独立供者。
3. **先对齐再汇总。** 检查组织、门控、供者、用药、时间点和数据格式；对每人每类细胞分别汇总并做配对比较。3 名供者的分选 RNA 适合给效应方向和个体一致性，不能因 58,288 行而获得大样本效力。发现队列与验证队列不能共享受试者。
4. **明确边界。** 公开入口用于核对研究数据，不提供个人诊断服务。克隆共享受测序深度影响；纵向、空间、多组织和同人配对在设计上不是同义词。未有空间图、坐标、分辨率和受试者映射时，不声称已重建组织位置。

## 当前研究空白：下一份数据需要新增什么

| 尚未解决的问题 | 目前证据的缺口 | 最有判别力的新增资料 |
|---|---|---|
| 疼痛的银屑病患者未来会否出现明确关节炎？ | 患病／健康病例对照不能排除反向因果；风险模型在皮肤科与风湿科转诊人群的基线风险不同。TCN1 两队列方向不一 | 在治疗前入组仅皮损者，标准化基线评估、年度风湿科确诊结局；将无症状、关节痛及已经影像活动分层；独立中国中心检验校准和实际转诊获益。[PRESTO](https://pubmed.ncbi.nlm.nih.gov/37555242/) · [外显子组](https://pubmed.ncbi.nlm.nih.gov/43166590/) |
| 皮肤和关节是不是有方向的细胞迁移？ | 155 个共享克隆来自 6 人；同克隆、同一时点出现在两地，不提供谁先谁后的信息 | 发作前后同人血／皮肤／滑液／滑膜；空间定位并控制克隆测序深度，再用独立队列复核，而非把更多切片算作新供者。[跨组织研究](https://pubmed.ncbi.nlm.nih.gov/40528683/) |
| 难治型是否能在用第一种药前识别？ | 选取有积液、已有药物暴露的人；难治组髓系变化可能是持续炎症的后果 | 统一“失败”定义及充分暴露，前瞻留存治疗前和反应／不反应后的配对样本；与症状但无客观炎症者区分；在真实决策中比较“加测标志物”相对常规评估的获益。[髓系研究](https://pubmed.ncbi.nlm.nih.gov/40478933/) |
| 能否用滑液推断附着点和轴性疾病？ | 关节液偏向外周大关节，疼痛终点混入非炎性因素；MRI 确认的小试验受样本及缺失限制 | 统一轴性入组定义、预注册 MRI 与患者功能双结局、盲法阅片、重复信度和失访分析；勿用膝滑液单细胞当脊柱组织表达。[MAXIMISE](https://pubmed.ncbi.nlm.nih.gov/33334727/) · [PASTOR](https://pubmed.ncbi.nlm.nih.gov/43182307/) |
| 新化验或滑车超声是否真比现有方法更有用？ | 血清钙卫蛋白在 RA 也升高；滑车能量多普勒来自单中心探索，不是可普遍应用的诊断阈值 | 与有症状的 PsO、RA、OA 等鉴别对象前瞻比较，预设阈值、统一读片，外部且由不同检查者重测；报告误转诊、漏诊及资源成本。[血清研究](https://pubmed.ncbi.nlm.nih.gov/40992787/) · [超声研究](https://pubmed.ncbi.nlm.nih.gov/43111735/) |


> 科普与科研证据，核对至 2026-12-29。不能代替风湿免疫科或相关专科诊疗，不提供个人用药方案。
