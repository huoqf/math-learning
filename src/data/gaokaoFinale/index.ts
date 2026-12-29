/**
 * @file src/data/gaokaoFinale/index.ts
 * @description 已录入高考真题注册表（114 道：35 解答大题 + 24 选填小压轴 + 55 选填基础/中档）与 高考真题/ 目录 12 份真题卷进度索引（8 份已录入 + 4 份待录入）。
 * @note 2026 卷复核页码约定：“第 1-1/1-2、2-1/2-2 页”指《核心卷》试题卷第 1/2 套页标，“P001–P021”指配套答案册页码。
 */

import { PROBLEM_2023_XKB1_MATH_11 } from "@/data/gaokaoFinale/2023-xkb1-math-11";
import { PROBLEM_2023_XKB1_MATH_12 } from "@/data/gaokaoFinale/2023-xkb1-math-12";
import { PROBLEM_2023_XKB1_MATH_16 } from "@/data/gaokaoFinale/2023-xkb1-math-16";
import { PROBLEM_2023_XKB1_MATH_19 } from "@/data/gaokaoFinale/2023-xkb1-math-19";
import { PROBLEM_2023_XKB1_MATH_20 } from "@/data/gaokaoFinale/2023-xkb1-math-20";
import { PROBLEM_2023_XKB1_MATH_21 } from "@/data/gaokaoFinale/2023-xkb1-math-21";
import { PROBLEM_2023_XKB1_MATH_22 } from "@/data/gaokaoFinale/2023-xkb1-math-22";
import { PROBLEM_2023_XKB2_MATH_11 } from "@/data/gaokaoFinale/2023-xkb2-math-11";
import { PROBLEM_2023_XKB2_MATH_12 } from "@/data/gaokaoFinale/2023-xkb2-math-12";
import { PROBLEM_2023_XKB2_MATH_16 } from "@/data/gaokaoFinale/2023-xkb2-math-16";
import { PROBLEM_2023_XKB2_MATH_20 } from "@/data/gaokaoFinale/2023-xkb2-math-20";
import { PROBLEM_2023_XKB2_MATH_21 } from "@/data/gaokaoFinale/2023-xkb2-math-21";
import { PROBLEM_2023_XKB2_MATH_22 } from "@/data/gaokaoFinale/2023-xkb2-math-22";
import { PROBLEM_2024_XKB1_MATH_01 } from "@/data/gaokaoFinale/2024-xkb1-math-01";
import { PROBLEM_2024_XKB1_MATH_02 } from "@/data/gaokaoFinale/2024-xkb1-math-02";
import { PROBLEM_2024_XKB1_MATH_03 } from "@/data/gaokaoFinale/2024-xkb1-math-03";
import { PROBLEM_2024_XKB1_MATH_04 } from "@/data/gaokaoFinale/2024-xkb1-math-04";
import { PROBLEM_2024_XKB1_MATH_05 } from "@/data/gaokaoFinale/2024-xkb1-math-05";
import { PROBLEM_2024_XKB1_MATH_06 } from "@/data/gaokaoFinale/2024-xkb1-math-06";
import { PROBLEM_2024_XKB1_MATH_07 } from "@/data/gaokaoFinale/2024-xkb1-math-07";
import { PROBLEM_2024_XKB1_MATH_08 } from "@/data/gaokaoFinale/2024-xkb1-math-08";
import { PROBLEM_2024_XKB1_MATH_09 } from "@/data/gaokaoFinale/2024-xkb1-math-09";
import { PROBLEM_2024_XKB1_MATH_10 } from "@/data/gaokaoFinale/2024-xkb1-math-10";
import { PROBLEM_2024_XKB1_MATH_11 } from "@/data/gaokaoFinale/2024-xkb1-math-11";
import { PROBLEM_2024_XKB1_MATH_12 } from "@/data/gaokaoFinale/2024-xkb1-math-12";
import { PROBLEM_2024_XKB1_MATH_13 } from "@/data/gaokaoFinale/2024-xkb1-math-13";
import { PROBLEM_2024_XKB1_MATH_14 } from "@/data/gaokaoFinale/2024-xkb1-math-14";
import { PROBLEM_2024_XKB1_MATH_15 } from "@/data/gaokaoFinale/2024-xkb1-math-15";
import { PROBLEM_2024_XKB1_MATH_16 } from "@/data/gaokaoFinale/2024-xkb1-math-16";
import { PROBLEM_2024_XKB1_MATH_17 } from "@/data/gaokaoFinale/2024-xkb1-math-17";
import { PROBLEM_2024_XKB1_MATH_18 } from "@/data/gaokaoFinale/2024-xkb1-math-18";
import { PROBLEM_2024_XKB1_MATH_19 } from "@/data/gaokaoFinale/2024-xkb1-math-19";
import { PROBLEM_2024_XKB2_MATH_08 } from "@/data/gaokaoFinale/2024-xkb2-math-08";
import { PROBLEM_2024_XKB2_MATH_11 } from "@/data/gaokaoFinale/2024-xkb2-math-11";
import { PROBLEM_2024_XKB2_MATH_14 } from "@/data/gaokaoFinale/2024-xkb2-math-14";
import { PROBLEM_2024_XKB2_MATH_17 } from "@/data/gaokaoFinale/2024-xkb2-math-17";
import { PROBLEM_2024_XKB2_MATH_18 } from "@/data/gaokaoFinale/2024-xkb2-math-18";
import { PROBLEM_2024_XKB2_MATH_19 } from "@/data/gaokaoFinale/2024-xkb2-math-19";
import { PROBLEM_2025_QG1_MATH_01 } from "@/data/gaokaoFinale/2025-qg1-math-01";
import { PROBLEM_2025_QG1_MATH_02 } from "@/data/gaokaoFinale/2025-qg1-math-02";
import { PROBLEM_2025_QG1_MATH_03 } from "@/data/gaokaoFinale/2025-qg1-math-03";
import { PROBLEM_2025_QG1_MATH_04 } from "@/data/gaokaoFinale/2025-qg1-math-04";
import { PROBLEM_2025_QG1_MATH_05 } from "@/data/gaokaoFinale/2025-qg1-math-05";
import { PROBLEM_2025_QG1_MATH_06 } from "@/data/gaokaoFinale/2025-qg1-math-06";
import { PROBLEM_2025_QG1_MATH_07 } from "@/data/gaokaoFinale/2025-qg1-math-07";
import { PROBLEM_2025_QG1_MATH_08 } from "@/data/gaokaoFinale/2025-qg1-math-08";
import { PROBLEM_2025_QG1_MATH_09 } from "@/data/gaokaoFinale/2025-qg1-math-09";
import { PROBLEM_2025_QG1_MATH_10 } from "@/data/gaokaoFinale/2025-qg1-math-10";
import { PROBLEM_2025_QG1_MATH_11 } from "@/data/gaokaoFinale/2025-qg1-math-11";
import { PROBLEM_2025_QG1_MATH_12 } from "@/data/gaokaoFinale/2025-qg1-math-12";
import { PROBLEM_2025_QG1_MATH_13 } from "@/data/gaokaoFinale/2025-qg1-math-13";
import { PROBLEM_2025_QG1_MATH_14 } from "@/data/gaokaoFinale/2025-qg1-math-14";
import { PROBLEM_2025_QG1_MATH_15 } from "@/data/gaokaoFinale/2025-qg1-math-15";
import { PROBLEM_2025_QG1_MATH_16 } from "@/data/gaokaoFinale/2025-qg1-math-16";
import { PROBLEM_2025_QG1_MATH_17 } from "@/data/gaokaoFinale/2025-qg1-math-17";
import { PROBLEM_2025_QG1_MATH_18 } from "@/data/gaokaoFinale/2025-qg1-math-18";
import { PROBLEM_2025_QG1_MATH_19 } from "@/data/gaokaoFinale/2025-qg1-math-19";
import { PROBLEM_2025_QG2_MATH_01 } from "@/data/gaokaoFinale/2025-qg2-math-01";
import { PROBLEM_2025_QG2_MATH_02 } from "@/data/gaokaoFinale/2025-qg2-math-02";
import { PROBLEM_2025_QG2_MATH_03 } from "@/data/gaokaoFinale/2025-qg2-math-03";
import { PROBLEM_2025_QG2_MATH_04 } from "@/data/gaokaoFinale/2025-qg2-math-04";
import { PROBLEM_2025_QG2_MATH_05 } from "@/data/gaokaoFinale/2025-qg2-math-05";
import { PROBLEM_2025_QG2_MATH_06 } from "@/data/gaokaoFinale/2025-qg2-math-06";
import { PROBLEM_2025_QG2_MATH_07 } from "@/data/gaokaoFinale/2025-qg2-math-07";
import { PROBLEM_2025_QG2_MATH_08 } from "@/data/gaokaoFinale/2025-qg2-math-08";
import { PROBLEM_2025_QG2_MATH_09 } from "@/data/gaokaoFinale/2025-qg2-math-09";
import { PROBLEM_2025_QG2_MATH_10 } from "@/data/gaokaoFinale/2025-qg2-math-10";
import { PROBLEM_2025_QG2_MATH_11 } from "@/data/gaokaoFinale/2025-qg2-math-11";
import { PROBLEM_2025_QG2_MATH_12 } from "@/data/gaokaoFinale/2025-qg2-math-12";
import { PROBLEM_2025_QG2_MATH_13 } from "@/data/gaokaoFinale/2025-qg2-math-13";
import { PROBLEM_2025_QG2_MATH_14 } from "@/data/gaokaoFinale/2025-qg2-math-14";
import { PROBLEM_2025_QG2_MATH_15 } from "@/data/gaokaoFinale/2025-qg2-math-15";
import { PROBLEM_2025_QG2_MATH_16 } from "@/data/gaokaoFinale/2025-qg2-math-16";
import { PROBLEM_2025_QG2_MATH_17 } from "@/data/gaokaoFinale/2025-qg2-math-17";
import { PROBLEM_2025_QG2_MATH_18 } from "@/data/gaokaoFinale/2025-qg2-math-18";
import { PROBLEM_2025_QG2_MATH_19 } from "@/data/gaokaoFinale/2025-qg2-math-19";
import { PROBLEM_2026_QG1_MATH_01 } from "@/data/gaokaoFinale/2026-qg1-math-01";
import { PROBLEM_2026_QG1_MATH_02 } from "@/data/gaokaoFinale/2026-qg1-math-02";
import { PROBLEM_2026_QG1_MATH_03 } from "@/data/gaokaoFinale/2026-qg1-math-03";
import { PROBLEM_2026_QG1_MATH_04 } from "@/data/gaokaoFinale/2026-qg1-math-04";
import { PROBLEM_2026_QG1_MATH_05 } from "@/data/gaokaoFinale/2026-qg1-math-05";
import { PROBLEM_2026_QG1_MATH_06 } from "@/data/gaokaoFinale/2026-qg1-math-06";
import { PROBLEM_2026_QG1_MATH_07 } from "@/data/gaokaoFinale/2026-qg1-math-07";
import { PROBLEM_2026_QG1_MATH_08 } from "@/data/gaokaoFinale/2026-qg1-math-08";
import { PROBLEM_2026_QG1_MATH_09 } from "@/data/gaokaoFinale/2026-qg1-math-09";
import { PROBLEM_2026_QG1_MATH_10 } from "@/data/gaokaoFinale/2026-qg1-math-10";
import { PROBLEM_2026_QG1_MATH_11 } from "@/data/gaokaoFinale/2026-qg1-math-11";
import { PROBLEM_2026_QG1_MATH_12 } from "@/data/gaokaoFinale/2026-qg1-math-12";
import { PROBLEM_2026_QG1_MATH_13 } from "@/data/gaokaoFinale/2026-qg1-math-13";
import { PROBLEM_2026_QG1_MATH_14 } from "@/data/gaokaoFinale/2026-qg1-math-14";
import { PROBLEM_2026_QG1_MATH_15 } from "@/data/gaokaoFinale/2026-qg1-math-15";
import { PROBLEM_2026_QG1_MATH_16 } from "@/data/gaokaoFinale/2026-qg1-math-16";
import { PROBLEM_2026_QG1_MATH_17 } from "@/data/gaokaoFinale/2026-qg1-math-17";
import { PROBLEM_2026_QG1_MATH_18 } from "@/data/gaokaoFinale/2026-qg1-math-18";
import { PROBLEM_2026_QG1_MATH_19 } from "@/data/gaokaoFinale/2026-qg1-math-19";
import { PROBLEM_2026_QG2_MATH_01 } from "@/data/gaokaoFinale/2026-qg2-math-01";
import { PROBLEM_2026_QG2_MATH_02 } from "@/data/gaokaoFinale/2026-qg2-math-02";
import { PROBLEM_2026_QG2_MATH_03 } from "@/data/gaokaoFinale/2026-qg2-math-03";
import { PROBLEM_2026_QG2_MATH_04 } from "@/data/gaokaoFinale/2026-qg2-math-04";
import { PROBLEM_2026_QG2_MATH_05 } from "@/data/gaokaoFinale/2026-qg2-math-05";
import { PROBLEM_2026_QG2_MATH_06 } from "@/data/gaokaoFinale/2026-qg2-math-06";
import { PROBLEM_2026_QG2_MATH_07 } from "@/data/gaokaoFinale/2026-qg2-math-07";
import { PROBLEM_2026_QG2_MATH_08 } from "@/data/gaokaoFinale/2026-qg2-math-08";
import { PROBLEM_2026_QG2_MATH_09 } from "@/data/gaokaoFinale/2026-qg2-math-09";
import { PROBLEM_2026_QG2_MATH_10 } from "@/data/gaokaoFinale/2026-qg2-math-10";
import { PROBLEM_2026_QG2_MATH_11 } from "@/data/gaokaoFinale/2026-qg2-math-11";
import { PROBLEM_2026_QG2_MATH_12 } from "@/data/gaokaoFinale/2026-qg2-math-12";
import { PROBLEM_2026_QG2_MATH_13 } from "@/data/gaokaoFinale/2026-qg2-math-13";
import { PROBLEM_2026_QG2_MATH_14 } from "@/data/gaokaoFinale/2026-qg2-math-14";
import { PROBLEM_2026_QG2_MATH_15 } from "@/data/gaokaoFinale/2026-qg2-math-15";
import { PROBLEM_2026_QG2_MATH_16 } from "@/data/gaokaoFinale/2026-qg2-math-16";
import { PROBLEM_2026_QG2_MATH_17 } from "@/data/gaokaoFinale/2026-qg2-math-17";
import { PROBLEM_2026_QG2_MATH_18 } from "@/data/gaokaoFinale/2026-qg2-math-18";
import { PROBLEM_2026_QG2_MATH_19 } from "@/data/gaokaoFinale/2026-qg2-math-19";
import {
  getDefaultMaterialRoleBySeries,
  getPaperSeries,
  getProblemMaterialRole,
} from "@/math/gaokaoFinaleIndex";
import type { FinaleProblem, PdfArchiveItem } from "@/types/gaokaoFinale";

