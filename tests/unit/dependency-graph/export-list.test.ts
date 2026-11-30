/**
 * The generated DEPENDENCY_GRAPH.md must meet the STE sentence limit. A list of
 * exported names is one markdown item, so the generator splits a long list into
 * several items of at most `EXPORT_LIST_CHUNK` names.
 */

import { describe, it, expect } from "vitest";
import {
  EXPORT_LIST_CHUNK,
  exportListLines,
} from "../../../tools/create-dependency-graph/src/reporters/markdown-report.js";

const names = (n: number) => Array.from({ length: n }, (_, i) => `n${i}`);

describe("exportListLines", () => {
  it("keeps a short list on one line", () => {
    expect(exportListLines("Functions", ["a", "b"])).toEqual(["- Functions: `a`, `b`"]);
  });

  it("splits a long list into items of at most the chunk size", () => {
    const lines = exportListLines("Re-exports", names(EXPORT_LIST_CHUNK * 2 + 3));
    expect(lines).toHaveLength(3);
    expect(lines[0].startsWith("- Re-exports: ")).toBe(true);
    expect(lines[1].startsWith("- Re-exports (more): ")).toBe(true);
    for (const line of lines) {
      expect(line.split("`, `").length).toBeLessThanOrEqual(EXPORT_LIST_CHUNK);
    }
  });

  it("keeps every name once and in order", () => {
    const all = names(EXPORT_LIST_CHUNK + 5);
    const text = exportListLines("Classes", all).join("\n");
    const found = [...text.matchAll(/`(n\d+)`/g)].map((m) => m[1]);
    expect(found).toEqual(all);
  });

  it("holds a whole item to 25 words", () => {
    for (const line of exportListLines("Re-exports", names(200))) {
      expect(line.replace(/`[^`]*`/g, "x").split(/\s+/).length).toBeLessThanOrEqual(25);
    }
  });
});
