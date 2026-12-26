# 皮肤基底细胞癌｜细胞、空间、可用数据与研究空白

[首页](README.md) · [临床与读报告](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [数据集与空白](datasets-and-gaps.md) · [横轴时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

## 从组织块到一格视野：每种测量丢掉了什么

肿瘤 DNA 聚合许多细胞，擅长定位驱动基因，却不告诉你哪个区域的成纤维细胞在回应。scRNA-seq 能把表达归到一个个解离细胞，却失去原坐标；同一肿瘤切缘、内部和表面被取多少，都会影响细胞组成。GeoMx 将形态学分区与计数相联，仍是一块区域中的混合细胞；Visium 常规 spot 也可容纳多个细胞；CosMx 可估计分割后单细胞的定位与表达，但只读指定面板，并受转录本归属及分割边界误差影响。三种空间数据不能按“每行＝一个细胞”直接拼表。[原始研究 PMID 26950094](https://pubmed.ncbi.nlm.nih.gov/26950094/) [Yerly 等，2022 年单细胞及空间研究](https://www.nature.com/articles/s41467-022-32670-w) [原始研究 PMID 38165934](https://pubmed.ncbi.nlm.nih.gov/38165934/) [Zenodo：CosMx 数据 v1.0 与样本键](https://zenodo.org/records/14330691)

<a id="available-datasets"></a>

## 可用数据集：每个入口该取什么、适合回答什么

|入口与来源|人、病灶、时间与技术|可用文件／再分析入口|不能误读的地方|
|---|---|---|---|
|[GSE123813 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE123813)；[原始研究 PMID 31359002](https://pubmed.ncbi.nlm.nih.gov/31359002/)|Yost 等：11 名晚期 BCC 患者的病灶治疗前后取样；BCC 部分有 53,030 个细胞表达谱。文摘 79,046 是 **BCC 和 cSCC** 合计。|GEO 分开提供 BCC 表达计数、元数据、TCR 汇总；用患者、时点、barcode 关联。[GSE123814 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE123814) 是上级系列，[GSE123812 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE123812) 属同项目的另一层测量。|每个 GSM 未必都有 RNA：如 [GSM3511784 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM3511784) 是 TCR 文库。不同时间未检出的克隆不一定生物学上不存在；不要把集内细胞随机拆成“外部验证”。|
|[GSE181907 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE181907)；[Yerly 等，2022 年单细胞及空间研究](https://www.nature.com/articles/s41467-022-32670-w)|单细胞来自 5 个浸润性 BCC，图 1 分析 28,810 个细胞。系列实际列 BCC1–5 五个记录；数据库简述与样本表不完全一致。|处理矩阵含 MTX/TSV；按样本检查；将上皮、免疫、间质分开，再看细胞状态。|不是 28,810 个病例。2023 年研究再次分析相关细胞与空间队列，不能当新招募五人。[原始研究 PMID 37327314](https://pubmed.ncbi.nlm.nih.gov/37327314/)|
|[GSE210648 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210648)；[Yerly 等，2022 年单细胞及空间研究](https://www.nature.com/articles/s41467-022-32670-w)|12 个 BCC、95 个 GeoMx AOI，Cancer Transcriptome Atlas 面板 1,812 基因；PanCK 把上皮区与邻近基质分开。|实开 DCC 包，95 个区域文件，按文件标签 48 个 CK、47 个 stroma（统一大小写），12 个样本前缀。文件内计数行为探针 RTS 等标识，需对应注释、阴性探针 QC 后按基因汇总。|不能将 95 个区写成 95 人，亦不能将 95 个区当作 95 个有一一配对关系的细胞。不要假设与五人 scRNA 全部逐人匹配。|
|[E-MTAB-13085：scRNA](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-13085)；[E-MTAB-13084：Visium](https://www.ebi.ac.uk/biostudies/arrayexpress/studies/E-MTAB-13084)；[Human Cell Atlas：成人皮肤及 BCC 多尺度图谱](https://explore.data.humancellatlas.org/projects/e49e556a-da5a-442a-b45c-8691b457623e)|Ganier 等：整合正常不同解剖部位与 BCC 的人皮肤数据，并用原位及血管成像对照。形态学/成像子队列与测序子队列不应共用同一个分母。|下载按样本、模态对应的项目资料；用组织图像和坐标解释 spot，对照正常面部与身体皮肤是两个问题。[原始研究 PMID 38165934](https://pubmed.ncbi.nlm.nih.gov/38165934/)|不能把正常身体皮肤和面部病灶的差异全归因于癌；同一个项目在多个库列出并不多一批独立人群。|
|[GSE337786 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE337786) 与 [GSE266665 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE266665)；[Yerly 等，2026 年伤口与 BCC 细胞状态研究](https://www.nature.com/articles/s43856-026-02049-9)|前者列 BCC6、BCC7 两个 scRNA 样本；后者列 6 个 GSM，2 位患者的基线、1 周后既往取材区及同瘤未取材区，三种条件。|GSE266665 可取分样本处理后的 counts；原始读段按提交说明拟由受控库提供，此处未核实受控 accession／权限。两个 GSE 不是八个独立患者。|未取材区是同一肿瘤的一处对照，不是无癌正常皮肤；两人纵向资料不能外推长期结局或转移概率。|
|[Zenodo：CosMx 数据 v1.0 与样本键](https://zenodo.org/records/14330691)；[Yerly 等，2026 年伤口与 BCC 细胞状态研究](https://www.nature.com/articles/s43856-026-02049-9)|CosMx SMI：4 人、2 张玻片、每张 45 个 FOV；8 个组织区域，232,802 个分割细胞、6,075 基因。A/B 为带溃疡的混合形态；C/D 为三条件纵向样本。|1.9 GB 的公开 Seurat RDS（v1.0，2024-12-09 发布），含 Patient_ID、Area_ID、pat_fov、Condition、几何坐标、细胞标签、七个程序分等；本次核元数据，未下载整个 RDS。|研究论文在 2026 年发表，不代表数据 2026 年才开放。Run6057_Patient1 混有 A/C，Run6057_Patient4 混有 B/D；不能根据 run 名误分组。|

![CosMx 四名患者、两种设计与配对单位。原创设计图，不是论文原图。](images/spatial-study-design.svg)

### 实际文件抽查：下载得到的是什么？

在 [GSM8253522 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSM8253522)（患者 1、结节型、基线）抽查了 MTX 头部与完整 feature / barcode 列表。行列数 **36,601 个特征 × 15,376 个条码**，分别与两个 TSV 的唯一首列条目数一致；不是 15,376 个患者，也不是判定每个条码都通过论文后续 QC。六份样本记录逐项核到：GSM8253522–24 为患者 1 的基线／受伤／未受伤，GSM8253525–27 依同一顺序对应患者 2。样本方法字段写 Cell Ranger 7.1.0 + GRCh38-2020-A，另一个 Assembly 字段却写 hg18；只做基因层面读数抽查，未经原作者／参考索引核实，不给它强行指定可用于位点分析的组装。GeoMx DCC 的 95 文件解包也不等于完成全队列标准化或重复论文统计。[GSE266665 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE266665) [GSE210648 · GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE210648)

## 三条研究线：得到什么，又缺哪一段证据

**肿瘤与间质边界。** 2022 年工作将 scRNA 的肿瘤/成纤维细胞状态与同项目 GeoMx 的不同区域相连，提示浸润前沿的集体迁移、细胞连接、上皮 INHBA 与邻近 CAF 的 Activin A 响应。2023 年的再分析将相关 CAF、巨噬细胞状态与 CD8 排斥、免疫耐受相联系；支持追踪这一生态位，却不能把空间共现写成“每对配体受体已结合”或 BCC 患者已证实从 Activin 阻断获益。[Yerly 等，2022 年单细胞及空间研究](https://www.nature.com/articles/s41467-022-32670-w) [原始研究 PMID 37327314](https://pubmed.ncbi.nlm.nih.gov/37327314/)

**药物之后，是旧 T 细胞苏醒还是新克隆进入？** Yost 等以同人配对取材、TCR 定位克隆、RNA 推断状态，发现治疗后扩增的部分 CD8 耗竭样克隆在基线同部位未被观察到。这比单纯数 CD8 的比例多了一层克隆证据，但尚受取材范围、测序深度、抗原特异性和治疗后能否取得标本的影响。该设计不能为某人生成有效率，也不能替代 PD-1 药物的临床试验。[原始研究 PMID 31359002](https://pubmed.ncbi.nlm.nih.gov/31359002/) [原始研究 PMID 34000246](https://pubmed.ncbi.nlm.nih.gov/34000246/)

**正常组织参照系与创伤反应。** Ganier 等用不同解剖部位正常皮肤、BCC 与多尺度成像互证，指出 BCC 中 POSTN 阳性成纤维细胞与 RGS5 阳性周细胞扩展；表达与计算轨迹支持毛囊相关起源假说，不是人类活体谱系追踪。2026 年 Yerly 等从 11 名患者新的/既有全瘤 scRNA 资料归纳七种重复的肿瘤程序；在诊断取材后 1 周，用同一肿瘤伤口附近与未受伤区比较，观察到侵袭相关的 MP7 与 INHBA–Activin A–SMAD2/3 回路。对照时间与位置提升了因果证据，但长期复发影响仍间接；**这不是建议不做诊断性活检。** 不能将 4 人空间对象全算作纵向配对，只有 C/D 符合。[原始研究 PMID 38165934](https://pubmed.ncbi.nlm.nih.gov/38165934/) [Yerly 等，2026 年伤口与 BCC 细胞状态研究](https://www.nature.com/articles/s43856-026-02049-9) [Zenodo：CosMx 数据 v1.0 与样本键](https://zenodo.org/records/14330691)

<a id="research-gaps"></a>

## 当前研究空白：与真实病人结局对接

|具体缺口|已有起点|有区分力的下一步／需要的终点|
|---|---|---|
|侵袭前沿的 MP7 究竟反映固定风险，还是短期伤口反应？|同瘤三条件的有限纵向样本，且周围炎症与形态改变并存。[Yerly 等，2026 年伤口与 BCC 细胞状态研究](https://www.nature.com/articles/s43856-026-02049-9)|在独立患者中让病理阅片者盲评，将距伤口距离、取材至切除间隔和原始亚型分开；随访同一病灶的真实复发，而不是把一周分数当结局。|
|空间免疫排斥能否指导临床选择？|小样本治疗前后 TCR 与皮肤病灶空间队列测量的不是同一终点。[原始研究 PMID 31359002](https://pubmed.ncbi.nlm.nih.gov/31359002/) [原始研究 PMID 37327314](https://pubmed.ncbi.nlm.nih.gov/37327314/)|收集可比较的治疗史、治疗前样本、疗效评审和不应答者，对预设读数做患者级外部验证；预测药物选择还需比较治疗之间的差异获益。|
|部位、免疫状态、肤色和既往治疗怎样影响外推？|面部手术队列、晚期 HHI 后队列和健康皮肤图谱入选条件各异。[原始研究 PMID 38165934](https://pubmed.ncbi.nlm.nih.gov/38165934/) [原始研究 PMID 34000246](https://pubmed.ncbi.nlm.nih.gov/34000246/)|在不同地区、解剖部位与免疫背景分层，并记录取材深度、小活检/全切、用药史；独立中心验证。不要将证据稀少的人群表述为病风险较低。|
|耐药瘤内是基因突变选择还是状态可逆？|耐药病灶 SMO 改变与慢增殖残留状态分别有研究支持。[原始研究 PMID 25759020](https://pubmed.ncbi.nlm.nih.gov/25759020/) [原始研究 PMID 30297799](https://pubmed.ncbi.nlm.nih.gov/30297799/)|同一患者治疗前／中／后按病灶定位，把 DNA 变异、蛋白和 RNA 状态配对，同时分辨停药反跳与在药进展；结果不应直接变成临床换药规则。|

再分析以患者作统计重复；GEO、HCA、Zenodo 和同一论文的重复下载须去重。FOV 内空间邻近分析应先核对单位和坐标系，不能因两帧都从坐标零开始便连接其边缘。降维一簇不等于新细胞谱系，显著的配体—受体得分也不是生物结合验证。[Zenodo：CosMx 数据 v1.0 与样本键](https://zenodo.org/records/14330691) [Yerly 等，2022 年单细胞及空间研究](https://www.nature.com/articles/s41467-022-32670-w)
