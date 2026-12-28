/**
 * @file src/data/gaokaoFinale/2025-qg1-math-15.ts
 * @description 2025 年全国一卷数学第 15 题（13 分，解答大题 · 独立性检验与条件概率）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2025_QG1_MATH_15: FinaleProblem = {
  id: "2025-qg1-math-15",
  subject: "math",
  year: 2025,
  paper: "全国一卷",
  questionNumber: 15,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "超声波检查列联表的患病概率估计与独立性检验",
  topic: "probability-statistics",
  topicLabel: "概率与统计 · 独立性检验",
  difficulty: 2,
  textbookVersion: "2019 版人教 A 版 · 选择性必修第三册",
  sourcePdf: "高考真题/2025-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 8–9 页",
  stem: [
    "为研究某疾病与超声波检查结果的关系，从做过超声波检查的人群中随机调查了 $1000$ 人，得到如下 $2\\times 2$ 列联表（单位：人）：",
    "患病者：检查正常 $20$，检查不正常 $180$，合计 $200$；",
    "未患病者：检查正常 $780$，检查不正常 $20$，合计 $800$；",
    "总计：检查正常 $800$，检查不正常 $200$，合计 $1000$。",
    "(1) 记超声波检查结果不正常者患病的概率为 $p$，求 $p$ 的估计值；",
    "(2) 根据小概率值 $\\alpha=0.001$ 的独立性检验，分析超声波检查结果是否与患该疾病有关。（附：$\\chi^2=\\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}$，临界值表 $\\alpha=0.050$ 对应 $3.841$，$\\alpha=0.010$ 对应 $6.635$，$\\alpha=0.001$ 对应 $10.828$。）",
  ].join("\n"),
  officialAnswer: [
    "(1) $p$ 的估计值为 $\\frac{9}{10}$（即 $0.9$）；",
    "(2) $\\chi^2=\\frac{6125}{8}=765.625>10.828$，依据小概率值 $\\alpha=0.001$ 的独立性检验，推断超声波检查结果与患该疾病有关（犯错概率不超过 $0.001$）。",
  ].join("\n"),
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已通过高分辨率原页核对并独立验算，修正网传 PDF 附表中 1 处印刷笔误：临界值 $3.841$ 对应的 $\\alpha$ 误印为 $0.005$，实为 $0.050$。算得 $p$ 的估计值为 $\\frac{180}{200}=\\frac{9}{10}$，$\\chi^2=\\frac{1000\\times(20\\times 20-180\\times 780)^2}{200\\times 800\\times 800\\times 200}=\\frac{6125}{8}=765.625>10.828$。",
  deconstruction: {
    primaryMethodLabel: "频率估计条件概率与独立性检验公式法",
    visualLinks: [
      {
        label: "独立性检验实验室",
        route: "/paired-data-independence",
        usageTip: "输入 $2\\times 2$ 列联表数据实时计算 $\\chi^2$ 统计量与临界值判定。",
        isDedicatedAnimation: false,
      },
      {
        label: "贝叶斯公式实验室",
        route: "/probability-bayes",
        usageTip: "从已知“检查不正常”反推“患病”的后验概率视角理解第 (1) 问。",
        isDedicatedAnimation: false,
      },
    ],
    onion: {
      baseModels: [
        {
          name: "条件概率的频率估计",
          textbookModule: "选择性必修第三册 · 第七章 条件概率",
          coreIdea:
            "缩小样本空间到“检查不正常者”共 $200$ 人，其中患病者 $180$ 人，故估计值为 $\\frac{180}{200}=\\frac{9}{10}$。",
          relatedRoute: "/probability-bayes",
          relatedRouteLabel: "打开贝叶斯公式实验室",
        },
        {
          name: "2×2 列联表独立性检验",
          textbookModule: "选择性必修第三册 · 第八章 成对数据的统计分析",
          coreIdea:
            "提出零假设 $H_0$，计算 $\\chi^2$ 统计量并与 $\\alpha=0.001$ 对应的临界值 $10.828$ 比较，写出规范结论与犯错概率上限。",
          relatedRoute: "/paired-data-independence",
          relatedRouteLabel: "打开独立性检验实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（分母先约零 → 零误差算 $\\chi^2$）：计算 $(20\\times 20-180\\times 780)^2$ 时先提取公因子 $20^2$ 或 $10^2$，瞬间避免大整数相乘出错！",
      ],
      disguises: [
        "规范扣分点：独立性检验作答必须写全**零假设 $H_0$**、**比较临界值 $10.828$** 与**推断结论（犯错概率不超过 $0.001$）**三要素！",
      ],
    },
    conditionTable: [
      {
        signal: "记超声波检查结果**不正常者患病**的概率为 $p$",
        triggeredModel: "缩小样本空间的条件概率估计",
        hiddenTrap: "分母是“检查不正常”的列合计 $200$，不是总人数 $1000$！",
        firstAction: "读取不正常列：患病 $180$、合计 $200$，计算 $\\frac{180}{200}=0.9$。",
      },
      {
        signal: "依据 $\\alpha=0.001$ 进行独立性检验",
        triggeredModel: "独立性检验 $\\chi^2$ 统计量计算",
        hiddenTrap: "大数平方先提取公因子约分；结论必须写“拒绝 $H_0$，认为有关”。",
        firstAction: "列出 $H_0$，提取公因子化简分式得出 $\\chi^2=765.625$ 并与 $10.828$ 比较。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "第 (1) 问：计算检查不正常者患病概率估计值",
        scorePoint: "5 分",
        derivation:
          "由列联表知，被调查的 $1000$ 人中超声波检查结果不正常的共有 $180+20=200$ 人，其中患病的有 $180$ 人。\n故不正常者患病的频率为 $\\frac{180}{200}=\\frac{9}{10}$（即 $0.9$），以此作为 $p$ 的估计值。",
      },
      {
        id: "step-2",
        title: "第 (2) 问：提出零假设并约分精算 $\\chi^2$ 统计量",
        scorePoint: "8 分",
        isDecisiveMove: true,
        motivation:
          "分子 $(400-140400)^2$ 数值极大，直接硬算易错；先提取公因子 $20$ 得 $20(20-7020)=20\\times(-7000)=-140000$，再与分母消零约分，心算就能算到 $\\frac{6125}{8}$！",
        derivation:
          "提出零假设 $H_0$：超声波检查结果与患该疾病无关。\n由列联表数据得 $a=20,\\,b=180,\\,c=780,\\,d=20$，代入公式：\n$\\chi^2=\\frac{1000\\times(20\\times 20-180\\times 780)^2}{200\\times 800\\times 800\\times 200}=\\frac{1000\\times(-140000)^2}{200^2\\times 800^2}.$\n提取消零约分：\n$\\chi^2=\\frac{1000\\times 1400^2}{20^2\\times 800^2}=\\frac{1000\\times 4900}{6400}=\\frac{49000}{64}=\\frac{6125}{8}=765.625.$\n因为 $765.625>10.828=x_{0.001}$，依据小概率值 $\\alpha=0.001$ 的独立性检验，我们拒绝 $H_0$，推断超声波检查结果与患该疾病有关，此推断犯错误的概率不超过 $0.001$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-bayes-expected",
        title: "贝叶斯公式理解后验概率与期望频数偏差核验",
        perspective: "概率结构 · 交叉核验",
        suitableFor: "all",
        keyIdea:
          "第 (1) 问用贝叶斯公式拆解为“先验患病率 × 敏感度 / 阳率”；第 (2) 问用各格实际频数与期望频数 $E_{ij}$ 之差计算 $\\chi^2=\\sum\\frac{(O_{ij}-E_{ij})^2}{E_{ij}}$ 复核！",
        derivation:
          "1. **贝叶斯公式核验第 (1) 问**：设 $D$ 为患病，$T$ 为检查不正常。由表估得 $P(D)=0.2$，$P(T\\mid D)=\\frac{180}{200}=0.9$，$P(T\\mid\\overline{D})=\\frac{20}{800}=0.025$。\n由全概率公式：$P(T)=0.2\\times 0.9+0.8\\times 0.025=0.18+0.02=0.20$。\n故 $P(D\\mid T)=\\frac{0.18}{0.20}=0.9$！\n2. **期望频数偏差核验第 (2) 问**：在 $H_0$（独立）假设下，四格理论期望频数分别为：\n- $E_{11}=\\frac{200\\times 800}{1000}=160$（实际 $20$，差 $-140$）；\n- $E_{12}=\\frac{200\\times 200}{1000}=40$（实际 $180$，差 $+140$）；\n- $E_{21}=\\frac{800\\times 800}{1000}=640$（实际 $780$，差 $+140$）；\n- $E_{22}=\\frac{800\\times 200}{1000}=160$（实际 $20$，差 $-140$）。\n所有偏差绝对值均为 $140$！故：\n$\\chi^2=140^2\\left(\\frac{1}{160}+\\frac{1}{40}+\\frac{1}{640}+\\frac{1}{160}\\right)=19600\\times\\frac{25}{640}=\\frac{6125}{8}=765.625!$",
        prosAndCons: "偏差绝对值全相等（都是 $140$）让算式极为工整，轻松复核 $\\chi^2=765.625$！",
        visualLinks: [
          {
            label: "贝叶斯公式实验室",
            route: "/probability-bayes",
            usageTip: "在树状图与面积图中理解“阳性结果中真患病占比 $90\\%$”。",
            isDedicatedAnimation: false,
          },
        ],
        onion: {
          baseModels: [
            {
              name: "全概率公式与贝叶斯公式",
              textbookModule: "选择性必修第三册 · 第七章 条件概率",
              coreIdea: "$P(D\\mid T)=\\frac{P(D)P(T\\mid D)}{P(D)P(T\\mid D)+P(\\overline{D})P(T\\mid\\overline{D})}$。",
              relatedRoute: "/probability-bayes",
              relatedRouteLabel: "打开贝叶斯公式实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（偏差守恒）：$2\\times 2$ 列联表四个格子 $|O_{ij}-E_{ij}|$ 恒相等（本题均为 $140$）！",
          ],
          disguises: [
            "期望频数求和校验：$160+40+640+160=1000$。",
          ],
        },
        conditionTable: [
          {
            signal: "已知患病率 $0.2$、真阳率 $0.9$、假阳率 $0.025$",
            triggeredModel: "贝叶斯公式求后验",
            hiddenTrap: "分母是两项之和 $0.18+0.02=0.20$。",
            firstAction: "算出 $P(D\\mid T)=\\frac{0.18}{0.20}=0.9$。",
          },
          {
            signal: "用期望频数复核 $\\chi^2$",
            triggeredModel: "$\\sum\\frac{(O_{ij}-E_{ij})^2}{E_{ij}}$",
            hiddenTrap: "四个偏差平方均为 $140^2=19600$。",
            firstAction: "提公因子算出 $\\frac{6125}{8}=765.625$。",
          },
        ],
        logicSteps: [
          {
            id: "alt-step-1",
            title: "贝叶斯公式交叉验证第 (1) 问",
            scorePoint: "概率理解",
            derivation:
              "$P(T)=0.2\\times 0.9+0.8\\times 0.025=0.20$，$P(D\\mid T)=\\frac{0.18}{0.20}=\\frac{9}{10}$。",
          },
          {
            id: "alt-step-2",
            title: "期望频数偏差法秒复核 $\\chi^2$",
            scorePoint: "核心一步",
            isDecisiveMove: true,
            motivation: "提取四格共同偏差平方 $140^2$ 后通分极简，彻底消除 10 万级大数运算失误。",
            derivation:
              "期望频数 $160,40,640,160$，偏差均 $\\pm 140$，$\\chi^2=140^2(\\frac{4+16+1+4}{640})=\\frac{6125}{8}=765.625>10.828$。",
          },
        ],
      },
    ],
    hintCards: [
      { level: 1, stage: "看清分母", prompt: "第 (1) 问是“不正常者患病”的条件概率，分母应该取 $200$ 还是 $1000$？" },
      { level: 2, stage: "提公因子约分", prompt: "分子 $(20\\times 20-180\\times 780)^2$ 先提出 $20$ 再减，是不是等于 $(-140000)^2$？" },
      {
        level: 3,
        stage: "收尾复核",
        prompt: "完成主路线后，对比另解思路再复核一次符号、定义域边界与最终结论！",
      },
    ],
    microVariant: {
      title: "检查“检查正常者患病”的漏诊概率",
      statement: "沿用本题列联表数据。",
      oralRequirement: "只需口述：超声波检查结果正常者中患病的频率估计值是多少？",
      referenceApproach: "检查正常共 $800$ 人，其中患病 $20$ 人，故估计值为 $\\frac{20}{800}=\\frac{1}{40}=0.025$。",
    },
  },
  coachScript: {
    openingMessage: "独立性检验大题要拿满分！先看第 (1) 问：在检查结果不正常的 $200$ 人中，有 $180$ 人患病，所以 $p$ 的估计值是多少？",
    checkpoints: [
      {
        id: "q15-25a-cp-1",
        title: "求不正常者患病概率估计值",
        prompt: "写出 $p$ 的估计值。",
        expectedKeywords: ["9/10", "0.9", "180/200"],
        successFeedback: "完全正确！$p$ 的估计值为 $\\frac{180}{200}=\\frac{9}{10}$（即 $0.9$）。",
        diagnostics: {
          missed_condition: "条件是“检查结果不正常者”，所以分母取不正常列合计 $200$，不是 $1000$。",
          wrong_model: "用频率估计概率：不正常且患病人数 ÷ 不正常总人数。",
          tool_conversion_stuck: "算 $\\frac{180}{200}$ 约分结果？",
          calculation_slip: "$180\\div 200=0.9=\\frac{9}{10}$。",
        },
      },
      {
        id: "q15-25a-cp-2",
        title: "计算 χ² 统计量并作规范结论",
        prompt: "写出 $\\chi^2$ 的值（分数或小数），以及是否有关？",
        expectedKeywords: ["765.625", "6125/8", "有关"],
        successFeedback: "满分通关！$\\chi^2=\\frac{6125}{8}=765.625>10.828$，拒绝 $H_0$，认为有关！",
        diagnostics: {
          missed_condition: "作答时记得写全零假设 $H_0$ 与临界值比较（$10.828$）。",
          wrong_model: "代入独立性检验公式前先提取公因子 $20$ 或 $100$，避免大数乘法出错。",
          tool_conversion_stuck: "分子 $1000\\times 140000^2$ 与分母 $200^2\\times 800^2$ 先同时消零化简为 $\\frac{49000}{64}$？",
          calculation_slip: "$\\frac{49000}{64}=\\frac{6125}{8}=765.625$，远大于 $10.828$，推断有关。",
        },
      },
    ],
    closingSummary: [
      "条件概率估计看清“在……者中”限定语，确保分母选对行列合计。",
      "算 $\\chi^2$ 统计量务必先提公因子消零，或用理论期望偏差法复核。",
      "独立性检验规范表述三件套：零假设 $H_0$ + 对比临界值 + 拒绝/接受结论。",
    ],
    variantQuestion: "沿用本题表格，请口述检查结果正常者患病的频率估计值是多少？",
  },
};
