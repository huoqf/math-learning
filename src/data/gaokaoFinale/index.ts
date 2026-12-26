/**
 * @file src/data/gaokaoFinale/index.ts
 * @description 已录入高考压轴题注册表（31 道：17 解答大题 + 14 选填小压轴）与 高考真题/ 目录 8 份 PDF 卷库进度索引。
 */

import { PROBLEM_2023_XKB1_MATH_21 } from "@/data/gaokaoFinale/2023-xkb1-math-21";
import { PROBLEM_2024_XKB1_MATH_08 } from "@/data/gaokaoFinale/2024-xkb1-math-08";
import { PROBLEM_2024_XKB1_MATH_11 } from "@/data/gaokaoFinale/2024-xkb1-math-11";
import { PROBLEM_2024_XKB1_MATH_14 } from "@/data/gaokaoFinale/2024-xkb1-math-14";
import { PROBLEM_2024_XKB1_MATH_17 } from "@/data/gaokaoFinale/2024-xkb1-math-17";
import { PROBLEM_2024_XKB1_MATH_18 } from "@/data/gaokaoFinale/2024-xkb1-math-18";
import { PROBLEM_2024_XKB1_MATH_19 } from "@/data/gaokaoFinale/2024-xkb1-math-19";
import { PROBLEM_2024_XKB2_MATH_19 } from "@/data/gaokaoFinale/2024-xkb2-math-19";
import { PROBLEM_2025_QG1_MATH_08 } from "@/data/gaokaoFinale/2025-qg1-math-08";
import { PROBLEM_2025_QG1_MATH_11 } from "@/data/gaokaoFinale/2025-qg1-math-11";
import { PROBLEM_2025_QG1_MATH_14 } from "@/data/gaokaoFinale/2025-qg1-math-14";
import { PROBLEM_2025_QG1_MATH_17 } from "@/data/gaokaoFinale/2025-qg1-math-17";
import { PROBLEM_2025_QG1_MATH_18 } from "@/data/gaokaoFinale/2025-qg1-math-18";
import { PROBLEM_2025_QG1_MATH_19 } from "@/data/gaokaoFinale/2025-qg1-math-19";
import { PROBLEM_2025_QG2_MATH_10 } from "@/data/gaokaoFinale/2025-qg2-math-10";
import { PROBLEM_2025_QG2_MATH_11 } from "@/data/gaokaoFinale/2025-qg2-math-11";
import { PROBLEM_2025_QG2_MATH_14 } from "@/data/gaokaoFinale/2025-qg2-math-14";
import { PROBLEM_2025_QG2_MATH_17 } from "@/data/gaokaoFinale/2025-qg2-math-17";
import { PROBLEM_2025_QG2_MATH_18 } from "@/data/gaokaoFinale/2025-qg2-math-18";
import { PROBLEM_2025_QG2_MATH_19 } from "@/data/gaokaoFinale/2025-qg2-math-19";
import { PROBLEM_2026_QG1_MATH_08 } from "@/data/gaokaoFinale/2026-qg1-math-08";
import { PROBLEM_2026_QG1_MATH_11 } from "@/data/gaokaoFinale/2026-qg1-math-11";
import { PROBLEM_2026_QG1_MATH_14 } from "@/data/gaokaoFinale/2026-qg1-math-14";
import { PROBLEM_2026_QG1_MATH_17 } from "@/data/gaokaoFinale/2026-qg1-math-17";
import { PROBLEM_2026_QG1_MATH_18 } from "@/data/gaokaoFinale/2026-qg1-math-18";
import { PROBLEM_2026_QG1_MATH_19 } from "@/data/gaokaoFinale/2026-qg1-math-19";
import { PROBLEM_2026_QG2_MATH_11 } from "@/data/gaokaoFinale/2026-qg2-math-11";
import { PROBLEM_2026_QG2_MATH_14 } from "@/data/gaokaoFinale/2026-qg2-math-14";
import { PROBLEM_2026_QG2_MATH_17 } from "@/data/gaokaoFinale/2026-qg2-math-17";
import { PROBLEM_2026_QG2_MATH_18 } from "@/data/gaokaoFinale/2026-qg2-math-18";
import { PROBLEM_2026_QG2_MATH_19 } from "@/data/gaokaoFinale/2026-qg2-math-19";
import type { FinaleProblem, PdfArchiveItem } from "@/types/gaokaoFinale";

