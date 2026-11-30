/**
 * The generator must list source files in the same order on every platform.
 * `readdirSync` returns the order of the file system: sorted on Windows and
 * macOS, not on Linux. The scan sorts the names itself.
 */

import { describe, it, expect, vi } from "vitest";

const { norm } = vi.hoisted(() => ({
  /** Path with forward slashes, whatever the platform separator. */
  norm: (p: string) => p.split(String.fromCharCode(92)).join("/"),
}));

vi.mock("fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("fs")>();
  const tree: Record<string, string[]> = {
    root: ["b.ts", "sub", "a.ts", "c.test.ts"],
    "root/sub": ["z.ts", "m.ts"],
  };
  return {
    ...actual,
    existsSync: () => true,
    readdirSync: (dir: string) => [...(tree[norm(dir)] ?? [])],
    statSync: (p: string) => ({
      isDirectory: () => norm(p) === "root/sub",
    }),
  };
});

import { getAllTsFiles } from "../../../tools/create-dependency-graph/src/scanner.js";

describe("getAllTsFiles order", () => {
  it("lists files in name order, whatever order the file system returns", () => {
    const files = getAllTsFiles("root").map(norm);
    expect(files).toEqual([
      "root/a.ts",
      "root/b.ts",
      "root/sub/m.ts",
      "root/sub/z.ts",
    ]);
  });
});
