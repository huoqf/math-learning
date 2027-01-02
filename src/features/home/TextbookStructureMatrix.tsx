import { Fragment } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Printer,
  RotateCcw,
} from "lucide-react";
import {
  CURRICULUM_STRANDS,
  MATRIX_CELL_NOTES,
  SYLLABUS_BOOKS,
  resolveCurriculumStrand,
  resolveSecondaryCoding,
  resolveSyllabus,
  type CurriculumStrandMeta,
  type MatrixCellKey,
  type SyllabusBook,
} from "@/data/syllabus";
import type { CurriculumStrandKey, KnowledgeNode } from "@/data/types";
import { CODING_BADGE_STYLES, STRAND_STYLES } from "./textbookTheme";
import type { NodeStudyStatus } from "./useTextbookProgress";

interface TextbookStructureMatrixProps {
  nodes: KnowledgeNode[];
  getNodeRoute: (node: KnowledgeNode) => string | null;
  getStatus: (nodeId: string) => NodeStudyStatus;
  bookFilter: "all" | string;
  strandFilter: "all" | CurriculumStrandKey;
  codingFilter: "all" | "secondary" | "unmastered";
  onSelectBook: (book: "all" | string) => void;
  onSelectStrand: (strand: "all" | CurriculumStrandKey) => void;
  onSelectCell: (strand: CurriculumStrandKey, book: SyllabusBook) => void;
  onClearProgress: () => void;
}

