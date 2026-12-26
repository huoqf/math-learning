/**
 * src/theme/typography.ts
 * 可读性字号阶梯令牌（SSOT）。
 *
 * 原则：
 * 1. 全站 .tsx UI 组件严禁 <12px 的任意像素字号（如 text-[9px] / text-[10px] / text-[11px]）；
 * 2. 长文阅读型专题页（如高考压轴教练）禁用 text-xs，正文默认 15–16px，并支持三档字号缩放。
 */

export type FinaleFontScale = "standard" | "large" | "xlarge";

export const FINALE_FONT_SCALE_OPTIONS: readonly {
  readonly id: FinaleFontScale;
  readonly label: string;
}[] = [
  { id: "standard", label: "标准" },
  { id: "large", label: "大字" },
  { id: "xlarge", label: "特大" },
];

export const FINALE_TYPOGRAPHY = {
  pageTitle: "text-2xl font-bold",
  sectionTitle: "text-xl font-bold",
  cardTitle: "text-base font-semibold",
  stem: "text-base leading-8",
  body: "text-base leading-relaxed",
  bodyCompact: "text-[15px] leading-relaxed",
  control: "text-sm font-medium",
  meta: "text-sm",
  badge: "text-[13px] font-medium",
} as const;

export const PANEL_TYPOGRAPHY = {
  tipCard: "text-[13px] leading-relaxed",
  panelBody: "text-[13.5px] leading-relaxed",
  panelTitle: "text-sm font-semibold",
  panelBadge: "text-xs font-medium",
} as const;
