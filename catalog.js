const sections = {
 overview:'定义、分型与分期', epidemiology:'流行病学与疾病负担',
 mechanisms:'病因、风险因素与机制', course:'症状、自然病程与并发症',
 biomarkers:'标志物与检测技术', diagnosis:'筛查、诊断与鉴别',
 treatment:'药物、靶点与安全性', care:'非药物治疗、康复与照护',
 prevention:'预防、随访与预后', research:'研究进展、试验与组学'
};
const starterCatalog = [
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
 ['TRAILBLAZER-ALZ 2 随机试验，PMID 37459141','https://pubmed.ncbi.nlm.nih.gov/37459141/']],
 entries:{
 overview:[['病理与临床阶段','阿尔茨海默病和痴呆不是同义词。临床上区分轻度认知障碍与痴呆阶段，而 Aβ 与 tau 病理是另一条描述轴。','权威概览',[1,2]]],
 epidemiology:[],
 mechanisms:[['遗传风险不是确诊','病理特征包括淀粉样蛋白沉积和 tau 缠结。APOE ε4 影响风险，但不是拿到基因型就能确诊。','权威概览',[1]]],
 course:[['症状和功能从不同角度刻画','近期记忆受损较常见，语言、视觉空间及判断力也可能变化。随时间可能影响复杂日常事务和基本自理，进展速度并不一致。','权威概览',[1,2]]],
 biomarkers:[['血液、PET 与脑脊液不能混写','美国 FDA 授权的 Lumipulse G pTau217/Aβ1-42 比值用于辅助评估出现认知症状的 55 岁及以上人群，不用于无症状筛查，也不能独立确诊。不要把该结论套给所有 p-tau 检测。','监管',[3]]],
 diagnosis:[['认知问题 → 临床评估 → 必要时病理检测','结合知情者病史、认知和日常功能评估；根据情形选用化验、影像或病理标志物，排查药物、睡眠、血管及其他神经系统病因。','权威概览',[1,2]]],
 treatment:[['美国 FDA 批准实例：donanemab','适用于特定早期症状人群，启动治疗要求确认淀粉样病理。重要风险是 ARIA（淀粉样蛋白相关影像学异常），需依当地最新版标签及专科评估管理。不能解释为逆转疾病。','监管',[4,5]]],
 care:[['照护与安全计划','根据功能变化调整日常支持，和患者、家庭共同规划照护。实际支持重点随症状、家庭条件与疾病阶段而变。','权威概览',[1,2]]],
 prevention:[['风险管理不等于承诺预防','建立认知和日常功能基线及随访；高风险或带有风险等位基因不意味着会发病。','权威概览',[1,2]]],
 research:[['TRAILBLAZER-ALZ 2：症状进展幅度','联合分析人群 76 周 iADRS 变化的组间差为 2.92 分（95% CI 1.51–4.33）；两组平均评分均下降。试验结果是组均值，需与 ARIA 及研究入组限制一起解读。','人体试验',[5]]]
 },
 gaps:['人群负担、地区指南和审批对照','其他抗淀粉样蛋白及症状治疗','早发遗传亚型','血检跨检测平台、混合病理与真实世界验证']
 }
];

const topicRecords=typeof module!=='undefined' ? require('./offline-catalog.js') : offlineDiseaseTopics;
const byTopic=new Map(topicRecords.map(t=>[t.id,t]));
const starterIds=new Set(starterCatalog.map(t=>t.id));
const catalog=[
 ...starterCatalog.map(t=>{
  const topic=byTopic.get(t.id);
  return topic?{...t,topicPath:topic.topicPath,aliases:[...new Set([...t.aliases,...topic.aliases])]}:t;
 }),
 ...topicRecords.filter(t=>!starterIds.has(t.id)).map(t=>({
  ...t,system:'常见病专题',status:'持续更新',lead:'查看完整专题、标志物与研究时间线。'
 }))
];
const normalize=s=>String(s).normalize('NFKC').replace(/[\u2010\u2011]/g,'-').toLowerCase().trim().replace(/\s+/g,' ');
function search(query=''){
 const q=normalize(query);
 if(!q)return catalog;
 return catalog.map(d=>{
  const terms=[d.name,d.english,d.id,d.system,...d.aliases].filter(Boolean).map(normalize);
  return [d,terms.includes(q)?2:terms.some(s=>s.includes(q))?1:0];
 }).filter(([,score])=>score).sort((a,b)=>b[1]-a[1]).map(([d])=>d);
}
if(typeof module !== 'undefined') module.exports={catalog,sections,search};
