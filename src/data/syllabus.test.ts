import { describe, it, expect } from "vitest";
import { knowledgeTree } from "./knowledgeTree";
import {
  CHAPTER_STRAND,
  CURRICULUM_STRANDS,
  resolveCurriculumStrand,
  resolveSecondaryCoding,
  tryResolveCurriculumStrand,
} from "./syllabus";
import type { KnowledgeNode } from "./types";

describe("syllabus 1+3+1 体系映射与二次编码", () => {
  const byId = new Map(knowledgeTree.map((n) => [n.id, n]));
  const validStrands = new Set(CURRICULUM_STRANDS.map((s) => s.key));

  it("全库 100% 节点与章节均显式登记在泳道映射表中（无兜底假阳性）", () => {
    const unmappedNodes = knowledgeTree
      .filter((n) => {
        const strand = tryResolveCurriculumStrand(n);
        return strand === null || !validStrands.has(strand);
      })
      .map((n) => `${n.id}(${n.chapter}/${n.module})`);
    expect(unmappedNodes).toEqual([]);

    const unmappedChapters = [
      ...new Set(knowledgeTree.map((n) => n.chapter)),
    ].filter((ch) => !(ch in CHAPTER_STRAND));
    expect(unmappedChapters).toEqual([]);

    // 反向自检：未知章节必须返回 null，防止门禁退化为恒真
    const unknownNode: KnowledgeNode = {
      id: "know-unknown-test",
      title: "测试未知节点",
      chapter: "未登记章节",
      module: "未登记模块",
      importance: "basic",
      animationIds: [],
      prerequisites: [],
    };
    expect(tryResolveCurriculumStrand(unknownNode)).toBeNull();
  });

  it("关键跨册节点严格归入对应 1+3+1 主干", () => {
    // 通用工具箱：平面向量 + 空间向量基底
    expect(resolveCurriculumStrand(byId.get("know-vector-linear")!)).toBe(
      "toolbox",
    );
    expect(resolveCurriculumStrand(byId.get("know-vector3d-basis")!)).toBe(
      "toolbox",
    );

    // 主干一 · 函数与分析：三角函数与数列/导数同主干
    expect(resolveCurriculumStrand(byId.get("know-trig-transform")!)).toBe(
      "function_analysis",
    );
    expect(resolveCurriculumStrand(byId.get("know-sequence-geom")!)).toBe(
      "function_analysis",
    );
    expect(resolveCurriculumStrand(byId.get("know-derivative-tangent")!)).toBe(
      "function_analysis",
    );

    // 主干二 · 几何与代数：解三角形独立 + 立体几何 + 解析几何（含极化恒等式）
    expect(resolveCurriculumStrand(byId.get("know-triangle-solve")!)).toBe(
      "geometry_algebra",
    );
    expect(resolveCurriculumStrand(byId.get("know-conic-polarization")!)).toBe(
      "geometry_algebra",
    );
    expect(byId.get("know-conic-polarization")?.chapter).toBe("解析几何");

    // 独立专题 · 数系扩充：复数不再与平面向量混章
    expect(resolveCurriculumStrand(byId.get("know-complex-geometry")!)).toBe(
      "complex_extension",
    );
    expect(byId.get("know-complex-geometry")?.chapter).toBe("复数");
    expect(byId.get("know-vector-linear")?.chapter).toBe("平面向量");

    // 主干三 · 概率与统计
    expect(
      resolveCurriculumStrand(byId.get("know-probability-regression")!),
    ).toBe("probability_statistics");
  });

  it("关键二次编码防漏标记精确命中且口径准确", () => {
    expect(
      resolveSecondaryCoding(byId.get("know-triangle-solve")!),
    ).toMatchObject({
      kind: "independent",
      badge: expect.stringContaining("6.4.3"),
    });
    expect(
      resolveSecondaryCoding(byId.get("know-probability-regression")!),
    ).toMatchObject({
      kind: "easy_miss_required",
      badge: "高频易漏 · 8.1-8.2",
    });
    expect(
      resolveSecondaryCoding(byId.get("know-paired-independence")!),
    ).toMatchObject({
      kind: "easy_miss_required",
      badge: "高频易漏 · 8.3",
    });
    expect(
      resolveSecondaryCoding(byId.get("know-complex-geometry")!),
    ).toMatchObject({
      kind: "starred_elective",
      badge: "含★7.3 选学 · 不作考试要求",
    });
    expect(
      resolveSecondaryCoding(byId.get("know-sequence-recurrence")!),
    ).toMatchObject({
      kind: "starred_elective",
      badge: expect.stringContaining("4.4"),
    });
  });
});
