/**
 * @file src/data/gaokaoFinale/2026-qg1-math-13.ts
 * @description 2026 年全国一卷数学第 13 题（5 分，填空题 · 正弦型函数奇偶性与单调性）
 */

import type { FinaleProblem } from "@/types/gaokaoFinale";

export const PROBLEM_2026_QG1_MATH_13: FinaleProblem = {
  id: "2026-qg1-math-13",
  subject: "math",
  year: 2026,
  paper: "全国一卷",
  questionNumber: 13,
  totalScore: 5,
  category: "objective-regular",
  questionFormat: "fill-blank",
  title: "正弦型偶函数与区间单调性定初相及函数值",
  topic: "trigonometry-vector",
  topicLabel: "三角与向量 · 三角函数图像与性质",
  difficulty: 3,
  textbookVersion: "2019 版人教 A 版 · 必修第一册",
  sourcePdf: "高考真题/2026-全国一卷-数学-真题及答案.pdf",
  sourcePages: "第 8 页",
  stem: "已知 $f(x)=2\\sin(ax+\\theta)\\,(a\\in\\mathbb{Z},\\,0<\\theta<2\\pi)$ 是偶函数，$f(x)$ 在区间 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递增，则 $\\theta=\\underline{\\qquad}$，$f\\left(\\frac{2\\pi}{3}\\right)=\\underline{\\qquad}$。",
  officialAnswer: "$\\frac{3\\pi}{2}$；$1$。",
  answerAnchorStatus: "pdf_typo_fixed",
  answerAnchorNote:
    "已与正式出版真题册《核心卷》试题第 1-1 页及 P004 双源逐字复核并独立验算：$\\theta=\\frac{3\\pi}{2}$，$f\\left(\\frac{2\\pi}{3}\\right)=1$；据原页将初相范围由 $0\\le\\theta<2\\pi$ 订正为 $0<\\theta<2\\pi$，另份重排版《数学一卷》漏印第二空 $f\\left(\\frac{2\\pi}{3}\\right)$，本条已补全。",
  deconstruction: {
    primaryMethodLabel: "奇偶对称 + 半周期不等式通法",
    visualLinks: [
      {
        route: "/trig-transform",
        label: "三角函数图像变换实验室",
        usageTip:
          "调节初相 $\\theta$ 到 $\\frac{3\\pi}{2}$、频率 $a=1$ 或 $2$，直观看到 $x=0$ 为波谷且在 $(0,\\frac{\\pi}{2})$ 严格上升。",
      },
      {
        route: "/function-parity",
        label: "函数奇偶性实验室",
        usageTip: "回顾偶函数图像关于 $y$ 轴对称的几何特征。",
      },
    ],
    onion: {
      baseModels: [
        {
          name: "三角函数 $y=A\\sin(\\omega x+\\varphi)$ 的奇偶性与对称轴",
          textbookModule: "必修第一册 · 第五章 三角函数",
          coreIdea:
            "正弦型函数为偶函数等价于 $y$ 轴为其对称轴，即在 $x=0$ 处取最值（$\\theta=\\frac{\\pi}{2}+k\\pi$）。",
          relatedRoute: "/trig-transform",
          relatedRouteLabel: "打开三角函数图像变换实验室",
        },
        {
          name: "函数奇偶性与单调区间结合",
          textbookModule: "必修第一册 · 第三章 函数的概念与性质",
          coreIdea:
            "在 $x=0$ 右侧单调递增说明 $x=0$ 是极小值点（波谷），同时区间长度 $\\frac{\\pi}{2}$ 不超过半周期 $\\frac{\\pi}{|a|}$。",
          relatedRoute: "/function-parity",
          relatedRouteLabel: "打开函数奇偶性实验室",
        },
      ],
      stitchingPoints: [
        "接口 1（偶函数 + 右侧递增 → $x=0$ 为波谷）：两条件合起来直接锁定 $f(0)=-2$，从而 $\\theta=\\frac{3\\pi}{2}$。",
        "接口 2（整数约束 + 半周期界 → $|a|\\in\\{1,2\\}$）：虽然 $a$ 不唯一（可取 $\\pm 1$ 或 $\\pm 2$），但代入 $x=\\frac{2\\pi}{3}$ 时 $-2\\cos\\frac{2\\pi}{3}=-2\\cos\\frac{4\\pi}{3}=1$，结果竟是同一定值！",
      ],
      disguises: [
        "多解惊吓：很多同学算出 $|a|=1$ 或 $|a|=2$ 后慌了神，以为自己漏了条件；其实分别代入都会得到同一个值 $1$。",
      ],
    },
    conditionTable: [
      {
        signal: "$f(x)=2\\sin(ax+\\theta)$ 是偶函数，且 $0<\\theta<2\\pi$",
        triggeredModel: "偶函数 $f(-x)=f(x)$ / 诱导公式",
        hiddenTrap:
          "注意在 $\\left(0,\\frac{\\pi}{2}\\right)$ 严格单调递增，排除了 $a=0$ 的常函数情况。",
        firstAction:
          "锁定 $\\theta\\in\\left\\{\\frac{\\pi}{2},\\frac{3\\pi}{2}\\right\\}$，化简为 $\\pm 2\\cos(ax)=\\pm 2\\cos(|a|x)$。",
      },
      {
        signal:
          "在区间 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递增，$a\\in\\mathbb{Z}$",
        triggeredModel: "余弦型函数单调区间与半周期不等式",
        hiddenTrap:
          "不要遗漏 $a$ 可以取负数（因为 $\\cos$ 是偶函数，$\\cos(-|a|x)=\\cos(|a|x)$）。",
        firstAction:
          "排除 $\\theta=\\frac{\\pi}{2}$（$2\\cos(|a|x)$ 在 $0$ 右侧递减），保留 $\\theta=\\frac{3\\pi}{2}$ 并解 $\\frac{\\pi}{|a|}\\ge\\frac{\\pi}{2}$。",
      },
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由偶函数与单调性确定 $\\theta=\\frac{3\\pi}{2}$",
        scorePoint: "第一空",
        isDecisiveMove: true,
        motivation:
          "因为 $f$ 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增，必有 $a\\neq 0$；结合偶函数，$x=0$ 必为波峰或波谷，又因右侧递增，必为波谷！",
        derivation:
          "因为 $f(x)$ 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递增，故 $a\\neq 0$。又 $f(x)$ 为偶函数，所以 $x=0$ 是其对称轴，即 $\\sin\\theta=\\pm 1$。结合 $0<\\theta<2\\pi$ 得 $\\theta=\\frac{\\pi}{2}$ 或 $\\theta=\\frac{3\\pi}{2}$。\n- 若 $\\theta=\\frac{\\pi}{2}$，则 $f(x)=2\\cos(ax)=2\\cos(|a|x)$，在 $\\left(0,\\frac{\\pi}{|a|}\\right)$ 上单调递减，与在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增矛盾（舍去）；\n- 若 $\\theta=\\frac{3\\pi}{2}$，则 $f(x)=-2\\cos(ax)=-2\\cos(|a|x)$，在 $\\left(0,\\frac{\\pi}{|a|}\\right)$ 上单调递增，符合题意。\n故 $\\theta=\\frac{3\\pi}{2}$。",
      },
      {
        id: "step-2",
        title:
          "限定整数 $|a|$ 的取值并验证定值 $f\\left(\\frac{2\\pi}{3}\\right)=1$",
        scorePoint: "第二空",
        derivation:
          "要使 $f(x)=-2\\cos(|a|x)$ 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递增，需 $\\left(0,\\frac{\\pi}{2}\\right)\\subseteq\\left(0,\\frac{\\pi}{|a|}\\right)$，即 $\\frac{\\pi}{2}\\le\\frac{\\pi}{|a|}\\implies |a|\\le 2$。\n因为 $a\\in\\mathbb{Z}$ 且 $a\\neq 0$，所以 $|a|=1$ 或 $|a|=2$：\n- 当 $|a|=1$ 时，$f\\left(\\frac{2\\pi}{3}\\right)=-2\\cos\\frac{2\\pi}{3}=-2\\times\\left(-\\frac{1}{2}\\right)=1$；\n- 当 $|a|=2$ 时，$f\\left(\\frac{2\\pi}{3}\\right)=-2\\cos\\frac{4\\pi}{3}=-2\\times\\left(-\\frac{1}{2}\\right)=1$。\n两种情况结果均为 $1$，故 $f\\left(\\frac{2\\pi}{3}\\right)=1$。",
      },
    ],
    alternativeSolutions: [
      {
        id: "alt-1",
        title: "波谷图像定位 + 整数特值速解法",
        perspective: "图像对称性与特值法",
        suitableFor: "objective-fast",
        timeSavingNote: "约 15 秒完成两空，免去诱导公式分类。",
        keyIdea:
          "偶函数且在 $0$ 右侧递增，图像在 $x=0$ 处必为波谷；填空题若第二空唯一确定，可直接代最简合规整数 $a=1$。",
        derivation:
          "想象波形图：关于 $y$ 轴对称且在 $0$ 右侧往上走，说明 $(0,f(0))$ 必然是波谷（最小值 $-2$）。故 $2\\sin\\theta=-2\\implies\\sin\\theta=-1$，在 $(0,2\\pi)$ 内立得 $\\theta=\\frac{3\\pi}{2}$。\n此时 $f(x)=-2\\cos(|a|x)$。因为填空题第二空是唯一数值，取最简合规整数 $a=1$，立刻算出 $f\\left(\\frac{2\\pi}{3}\\right)=-2\\cos\\frac{2\\pi}{3}=1$（再用 $a=2$ 顺手验算 $-2\\cos\\frac{4\\pi}{3}=1$，双保险）。",
        prosAndCons:
          "优势是图像直觉强、计算极短；边界是作为解答题必须完整证明 $|a|\\in\\{1,2\\}$ 且两种取值结果相同，不能只代 $a=1$。",
        onion: {
          baseModels: [
            {
              name: "正弦波的对称轴（波峰/波谷）图像特征",
              textbookModule: "必修第一册 · 第五章 三角函数的图像与性质",
              coreIdea:
                "偶函数且在 $0$ 右侧递增，原点处必然是波谷（全局最小值 $-2$）。",
              relatedRoute: "/trig-transform",
              relatedRouteLabel: "打开三角函数图像变换实验室",
            },
          ],
          stitchingPoints: [
            "接口 1（波谷 → $f(0)=-2$）：省去奇偶公式推导，直接定死 $\\theta=\\frac{3\\pi}{2}$。",
          ],
          disguises: [
            "整数多解：不必因算出 $|a|=1$ 或 $2$ 而犹豫，填空题唯一值意味着取最简合规值 $a=1$ 即可先落袋。",
          ],
        },
        conditionTable: [
          {
            signal: "偶函数 + 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增",
            triggeredModel: "波谷定位 $f(0)=-2$",
            hiddenTrap:
              "范围要求 $0<\\theta<2\\pi$，勿写成 $-\\frac{\\pi}{2}$。",
            firstAction:
              "解 $2\\sin\\theta=-2$ 锁定 $\\theta=\\frac{3\\pi}{2}$。",
          },
          {
            signal:
              "第二空求 $f\\left(\\frac{2\\pi}{3}\\right)$，$a\\in\\mathbb{Z}$",
            triggeredModel: "合规特值 $a=1$ 代入 + $a=2$ 复核",
            hiddenTrap:
              "确保所取 $a=1$ 满足在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增。",
            firstAction:
              "代 $a=1$ 算 $-2\\cos\\frac{2\\pi}{3}=1$，再用 $a=2$ 交叉复核。",
          },
        ],
        logicSteps: [
          {
            id: "alt1-step-1",
            title: "画草图锁定 $x=0$ 为波谷求出 $\\theta$",
            scorePoint: "图像秒杀",
            isDecisiveMove: true,
            motivation:
              "利用图像直观把代数条件“偶函数+右侧递增”一秒翻译成 $f(0)=-2$。",
            derivation:
              "图像关于 $y$ 轴对称且在 $x=0$ 右侧递增，故 $x=0$ 必为最小值点，即 $2\\sin\\theta=-2\\implies\\sin\\theta=-1$。结合 $0<\\theta<2\\pi$ 得 $\\theta=\\frac{3\\pi}{2}$。",
          },
          {
            id: "alt1-step-2",
            title: "代合规整数特值 $a=1$ 求值并复核 $a=2$",
            scorePoint: "特值收尾",
            derivation:
              "此时 $f(x)=-2\\cos(|a|x)$。取 $a=1$（在 $(0,\\pi)$ 递增，覆盖 $(0,\\frac{\\pi}{2})$）得 $f\\left(\\frac{2\\pi}{3}\\right)=-2\\cos\\frac{2\\pi}{3}=1$；再取 $a=2$ 复核 $-2\\cos\\frac{4\\pi}{3}=1$，双保险确认答案为 $1$。",
          },
        ],
        visualLinks: [
          {
            route: "/trig-transform",
            label: "三角函数图像变换实验室",
            usageTip:
              "分别切换 $a=1$ 与 $a=2$（$\\theta=\\frac{3\\pi}{2}$），观察曲线都在 $(0,\\frac{\\pi}{2})$ 上升且在 $x=\\frac{2\\pi}{3}$ 处同高 $y=1$！",
          },
        ],
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: "图像直觉",
        prompt:
          "画一画：一个正弦波关于 $y$ 轴对称（偶函数），而且在 $x=0$ 右边往上走，那么 $x=0$ 是波峰还是波谷？",
      },
      {
        level: 2,
        stage: "确定初相",
        prompt:
          "既然 $f(0)=2\\sin\\theta=-2$，在 $(0,2\\pi)$ 内 $\\theta$ 等于多少？",
      },
      {
        level: 3,
        stage: "整数筛选",
        prompt:
          "此时 $f(x)=-2\\cos(|a|x)$ 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增，非零整数 $|a|$ 可以取哪些值？分别代入 $\\frac{2\\pi}{3}$ 看看！",
      },
    ],
    microVariant: {
      title: "将“单调递增”改为“单调递减”",
      statement:
        "若保持其他条件不变，将“在 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递增”改为“在 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递减”。",
      oralRequirement:
        "只需口述：此时 $\\theta$ 和 $f\\left(\\frac{2\\pi}{3}\\right)$ 各变成多少？",
      referenceApproach:
        "此时 $x=0$ 变为波峰，$\\theta=\\frac{\\pi}{2}$，$f(x)=2\\cos(|a|x)$；仍得 $|a|\\in\\{1,2\\}$，故 $f\\left(\\frac{2\\pi}{3}\\right)=-1$。",
    },
  },
  coachScript: {
    openingMessage:
      "先用波形图直觉秒杀第一空：一个正弦波既是偶函数，又在 $x=0$ 右侧单调递增，那么 $x=0$ 处是波峰还是波谷？由此得 $\\theta$ 等于多少？",
    checkpoints: [
      {
        id: "q13-26a-cp-1",
        title: "确定初相 θ",
        prompt:
          "根据 $x=0$ 为波谷（$f(0)=-2$）且 $0<\\theta<2\\pi$，写出 $\\theta$ 的值。",
        expectedKeywords: ["3π/2", "3pi/2", "波谷"],
        successFeedback:
          "漂亮！$x=0$ 是波谷，所以 $\\theta=\\frac{3\\pi}{2}$，$f(x)=-2\\cos(|a|x)$！",
        diagnostics: {
          missed_condition:
            "注意范围是 $0<\\theta<2\\pi$，不要写成 $-\\frac{\\pi}{2}$。",
          wrong_model:
            "偶函数图像关于 $y$ 轴对称，且右侧递增说明左边递减，$x=0$ 必取最小值 $-2$。",
          tool_conversion_stuck:
            "解 $2\\sin\\theta=-2$ 即 $\\sin\\theta=-1$，在 $(0,2\\pi)$ 内是哪个角？",
          calculation_slip:
            "正弦取 $-1$ 在 $y$ 轴负半轴，对应 $\\frac{3\\pi}{2}$。",
        },
      },
      {
        id: "q13-26a-cp-2",
        title: "求第二空函数值",
        prompt:
          "在 $f(x)=-2\\cos(|a|x)$ 中，结合单调区间 $\\left(0,\\frac{\\pi}{2}\\right)$ 确定整数 $|a|$ 的取值，并算出 $f\\left(\\frac{2\\pi}{3}\\right)$。",
        expectedKeywords: ["1", "2", "-1/2"],
        successFeedback:
          "通关！$|a|=1$ 或 $2$ 时，$f\\left(\\frac{2\\pi}{3}\\right)$ 都等于 $1$！",
        diagnostics: {
          missed_condition:
            "别忘了在 $\\left(0,\\frac{\\pi}{2}\\right)$ 递增说明 $a\\neq 0$ 且半周期 $\\frac{\\pi}{|a|}\\ge\\frac{\\pi}{2}$。",
          wrong_model: "先算 $|a|\\le 2$，再把 $|a|=1$ 和 $|a|=2$ 都代入检查。",
          tool_conversion_stuck:
            "代入 $|a|=1$ 算 $-2\\cos\\frac{2\\pi}{3}$；代入 $|a|=2$ 算 $-2\\cos\\frac{4\\pi}{3}$？",
          calculation_slip:
            "$\\cos\\frac{2\\pi}{3}=\\cos\\frac{4\\pi}{3}=-\\frac{1}{2}$，乘 $-2$ 得 $+1$。",
        },
      },
    ],
    closingSummary: [
      "偶函数 + 右侧递增直接把 $x=0$ 锁定为波谷，这是确定 $\\theta=\\frac{3\\pi}{2}$ 的最快几何图像法。",
      "范围题别忘排除 $a=0$，也要记得 $\\cos(-ax)=\\cos(ax)$ 让正负 $a$ 等价。",
      "填空题遇到参数不唯一时不要慌，分别代入常能惊奇地得到同一定值。",
    ],
    variantQuestion:
      "如果改为在 $\\left(0,\\frac{\\pi}{2}\\right)$ 单调递减，请口述 $\\theta$ 和 $f\\left(\\frac{2\\pi}{3}\\right)$ 的新值。",
  },
};
