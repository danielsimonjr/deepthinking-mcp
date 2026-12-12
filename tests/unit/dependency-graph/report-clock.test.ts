/**
 * A generated report must be a function of the source only.
 *
 * The Test Suite regenerates the dependency reports and fails when they differ
 * from the committed copy. A report that holds a clock value passes on the day
 * of the commit that wrote it and fails on every later day. These tests run
 * every report writer on two different dates and require equal output.
 */

import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

type Generator = {
  render: () => Record<string, string>;
};

const DATE_ONE = "2026-01-02T03:04:05Z";
const DATE_TWO = "2031-07-08T09:10:11Z";

/**
 * Loads the generator modules with the command line of the test runner hidden.
 * `getProjectRoot()` takes the first argument that names an existing path as the
 * project root, and a test file path on the command line would be taken for it.
 */
async function loadGenerator(): Promise<Generator> {
  const argv = process.argv;
  process.argv = argv.slice(0, 2);
  try {
    const base = "../../../tools/create-dependency-graph/src";
    const { getAllTsFiles, parseFile } = await import(`${base}/scanner.js`);
    const analysis = await import(`${base}/analysis.js`);
    const json = await import(`${base}/reporters/json-reports.js`);
    const markdown = await import(`${base}/reporters/markdown-report.js`);
    const unused = await import(`${base}/reporters/unused-report.js`);
    const census = await import(`${base}/reporters/census-reports.js`);
    const { detectDuplicateSymbols } = await import(`${base}/duplicates.js`);

    // A small real part of the source keeps the test fast and still covers every report.
    const files = getAllTsFiles("tools/create-dependency-graph/src").map(parseFile);

    return {
      render: () => {
        const modules = analysis.categorizeFiles(files);
        const circular = analysis.detectCircularDependencies(files);
        const unusedAnalysis = analysis.detectUnused(files);
        const stats = analysis.generateStatistics(files, modules, circular, unusedAnalysis);
        const matrix = analysis.buildDependencyMatrix(files);
        return {
          "dependency-graph.json": JSON.stringify(json.generateJSON(files, modules, stats, circular), null, 2),
          "dependency-summary.compact.json": json.generateCompactSummary(files, modules, stats, circular),
          "DEPENDENCY_GRAPH.md": markdown.generateMarkdown(files, modules, stats, circular, matrix),
          "unused-analysis.md": unused.buildUnusedReport(unusedAnalysis),
          "duplicate-symbols.md": census.generateDuplicateSymbolsMarkdown(detectDuplicateSymbols(files)),
        };
      },
    };
  } finally {
    process.argv = argv;
  }
}

describe("generated dependency reports hold no clock value", () => {
  let generator: Generator;

  beforeAll(async () => {
    generator = await loadGenerator();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function renderOn(date: string): Record<string, string> {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(date));
    return generator.render();
  }

  it("gives byte-equal reports on two different dates", () => {
    const first = renderOn(DATE_ONE);
    const second = renderOn(DATE_TWO);
    expect(Object.keys(second)).toEqual(Object.keys(first));
    for (const name of Object.keys(first)) {
      expect(second[name], name).toBe(first[name]);
    }
  });

  it("writes neither date, in any form, into a report", () => {
    const first = renderOn(DATE_ONE);
    const second = renderOn(DATE_TWO);
    for (const reports of [first, second]) {
      for (const [name, text] of Object.entries(reports)) {
        expect(text, name).not.toMatch(/2026-01-02|2031-07-08/);
      }
    }
  });

  it("states the package version as the stamp of the Markdown report", () => {
    const { "DEPENDENCY_GRAPH.md": report } = renderOn(DATE_ONE);
    expect(report).toMatch(/\*\*Version\*\*: \d+\.\d+\.\d+/);
    expect(report).not.toMatch(/Last Updated/);
  });
});
