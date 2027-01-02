import type { CurriculumStrandKey, SecondaryCodingKind } from "@/data/types";

export interface StrandStyleTokens {
  rowBg: string;
  rowBorder: string;
  accentBar: string;
  badge: string;
  chip: string;
  cellActive: string;
  cellHover: string;
  text: string;
  bridgeBox: string;
  bridgeLine: string;
  bridgeTitle: string;
  bridgeDetail: string;
}

/** 1+3+1 跨册泳道视觉样式 SSOT（矩阵与首页章节卡片共用） */
export const STRAND_STYLES: Readonly<
  Record<CurriculumStrandKey, StrandStyleTokens>
> = {
  toolbox: {
    rowBg: "bg-blue-50/70",
    rowBorder: "border-blue-200",
    accentBar: "bg-blue-600",
    badge: "bg-blue-100 text-blue-800 border-blue-200",
    chip: "bg-blue-50 text-blue-700 border-blue-200",
    cellActive: "bg-blue-50 border-blue-500 ring-2 ring-blue-200",
    cellHover: "hover:border-blue-300 hover:bg-blue-50/40",
    text: "text-blue-700",
    bridgeBox: "border-blue-200 bg-blue-50/40",
    bridgeLine: "border-blue-300",
    bridgeTitle: "text-blue-800",
    bridgeDetail: "text-blue-900 border-blue-200",
  },
  function_analysis: {
    rowBg: "bg-rose-50/70",
    rowBorder: "border-rose-200",
    accentBar: "bg-rose-600",
    badge: "bg-rose-100 text-rose-800 border-rose-200",
    chip: "bg-rose-50 text-rose-700 border-rose-200",
    cellActive: "bg-rose-50 border-rose-500 ring-2 ring-rose-200",
    cellHover: "hover:border-rose-300 hover:bg-rose-50/40",
    text: "text-rose-700",
    bridgeBox: "border-rose-200 bg-rose-50/40",
    bridgeLine: "border-rose-300",
    bridgeTitle: "text-rose-700",
    bridgeDetail: "text-rose-800 border-rose-200",
  },
  geometry_algebra: {
    rowBg: "bg-emerald-50/70",
    rowBorder: "border-emerald-200",
    accentBar: "bg-emerald-600",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cellActive: "bg-emerald-50 border-emerald-500 ring-2 ring-emerald-200",
    cellHover: "hover:border-emerald-300 hover:bg-emerald-50/40",
    text: "text-emerald-700",
    bridgeBox: "border-emerald-200 bg-emerald-50/40",
    bridgeLine: "border-emerald-300",
    bridgeTitle: "text-emerald-800",
    bridgeDetail: "text-emerald-900 border-emerald-200",
  },
  probability_statistics: {
    rowBg: "bg-amber-50/70",
    rowBorder: "border-amber-200",
    accentBar: "bg-amber-600",
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    chip: "bg-amber-50 text-amber-700 border-amber-200",
    cellActive: "bg-amber-50 border-amber-500 ring-2 ring-amber-200",
    cellHover: "hover:border-amber-300 hover:bg-amber-50/40",
    text: "text-amber-700",
    bridgeBox: "border-amber-200 bg-amber-50/40",
    bridgeLine: "border-amber-300",
    bridgeTitle: "text-amber-800",
    bridgeDetail: "text-amber-900 border-amber-200",
  },
  complex_extension: {
    rowBg: "bg-violet-50/70",
    rowBorder: "border-violet-200",
    accentBar: "bg-violet-600",
    badge: "bg-violet-100 text-violet-800 border-violet-200",
    chip: "bg-violet-50 text-violet-700 border-violet-200",
    cellActive: "bg-violet-50 border-violet-500 ring-2 ring-violet-200",
    cellHover: "hover:border-violet-300 hover:bg-violet-50/40",
    text: "text-violet-700",
    bridgeBox: "border-violet-200 bg-violet-50/30",
    bridgeLine: "border-violet-300",
    bridgeTitle: "text-violet-700",
    bridgeDetail: "text-violet-800 border-violet-200",
  },
};

/** 二次编码防漏徽标视觉样式 SSOT（solid 用于矩阵图例/单元格，soft 用于节点卡片） */
export const CODING_BADGE_STYLES: Readonly<
  Record<SecondaryCodingKind, { solid: string; soft: string }>
> = {
  independent: {
    solid: "bg-emerald-100 text-emerald-800 border-emerald-300",
    soft: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  easy_miss_required: {
    solid: "bg-amber-100 text-amber-800 border-amber-300",
    soft: "bg-amber-50 text-amber-800 border-amber-200",
  },
  starred_elective: {
    solid: "bg-purple-100 text-purple-800 border-purple-300",
    soft: "bg-purple-50 text-purple-700 border-purple-200",
  },
};