export const FINALE_PROBLEMS: readonly FinaleProblem[] = [
  PROBLEM_2026_QG1_MATH_08,
  PROBLEM_2026_QG1_MATH_11,
  PROBLEM_2026_QG1_MATH_14,
  PROBLEM_2026_QG1_MATH_17,
  PROBLEM_2026_QG1_MATH_18,
  PROBLEM_2026_QG1_MATH_19,
  PROBLEM_2026_QG2_MATH_11,
  PROBLEM_2026_QG2_MATH_14,
  PROBLEM_2026_QG2_MATH_17,
  PROBLEM_2026_QG2_MATH_18,
  PROBLEM_2026_QG2_MATH_19,
  PROBLEM_2025_QG1_MATH_08,
  PROBLEM_2025_QG1_MATH_11,
  PROBLEM_2025_QG1_MATH_14,
  PROBLEM_2025_QG1_MATH_17,
  PROBLEM_2025_QG1_MATH_18,
  PROBLEM_2025_QG1_MATH_19,
  PROBLEM_2025_QG2_MATH_10,
  PROBLEM_2025_QG2_MATH_11,
  PROBLEM_2025_QG2_MATH_14,
  PROBLEM_2025_QG2_MATH_17,
  PROBLEM_2025_QG2_MATH_18,
  PROBLEM_2025_QG2_MATH_19,
  PROBLEM_2024_XKB1_MATH_08,
  PROBLEM_2024_XKB1_MATH_11,
  PROBLEM_2024_XKB1_MATH_14,
  PROBLEM_2024_XKB1_MATH_17,
  PROBLEM_2024_XKB1_MATH_18,
  PROBLEM_2024_XKB1_MATH_19,
  PROBLEM_2024_XKB2_MATH_19,
  PROBLEM_2023_XKB1_MATH_21,
];

export function getFinaleProblemById(id: string): FinaleProblem | undefined {
  return FINALE_PROBLEMS.find((problem) => problem.id === id);
}

export const PDF_ARCHIVE_CATALOG: readonly PdfArchiveItem[] = [
  {
    filename: "2026-全国一卷-数学-真题及答案.pdf",
    year: 2026,
    paper: "全国一卷",
    status: "complete",
    ingestedProblemIds: [
      "2026-qg1-math-08",
      "2026-qg1-math-11",
      "2026-qg1-math-14",
      "2026-qg1-math-17",
      "2026-qg1-math-18",
      "2026-qg1-math-19",
    ],
    note: "已全部录入：选填小压轴 Q8/Q11/Q14 + 解答大题 Q17/Q18/Q19",
  },
  {
    filename: "2026-全国二卷-数学-真题及答案.pdf",
    year: 2026,
    paper: "全国二卷",
    status: "complete",
    ingestedProblemIds: [
      "2026-qg2-math-11",
      "2026-qg2-math-14",
      "2026-qg2-math-17",
      "2026-qg2-math-18",
      "2026-qg2-math-19",
    ],
    note: "已录：选填小压轴 Q11/Q14 + 解答大题 Q17/Q18/Q19（注：网传 PDF 含 Q17 重号，已选录立体几何标准大题）",
  },
  {
    filename: "2025-全国一卷-数学-真题及答案.pdf",
    year: 2025,
    paper: "全国一卷",
    status: "complete",
    ingestedProblemIds: [
      "2025-qg1-math-08",
      "2025-qg1-math-11",
      "2025-qg1-math-14",
      "2025-qg1-math-17",
      "2025-qg1-math-18",
      "2025-qg1-math-19",
    ],
    note: "已全部录入：选填小压轴 Q8/Q11/Q14 + 解答大题 Q17/Q18/Q19",
  },
  {
    filename: "2025-全国二卷-数学-真题及答案.pdf",
    year: 2025,
    paper: "全国二卷",
    status: "complete",
    ingestedProblemIds: [
      "2025-qg2-math-10",
      "2025-qg2-math-11",
      "2025-qg2-math-14",
      "2025-qg2-math-17",
      "2025-qg2-math-18",
      "2025-qg2-math-19",
    ],
    note: "已全部录入：选填小压轴 Q10/Q11/Q14 + 解答大题 Q17/Q18/Q19",
  },
  {
    filename: "2024-新课标I卷-数学-真题及答案.pdf",
    year: 2024,
    paper: "新课标I卷",
    status: "complete",
    ingestedProblemIds: [
      "2024-xkb1-math-08",
      "2024-xkb1-math-11",
      "2024-xkb1-math-14",
      "2024-xkb1-math-17",
      "2024-xkb1-math-18",
      "2024-xkb1-math-19",
    ],
    note: "已全部录入：选填小压轴 Q8/Q11/Q14 + 解答大题 Q17/Q18/Q19",
  },
  {
    filename: "2024-新课标II卷-数学-真题及答案.pdf",
    year: 2024,
    paper: "新课标II卷",
    status: "partial",
    ingestedProblemIds: ["2024-xkb2-math-19"],
    note: "已录 Q19（双曲线数列综合）；待补 Q8/Q11/Q14 选填小压轴 + Q17/Q18 大题",
  },
  {
    filename: "2023-新课标I卷-数学-真题及答案.pdf",
    year: 2023,
    paper: "新课标I卷",
    status: "partial",
    ingestedProblemIds: ["2023-xkb1-math-21"],
    note: "已录 Q21（概率递推与期望）；待补 Q12/Q16 选填小压轴 + Q19/Q20/Q22 大题",
  },
  {
    filename: "2023-新课标II卷-数学-真题及答案.pdf",
    year: 2023,
    paper: "新课标II卷",
    status: "pending",
    ingestedProblemIds: [],
    note: "待按 gaokao-pdf-extractor 流程视觉精读录入 Q12/Q16 + Q20/Q21/Q22",
  },
];