type RawPdfArchiveItem = Omit<PdfArchiveItem, "paperSeries" | "materialRole">;

function withPaperMeta(problem: FinaleProblem): FinaleProblem {
  const paperSeries = problem.paperSeries ?? getPaperSeries(problem.paper);
  const materialRole = getProblemMaterialRole({ ...problem, paperSeries });
  return {
    ...problem,
    paperSeries,
    materialRole,
  };
}

function withArchiveMeta(item: RawPdfArchiveItem): PdfArchiveItem {
  const paperSeries = getPaperSeries(item.paper);
  return {
    ...item,
    paperSeries,
    materialRole: getDefaultMaterialRoleBySeries(paperSeries),
  };
}

export const FINALE_PROBLEMS: readonly FinaleProblem[] = [
  PROBLEM_2026_QG1_MATH_01,
  PROBLEM_2026_QG1_MATH_02,
  PROBLEM_2026_QG1_MATH_03,
  PROBLEM_2026_QG1_MATH_04,
  PROBLEM_2026_QG1_MATH_05,
  PROBLEM_2026_QG1_MATH_06,
  PROBLEM_2026_QG1_MATH_07,
  PROBLEM_2026_QG1_MATH_08,
  PROBLEM_2026_QG1_MATH_09,
  PROBLEM_2026_QG1_MATH_10,
  PROBLEM_2026_QG1_MATH_11,
  PROBLEM_2026_QG1_MATH_12,
  PROBLEM_2026_QG1_MATH_13,
  PROBLEM_2026_QG1_MATH_14,
  PROBLEM_2026_QG1_MATH_15,
  PROBLEM_2026_QG1_MATH_16,
  PROBLEM_2026_QG1_MATH_17,
  PROBLEM_2026_QG1_MATH_18,
  PROBLEM_2026_QG1_MATH_19,
  PROBLEM_2026_QG2_MATH_01,
  PROBLEM_2026_QG2_MATH_02,
  PROBLEM_2026_QG2_MATH_03,
  PROBLEM_2026_QG2_MATH_04,
  PROBLEM_2026_QG2_MATH_05,
  PROBLEM_2026_QG2_MATH_06,
  PROBLEM_2026_QG2_MATH_07,
  PROBLEM_2026_QG2_MATH_08,
  PROBLEM_2026_QG2_MATH_09,
  PROBLEM_2026_QG2_MATH_10,
  PROBLEM_2026_QG2_MATH_11,
  PROBLEM_2026_QG2_MATH_12,
  PROBLEM_2026_QG2_MATH_13,
  PROBLEM_2026_QG2_MATH_14,
  PROBLEM_2026_QG2_MATH_15,
  PROBLEM_2026_QG2_MATH_16,
  PROBLEM_2026_QG2_MATH_17,
  PROBLEM_2026_QG2_MATH_18,
  PROBLEM_2026_QG2_MATH_19,
  PROBLEM_2025_QG1_MATH_01,
  PROBLEM_2025_QG1_MATH_02,
  PROBLEM_2025_QG1_MATH_03,
  PROBLEM_2025_QG1_MATH_04,
  PROBLEM_2025_QG1_MATH_05,
  PROBLEM_2025_QG1_MATH_06,
  PROBLEM_2025_QG1_MATH_07,
  PROBLEM_2025_QG1_MATH_08,
  PROBLEM_2025_QG1_MATH_09,
  PROBLEM_2025_QG1_MATH_10,
  PROBLEM_2025_QG1_MATH_11,
  PROBLEM_2025_QG1_MATH_12,
  PROBLEM_2025_QG1_MATH_13,
  PROBLEM_2025_QG1_MATH_14,
  PROBLEM_2025_QG1_MATH_15,
  PROBLEM_2025_QG1_MATH_16,
  PROBLEM_2025_QG1_MATH_17,
  PROBLEM_2025_QG1_MATH_18,
  PROBLEM_2025_QG1_MATH_19,
  PROBLEM_2025_QG2_MATH_01,
  PROBLEM_2025_QG2_MATH_02,
  PROBLEM_2025_QG2_MATH_03,
  PROBLEM_2025_QG2_MATH_04,
  PROBLEM_2025_QG2_MATH_05,
  PROBLEM_2025_QG2_MATH_06,
  PROBLEM_2025_QG2_MATH_07,
  PROBLEM_2025_QG2_MATH_08,
  PROBLEM_2025_QG2_MATH_09,
  PROBLEM_2025_QG2_MATH_10,
  PROBLEM_2025_QG2_MATH_11,
  PROBLEM_2025_QG2_MATH_12,
  PROBLEM_2025_QG2_MATH_13,
  PROBLEM_2025_QG2_MATH_14,
  PROBLEM_2025_QG2_MATH_15,
  PROBLEM_2025_QG2_MATH_16,
  PROBLEM_2025_QG2_MATH_17,
  PROBLEM_2025_QG2_MATH_18,
  PROBLEM_2025_QG2_MATH_19,
  PROBLEM_2024_XKB1_MATH_01,
  PROBLEM_2024_XKB1_MATH_02,
  PROBLEM_2024_XKB1_MATH_03,
  PROBLEM_2024_XKB1_MATH_04,
  PROBLEM_2024_XKB1_MATH_05,
  PROBLEM_2024_XKB1_MATH_06,
  PROBLEM_2024_XKB1_MATH_07,
  PROBLEM_2024_XKB1_MATH_08,
  PROBLEM_2024_XKB1_MATH_09,
  PROBLEM_2024_XKB1_MATH_10,
  PROBLEM_2024_XKB1_MATH_11,
  PROBLEM_2024_XKB1_MATH_12,
  PROBLEM_2024_XKB1_MATH_13,
  PROBLEM_2024_XKB1_MATH_14,
  PROBLEM_2024_XKB1_MATH_15,
  PROBLEM_2024_XKB1_MATH_16,
  PROBLEM_2024_XKB1_MATH_17,
  PROBLEM_2024_XKB1_MATH_18,
  PROBLEM_2024_XKB1_MATH_19,
  PROBLEM_2024_XKB2_MATH_08,
  PROBLEM_2024_XKB2_MATH_11,
  PROBLEM_2024_XKB2_MATH_14,
  PROBLEM_2024_XKB2_MATH_17,
  PROBLEM_2024_XKB2_MATH_18,
  PROBLEM_2024_XKB2_MATH_19,
  PROBLEM_2023_XKB1_MATH_11,
  PROBLEM_2023_XKB1_MATH_12,
  PROBLEM_2023_XKB1_MATH_16,
  PROBLEM_2023_XKB1_MATH_19,
  PROBLEM_2023_XKB1_MATH_20,
  PROBLEM_2023_XKB1_MATH_21,
  PROBLEM_2023_XKB1_MATH_22,
  PROBLEM_2023_XKB2_MATH_11,
  PROBLEM_2023_XKB2_MATH_12,
  PROBLEM_2023_XKB2_MATH_16,
  PROBLEM_2023_XKB2_MATH_20,
  PROBLEM_2023_XKB2_MATH_21,
  PROBLEM_2023_XKB2_MATH_22,
].map(withPaperMeta);

