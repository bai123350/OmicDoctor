const sections = {
 overview:'定义、分型与分期', epidemiology:'流行病学与疾病负担',
 mechanisms:'病因、风险因素与机制', course:'症状、自然病程与并发症',
 biomarkers:'标志物与检测技术', diagnosis:'筛查、诊断与鉴别',
 treatment:'药物、靶点与安全性', care:'非药物治疗、康复与照护',
 prevention:'预防、随访与预后', research:'研究进展、试验与组学'
};
const catalog = [
 {
 id:'hypertension', name:'高血压', english:'Hypertension', aliases:['原发性高血压','血压','HTN'], system:'心血管',
 checked:'2026-12-03', status:'首版·未穷尽', lead:'从规范血压测量、靶器官评估，到跨器官单细胞研究。',
 sources:[
 ['AHA/ACC 成人高血压指南（2025，美国）','https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline/top-things-to-know'],
 ['AHA/ACC 完整指南与配套资源','https://professional.heart.org/en/guidelines-statements/2025-ahaaccaanpaapaabcaccpacpmagsamaaspcnmapcnasgim-guideline-for-thecir0000000000001356'],
 ['Qiu 等：跨器官单细胞研究，PMID 42594205','https://pubmed.ncbi.nlm.nih.gov/42594205/'],
 ['SPRINT：成人随机试验，PMID 26551272','https://pubmed.ncbi.nlm.nih.gov/26551272/']],
 entries:{
 overview:[['适用范围','本页先覆盖非妊娠成人的普通高血压。原发性与继发性高血压属于病因分类，血压分级则描述测量水平，两者不宜混用。分级阈值因地区指南而异。','指南',[1,2]]],
 epidemiology:[],
 mechanisms:[['病因与分层','继发性高血压需要根据线索追查，例如原发性醛固酮增多症。应分开记录已明确病因、提高风险的因素，以及动物模型中发现的候选机制。','指南',[1,2]]],
 course:[['将血压和器官损害分开记录','关注心血管、脑血管和肾脏结局。症状缺失不能排除高血压，也不能用转录变化替代临床器官损害指标。','指南',[2]]],
 biomarkers:[['血压是关键临床测量','坐位规范复测，以及家庭或动态血压，可帮助识别诊室与诊室外测量不一致。肌酐、估算肾小球滤过率和尿白蛋白反映肾脏状态，不是单独确诊高血压的指标。','指南',[1,2]]],
 diagnosis:[['测量 → 确认 → 评估','首看测量方法和多次测量结果，再按适用指南结合家庭或动态测量；评估心血管风险、器官受累与提示继发性病因的线索。区分白大衣和隐匿性高血压。','指南',[1,2]]],
 treatment:[['一线药物不是同一条路径','噻嗪类或噻嗪样利尿剂、长效二氢吡啶类钙通道阻滞剂、ACE 抑制剂或 ARB 是指南讨论的一线类别。合并症、肾功能及禁忌改变选药和监测。','指南',[2]]],
 care:[['生活方式与照护','指南强调 DASH 饮食、钠摄入管理、体力活动与团队管理。生活方式干预与药物管理并行，不表示可以自行停药。','指南',[1]]],
 prevention:[['随访不只记录一次门诊血压','追踪居家血压、依从性、耐受性及适用的器官结局监测。PREVENT 是美国指南中的风险工具，外部人群应用需核实。','指南',[1,2]]],
 research:[['三个模型、六个器官和组织','研究涵盖血管紧张素 II 处理小鼠、Dahl 盐敏感大鼠及自发性高血压大鼠。观察到保守的血管平滑肌转录程序及肾小管变化；模型内结果不是人群诊断标志物，跨物种和人群重复验证是下一关。','探索研究',[3]],['SPRINT 的证据边界','强化控制在符合试验条件的高心血管风险成人中降低主要心血管事件，但部分不良事件增加；该试验未纳入糖尿病患者，不能把结果当作所有人的统一目标。','人体试验',[4]]]
 },
 gaps:['年龄、性别及地区患病率','中国指南对照与特殊人群','单细胞图谱的人群复现、外部准确性及临床效用']
 },
 {
 id:'type-2-diabetes', name:'2 型糖尿病', english:'Type 2 diabetes', aliases:['T2D','二型糖尿病','糖尿病','HbA1c'], system:'内分泌与代谢',
 checked:'2026-12-03', status:'首版·未穷尽', lead:'区分血糖诊断、疾病分型与心肾风险，再读干预试验。',
 sources:[
 ['ADA 2026：诊断与分类（美国）','https://diabetesjournals.org/care/article/49/Supplement_1/S27/163926'],
 ['ADA 2026：药物治疗（美国）','https://diabetesjournals.org/care/article/49/Supplement_1/S183/163934/9-Pharmacologic-Approaches-to-Glycemic-Treatment'],
 ['ADA 2026：慢性肾病与风险管理（美国）','https://diabetesjournals.org/care/article/49/Supplement_1/S246/163914/11-Chronic-Kidney-Disease-and-Risk-Management'],
 ['FLOW 随机试验，PMID 38785209','https://pubmed.ncbi.nlm.nih.gov/38785209/'],
 ['ADA 2026：健康行为与照护','https://diabetesjournals.org/care/article/49/Supplement_1/S89/163932/5-Facilitating-Positive-Health-Behaviors-and-Well']],
 entries:{
 overview:[['高血糖诊断与病因分型不同','2 型糖尿病通常涉及非自身免疫性的胰岛 β 细胞胰岛素分泌不足，常伴胰岛素抵抗。满足糖尿病阈值，并不能单独判定是 2 型。','指南',[1]]],
 epidemiology:[],
 mechanisms:[['风险有多条轴','家族史、体重、既往妊娠糖尿病及心代谢状态可影响筛查判断；这些是风险线索，并非每个个体的直接病因。','指南',[1]]],
 course:[['同时看血糖与器官结局','疾病早期可以无症状。肾脏、视网膜、神经和心血管并发症需要单独评估，且不应仅凭 HbA1c 判断器官风险。','指南',[1,2,3]]],
 biomarkers:[['诊断性与预后性分开','HbA1c、空腹血浆葡萄糖及口服葡萄糖耐量试验有诊断用途；红细胞寿命改变等情形可能使 HbA1c 失真。eGFR 与尿白蛋白/肌酐比主要用于肾脏风险评估。','指南',[1,3]]],
 diagnosis:[['筛查 → 确认高血糖 → 分型','无明确高血糖时，ADA 要求两项异常结果或同一检测重复异常。成人起病也可能是自身免疫性糖尿病；怀疑时根据指南结合表型及胰岛自身抗体等检查。','指南',[1]]],
 treatment:[['降糖、心肾保护与风险不是一个指标','已确立动脉粥样硬化性心血管病、心衰或慢性肾病时，指南按具体结局推荐具有相应证据的 SGLT2 抑制剂和/或 GLP-1 受体激动剂。选择并非只取决于 HbA1c；药物需按具体适应证核验。','指南',[2,3]]],
 care:[['把自我管理纳入照护','营养、运动和糖尿病自我管理教育应针对生活条件、健康素养和个人偏好调整。','指南',[5]]],
 prevention:[['肾脏筛查与随访','ADA 建议 2 型糖尿病关注尿白蛋白/肌酐比及 eGFR；已经存在慢性肾病时，监测频率与分期及风险相关。','指南',[3]]],
 research:[['FLOW：把主要肾脏事件作为结局','FLOW 在符合条件的 2 型糖尿病合并慢性肾病人群中，发现司美格鲁肽相对安慰剂降低主要肾脏疾病事件。证据不等同于所有 GLP-1 药物或无相同肾脏入组特征的人群。','人体试验',[4]]]
 },
 gaps:['多地区患病率及健康差异','早发及特殊人群','胰岛单细胞和遗传分层的跨队列验证','按监管辖区的药物标签全表']
 },
 {
 id:'alzheimers-disease', name:'阿尔茨海默病', english:"Alzheimer’s disease", aliases:['Alzheimer','AD','阿尔茨海默症','痴呆','pTau217'], system:'神经系统',
 checked:'2026-12-03', status:'首版·未穷尽', lead:'区分认知症状、阿尔茨海默病理、药物资格与真实临床获益。',
 sources:[
 ['NIA：阿尔茨海默病概览','https://www.nia.nih.gov/health/alzheimers-and-dementia/alzheimers-disease-fact-sheet'],
 ['NIA：阿尔茨海默病诊断','https://www.nia.nih.gov/health/alzheimers-symptoms-and-diagnosis/how-alzheimers-disease-diagnosed'],
 ['美国 FDA：Lumipulse 血检授权用途','https://www.fda.gov/news-events/press-announcements/fda-clears-first-blood-test-used-diagnosing-alzheimers-disease'],
 ['美国 FDA：donanemab 批准与适用人群','https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-treatment-adults-alzheimers-disease'],
 ['TRAILBLAZER-ALZ 2 随机试验，PMID 37459141','https://pubmed.ncbi.nlm.nih.gov/37459141/'],
 ["AA 2024 生物学定义与分期，PMID 38934362", "https://pubmed.ncbi.nlm.nih.gov/38934362/"],
 ["IWG 2024 临床–生物学建议，PMID 39483064", "https://pubmed.ncbi.nlm.nih.gov/39483064/"],
 ["AA 2025 专科血液标志物指南，PMID 40729527", "https://pubmed.ncbi.nlm.nih.gov/40729527/"],
 ["Jia 等：中国横断面调查，PMID 33271079", "https://pubmed.ncbi.nlm.nih.gov/33271079/"],
 ["Clarity AD 随机试验，PMID 36449413", "https://pubmed.ncbi.nlm.nih.gov/36449413/"],
 ["美国 FDA：lecanemab 获得传统批准", "https://www.fda.gov/news-events/press-announcements/fda-converts-novel-alzheimers-disease-treatment-traditional-approval"],
 ["A4 随机试验，PMID 37458272", "https://pubmed.ncbi.nlm.nih.gov/37458272/"],
 ["Gabitto 等：SEA-AD 图谱原始研究，PMID 39402379", "https://pubmed.ncbi.nlm.nih.gov/39402379/"],
 ["SEA-AD 开放数据登记与许可入口", "https://registry.opendata.aws/allen-sea-ad-atlas/"],
 ["SEA-AD 官方发布说明与数据字典", "https://sea-ad-single-cell-profiling.s3.us-west-2.amazonaws.com/README.md"],
 ["ADNI 官方数据与申请要求", "https://adni-lde.loni.usc.edu/data-samples/adni-data/"],
 ["ROSMAP 数据门户 syn3219045", "https://adknowledgeportal.synapse.org/Explore/Studies/DetailsPage/StudyDetails?Study=syn3219045"],
 ["Mathys 等：ROSMAP 多脑区单核图谱，PMID 39048816", "https://pubmed.ncbi.nlm.nih.gov/39048816/"],
 ["NIA：阿尔茨海默病照护资源", "https://www.nia.nih.gov/health/alzheimers-caregiving"],
 ["FINGER 随机试验，PMID 25771249", "https://pubmed.ncbi.nlm.nih.gov/25771249/"],
 ["Bellenguez 等：遗传关联研究，PMID 35379992", "https://pubmed.ncbi.nlm.nih.gov/35379992/"],
 ["AA DETeCD-ADRD 初级保健诊断指南，PMID 39713942", "https://pubmed.ncbi.nlm.nih.gov/39713942/"],
 ["Clarity AD 试验注册 NCT03887455", "https://clinicaltrials.gov/study/NCT03887455"],
 ["TRAILBLAZER-ALZ 2 试验注册 NCT04437511", "https://clinicaltrials.gov/study/NCT04437511"]],
 entries:{
 overview:[['病理与临床阶段','阿尔茨海默病和痴呆不是同义词。临床上区分轻度认知障碍与痴呆阶段，而 Aβ 与 tau 病理是另一条描述轴。','权威概览',[1,2]],["为什么同一血检结果会有不同表述", "2024 AA 框架按病理过程定义 AD，认可符合性能要求的 Core 1 标志物。IWG 强调临床表现与病理证据结合；对大多数无症状而标志物阳性者，主张表述为有风险而非按临床 AD 诊断。区分病理定义、临床诊断与人群筛查。", "工作组建议", [6, 7]]],
 epidemiology:[["中国年龄 ≥60 岁人群的历史估计", "Jia 等 2020 年发表的横断面调查估计，年龄和性别调整后的 AD 患病率为 3.9%（95% CI 3.8%–4.1%），全因痴呆为 6.0%（5.8%–6.3%）。这是该调查的患病率，不是发病率，也不是当前中国人口实时估计。", "观察研究", [9]]],
 mechanisms:[['遗传风险不是确诊','病理特征包括淀粉样蛋白沉积和 tau 缠结。APOE ε4 影响风险，但不是拿到基因型就能确诊。','权威概览',[1]],["遗传关联提供线索，不等于靶点已经验证", "Bellenguez 等的全基因组关联研究报告 75 个关联位点，其中 42 个在该分析时为新发现。关联位点不是 75 个已确证致病基因；从位点到靶基因、细胞类型及可干预机制需要进一步证据。", "探索研究", [21]]],
 course:[['症状和功能从不同角度刻画','近期记忆受损较常见，语言、视觉空间及判断力也可能变化。随时间可能影响复杂日常事务和基本自理，进展速度并不一致。','权威概览',[1,2]]],
 biomarkers:[['血液、PET 与脑脊液不能混写','美国 FDA 授权的 Lumipulse G pTau217/Aβ1-42 比值用于辅助评估出现认知症状的 55 岁及以上人群，不用于无症状筛查，也不能独立确诊。不要把该结论套给所有 p-tau 检测。','监管',[3]],["读懂专科血检的分流与确认门槛", "AA 2025 专科指南针对前来就诊、已有客观认知受损的人群：分流检测建议达到敏感度 ≥90%、特异度 ≥75%；替代淀粉样 PET 或脑脊液标志物的检测建议两者均 ≥90%。门槛用来评价具体试剂与流程，不代表所有 p-tau 检测都达标，也不是一般人群筛查建议。", "指南", [8]]],
 diagnosis:[['认知问题 → 临床评估 → 必要时病理检测','结合知情者病史、认知和日常功能评估；根据情形选用化验、影像或病理标志物，排查药物、睡眠、血管及其他神经系统病因。','权威概览',[1,2]],["三步记录临床判断", "AA DETeCD-ADRD 建议把认知与功能状态、认知行为综合征、可能的基础病因分开评估，并纳入知情者病史、随时间的变化及共同决策。血检结果不能解释所有认知问题。", "指南", [8, 22]]],
 treatment:[['美国 FDA 批准实例：donanemab','适用于特定早期症状人群，启动治疗要求确认淀粉样病理。重要风险是 ARIA（淀粉样蛋白相关影像学异常），需依当地最新版标签及专科评估管理。不能解释为逆转疾病。','监管',[4,5]],["美国 FDA 批准实例：lecanemab", "美国 FDA 于 2023 年转为传统批准；启动治疗所研究的是轻度认知障碍或轻度痴呆阶段。治疗需明确淀粉样病理，且应核查辖区最新版标签对 ARIA 管理和适用人群的要求。不能从美国批准推断其他国家或地区的准入。", "监管", [11]]],
 care:[['照护与安全计划','根据功能变化调整日常支持，和患者、家庭共同规划照护。实际支持重点随症状、家庭条件与疾病阶段而变。','权威概览',[1,2]],["家属与照护者：从日常功能和安全入手", "可以先记录哪些日常活动变难、行为变化发生在何种情境、照护者是否有替班支持。NIA 的照护资源包括沟通、居家安全、日常活动及家庭照护支持。个人病情和当地服务仍需与专业人员核实。", "权威概览", [19, 22]]],
 prevention:[['风险管理不等于承诺预防','建立认知和日常功能基线及随访；高风险或带有风险等位基因不意味着会发病。','权威概览',[1,2]],["FINGER：认知测试改善不是已证实预防 AD", "芬兰 FINGER 试验纳入 1,260 名有认知下降风险的老年人，比较两年的综合生活方式干预与一般健康建议。主要终点是认知测试组合评分，不是 AD 发病。不能据此承诺某位个体一定不会发病。", "人体试验", [20]]],
 research:[['TRAILBLAZER-ALZ 2：症状进展幅度','联合分析人群 76 周 iADRS 变化的组间差为 2.92 分（95% CI 1.51–4.33）；两组平均评分均下降。试验结果是组均值，需与 ARIA 及研究入组限制一起解读。','人体试验',[5]],["Clarity AD：两组都恶化，但平均恶化程度不同", "1,795 名早期 AD 受试者接受 lecanemab 或安慰剂。18 个月 CDR-SB 调整后平均较基线增加 1.21 对 1.66，差值 −0.45（95% CI −0.67 至 −0.23）。分数升高代表恶化；不是认知恢复，也不能用该量表数值和 donanemab 的 iADRS 做直接排名。", "人体试验", [10, 5, 23, 24]],
  ["A4：不要跳过阴性结果", "A4 在认知未受损、但淀粉样 PET 升高的人群中研究靶向 Aβ 单体的 solanezumab；240 周未观察到相较安慰剂可减缓认知下降。结论限于该药、入组人群和试验设计，不能外推为所有抗淀粉样药物都无效。", "人体试验", [12]],
  ["SEA-AD：死后脑组织的病理拟时序", "2024 年论文以 84 位供体的中颞回为主体，结合病理定量、单核转录/染色质分析及空间方法。拟时序中观察到早期炎性胶质反应及 SST+ 抑制性神经元减少。用不同供体按病理量排序并不是同一患者的纵向追踪，也不是临床检测验证。", "探索研究", [13, 14]],
  ["SEA-AD 2026：版本覆盖与复用", "官方发布说明记载 2026-06-22 发布覆盖 10 个皮层脑区的多区域版本，纳入此前 MTG/PFC 数据。复现旧论文时锁定历史对象，做新项目时记录新版文件名，不能把重叠供体作为独立验证。数据字典区分 log-normalized 表达与原始 UMI 层。", "探索研究", [14, 15]],
  ["ROSMAP：脑区、样本、供体不可互换", "Mathys 等研究报告约 130 万单核转录组，来自 48 位供体的 283 份死后样本、覆盖 6 个脑区。比较应考虑供体内相关性；入口按文件审批与许可管理，目录可浏览不代表所有文件可匿名下载。", "探索研究", [17, 18]],
  ["ADNI：纵向影像与体液数据", "ADNI 提供临床访视、影像、遗传及体液标志物资料，数据使用须符合申请和使用协议。适于研究进展与跨模态关系，不是人群患病率代表样本；实作前逐阶段核对访视、示踪剂、扫描 QC、缺失以及访问许可。", "探索研究", [16]]]
 },
 gaps:['中国与其他地区的最新负担、指南与审批对照','症状治疗、其他在研靶点与头对头比较','早发遗传亚型与遗传咨询','血检跨检测平台、混合病理与真实世界验证']
 }
];
function search(query=''){
 const q=String(query).toLowerCase().trim().replace(/\s+/g,' ');
 return catalog.filter(d=>[d.name,d.english,d.id,d.system,...d.aliases].some(s=>s.toLowerCase().includes(q)));
}
if(typeof module !== 'undefined') module.exports={catalog,sections,search};
