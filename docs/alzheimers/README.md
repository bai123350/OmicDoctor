# 阿尔茨海默病：从零入门到能审读研究

这是持续维护的学习路径，不是诊断工具、治疗建议或完全覆盖所有研究的声明。第一轮核对：2026-12-03。对照网站的[结构化疾病页面](../../index.html#alzheimers-disease)阅读；直接从 GitHub 浏览时，可下载仓库后打开 `index.html`。

## 从这里开始

- **想看血检论文怎样从检测走到临床解释：** [血检论文流程图](blood-test-lumipulse.md)，重点是 98 个不确定结果与各个指标的分母。

- **想看近 30 年研究的来龙去脉：** [1997–2026 总流程图、五条证据主线和逐年索引](research-map-1997-2026.md)。

- **想顺着图把论文读懂：** [两篇关键试验流程图与逐步精读](paper-workflows.md)，附研究设计、疗效和安全性的原文定位。

- **想系统了解近二十年研究：** [2006–2026 逐年时间线](timeline-2006-2026.md)，含 41 条里程碑、原始出处和可外推范围。
- **刚拿到检查报告：** [患者和家属怎么读 MRI、CT 与 PET](reading-imaging.md)，有常见术语、虚构报告示例以及需要立即就医的信号。

| 学习阶段 | 要回答的问题 | 学完能做什么 |
|---|---|---|
| 入门 | 阿尔茨海默病、痴呆、轻度认知障碍是不是一回事？ | 能解释症状、功能状态与脑病理的区别 |
| 临床 | 什么检查支持哪种判断？什么情况不能单靠检测？ | 能读懂病程、鉴别诊断、标志物和药物的适用边界 |
| 研究 | 试验结论、开放队列和单细胞图谱各能回答什么？ | 能辨别终点、比较组、失败试验、证据外推和队列复用 |
| 专题扩充 | 哪些问题还有争议或没有足够数据？ | 知道到哪里找指南、标签、原文、数据和更新 |

## 1. 来龙去脉：一个症状怎样变成一种可研究的疾病

1906 年，Alois Alzheimer 把 Auguste D. 生前的记忆与行为变化，和尸检见到的异常脑组织联系了起来。现在常讨论的两类病理，是细胞外的淀粉样蛋白 β 沉积和与 tau 有关的神经原纤维缠结；这两个信号也成为后来影像和体液检测的对象。历史上“看到同一个脑内现象”与后来“改变它能带来患者可感知的获益”是两道不同的问题。[研究里程碑](https://www.alz.org/alzheimer-s-dementia/research_progress/milestones) · [NIA 疾病概览](https://www.nia.nih.gov/health/alzheimers-and-dementia/alzheimers-disease-fact-sheet)

- **认知症状**描述发生了什么，如忘记刚说过的事、找词慢或空间判断变差。
- **综合征及严重度**描述影响有多大。轻度认知障碍不等于痴呆；痴呆是认知下降已经显著影响独立生活的一种临床状态，不指定病因。
- **病因与病理**回答为什么。阿尔茨海默病可导致认知障碍，但血管病、路易体病以及其他神经或非神经病因都需要考虑；同一个人也可能有混合病理。[AA 初级保健评估指南](https://pubmed.ncbi.nlm.nih.gov/39713942/) · [AA 2024 生物学框架](https://pubmed.ncbi.nlm.nih.gov/38934362/)

### 风险、患病率与进展不是一回事

有遗传风险，不能推出何时发病。遗传关联研究发现的位点也不等于一个临床可用的诊断靶点。Jia 等的中国 ≥60 岁横断面调查报告经年龄和性别调整的 AD 患病率为 3.9%；它回答该调查中有多少人患病，不回答个人未来发病概率或当下全国实时人数。[遗传关联研究](https://pubmed.ncbi.nlm.nih.gov/35379992/) · [中国调查](https://pubmed.ncbi.nlm.nih.gov/33271079/)

## 2. 临床阅读：问清「这项检查到底用来做什么」

临床评估先了解症状何时出现、是否持续变化、哪些生活事务受影响，并参考知情者提供的情况。医生再结合评估认知、结构影像与必要化验判断候选病因；某项病理标志物阳性，不必然解释全部症状。[AA 初级保健评估指南](https://pubmed.ncbi.nlm.nih.gov/39713942/)

读一篇血检论文时，将检测对象（例如 p-tau217）、检测产品、预期用途、参照标准和适用人群分别记下来。**检测名称类似，不表示产品性能或审批用途相同。** AA 的专科指南讨论已经客观认知受损的人，分流和替代 PET/脑脊液检测的门槛不同；美国 FDA 的 Lumipulse 授权也是特定检测、特定人群，不是无症状筛查。[AA 专科血检指南](https://pubmed.ncbi.nlm.nih.gov/40729527/) · [FDA Lumipulse 公告](https://www.fda.gov/news-events/press-announcements/fda-clears-first-blood-test-used-diagnosing-alzheimers-disease)

2024 年 AA 生物学框架与 IWG 方法的重点不同：前者依据符合要求的标志物识别病理过程，后者强调临床表型，并主张大多数无症状阳性者不按临床 AD 表述。[AA 框架](https://pubmed.ncbi.nlm.nih.gov/38934362/) · [IWG 建议](https://pubmed.ncbi.nlm.nih.gov/39483064/)

## 3. 治疗和照护：不要只问「有没有药」

- **研究与监管分栏看。** Clarity AD 以 CDR-SB 评价病程，18 个月两组都恶化，lecanemab 组平均恶化较少。TRAILBLAZER-ALZ 2 的主要量表是 iADRS，方向和量纲不同；两个试验不能直接判断哪种药更好。[Clarity AD 论文](https://pubmed.ncbi.nlm.nih.gov/36449413/) · [Clarity 注册](https://clinicaltrials.gov/study/NCT03887455) · [TRAILBLAZER 论文](https://pubmed.ncbi.nlm.nih.gov/37459141/) · [TRAILBLAZER 注册](https://clinicaltrials.gov/study/NCT04437511)
- **获批不等于适合所有人。** 美国 FDA 批准的抗淀粉样单抗研究人群是特定阶段。还应查具体产品、审批地区、实际标签与 ARIA 风险。不能把一种国家的批准外推为全球批准，也不会把研究用剂量作为个人用药建议。[FDA lecanemab](https://www.fda.gov/news-events/press-announcements/fda-converts-novel-alzheimers-disease-treatment-traditional-approval) · [FDA donanemab](https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-treatment-adults-alzheimers-disease)
- **日常问题和药物问题同样重要。** 了解记忆或行为变化的情境、沟通方式、独立生活和安全、照护分工及求助渠道。从病例随访资料中区分认知测验、功能、生活质量与照护负担，避免用一个评分替代其他结局。[NIA 照护资源](https://www.nia.nih.gov/health/alzheimers-caregiving)
- **失败试验需要读。** A4 在认知未受损但脑淀粉样升高的人群未证实 solanezumab 在 240 周减缓认知下降。这不是对其他药物、其他病程阶段的否定。同理，FINGER 的认知测试结局不能理解为已经证实个人不会得 AD。[A4 原文](https://www.nejm.org/doi/10.1056/NEJMoa2305032) · [FINGER 原始试验](https://pubmed.ncbi.nlm.nih.gov/25771249/)

## 4. 数据实战：三个资源不是三种同样的证据

| 资源 | 适合的问题 | 访问与分析边界 |
|---|---|---|
| [ADNI](https://adni-lde.loni.usc.edu/data-samples/adni-data/) | 同一个人在随访中的认知、PET/MRI、体液或遗传信息怎么对应？ | 按官方流程申请并遵循协议；核对阶段、访视、示踪剂和缺失。不由此估算全国患病率。 |
| [SEA-AD](https://registry.opendata.aws/allen-sea-ad-atlas/) | 不同死后脑区和病理严重度中，哪些细胞变化值得验证？ | 部分处理后对象公开；死后分子图谱不等于在体纵向观察。复现时锁版本和样本。 |
| [ROSMAP](https://adknowledgeportal.synapse.org/Explore/Studies/DetailsPage/StudyDetails?Study=syn3219045) | 生前认知和死后病理、转录组或蛋白组有什么关联？ | 按文件核对授权；48 位供体的 283 份样本和约 130 万个核不是同一个统计分母。[多脑区论文](https://pubmed.ncbi.nlm.nih.gov/39048816/) |

### 已核查的 SEA-AD 小练习

1. 读[官方发布说明](https://sea-ad-single-cell-profiling.s3.us-west-2.amazonaws.com/README.md)和[多脑区说明](https://sea-ad-single-cell-profiling.s3.us-west-2.amazonaws.com/Multiregion_2026/README.md)。2026-06-22 发布包含 10 个皮层区域，已有 MTG/PFC 对象被纳入；说明中 84 位供体有 MTG、DFC、MEC，另外区域主要来自 43 位供体子集。不能按每区都有 84 人设计跨区比较。
2. [MTG RNA 文件清单](https://sea-ad-single-cell-profiling.s3.us-west-2.amazonaws.com/?list-type=2&delimiter=%2F&prefix=MTG%2FRNAseq%2F)列有约 33.0 GB 的终版核对象和约 1.15 GB 的元数据。仅对[元数据文件](https://sea-ad-single-cell-profiling.s3.us-west-2.amazonaws.com/MTG/RNAseq/SEAAD_MTG_RNAseq_final-nuclei_metadata.2026-06-22.csv)读取首 2,048 字节，服务器返回 HTTP 206；核对了表头中的 Donor ID、Brain Region、PMI、Braak、APOE Genotype 和 Cognitive Status。未下载矩阵、未读取或入库个体记录、未跑差异分析。
3. 上手建议：用供体 ID 核对跨脑区/跨发布重叠，按供体×脑区统计覆盖，检查 PMI 等协变量，使用供体层面比较而不是把每个核当独立人。差异分析前核对原始计数层，不直接使用官网说明中的 log-normalized `X` 做计数模型。[SEA-AD 原文及图 1–2](https://pubmed.ncbi.nlm.nih.gov/39402379/)

## 5. 自测：能不能判断研究说了什么？

1. **没有症状，但一种研发中的血液检测阳性，能直接判定痴呆吗？** 不能。先分清临床功能、检测性能和预期人群，再理解 AA 与 IWG 的框架差异。
2. **新旧两个 SEA-AD 版本都观察到同一细胞变化，算独立复现吗？** 不能默认算。先核对供体与样本重叠，再找独立队列。
3. **A4 阴性、Clarity AD 阳性是否自相矛盾？** 不一定；研究用的药、所处阶段和终点不同，结论必须限于其比较对象与研究人群。

### 后续专题

分批补齐各地区现行诊断/治疗规范、早发与遗传亚型、非典型表型、对症用药与康复、照护阶段、试验后真实世界安全性、空间组学与队列复现。完整进展按「首次发表/更新日期、证据来源、适用边界、争议和阴性结果」维护，而不是按热度堆标题。