export function TextbookStructureMatrix({
  nodes,
  getNodeRoute,
  getStatus,
  bookFilter,
  strandFilter,
  codingFilter,
  onSelectBook,
  onSelectStrand,
  onSelectCell,
  onClearProgress,
}: TextbookStructureMatrixProps) {
  // 按 (strandKey, book) 聚合节点
  const cellMap = new Map<string, KnowledgeNode[]>();
  let totalTaught = 0;
  let totalMastered = 0;

  for (const node of nodes) {
    const strandKey = resolveCurriculumStrand(node);
    const book = node.syllabus?.book ?? resolveSyllabus(node).book;
    const key = `${strandKey}:${book}`;
    const bucket = cellMap.get(key);
    if (bucket) {
      bucket.push(node);
    } else {
      cellMap.set(key, [node]);
    }
    const status = getStatus(node.id);
    if (status === "taught") totalTaught += 1;
    else if (status === "mastered") totalMastered += 1;
  }

  const renderCell = (strand: CurriculumStrandMeta, book: SyllabusBook) => {
    const key: MatrixCellKey = `${strand.key}:${book}`;
    const cellNodes = cellMap.get(key) ?? [];
    const theme = STRAND_STYLES[strand.key];
    const isSelected = strandFilter === strand.key && bookFilter === book;
    const note = MATRIX_CELL_NOTES[key];

    if (cellNodes.length === 0) {
      return (
        <div
          key={key}
          className="min-h-[84px] rounded-xl border border-dashed border-neutral-200 bg-neutral-50/40 p-2.5 flex items-center justify-center"
        >
          <span className="text-xs text-neutral-300">—</span>
        </div>
      );
    }

    const activeCount = cellNodes.filter((n) =>
      Boolean(getNodeRoute(n)),
    ).length;
    const masteredCount = cellNodes.filter(
      (n) => getStatus(n.id) === "mastered",
    ).length;
    const isFiltering = codingFilter !== "all";
    const matchedCount = isFiltering
      ? cellNodes.filter((n) =>
          codingFilter === "secondary"
            ? Boolean(resolveSecondaryCoding(n))
            : getStatus(n.id) !== "mastered",
        ).length
      : cellNodes.length;
    const isDimmed = isFiltering && matchedCount === 0;

    // 收集单元格内唯一的二次编码标签
    const seenBadges = new Set<string>();
    const codingTags = cellNodes
      .map((n) => resolveSecondaryCoding(n))
      .filter((t): t is NonNullable<typeof t> => {
        if (!t || seenBadges.has(t.badge)) return false;
        seenBadges.add(t.badge);
        return true;
      });

    return (
      <button
        key={key}
        type="button"
        data-filter-dimmed={isDimmed ? "true" : undefined}
        onClick={() => onSelectCell(strand.key, book)}
        className={`text-left min-h-[84px] w-full rounded-xl border p-3 transition-all flex flex-col justify-between gap-2 ${
          isSelected
            ? theme.cellActive
            : `bg-white border-neutral-200 ${theme.cellHover}`
        } ${isDimmed ? "opacity-40" : ""}`}
      >
        <div className="space-y-1.5">
          {note ? (
            <p className="text-xs font-semibold text-neutral-800 leading-snug">
              {note}
            </p>
          ) : (
            <p className="text-xs font-semibold text-neutral-800 leading-snug">
              {[...new Set(cellNodes.map((n) => n.chapter))].join(" · ")}
            </p>
          )}
          {codingTags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {codingTags.map((tag) => (
                <span
                  key={tag.badge}
                  title={tag.detail}
                  className={`inline-flex items-center px-1.5 py-0.5 rounded border text-xs font-medium ${CODING_BADGE_STYLES[tag.kind].solid}`}
                >
                  {tag.badge}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-neutral-100 text-xs">
          {isFiltering ? (
            <span
              className={`font-semibold ${
                matchedCount > 0 ? "text-amber-700" : "text-neutral-400"
              }`}
            >
              命中 {matchedCount}/{cellNodes.length}
            </span>
          ) : (
            <span className={`font-semibold ${theme.text}`}>
              {activeCount}/{cellNodes.length} 已开放
            </span>
          )}
          <span className="text-neutral-500">
            清零 {masteredCount}/{cellNodes.length}
          </span>
        </div>
      </button>
    );
  };

  return (
    <section
      aria-label="五册 × 1+3+1 跨册泳道全景矩阵"
      className="bg-white border border-neutral-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-5 print:border-0 print:shadow-none print:p-2 print:space-y-3"
    >
      {/* 顶部导语 + 二次编码图例 + 进度与打印控制 */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base sm:text-lg font-extrabold text-neutral-800">
              2019 人教 A 版五册 ×「1+3+1」跨册泳道全景图
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200 text-xs font-semibold">
              散的是呈现顺序，不是数学结构
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-neutral-500 font-medium">二次编码图例：</span>
            <span
              className={`px-2 py-0.5 rounded border font-medium ${CODING_BADGE_STYLES.independent.solid}`}
            >
              独立单列（原 6.4.3）
            </span>
            <span
              className={`px-2 py-0.5 rounded border font-medium ${CODING_BADGE_STYLES.easy_miss_required.solid}`}
            >
              高频易漏（8.1–8.3）
            </span>
            <span
              className={`px-2 py-0.5 rounded border font-medium ${CODING_BADGE_STYLES.starred_elective.solid}`}
            >
              含★选学标记
            </span>
            {codingFilter !== "all" && (
              <span className="px-2 py-0.5 rounded border bg-neutral-100 text-neutral-700 border-neutral-300 font-semibold print:hidden">
                矩阵已联动高亮：
                {codingFilter === "secondary" ? "二次编码重点" : "仅看未清零"}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 print:hidden">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
            <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
            <span>
              已清零{" "}
              <strong className="text-emerald-700">{totalMastered}</strong>
            </span>
            <span className="text-neutral-300">|</span>
            <span>
              本校已讲 <strong className="text-amber-700">{totalTaught}</strong>
            </span>
            <span className="text-neutral-300">|</span>
            <span>共 {nodes.length} 节</span>
          </div>

          {(totalTaught > 0 || totalMastered > 0) && (
            <button
              type="button"
              onClick={onClearProgress}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50 text-xs font-semibold transition-colors"
              title="清空本地已标记的学习进度"
            >
              <RotateCcw size={13} />
              重置标记
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary-200 bg-primary-50 text-primary-700 hover:bg-primary-100 text-xs font-semibold transition-colors"
          >
            <Printer size={14} />
            打印 A4 全景速查表
          </button>
        </div>
      </div>

      {/* 二维泳道矩阵主体（窄屏允许横向滚动，打印展开为横向 A4 完整五列） */}
      <div className="overflow-x-auto pb-1 print:overflow-visible print:pb-0">
        <div className="min-w-[960px] grid grid-cols-[220px_repeat(5,minmax(0,1fr))] gap-2.5 items-stretch print:min-w-0 print:grid-cols-[175px_repeat(5,minmax(0,1fr))] print:gap-1.5">
          {/* 左上角表头 */}
          <div className="rounded-xl bg-neutral-100/80 border border-neutral-200 p-3 flex flex-col justify-center">
            <span className="text-xs font-bold text-neutral-700">
              纵轴：1+3+1 数学结构
            </span>
            <span className="text-xs text-neutral-500 mt-0.5">
              横轴：教材五册顺序（点格子筛选）
            </span>
          </div>

          {/* 顶部 5 册列头 */}
          {SYLLABUS_BOOKS.map((book) => {
            const active = bookFilter === book;
            return (
              <button
                key={book}
                type="button"
                onClick={() => onSelectBook(active ? "all" : book)}
                className={`rounded-xl border px-3 py-2.5 text-center transition-all ${
                  active
                    ? "bg-primary-600 text-white border-primary-600 shadow-xs"
                    : "bg-neutral-50 text-neutral-800 border-neutral-200 hover:border-primary-300 hover:bg-primary-50/40"
                }`}
              >
                <div className="text-sm font-bold">{book}</div>
                <div
                  className={`text-xs mt-0.5 ${
                    active ? "text-primary-100" : "text-neutral-500"
                  }`}
                >
                  {active ? "点击取消筛选" : "点击看本册"}
                </div>
              </button>
            );
          })}

          {/* 5 行泳道 */}
          {CURRICULUM_STRANDS.map((strand) => {
            const theme = STRAND_STYLES[strand.key];
            const isRowSelected = strandFilter === strand.key;

            return (
              <Fragment key={strand.key}>
                {/* 左侧泳道行头 */}
                <button
                  type="button"
                  onClick={() =>
                    onSelectStrand(isRowSelected ? "all" : strand.key)
                  }
                  className={`relative overflow-hidden text-left rounded-xl border p-3 transition-all flex flex-col justify-between gap-1.5 ${
                    isRowSelected
                      ? `${theme.rowBg} border-neutral-800 ring-2 ring-neutral-200`
                      : `${theme.rowBg} ${theme.rowBorder} hover:shadow-xs`
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-1.5 ${theme.accentBar}`}
                  />
                  <div className="pl-2 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-extrabold text-neutral-800">
                        {strand.title}
                      </span>
                    </div>
                    <span
                      className={`inline-block px-1.5 py-0.5 rounded border text-xs font-semibold ${theme.badge}`}
                    >
                      {strand.roleBadge}
                    </span>
                  </div>
                  <p className="pl-2 text-xs text-neutral-600 leading-snug">
                    {strand.coreIdea}
                  </p>
                </button>

                {/* 主干一：函数与分析（在必修二 + 选择性必修一 跨 2 列渲染边界桥接） */}
                {strand.key === "function_analysis" ? (
                  <>
                    {renderCell(strand, "必修一")}
                    <div
                      className={`col-span-2 rounded-xl border-2 border-dashed p-3 flex flex-col justify-center gap-2 ${theme.bridgeBox}`}
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-bold ${theme.bridgeTitle}`}
                      >
                        <span
                          className={`h-px flex-1 border-t-2 border-dashed ${theme.bridgeLine}`}
                        />
                        <span className="inline-flex items-center gap-1 shrink-0">
                          跨必修二、选必一桥接
                          <ArrowRight size={14} />
                        </span>
                        <span
                          className={`h-px flex-1 border-t-2 border-dashed ${theme.bridgeLine}`}
                        />
                      </div>
                      <div
                        className={`flex items-start gap-1.5 rounded-lg bg-white/90 border px-2.5 py-1.5 text-xs leading-snug ${theme.bridgeDetail}`}
                      >
                        <AlertTriangle
                          size={14}
                          className={`${theme.text} shrink-0 mt-0.5`}
                        />
                        <span>{strand.boundaryHint}</span>
                      </div>
                    </div>
                    {renderCell(strand, "选择性必修二")}
                    {renderCell(strand, "选择性必修三")}
                  </>
                ) : strand.key === "probability_statistics" ? (
                  /* 主干三：概率与统计（在选择性必修一 + 选择性必修二 跨 2 列渲染桥接） */
                  <>
                    {renderCell(strand, "必修一")}
                    {renderCell(strand, "必修二")}
                    <div
                      className={`col-span-2 rounded-xl border-2 border-dashed p-3 flex flex-col justify-center gap-1.5 ${theme.bridgeBox}`}
                    >
                      <div
                        className={`flex items-center gap-2 text-xs font-bold ${theme.bridgeTitle}`}
                      >
                        <span
                          className={`h-px flex-1 border-t-2 border-dashed ${theme.bridgeLine}`}
                        />
                        <span className="inline-flex items-center gap-1 shrink-0">
                          跨选必一、选必二桥接
                          <ArrowRight size={14} />
                        </span>
                        <span
                          className={`h-px flex-1 border-t-2 border-dashed ${theme.bridgeLine}`}
                        />
                      </div>
                      <p
                        className={`text-xs text-center leading-snug ${theme.bridgeTitle}`}
                      >
                        从抽样与古典概型升级为计数原理、随机变量分布与成对数据统计分析
                      </p>
                    </div>
                    {renderCell(strand, "选择性必修三")}
                  </>
                ) : strand.key === "complex_extension" ? (
                  /* 独立专题：数系扩充（必修二之后标注独立清零说明） */
                  <>
                    {renderCell(strand, "必修一")}
                    {renderCell(strand, "必修二")}
                    <div
                      className={`col-span-3 rounded-xl border border-dashed p-3 flex items-center justify-center ${theme.bridgeBox}`}
                    >
                      <span
                        className={`text-xs font-medium text-center leading-snug ${theme.bridgeTitle}`}
                      >
                        自成一体 ·
                        单独清零概念、四则运算与几何意义，不硬塞进工具箱（7.3*
                        复数三角表示为选学，不作考试要求）
                      </span>
                    </div>
                  </>
                ) : (
                  /* 通用工具箱 / 主干二：逐列渲染 */
                  SYLLABUS_BOOKS.map((book) => renderCell(strand, book))
                )}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* 底部三句话收束卡（打印 A4 保留） */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-neutral-100">
        <div className="rounded-xl bg-neutral-50 border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-700 leading-relaxed">
          <strong className="text-neutral-900">① 拆掉畏难：</strong>
          散的是呈现顺序，不是数学结构；按 1+3+1 把五册重新归位。
        </div>
        <div className="rounded-xl bg-rose-50/60 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-900 leading-relaxed">
          <strong className="text-rose-800">② 守住边界：</strong>
          导数是“有解析式时”的主力工具；抽象函数没有解析式，必须回到定义。
        </div>
        <div className="rounded-xl bg-blue-50/60 border border-blue-200 px-3.5 py-2.5 text-xs text-blue-900 leading-relaxed">
          <strong className="text-blue-800">③ 考场三问：</strong>
          它在研究什么对象？该调用哪种工具？按哪套规范写才拿满步骤分？
        </div>
      </div>
    </section>
  );
}
