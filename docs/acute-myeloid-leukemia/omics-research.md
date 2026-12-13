# 成人急性髓系白血病（非 APL）｜多组学

[专题首页](README.md) · [临床路径与报告读法](complete-guide.md) · [标志物](biomarker-research.md) · [多组学](omics-research.md) · [横向论文时间线](paper-discovery-timeline.md) · [肿瘤目录](../oncology/README.md)

> 核对 2026-12-13。本版限成人非 APL 的诊断、治疗和研究；疑 APL 属特殊紧急路径。 本专题是可持续校对的教育用证据草稿，不能代替专科评估。

## 从群体基因组到病人内克隆
- [TCGA AML](https://pubmed.ncbi.nlm.nih.gov/23634996/)：200 例成人初发 AML，整合突变、表达与甲基化等。适合研究复现和分层线索；原始研究人群不等于当前经新联合疗法治疗的当代队列。数据总入口 [GDC TCGA-LAML](https://portal.gdc.cancer.gov/projects/TCGA-LAML)。
- [Papaemmanuil 等](https://pubmed.ncbi.nlm.nih.gov/27276561/)：1,540 人，基因组合揭示传统形态分类内异质性。历史共同突变模式可解释分类演进，不直接替代后来 WHO／ICC 与治疗背景相关风险表。
- [Beat AML](https://pubmed.ncbi.nlm.nih.gov/30333627/)：把突变、转录及离体药物反应放在同一资源。分别记参与者、样本、实际药敏测试子集；离体 IC50 与患者生存、临床获益不是同一结局。

## 单细胞怎样区分“白血病细胞”和正常髓系细胞
[van Galen 等](https://pubmed.ncbi.nlm.nih.gov/30827681/) 与 [GSE116256](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE116256)：16 名 AML 患者、5 名健康供者、40 次骨髓抽吸、38,410 个细胞。关键不是“哪种细胞看起来像髓系”，而是联合基因型和转录状态区分恶性与正常、对照同一病例治疗前后。RNA 未检测到变异可能是脱落；患者而非细胞是组间比较的独立单位。[Zeng 等](https://www.nature.com/articles/s41591-022-01819-x) 将分化层级与药物反应联系，部分使用 van Galen 数据，非全独立复制。离体或回顾性预测需在预先定义人群中验证临床效用。

## 空间组学：骨髓所在位置提供什么新信息
[Gui 等，Science Advances](https://pmc.ncbi.nlm.nih.gov/articles/PMC12239967/)：10 名患者基线骨髓和 3 名健康参考做 scRNA/ADT，整合后 55,635 个细胞；其中 6 名患者的三时间点活检进入 CosMx 相关分析，空间数据用配对单细胞作注释参考。观察到治疗后免疫细胞与白血病细胞邻近模式变化。该工作是小型试验的组织关联性分析，CD34 阳性选择、切片质量、FOV 选择、分割与批次都会影响定位；不能据此把免疫检查点药设为 AML 常规用药，或拿近邻当接触因果。[多模态空间蛋白参考](https://www.nature.com/articles/s41698-025-00897-7) 提供另一空间层，抗体、组织微阵列和空间转录测量不互换。

研究时先锁定病例 ID、时间、来源（骨髓／血／髓外）、治疗，保留配对并拆分供者验证。把测得的 RNA、抗体、空间定位和算法推断分列，把训练和外部验证队列的重用核对清楚。单细胞表达表不能替代具有质控和检出限的临床 MRD 报告。