export function getFinaleProblemById(id: string): FinaleProblem | undefined {
  return FINALE_PROBLEMS.find((problem) => problem.id === id);
}

export const PDF_ARCHIVE_CATALOG: readonly PdfArchiveItem[] = (
  [
    {
      filename: "2026-全国一卷-数学-真题及答案.pdf",
      year: 2026,
      paper: "全国一卷",
      coverageScope: "full-paper",
      status: "complete",
      ingestedProblemIds: [
        "2026-qg1-math-01",
        "2026-qg1-math-02",
        "2026-qg1-math-03",
        "2026-qg1-math-04",
        "2026-qg1-math-05",
        "2026-qg1-math-06",
        "2026-qg1-math-07",
        "2026-qg1-math-08",
        "2026-qg1-math-09",
        "2026-qg1-math-10",
        "2026-qg1-math-11",
        "2026-qg1-math-12",
        "2026-qg1-math-13",
        "2026-qg1-math-14",
        "2026-qg1-math-15",
        "2026-qg1-math-16",
        "2026-qg1-math-17",
        "2026-qg1-math-18",
        "2026-qg1-math-19",
      ],
      note: "全卷 19 题已完备录入：选填基础/中档 11 题 + 选填小压轴 3 题 + 解答大题 5 题（已与《参考答案及评分建议》及正式出版真题册《核心卷》三源交叉复核，全卷配齐高中课标内「一题多解」对比）",
    },
    {
      filename: "2026-全国二卷-数学-真题及答案.pdf",
      year: 2026,
      paper: "全国二卷",
      coverageScope: "full-paper",
      status: "complete",
      ingestedProblemIds: [
        "2026-qg2-math-01",
        "2026-qg2-math-02",
        "2026-qg2-math-03",
        "2026-qg2-math-04",
        "2026-qg2-math-05",
        "2026-qg2-math-06",
        "2026-qg2-math-07",
        "2026-qg2-math-08",
        "2026-qg2-math-09",
        "2026-qg2-math-10",
        "2026-qg2-math-11",
        "2026-qg2-math-12",
        "2026-qg2-math-13",
        "2026-qg2-math-14",
        "2026-qg2-math-15",
        "2026-qg2-math-16",
        "2026-qg2-math-17",
        "2026-qg2-math-18",
        "2026-qg2-math-19",
      ],
      note: "【拓展参考素材】全卷 19 题已完备录入：选填基础/中档 11 题 + 选填小压轴 3 题 + 解答大题 5 题（已与正式出版《核心卷》逐字复核纠偏，配齐独立剥洋葱多路线与 Q11/Q18 专属数形结合动画直连）",
    },
    {
      filename: "2025-全国一卷-数学-真题及答案.pdf",
      year: 2025,
      paper: "全国一卷",
      coverageScope: "full-paper",
      status: "complete",
      ingestedProblemIds: [
        "2025-qg1-math-01",
        "2025-qg1-math-02",
        "2025-qg1-math-03",
        "2025-qg1-math-04",
        "2025-qg1-math-05",
        "2025-qg1-math-06",
        "2025-qg1-math-07",
        "2025-qg1-math-08",
        "2025-qg1-math-09",
        "2025-qg1-math-10",
        "2025-qg1-math-11",
        "2025-qg1-math-12",
        "2025-qg1-math-13",
        "2025-qg1-math-14",
        "2025-qg1-math-15",
        "2025-qg1-math-16",
        "2025-qg1-math-17",
        "2025-qg1-math-18",
        "2025-qg1-math-19",
      ],
      note: "全卷 19 题已完备录入：选填基础/中档 11 题 + 选填小压轴 3 题 + 解答大题 5 题（修正网传 PDF 印刷笔误，配齐独立剥洋葱多路线与 Q8/Q10 专属数形结合动画直连）",
    },
    {
      filename: "2025-全国二卷-数学-真题及答案.pdf",
      year: 2025,
      paper: "全国二卷",
      coverageScope: "full-paper",
      status: "complete",
      ingestedProblemIds: [
        "2025-qg2-math-01",
        "2025-qg2-math-02",
        "2025-qg2-math-03",
        "2025-qg2-math-04",
        "2025-qg2-math-05",
        "2025-qg2-math-06",
        "2025-qg2-math-07",
        "2025-qg2-math-08",
        "2025-qg2-math-09",
        "2025-qg2-math-10",
        "2025-qg2-math-11",
        "2025-qg2-math-12",
        "2025-qg2-math-13",
        "2025-qg2-math-14",
        "2025-qg2-math-15",
        "2025-qg2-math-16",
        "2025-qg2-math-17",
        "2025-qg2-math-18",
        "2025-qg2-math-19",
      ],
      note: "【拓展参考素材】全卷 19 题已完备录入：选填基础/中档 11 题 + 选填小压轴 3 题 + 解答大题 5 题（已与《2025 年高考数学试卷（全国Ⅱ卷）（解析卷）.docx》双源核对纠偏，配齐独立剥洋葱多路线与 Q11/Q16 专属数形结合动画直连）",
    },
    {
      filename: "2024-新课标I卷-数学-真题及答案.pdf",
      year: 2024,
      paper: "新课标I卷",
      coverageScope: "full-paper",
      status: "complete",
      ingestedProblemIds: [
        "2024-xkb1-math-01",
        "2024-xkb1-math-02",
        "2024-xkb1-math-03",
        "2024-xkb1-math-04",
        "2024-xkb1-math-05",
        "2024-xkb1-math-06",
        "2024-xkb1-math-07",
        "2024-xkb1-math-08",
        "2024-xkb1-math-09",
        "2024-xkb1-math-10",
        "2024-xkb1-math-11",
        "2024-xkb1-math-12",
        "2024-xkb1-math-13",
        "2024-xkb1-math-14",
        "2024-xkb1-math-15",
        "2024-xkb1-math-16",
        "2024-xkb1-math-17",
        "2024-xkb1-math-18",
        "2024-xkb1-math-19",
      ],
      note: "全卷 19 题已完备录入：选填基础/中档 11 题 + 选填小压轴 3 题 + 解答大题 5 题（已与《2024 年高考数学试卷（新课标Ⅰ卷）（解析卷）.docx》双源核对修正 Q7/Q8 错答等，配齐独立剥洋葱多路线与 Q7/Q11 专属数形结合动画直连）",
    },
    {
      filename: "2024-新课标II卷-数学-真题及答案.pdf",
      year: 2024,
      paper: "新课标II卷",
      coverageScope: "finale-subset",
      status: "complete",
      ingestedProblemIds: [
        "2024-xkb2-math-08",
        "2024-xkb2-math-11",
        "2024-xkb2-math-14",
        "2024-xkb2-math-17",
        "2024-xkb2-math-18",
        "2024-xkb2-math-19",
      ],
      note: "【拓展参考素材】压轴选录完成：选填小压轴 Q8/Q11/Q14 + 解答大题 Q17/Q18/Q19",
    },
    {
      filename: "2023-新课标I卷-数学-真题及答案.pdf",
      year: 2023,
      paper: "新课标I卷",
      coverageScope: "finale-subset",
      status: "complete",
      ingestedProblemIds: [
        "2023-xkb1-math-11",
        "2023-xkb1-math-12",
        "2023-xkb1-math-16",
        "2023-xkb1-math-19",
        "2023-xkb1-math-20",
        "2023-xkb1-math-21",
        "2023-xkb1-math-22",
      ],
      note: "压轴选录完成：选填小压轴 Q11/Q12/Q16 + 解答大题 Q19/Q20/Q21/Q22",
    },
    {
      filename: "2023-新课标II卷-数学-真题及答案.pdf",
      year: 2023,
      paper: "新课标II卷",
      coverageScope: "finale-subset",
      status: "complete",
      ingestedProblemIds: [
        "2023-xkb2-math-11",
        "2023-xkb2-math-12",
        "2023-xkb2-math-16",
        "2023-xkb2-math-20",
        "2023-xkb2-math-21",
        "2023-xkb2-math-22",
      ],
      note: "【拓展参考素材】压轴选录完成：选填小压轴 Q11/Q12/Q16 + 解答大题 Q20/Q21/Q22",
    },
    {
      filename: "2022年高考数学试卷（新高考Ⅰ卷）（解析卷）.docx",
      year: 2022,
      paper: "新高考I卷",
      status: "pending",
      ingestedProblemIds: [],
      note: "已入库本地权威解析卷（.docx），待录入拆解",
    },
    {
      filename: "2022年高考数学试卷（新高考Ⅱ卷）（解析卷）.docx",
      year: 2022,
      paper: "新高考II卷",
      status: "pending",
      ingestedProblemIds: [],
      note: "【拓展参考素材】已入库本地权威解析卷（.docx），待录入拆解",
    },
    {
      filename: "2021年高考数学试卷（新高考Ⅰ卷）（解析卷）.doc",
      year: 2021,
      paper: "新高考I卷",
      status: "pending",
      ingestedProblemIds: [],
      note: "已入库本地权威解析卷（.doc），待录入拆解",
    },
    {
      filename: "2021年高考数学试卷（新高考Ⅱ卷）（解析卷）.doc",
      year: 2021,
      paper: "新高考II卷",
      status: "pending",
      ingestedProblemIds: [],
      note: "【拓展参考素材】已入库本地权威解析卷（.doc），待录入拆解",
    },
  ] satisfies readonly RawPdfArchiveItem[]
).map(withArchiveMeta);
