/**
 * .agents/skills/math-page-audit/scripts/rules/style-tokens.mjs
 * 领域规则：色彩令牌与前端样式合规性
 */

export const styleTokensRules = [
  {
    id: 'style/no-hardcoded-hex',
    group: 'style',
    type: '硬编码颜色',
    severity: 'error',
    check(ctx) {
      if (ctx.filePath.includes('theme') || ctx.isTest) return [];
      const issues = [];
      ctx.cleanLines.forEach((line, idx) => {
        if (/stroke=["']#[0-9a-fA-F]{3,8}["']/.test(line) || /fill=["']#[0-9a-fA-F]{3,8}["']/.test(line)) {
          issues.push({
            lineNum: idx + 1,
            message: '禁止硬编码 Hex 颜色，必须使用 MATH_COLORS.* 或 CANVAS_COLORS.*',
            snippet: line.trim(),
          });
        } else if (/\\color\{#[0-9a-fA-F]{3,8}\}/.test(line)) {
          // LaTeX 内联着色同样受色彩 Token 约束：\\color{#EF4444}{a} → \\color{${MATH_COLORS.paramPrimary}}{a}
          issues.push({
            lineNum: idx + 1,
            message: '禁止在 LaTeX 中硬编码 Hex 颜色 (\\color{#RRGGBB})，必须使用 ${MATH_COLORS.*} 色彩 Token',
            snippet: line.trim(),
          });
        }
      });
      return issues;
    },
  },
  {
    id: 'style/no-hardcoded-rgb',
    type: '硬编码rgb颜色',
    severity: 'error',
    check(ctx) {
      if (ctx.filePath.includes('theme') || ctx.isTest || ctx.filePath.includes('css')) return [];
      const issues = [];
      ctx.cleanLines.forEach((line, idx) => {
        if (/(stroke|fill|color|background|backgroundColor):\s*["']rgba?\([0-9\s.,%]+\)["']/.test(line) ||
            /(stroke|fill)=["']rgba?\([0-9\s.,%]+\)["']/.test(line)) {
          issues.push({
            lineNum: idx + 1,
            message: '禁止在业务源码中直接硬编码 rgb() / rgba() 色值，必须使用 MATH_COLORS 或 withAlpha()',
            snippet: line.trim(),
          });
        }
      });
      return issues;
    },
  },
  {
    id: 'style/no-jsx-double-backslash',
    type: 'JSX双斜杠陷阱',
    severity: 'error',
    check(ctx) {
      const issues = [];
      ctx.cleanLines.forEach((line, idx) => {
        if (/(?:formula|tex)="[^"]*\\\\/.test(line)) {
          issues.push({
            lineNum: idx + 1,
            message: 'JSX 属性字符串中的 \\\\ 会被直接传给 KaTeX 导致换行/排版断裂，请改为单斜杠 \\',
            snippet: line.trim(),
          });
        }
      });
      return issues;
    },
  },
  {
    id: 'style/min-readable-font-size',
    group: 'style',
    type: '字号过小不可读',
    severity: 'error',
    check(ctx) {
      if (ctx.isTest || !ctx.isTsx) return [];
      const issues = [];
      const sub12Pattern = /\btext-\[(?:[0-9]|1[01])(?:\.[0-9]+)?px\]/;
      const isFinaleLongForm = ctx.relPath.startsWith('src/features/gaokaoFinale/');

      ctx.cleanLines.forEach((line, idx) => {
        if (sub12Pattern.test(line)) {
          issues.push({
            lineNum: idx + 1,
            message: '禁止使用小于 12px 的 Tailwind 任意字号（text-[0..11px]），请改用 text-xs (≥12px) 及以上语义令牌',
            snippet: line.trim(),
          });
          return;
        }
        if (isFinaleLongForm && /\btext-xs\b/.test(line)) {
          issues.push({
            lineNum: idx + 1,
            message: '长文阅读型专题页（gaokaoFinale）禁用 text-xs，请使用 FINALE_TYPOGRAPHY（text-[13px] / text-sm / text-[15px] / text-base 及以上）',
            snippet: line.trim(),
          });
        }
      });
      return issues;
    },
  },
];
