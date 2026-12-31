<!-- repo-map:no-verification -->
<!-- GENERATED FILE -- do not edit by hand.
     Regenerate with `repo-tools map`. -->

# deepthinking-mcp - Dependency Graph

**Version**: 10.2.0

This document provides a comprehensive dependency graph of all files, components, imports, functions, and variables in the codebase.

---

## Table of Contents

1. [Overview](#overview)
2. [Cli Dependencies](#cli-dependencies)
3. [Cache Dependencies](#cache-dependencies)
4. [Config Dependencies](#config-dependencies)
5. [Export Dependencies](#export-dependencies)
6. [Entry Dependencies](#entry-dependencies)
7. [Interfaces Dependencies](#interfaces-dependencies)
8. [Modes Dependencies](#modes-dependencies)
9. [Proof Dependencies](#proof-dependencies)
10. [Services Dependencies](#services-dependencies)
11. [Session Dependencies](#session-dependencies)
12. [Taxonomy Dependencies](#taxonomy-dependencies)
13. [Tools Dependencies](#tools-dependencies)
14. [Types Dependencies](#types-dependencies)
15. [Utils Dependencies](#utils-dependencies)
16. [Validation Dependencies](#validation-dependencies)
17. [Templates/mode scaffolding Dependencies](#templates-mode-scaffolding-dependencies)
18. [Dependency Matrix](#dependency-matrix)
19. [Circular Dependency Analysis](#circular-dependency-analysis)
20. [Visual Dependency Graph](#visual-dependency-graph)
21. [Summary Statistics](#summary-statistics)

---

<a id="overview"></a>
## Overview

The codebase is organized into the following modules:

- **cli**: 1 file
- **cache**: 3 files
- **config**: 1 file
- **export**: 47 files
- **entry**: 1 file
- **interfaces**: 1 file
- **modes**: 54 files
- **proof**: 16 files
- **services**: 3 files
- **session**: 4 files
- **taxonomy**: 7 files
- **tools**: 21 files
- **types**: 37 files
- **utils**: 6 files
- **validation**: 44 files
- **templates/mode-scaffolding**: 5 files

---

<a id="cli-dependencies"></a>

## Cli Dependencies

### `cli/mcp-server-wrapper.mjs` - Launcher for the Claude Code plugin.

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `child_process` | `spawn` |
| `fs` | `existsSync, readFileSync` |
| `path` | `dirname, join` |
| `url` | `fileURLToPath` |

---

<a id="cache-dependencies"></a>

## Cache Dependencies

### `src/cache/index.ts` - Cache Module Exports (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./lru.js` | `LRUCache` | Re-export |
| `./types.js` | `Cache, CacheConfig, CacheEntry, CacheStats, CacheStrategy` | Re-export (type-only) |

**Exports:**
- Re-exports: `LRUCache`, `Cache`, `CacheConfig`, `CacheEntry`, `CacheStats`, `CacheStrategy`

---

### `src/cache/lru.ts` - LRU Cache (v3.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `Cache, CacheConfig, CacheEntry, CacheStats` | Import (type-only) |

**Exports:**
- Classes: `LRUCache`

---

### `src/cache/types.ts` - Cache Types (v3.4.0)

**Exports:**
- Interfaces: `CacheConfig`, `CacheEntry`, `CacheStats`, `Cache`
- Types: `CacheStrategy`

---

<a id="config-dependencies"></a>

## Config Dependencies

### `src/config/index.ts` - Centralized configuration for DeepThinking MCP Server

**Exports:**
- Interfaces: `ServerConfig`
- Functions: `getConfig`, `updateConfig`, `resetConfig`, `validateConfig`
- Constants: `CONFIG`

---

<a id="export-dependencies"></a>

## Export Dependencies

### `src/export/file-exporter.ts` - File Exporter Module - Phase 12 Sprint 4

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `*` |
| `os` | `*` |
| `path` | `*` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/session.js` | `ThinkingSession` | Import (type-only) |
| `./profiles.js` | `ExportFormatType, ExportProfileId` | Import (type-only) |
| `./profiles.js` | `getExportProfile` | Import |

**Exports:**
- Classes: `FileExporter`
- Interfaces: `FileExportConfig`, `FileExportResult`, `BatchExportResult`, `ExportProgress`
- Types: `ExportProgressCallback`
- Functions: `resolveSandboxedOutputDir`, `createFileExporter`

---

### `src/export/index.ts` - Export module index (v4.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./visual/index.js` | `VisualFormat, VisualExportOptions, sanitizeId, VisualExporter, exportCausalGraph, exportTemporalTimeline, exportGameTree, exportBayesianNetwork, exportSequentialDependencyGraph, exportShannonStageFlow, exportAbductiveHypotheses, exportCounterfactualScenarios, exportAnalogicalMapping, exportEvidentialBeliefs, exportFirstPrinciplesDerivation, exportSystemsThinkingCausalLoops, exportScientificMethodExperiment, exportOptimizationSolution, exportFormalLogicProof, exportProofDecomposition` | Re-export |
| `./visual/utils/latex.js` | `LaTeXExporter, LaTeXExportOptions` | Re-export |
| `./profiles.js` | `ExportFormatType, ProfileExportOptions, ExportProfile, ExportProfileId, ExportProfileMetadata, EXPORT_PROFILES, getExportProfile, getAllExportProfiles, getExportProfilesByTag, getExportProfilesByFormat, isValidExportProfileId, listExportProfileIds, getExportProfileMetadata, combineExportProfiles, recommendExportProfile` | Re-export |
| `./file-exporter.js` | `FileExportConfig, FileExportResult, BatchExportResult, ExportProgress, ExportProgressCallback, FileExporter, createFileExporter` | Re-export |

**Exports:**
- Re-exports:

  ```text
  VisualFormat, VisualExportOptions, sanitizeId, VisualExporter, exportCausalGraph,
  exportTemporalTimeline, exportGameTree, exportBayesianNetwork, exportSequentialDependencyGraph,
  exportShannonStageFlow, exportAbductiveHypotheses, exportCounterfactualScenarios,
  exportAnalogicalMapping, exportEvidentialBeliefs, exportFirstPrinciplesDerivation,
  exportSystemsThinkingCausalLoops, exportScientificMethodExperiment, exportOptimizationSolution,
  exportFormalLogicProof, exportProofDecomposition, LaTeXExporter, LaTeXExportOptions,
  ExportFormatType, ProfileExportOptions, ExportProfile, ExportProfileId, ExportProfileMetadata,
  EXPORT_PROFILES, getExportProfile, getAllExportProfiles, getExportProfilesByTag,
  getExportProfilesByFormat, isValidExportProfileId, listExportProfileIds, getExportProfileMetadata,
  combineExportProfiles, recommendExportProfile, FileExportConfig, FileExportResult,
  BatchExportResult, ExportProgress, ExportProgressCallback, FileExporter, createFileExporter
  ```


---

### `src/export/profiles.ts` - Export Profiles Module - Phase 12 Sprint 4

**Exports:**
- Interfaces: `ProfileExportOptions`, `ExportProfile`, `ExportProfileMetadata`
- Types: `ExportFormatType`, `ExportProfileId`
- Functions:

  ```text
  getExportProfile, getAllExportProfiles, getExportProfilesByTag, getExportProfilesByFormat,
  isValidExportProfileId, listExportProfileIds, getExportProfileMetadata, combineExportProfiles,
  recommendExportProfile
  ```

- Constants: `EXPORT_PROFILES`

---

### `src/export/visual/graph-render.ts` - Generic node/edge rendering for the eight non-hand-built visual formats.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `VisualFormat` | Import (type-only) |
| `./utils.js` | `sanitizeId` | Import |
| `./utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `./utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `./utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `./utils/modelica.js` | `generateModelicaPackageHeader, generateModelicaPackageFooter, generateModelicaModel` | Import |
| `./utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderStadiumNode, renderEdge, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `./utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection` | Import |
| `./utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `./utils/markdown.js` | `heading, list, table` | Import |

**Exports:**
- Interfaces: `GraphRenderNode`, `GraphRenderEdge`, `GraphRenderModel`
- Functions: `renderGraphModel`, `truncateGraphLabel`
- Constants: `GRAPH_RENDER_FORMATS`

---

### `src/export/visual/index.ts` - Visual Export Module (v8.3.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `VisualFormat, VisualExportOptions` | Re-export (type-only) |
| `./utils.js` | `sanitizeId` | Re-export |
| `./visual-exporter.js` | `VisualExporter` | Re-export |
| `./modes/index.js` | `*` | Re-export |
| `./utils/index.js` | `*` | Re-export |

**Exports:**
- Re-exports: `VisualFormat`, `VisualExportOptions`, `sanitizeId`, `VisualExporter`, `* from ./modes/index.js`, `* from ./utils/index.js`

---

### `src/export/visual/modes/abductive.ts` - Abductive Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `AbductiveThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `generateHierarchyModelica` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `generateHierarchyJson` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportAbductiveHypotheses`

---

### `src/export/visual/modes/analogical.ts` - Analogical Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `AnalogicalThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge, GraphMLOptions` | Import |
| `../utils/tikz.js` | `generateTikZ, getTikZColor, renderTikZMetrics, renderTikZLegend, TikZNode, TikZEdge, TikZOptions` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportAnalogicalMapping`

---

### `src/export/visual/modes/bayesian.ts` - Bayesian Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `BayesianThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `generateBayesianJson` | Import |
| `../utils/markdown.js` | `section, table, keyValueSection, progressBar, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportBayesianNetwork`

---

### `src/export/visual/modes/causal.ts` - Causal Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `CausalThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder, DotNodeShape` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderStadiumNode, renderRectNode, renderDiamondNode, renderEllipseNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, layoutNodesInLayers, calculateSVGHeight, DEFAULT_SVG_OPTIONS` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge, GraphMLOptions` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge, TikZOptions` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `generateCausalJson` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportCausalGraph`

---

### `src/export/visual/modes/computability.ts` - Computability Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ComputabilityThought, TuringMachine, Reduction` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils.js` | `sanitizeId` | Import |
| `../graph-render.js` | `renderGraphModel, GraphRenderModel, GraphRenderNode, GraphRenderEdge` | Import |
| `../utils/dot.js` | `DOTGraphBuilder, DotNodeStyle` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder, MermaidStateDiagramBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderList, renderBadge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportComputability`

---

### `src/export/visual/modes/counterfactual.ts` - Counterfactual Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `CounterfactualThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder, DotNodeStyle` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge, GraphMLOptions` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge, TikZOptions` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportCounterfactualScenarios`

---

### `src/export/visual/modes/engineering.ts` - Engineering Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/engineering.js` | `EngineeringThought, TradeCriterion` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderStadiumNode, renderEdge, getNodeColor, renderMetricsPanel, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge, renderProgressBar` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document, progressBar` | Import |

**Exports:**
- Functions: `exportEngineeringAnalysis`

---

### `src/export/visual/modes/evidential.ts` - Evidential Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `EvidentialThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderSection, renderTable` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportEvidentialBeliefs`

---

### `src/export/visual/modes/first-principles.ts` - First Principles Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `FirstPrinciplesThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, calculateSVGHeight, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge, renderList` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString, generateModelicaPackageHeader, generateModelicaPackageFooter, generateModelicaRecord` | Import |
| `../utils/uml.js` | `generateUmlHeader, generateUmlFooter, renderUmlNode, renderUmlEdge, sanitizeUmlId, escapeUml, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportFirstPrinciplesDerivation`

---

### `src/export/visual/modes/formal-logic.ts` - Formal Logic Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `FormalLogicThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportFormalLogicProof`

---

### `src/export/visual/modes/game-theory.ts` - Game Theory Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `GameTheoryThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `createTreeGraphML, generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `createTreeTikZ, generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportGameTree`

---

### `src/export/visual/modes/historical.ts` - Historical Visual Exporter (v9.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `HistoricalThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder, MermaidGanttBuilder` | Import |
| `../graph-render.js` | `renderGraphModel, GraphRenderModel, GraphRenderNode, GraphRenderEdge` | Import |

**Exports:**
- Functions: `exportHistoricalTimeline`

---

### `src/export/visual/modes/hybrid.ts` - Hybrid Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/core.js` | `HybridThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportHybridOrchestration`

---

### `src/export/visual/modes/index.ts` - Mode-Specific Visual Exporters

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./sequential.js` | `exportSequentialDependencyGraph` | Re-export |
| `./shannon.js` | `exportShannonStageFlow` | Re-export |
| `./mathematics.js` | `exportMathematicsDerivation` | Re-export |
| `./physics.js` | `exportPhysicsVisualization` | Re-export |
| `./hybrid.js` | `exportHybridOrchestration` | Re-export |
| `./causal.js` | `exportCausalGraph` | Re-export |
| `./temporal.js` | `exportTemporalTimeline` | Re-export |
| `./historical.js` | `exportHistoricalTimeline` | Re-export |
| `./counterfactual.js` | `exportCounterfactualScenarios` | Re-export |
| `./bayesian.js` | `exportBayesianNetwork` | Re-export |
| `./evidential.js` | `exportEvidentialBeliefs` | Re-export |
| `./game-theory.js` | `exportGameTree` | Re-export |
| `./optimization.js` | `exportOptimizationSolution` | Re-export |
| `./abductive.js` | `exportAbductiveHypotheses` | Re-export |
| `./analogical.js` | `exportAnalogicalMapping` | Re-export |
| `./first-principles.js` | `exportFirstPrinciplesDerivation` | Re-export |
| `./metareasoning.js` | `exportMetaReasoningVisualization` | Re-export |
| `./systems-thinking.js` | `exportSystemsThinkingCausalLoops` | Re-export |
| `./scientific-method.js` | `exportScientificMethodExperiment` | Re-export |
| `./formal-logic.js` | `exportFormalLogicProof` | Re-export |
| `./engineering.js` | `exportEngineeringAnalysis` | Re-export |
| `./computability.js` | `exportComputability` | Re-export |
| `./proof-decomposition.js` | `exportProofDecomposition` | Re-export |

**Exports:**
- Re-exports:

  ```text
  exportSequentialDependencyGraph, exportShannonStageFlow, exportMathematicsDerivation,
  exportPhysicsVisualization, exportHybridOrchestration, exportCausalGraph, exportTemporalTimeline,
  exportHistoricalTimeline, exportCounterfactualScenarios, exportBayesianNetwork,
  exportEvidentialBeliefs, exportGameTree, exportOptimizationSolution, exportAbductiveHypotheses,
  exportAnalogicalMapping, exportFirstPrinciplesDerivation, exportMetaReasoningVisualization,
  exportSystemsThinkingCausalLoops, exportScientificMethodExperiment, exportFormalLogicProof,
  exportEngineeringAnalysis, exportComputability, exportProofDecomposition
  ```


---

### `src/export/visual/modes/mathematics.ts` - Mathematics Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/mathematics.js` | `MathematicsThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderBadge, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportMathematicsDerivation`

---

### `src/export/visual/modes/metareasoning.ts` - MetaReasoning Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/metareasoning.js` | `MetaReasoningThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge, GraphMLOptions` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge, TikZOptions` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document, progressBar` | Import |

**Exports:**
- Functions: `exportMetaReasoningVisualization`

---

### `src/export/visual/modes/optimization.ts` - Optimization Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `OptimizationThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportOptimizationSolution`

---

### `src/export/visual/modes/physics.ts` - Physics Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/physics.js` | `PhysicsThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge, GraphMLOptions` | Import |
| `../utils/tikz.js` | `generateTikZ, renderTikZMetrics, TikZNode, TikZEdge, TikZOptions` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, list, keyValueSection, mermaidBlock, document, progressBar` | Import |

**Exports:**
- Functions: `exportPhysicsVisualization`

---

### `src/export/visual/modes/proof-decomposition.ts` - Proof Decomposition Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/mathematics.js` | `ProofDecomposition, AtomicStatement` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderProgressBar` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, keyValueSection, mermaidBlock, document, progressBar` | Import |

**Exports:**
- Functions: `exportProofDecomposition`

---

### `src/export/visual/modes/scientific-method.ts` - Scientific Method Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ScientificMethodThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderStadiumNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `escapeModelicaString` | Import |
| `../utils/uml.js` | `generateActivityDiagram` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportScientificMethodExperiment`

---

### `src/export/visual/modes/sequential.ts` - Sequential Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `SequentialThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderStadiumNode, renderEdge, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderBadge, renderList` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateActivityDiagram` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportSequentialDependencyGraph`

---

### `src/export/visual/modes/shannon.ts` - Shannon Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ShannonThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderStadiumNode, renderHorizontalEdge, renderMetricsPanel, renderLegend, getNodeColor, layoutNodesHorizontally, DEFAULT_SVG_OPTIONS` | Import |
| `../utils/graphml.js` | `createLinearGraphML` | Import |
| `../utils/tikz.js` | `TikZNode, TikZEdge, generateTikZ` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderList, renderProgressBar, renderBadge` | Import |
| `../utils/modelica.js` | `generateLinearFlowModelica` | Import |
| `../utils/uml.js` | `generateActivityDiagram` | Import |
| `../utils/json.js` | `generateLinearFlowJson` | Import |
| `../utils/markdown.js` | `section, list, keyValueSection, progressBar, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportShannonStageFlow`

---

### `src/export/visual/modes/systems-thinking.ts` - Systems Thinking Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `SystemsThinkingThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderEdge, renderMetricsPanel, renderLegend, getNodeColor, DEFAULT_SVG_OPTIONS, SVGNodePosition` | Import |
| `../utils/graphml.js` | `generateGraphML, GraphMLNode, GraphMLEdge` | Import |
| `../utils/tikz.js` | `generateTikZ, TikZNode, TikZEdge` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateUmlDiagram, UmlNode, UmlEdge` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, list, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportSystemsThinkingCausalLoops`

---

### `src/export/visual/modes/temporal.ts` - Temporal Visual Exporter (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `TemporalThought` | Import (type-only) |
| `../types.js` | `VisualExportOptions` | Import (type-only) |
| `../utils/dispatch.js` | `exportByFormat` | Import |
| `../utils.js` | `sanitizeId` | Import |
| `../utils/dot.js` | `DOTGraphBuilder` | Import |
| `../utils/ascii.js` | `ASCIIDocBuilder` | Import |
| `../utils/mermaid.js` | `MermaidGanttBuilder` | Import |
| `../utils/svg.js` | `generateSVGHeader, generateSVGFooter, renderRectNode, renderEllipseNode, renderHorizontalEdge, renderLegend, getNodeColor, layoutNodesHorizontally, DEFAULT_SVG_OPTIONS` | Import |
| `../utils/graphml.js` | `createLinearGraphML` | Import |
| `../utils/tikz.js` | `createLinearTikZ` | Import |
| `../utils/html.js` | `generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard, renderSection, renderTable, renderBadge` | Import |
| `../utils/modelica.js` | `sanitizeModelicaId, escapeModelicaString` | Import |
| `../utils/uml.js` | `generateStateDiagram` | Import |
| `../utils/json.js` | `createJsonGraph, addNode, addEdge, addMetric, serializeGraph` | Import |
| `../utils/markdown.js` | `section, table, keyValueSection, mermaidBlock, document` | Import |

**Exports:**
- Functions: `exportTemporalTimeline`

---

### `src/export/visual/session-graph.ts` - Session-level graph rendering (v9.4.1)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./types.js` | `VisualFormat` | Import (type-only) |
| `./graph-render.js` | `renderGraphModel, GRAPH_RENDER_FORMATS, GraphRenderModel` | Import |

**Exports:**
- Interfaces: `SessionGraphNode`, `SessionGraphEdge`, `SessionGraphModel`
- Functions: `renderSessionGraph`

---

### `src/export/visual/types.ts` - Visual Export Types (v7.1.0)

**Exports:**
- Interfaces: `VisualExportOptions`
- Types: `VisualFormat`

---

### `src/export/visual/utils/ascii.ts` - ASCII Art Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils.js` | `truncateWithSuffix` | Import |

**Exports:**
- Classes: `ASCIIDocBuilder`
- Interfaces: `AsciiNode`, `AsciiEdge`, `AsciiSection`, `AsciiTableColumn`, `AsciiOptions`, `AsciiTreeNode`, `ASCIIDocBuilderOptions`
- Types: `AsciiBoxStyle`, `AsciiArrowDirection`, `ASCIIHeaderStyle`
- Functions:

  ```text
  truncateAscii, padAscii, wrapText, indentText, generateAsciiHeader, generateAsciiSectionHeader,
  generateAsciiBoxedTitle, generateAsciiBox, generateAsciiBulletList, generateAsciiNumberedList,
  generateAsciiTreeList, generateAsciiTable, getAsciiArrow, generateAsciiFlowDiagram,
  generateAsciiSection, generateAsciiDocument, generateAsciiProgressBar, generateAsciiMetric,
  generateAsciiMetricsPanel, generateAsciiGraph, generateLinearFlowAscii, generateHierarchyAscii
  ```

- Constants: `BOX_CHARS`, `ARROWS`, `BULLETS`

---

### `src/export/visual/utils/dispatch.ts` - Format dispatch for the mode exporters

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types.js` | `VisualExportOptions` | Import (type-only) |

**Exports:**
- Interfaces: `ModeConverters`
- Functions: `exportByFormat`

---

### `src/export/visual/utils/dot.ts` - DOT/GraphViz Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils.js` | `truncateWithSuffix` | Import |

**Exports:**
- Classes: `DOTGraphBuilder`
- Interfaces: `DotNode`, `DotEdge`, `DotSubgraph`, `DotOptions`
- Types: `DotRankDir`, `DotNodeShape`, `DotArrowHead`, `DotEdgeStyle`, `DotNodeStyle`
- Functions:

  ```text
  sanitizeDotId, escapeDotString, truncateDotLabel, renderDotNodeAttrs, renderDotEdgeAttrs,
  renderDotNode, renderDotEdge, getDotColor, generateDotGraph, generateLinearFlowDot,
  generateHierarchyDot, generateNetworkDot
  ```

- Constants: `DOT_COLORS`

---

### `src/export/visual/utils/graphml.ts` - GraphML Export Utilities (v8.5.0)

**Exports:**
- Interfaces: `GraphMLNode`, `GraphMLEdge`, `GraphMLOptions`
- Functions: `generateGraphMLHeader`, `generateGraphMLFooter`, `renderGraphMLNode`, `renderGraphMLEdge`, `generateGraphML`, `createLinearGraphML`, `createTreeGraphML`, `createLayeredGraphML`
- Constants: `DEFAULT_GRAPHML_OPTIONS`

---

### `src/export/visual/utils/html.ts` - HTML Export Utilities (v8.5.0)

**Exports:**
- Interfaces: `HTMLThemeColors`
- Functions:

  ```text
  getHTMLThemeColors, generateHTMLHeader, generateHTMLFooter, escapeHTML, renderMetricCard,
  renderProgressBar, renderBadge, renderTable, renderSection, renderList
  ```


---

### `src/export/visual/utils/index.ts` - Visual Export Utilities

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./mermaid.js` | `*` | Re-export |
| `./dot.js` | `*` | Re-export |
| `./ascii.js` | `*` | Re-export |
| `./svg.js` | `*` | Re-export |
| `./graphml.js` | `*` | Re-export |
| `./tikz.js` | `*` | Re-export |
| `./html.js` | `*` | Re-export |
| `./modelica.js` | `*` | Re-export |
| `./uml.js` | `*` | Re-export |
| `./json.js` | `*` | Re-export |
| `./markdown.js` | `*` | Re-export |
| `./latex.js` | `*` | Re-export |

**Exports:**
- Re-exports:

  ```text
  * from ./mermaid.js, * from ./dot.js, * from ./ascii.js, * from ./svg.js, * from ./graphml.js,
  * from ./tikz.js, * from ./html.js, * from ./modelica.js, * from ./uml.js, * from ./json.js,
  * from ./markdown.js, * from ./latex.js
  ```


---

### `src/export/visual/utils/json.ts` - JSON Visual Export Utilities (v8.5.0)

**Exports:**
- Interfaces: `JsonVisualNode`, `JsonVisualEdge`, `JsonVisualGraph`, `JsonVisualOptions`
- Functions:

  ```text
  createJsonGraph, addNode, addEdge, addMetric, addLegendItem, serializeGraph, generateLinearFlowJson,
  generateHierarchyJson, generateNetworkJson, generateBayesianJson, generateCausalJson
  ```


---

### `src/export/visual/utils/latex.ts` - LaTeX Export Module (v3.2.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/session.js` | `ThinkingSession` | Import (type-only) |
| `../../../types/index.js` | `Thought, MathematicsThought, PhysicsThought, CausalThought, BayesianThought, AnalogicalThought, TemporalThought, GameTheoryThought, EvidentialThought, FirstPrinciplesThought` | Import (type-only) |
| `../visual-exporter.js` | `VisualExporter` | Import |
| `../../../utils/sanitization.js` | `escapeLatex` | Import |

**Exports:**
- Classes: `LaTeXExporter`
- Interfaces: `LaTeXExportOptions`

---

### `src/export/visual/utils/markdown.ts` - Markdown Export Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils.js` | `truncateWithSuffix` | Import |

**Exports:**
- Types: `HeadingLevel`, `TableAlignment`, `ListStyle`
- Functions:

  ```text
  heading, bold, italic, strikethrough, inlineCode, codeBlock, blockquote, horizontalRule, link,
  image, listItem, list, nestedList, table, definitionList, taskList, collapsible, badge, progressBar,
  metric, keyValueSection, mermaidBlock, section, frontmatter, document, graphNode, graphEdge, graph,
  escapeMarkdown, truncate
  ```


---

### `src/export/visual/utils/mermaid.ts` - Mermaid Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils.js` | `truncateWithSuffix` | Import |

**Exports:**
- Classes: `MermaidGraphBuilder`, `MermaidGanttBuilder`, `MermaidStateDiagramBuilder`
- Interfaces: `MermaidNode`, `MermaidEdge`, `MermaidSubgraph`, `MermaidOptions`, `GanttTask`, `GanttSection`, `StateDiagramState`, `StateTransition`
- Types: `MermaidDirection`, `MermaidNodeShape`, `MermaidEdgeStyle`, `GanttTaskType`, `StateType`
- Functions:

  ```text
  sanitizeMermaidId, escapeMermaidLabel, truncateLabel, getNodeShapeBrackets, renderMermaidNode,
  renderMermaidNodeStyle, getEdgeArrow, renderMermaidEdge, renderMermaidSubgraph, getMermaidColor,
  generateMermaidFlowchart, generateLinearFlowMermaid, generateHierarchyMermaid,
  generateMermaidStateDiagram, generateMermaidClassDiagram
  ```

- Constants: `MERMAID_COLORS`

---

### `src/export/visual/utils/modelica.ts` - Modelica Export Utilities (v8.5.0)

**Exports:**
- Interfaces: `ModelicaNode`, `ModelicaEdge`, `ModelicaOptions`
- Functions: `sanitizeModelicaId`, `escapeModelicaString`, `generateModelicaPackageHeader`, `generateModelicaPackageFooter`, `generateModelicaRecord`, `generateModelicaModel`, `generateLinearFlowModelica`, `generateHierarchyModelica`

---

### `src/export/visual/utils/svg.ts` - SVG Export Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils.js` | `truncateWithSuffix` | Import |

**Exports:**
- Interfaces: `SVGExportOptions`, `SVGNodePosition`, `SVGEdge`, `ColorPalette`
- Functions:

  ```text
  getNodeColor, escapeSVGText, truncateText, generateSVGHeader, generateSVGFooter, renderRectNode,
  renderStadiumNode, renderDiamondNode, renderHexagonNode, renderEllipseNode, renderParallelogramNode,
  renderSubroutineNode, renderEdge, renderHorizontalEdge, renderMetricsPanel, renderLegend,
  layoutNodesInLayers, layoutNodesHorizontally, calculateSVGHeight
  ```

- Constants: `DEFAULT_SVG_OPTIONS`, `COLOR_PALETTES`

---

### `src/export/visual/utils/tikz.ts` - TikZ Export Utilities (v8.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../utils/sanitization.js` | `escapeLatex` | Import |

**Exports:**
- Interfaces: `TikZNode`, `TikZEdge`, `TikZOptions`
- Functions:

  ```text
  getTikZColor, generateTikZHeader, generateTikZFooter, renderTikZNode, renderTikZNodeRelative,
  renderTikZEdge, renderTikZMetrics, renderTikZLegend, generateTikZ, createLinearTikZ, createTreeTikZ,
  createLayeredTikZ
  ```

- Constants: `DEFAULT_TIKZ_OPTIONS`

---

### `src/export/visual/utils/uml.ts` - UML/PlantUML Export Utilities (v8.5.0)

**Exports:**
- Interfaces: `UmlNode`, `UmlEdge`, `UmlOptions`
- Types: `UmlNodeShape`, `UmlEdgeType`
- Functions:

  ```text
  sanitizeUmlId, escapeUml, generateUmlHeader, generateUmlFooter, renderUmlNode, renderUmlEdge,
  generateUmlDiagram, generateActivityDiagram, generateStateDiagram, generateUseCaseDiagram
  ```


---

### `src/export/visual/utils.ts` - Visual Export Utilities (v4.3.0)

**Exports:**
- Functions: `sanitizeId`, `truncateWithSuffix`

---

### `src/export/visual/visual-exporter.ts` - Visual Exporter Class (v9.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/index.js` | `CausalThought, TemporalThought, GameTheoryThought, BayesianThought, SequentialThought, ShannonThought, AbductiveThought, CounterfactualThought, AnalogicalThought, EvidentialThought, FirstPrinciplesThought, SystemsThinkingThought, ScientificMethodThought, OptimizationThought, FormalLogicThought, HybridThought, HistoricalThought` | Import (type-only) |
| `../../types/modes/mathematics.js` | `MathematicsThought, ProofDecomposition` | Import (type-only) |
| `../../types/modes/physics.js` | `PhysicsThought` | Import (type-only) |
| `../../types/modes/metareasoning.js` | `MetaReasoningThought` | Import (type-only) |
| `../../types/modes/engineering.js` | `EngineeringThought` | Import (type-only) |
| `../../types/modes/computability.js` | `ComputabilityThought` | Import (type-only) |
| `./types.js` | `VisualExportOptions` | Import (type-only) |
| `./modes/index.js` | `exportCausalGraph, exportTemporalTimeline, exportHistoricalTimeline, exportGameTree, exportBayesianNetwork, exportSequentialDependencyGraph, exportShannonStageFlow, exportAbductiveHypotheses, exportCounterfactualScenarios, exportAnalogicalMapping, exportEvidentialBeliefs, exportFirstPrinciplesDerivation, exportSystemsThinkingCausalLoops, exportScientificMethodExperiment, exportOptimizationSolution, exportFormalLogicProof, exportMathematicsDerivation, exportPhysicsVisualization, exportHybridOrchestration, exportMetaReasoningVisualization, exportProofDecomposition, exportEngineeringAnalysis, exportComputability` | Import |

**Exports:**
- Classes: `VisualExporter`

---

<a id="entry-dependencies"></a>

## Entry Dependencies

### `src/index.ts` - DeepThinking MCP server entry point: tool registration and the stdio server.

**External Dependencies:**
| Package | Import |
|---------|--------|
| `@modelcontextprotocol/server` | `LATEST_PROTOCOL_VERSION, SUPPORTED_PROTOCOL_VERSIONS, ListToolsResult, Server` |
| `@modelcontextprotocol/server/stdio` | `serveStdio` |

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `readFileSync, realpathSync` |
| `path` | `dirname, join` |
| `url` | `fileURLToPath` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./services/ThoughtFactory.js` | `ThoughtFactory` | Import |
| `./services/ExportService.js` | `ExportService` | Import |
| `./session/manager.js` | `SessionManager` | Import |
| `./services/RecommendationService.js` | `buildModeRecommendation` | Import |
| `./session/storage/file-store.js` | `FileSessionStore` | Import |
| `./tools/definitions.js` | `ignoredFields, isValidTool, modeToToolMap, toolList, toolSchemas` | Import |
| `./types/index.js` | `ThinkingMode, isFullyImplemented, AddThoughtResponse, AnalyzeResponse, MCPResponse, ProblemCharacteristics` | Import |
| `./tools/thinking.js` | `ThinkingToolInput, *` | Import |
| `./config/index.js` | `*` | Import |
| `./export/file-exporter.js` | `*` | Import |
| `./export/profiles.js` | `*` | Import |
| `./modes/combinations/index.js` | `*` | Import |

**Exports:**
- Functions: `buildServer`, `main`
- Constants: `MCP_PROTOCOL_VERSION`, `server`

---

<a id="interfaces-dependencies"></a>

## Interfaces Dependencies

### `src/interfaces/ILogger.ts` - Logger Interface (v3.4.5)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils/logger-types.js` | `LogLevel, LogEntry` | Import (type-only) |

**Exports:**
- Interfaces: `ILogger`

---

<a id="modes-dependencies"></a>

## Modes Dependencies

### `src/modes/combinations/analyzer.ts` - Multi-Mode Analyzer - Phase 12 Sprint 3

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, Thought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `../../services/ThoughtFactory.js` | `ThoughtFactory` | Import |
| `../handlers/ModeHandler.js` | `ValidationResult` | Import (type-only) |
| `./combination-types.js` | `MultiModeAnalysisRequest, MultiModeAnalysisResponse, ModeAnalysisResult, MergedAnalysis, Insight, ModeError, MergeStatistics, ConfidenceBasis` | Import (type-only) |
| `./combination-types.js` | `UNSCORED_INSIGHT_WEIGHT` | Import |
| `./merger.js` | `InsightMerger, MergeResult` | Import |
| `./conflict-resolver.js` | `ConflictResolver` | Import |
| `./presets.js` | `getPreset, isValidPresetId, PresetId` | Import |
| `./combination-types.js` | `ModeCombination` | Import (type-only) |

**Exports:**
- Classes: `MultiModeAnalyzer`
- Interfaces: `MultiModeAnalyzerConfig`, `AnalysisProgress`
- Types: `ProgressCallback`
- Functions: `analyzeMultiMode`

---

### `src/modes/combinations/combination-types.ts` - Multi-Mode Analysis & Synthesis Types

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import (type-only) |

**Exports:**
- Interfaces:

  ```text
  WeightedMergeConfig, HierarchicalMergeConfig, DialecticalMergeConfig, ModeCombination, Insight,
  ConflictingInsight, ConflictResolution, MergedAnalysis, MergeStatistics, MultiModeAnalysisRequest,
  MultiModeAnalysisResponse, ModeAnalysisResult, ModeError
  ```

- Types: `MergeStrategy`, `ConfidenceBasis`, `ConflictType`
- Constants: `UNSCORED_INSIGHT_WEIGHT`, `SYNTHESIS_CONFIDENCE_NOTE`

---

### `src/modes/combinations/conflict-resolver.ts` - Conflict Resolver - Phase 12 Sprint 3

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./combination-types.js` | `Insight, ConflictingInsight, ConflictResolution, ConflictType` | Import (type-only) |
| `./combination-types.js` | `SYNTHESIS_CONFIDENCE_NOTE` | Import |
| `./text-similarity.js` | `wordSimilarity` | Import |

**Exports:**
- Classes: `ConflictResolver`
- Interfaces: `ConflictResolverConfig`, `ResolutionResult`

---

### `src/modes/combinations/index.ts` - Multi-Mode Analysis & Synthesis Module

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./combination-types.js` | `MergeStrategy, WeightedMergeConfig, HierarchicalMergeConfig, DialecticalMergeConfig, ModeCombination, Insight, ConflictType, ConflictingInsight, ConflictResolution, MergedAnalysis, MergeStatistics, MultiModeAnalysisRequest, MultiModeAnalysisResponse, ModeAnalysisResult, ModeError` | Re-export (type-only) |
| `./presets.js` | `PresetId, PRESETS, getPreset, getAllPresets, getPresetsByTag, getPresetsWithMode, getPresetsByStrategy, combinePresets, isValidPresetId, getPresetMetadata, listPresetIds` | Re-export |
| `./merger.js` | `InsightMerger, MergeResult, InsightMergerConfig` | Re-export |
| `./conflict-resolver.js` | `ConflictResolver, ResolutionResult, ConflictResolverConfig` | Re-export |
| `./analyzer.js` | `MultiModeAnalyzer, analyzeMultiMode, MultiModeAnalyzerConfig, ProgressCallback, AnalysisProgress` | Re-export |

**Exports:**
- Re-exports:

  ```text
  MergeStrategy, WeightedMergeConfig, HierarchicalMergeConfig, DialecticalMergeConfig,
  ModeCombination, Insight, ConflictType, ConflictingInsight, ConflictResolution, MergedAnalysis,
  MergeStatistics, MultiModeAnalysisRequest, MultiModeAnalysisResponse, ModeAnalysisResult, ModeError,
  PresetId, PRESETS, getPreset, getAllPresets, getPresetsByTag, getPresetsWithMode,
  getPresetsByStrategy, combinePresets, isValidPresetId, getPresetMetadata, listPresetIds,
  InsightMerger, MergeResult, InsightMergerConfig, ConflictResolver, ResolutionResult,
  ConflictResolverConfig, MultiModeAnalyzer, analyzeMultiMode, MultiModeAnalyzerConfig,
  ProgressCallback, AnalysisProgress
  ```


---

### `src/modes/combinations/merger.ts` - Insight Merger - Phase 12 Sprint 3

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import (type-only) |
| `./combination-types.js` | `Insight, MergeStrategy, WeightedMergeConfig, HierarchicalMergeConfig, DialecticalMergeConfig, MergeStatistics, ConflictingInsight` | Import (type-only) |
| `./combination-types.js` | `SYNTHESIS_CONFIDENCE_NOTE` | Import |
| `./text-similarity.js` | `wordSimilarity` | Import |

**Exports:**
- Classes: `InsightMerger`
- Interfaces: `InsightMergerConfig`, `MergeResult`

---

### `src/modes/combinations/presets.ts` - Mode Combination Presets - Phase 12 Sprint 3

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `./combination-types.js` | `ModeCombination, MergeStrategy, WeightedMergeConfig, HierarchicalMergeConfig, DialecticalMergeConfig` | Import (type-only) |

**Exports:**
- Types: `PresetId`
- Functions:

  ```text
  getPreset, getAllPresets, getPresetsByTag, getPresetsWithMode, getPresetsByStrategy, combinePresets,
  isValidPresetId, getPresetMetadata, listPresetIds
  ```

- Constants: `PRESETS`

---

### `src/modes/combinations/text-similarity.ts` - Text similarity shared by the conflict resolver and the insight merger.

**Exports:**
- Functions: `wordSimilarity`

---

### `src/modes/handlers/AbductiveHandler.ts` - AbductiveHandler - Phase 15 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, AbductiveThought, Observation, Hypothesis, Evidence, EvaluationCriteria` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, createThoughtBase, validationSuccess, createValidationWarning` | Import |
| `./input-warnings.js` | `inputWarningsField, validationSentences` | Import |

**Exports:**
- Classes: `AbductiveHandler`

---

### `src/modes/handlers/AlgorithmicHandler.ts` - AlgorithmicHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/algorithmic.js` | `AlgorithmDescription, AlgorithmicThought, AlgorithmicThoughtType, AlgorithmComparison, AmortizedAnalysis, CorrectnessProof, DataStructureSpec, DesignPattern, DPFormulation, GraphAlgorithmContext, GreedyProof, LoopInvariant, Recurrence, SpaceComplexity, TimeComplexity` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `../../tools/schemas/modes/engineering.js` | `EngineeringInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkUncertaintyRange, createThoughtBase, createThoughtTail, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |
| `./input-warnings.js` | `droppedValueWarning, inputWarningsField, unrecognisedValueWarning` | Import |

**Exports:**
- Classes: `AlgorithmicHandler`

---

### `src/modes/handlers/AnalogicalHandler.ts` - AnalogicalHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/analogical.js` | `AnalogicalThought, Domain, Entity, Relation, Property, Mapping, Insight, Inference` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, createThoughtBase, validationSuccess, createValidationWarning` | Import |

**Exports:**
- Classes: `AnalogicalHandler`

---

### `src/modes/handlers/AnalysisHandler.ts` - AnalysisHandler - Phase 15 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, AnalysisThought` | Import |
| `../../types/modes/analysis.js` | `AnalysisThoughtType, AnalysisMethodology, Codebook, QualitativeTheme, QualitativeRigor` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `AnalysisHandler`

---

### `src/modes/handlers/ArgumentationHandler.ts` - ArgumentationHandler - Phase 15 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, ArgumentationThought` | Import |
| `../../types/modes/argumentation.js` | `ArgumentationThoughtType, ToulminArgument, Warrant, LogicalFallacy, DialecticAnalysis` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `ArgumentationHandler`

---

### `src/modes/handlers/BayesianHandler.ts` - BayesianHandler - Phase 10 Sprint 2 (v8.1.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, BayesianThought` | Import |
| `../../types/modes/bayesian.js` | `BayesianHypothesis, PriorProbability, Likelihood, BayesianEvidence, PosteriorProbability` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Import |

**Exports:**
- Classes: `BayesianHandler`

---

### `src/modes/handlers/CausalHandler.ts` - CausalHandler - Phase 12 Sprint 6 Enhanced (v8.3.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, CausalThought` | Import |
| `../../types/modes/causal.js` | `CausalGraph, Intervention` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Import |
| `./causal-fields.js` | `createCausalFields, readCausalGraph, readInterventions` | Import |

**Exports:**
- Classes: `CausalHandler`

---

### `src/modes/handlers/ComputabilityHandler.ts` - ComputabilityHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/computability.js` | `ComputabilityThought, ComputabilityThoughtType, TuringMachine, DecidabilityProof, Reduction, DiagonalizationArgument` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, checkUncertaintyRange, createThoughtBase, createThoughtTail, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `ComputabilityHandler`

---

### `src/modes/handlers/ConstraintHandler.ts` - ConstraintHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./input-warnings.js` | `inputWarningsField, unrecognisedValueWarning` | Import |
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/constraint.js` | `ConstraintThought, CSPVariable, CSPConstraint, Arc` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, checkThoughtBasics, checkThoughtType, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `ConstraintHandler`

---

### `src/modes/handlers/CounterfactualHandler.ts` - CounterfactualHandler - Phase 10 Sprint 2B (v8.2.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/counterfactual.js` | `CounterfactualThought, Scenario, Condition, CounterfactualComparison, InterventionPoint, CausalChain, ScenarioDifference` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |

**Exports:**
- Classes: `CounterfactualHandler`

---

### `src/modes/handlers/CritiqueHandler.ts` - CritiqueHandler - Phase 10 Sprint 2B (v8.2.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, CritiqueThought` | Import |
| `../../types/modes/critique.js` | `CritiqueThoughtType, CritiquedWork, CritiquePoint, MethodologyEvaluation, ArgumentCritique, CritiqueVerdict` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `CritiqueHandler`

---

### `src/modes/handlers/CryptanalyticHandler.ts` - CryptanalyticHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/cryptanalytic.js` | `CryptanalyticThought, CryptanalyticThoughtType, DecibanEvidence, EvidenceChain, CryptographicHypothesis, CipherType` | Import (type-only) |
| `../../types/modes/cryptanalytic.js` | `toDecibans, fromDecibans, decibansToProbability` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, checkUncertaintyRange, createThoughtBase, createThoughtTail, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `CryptanalyticHandler`

---

### `src/modes/handlers/CustomHandler.ts` - CustomHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |
| `./input-warnings.js` | `inputWarningsField` | Import |
| `./resolve-mode.js` | `resolveMode, unknownModeWarnings` | Import |
| `../../types/modes/custom.js` | `CustomField, CustomStage, CustomThought, CustomValidationRule` | Import (type-only) |

**Exports:**
- Classes: `CustomHandler`

---

### `src/modes/handlers/DeductiveHandler.ts` - DeductiveHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, DeductiveThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |

**Exports:**
- Classes: `DeductiveHandler`

---

### `src/modes/handlers/EngineeringHandler.ts` - EngineeringHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/engineering.js` | `EngineeringThought, EngineeringAnalysisType, TradeAlternative, TradeCriterion, TradeScore, FailureMode, DecisionAlternative` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |
| `./input-warnings.js` | `inputWarningsField, unrecognisedValueWarning` | Import |

**Exports:**
- Classes: `EngineeringHandler`

---

### `src/modes/handlers/EvidentialHandler.ts` - EvidentialHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, EvidentialThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `EvidentialHandler`

---

### `src/modes/handlers/FirstPrinciplesHandler.ts` - FirstPrinciplesHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, FirstPrinciplesThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, createThoughtBase, validationSuccess, createValidationWarning` | Import |

**Exports:**
- Classes: `FirstPrinciplesHandler`

---

### `src/modes/handlers/FormalLogicHandler.ts` - FormalLogicHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, FormalLogicThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, createThoughtBase, validationSuccess, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `FormalLogicHandler`

---

### `src/modes/handlers/GameTheoryHandler.ts` - GameTheoryHandler - Phase 10 Sprint 2 (v8.1.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, GameTheoryThought` | Import |
| `../../types/modes/gametheory.js` | `Game, Player, Strategy, PayoffMatrix, PayoffEntry, NashEquilibrium, DominantStrategy` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `GameTheoryHandler`

---

### `src/modes/handlers/GenericModeHandler.ts` - GenericModeHandler - Phase 10 Sprint 1 (v8.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, Thought, ShannonStage, SequentialThought, ShannonThought, MathematicsThought, PhysicsThought, HybridThought, InductiveThought, DeductiveThought, AbductiveThought, CausalThought, isFullyImplemented` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ModeStatus, checkThoughtBasics, createThoughtBase, validationSuccess, createValidationWarning` | Import |
| `../../utils/type-guards.js` | `toExtendedThoughtType` | Import |
| `./causal-fields.js` | `createCausalFields` | Import |

**Exports:**
- Classes: `GenericModeHandler`

---

### `src/modes/handlers/HistoricalHandler.ts` - HistoricalHandler - v9.1.0

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/historical.js` | `HistoricalThought, HistoricalThoughtType, HistoricalEvent, HistoricalSource, HistoricalPattern` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `HistoricalHandler`

---

### `src/modes/handlers/HybridHandler.ts` - HybridHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/hybrid.js` | `HybridThought` | Import (type-only) |
| `../../types/modes/recommendations.js` | `ModeRecommender, ProblemCharacteristics, ModeRecommendation` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |
| `./input-warnings.js` | `inputWarningsField` | Import |
| `./resolve-mode.js` | `resolveMode, unknownModeWarnings` | Import |

**Exports:**
- Classes: `HybridHandler`
- Interfaces: `HybridThought`

---

### `src/modes/handlers/InductiveHandler.ts` - InductiveHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, InductiveThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Import |

**Exports:**
- Classes: `InductiveHandler`

---

### `src/modes/handlers/MathematicsHandler.ts` - MathematicsHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, MathematicsThought` | Import |
| `../../types/modes/mathematics.js` | `MathematicsThoughtType, MathematicalModel, ProofStrategy` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, checkUncertaintyRange, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `MathematicsHandler`

---

### `src/modes/handlers/MetaReasoningHandler.ts` - MetaReasoningHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/metareasoning.js` | `MetaReasoningThought, CurrentStrategy, StrategyEvaluation, AlternativeStrategy, StrategyRecommendation, ResourceAllocation, QualityMetrics, SessionContext, MetaAction` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |

**Exports:**
- Classes: `MetaReasoningHandler`

---

### `src/modes/handlers/ModalHandler.ts` - ModalHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./input-warnings.js` | `inputWarningsField, unrecognisedValueWarning` | Import |
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/modal.js` | `ModalThought, PossibleWorld, ModalProposition, AccessibilityRelation, ModalInference` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, checkThoughtBasics, checkThoughtType, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `ModalHandler`

---

### `src/modes/handlers/ModeHandler.ts` - ModeHandler Interface - Phase 10 Sprint 1 (v8.0.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `BaseThought, ThinkingMode, Thought` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |

**Exports:**
- Interfaces: `ValidationResult`, `HandlerValidationError`, `ValidationWarning`, `ModeHandler`, `ModeStatus`
- Functions:

  ```text
  validationSuccess, validationFailure, createValidationError, checkThoughtBasics, checkThoughtType,
  resolveThoughtType, checkUncertaintyRange, createThoughtBase, createThoughtTail,
  createValidationWarning
  ```


---

### `src/modes/handlers/OptimizationHandler.ts` - OptimizationHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/optimization.js` | `OptimizationThought, OptimizationProblem, DecisionVariable, Constraint, Objective, Solution, SensitivityAnalysis` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `OptimizationHandler`

---

### `src/modes/handlers/PhysicsHandler.ts` - PhysicsHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, PhysicsThought` | Import |
| `../../types/modes/physics.js` | `PhysicsThoughtType, TensorProperties, PhysicalInterpretation, FieldTheoryContext` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkThoughtType, checkUncertaintyRange, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `PhysicsHandler`

---

### `src/modes/handlers/RecursiveHandler.ts` - RecursiveHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/recursive.js` | `RecursiveThought, Subproblem, BaseCase, RecurrenceRelation` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `../../tools/schemas/modes/engineering.js` | `EngineeringInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning` | Import |
| `./input-warnings.js` | `ignoredMembersWarning, inputWarningsField, unrecognisedValueWarning` | Import |

**Exports:**
- Classes: `RecursiveHandler`

---

### `src/modes/handlers/ScientificMethodHandler.ts` - ScientificMethodHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, ScientificMethodThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, createThoughtBase, validationSuccess, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `ScientificMethodHandler`

---

### `src/modes/handlers/SequentialHandler.ts` - SequentialHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, SequentialThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, createValidationWarning` | Import |

**Exports:**
- Classes: `SequentialHandler`

---

### `src/modes/handlers/ShannonHandler.ts` - ShannonHandler - Phase 10 Sprint 3 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, ShannonStage, ShannonThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, checkUncertaintyRange, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Import |

**Exports:**
- Classes: `ShannonHandler`

---

### `src/modes/handlers/StochasticHandler.ts` - StochasticHandler - Phase 10 Sprint 3 (v8.4.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./input-warnings.js` | `inputWarningsField, unrecognisedValueWarning` | Import |
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/modes/stochastic.js` | `StochasticThought` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, ValidationWarning, checkThoughtBasics, checkThoughtType, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |
| `../stochastic/models/moments.js` | `analyticMoments` | Import |
| `../stochastic/analysis/statistics.js` | `equalTailedInterval, mean, variance` | Import |

**Exports:**
- Classes: `StochasticHandler`

---

### `src/modes/handlers/SynthesisHandler.ts` - SynthesisHandler - Phase 10 Sprint 2B (v8.2.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, SynthesisThought` | Import |
| `../../types/modes/synthesis.js` | `Source, Theme, Contradiction, LiteratureGap, SynthesisThoughtType` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `SynthesisHandler`

---

### `src/modes/handlers/SystemsThinkingHandler.ts` - SystemsThinkingHandler - Phase 10 Sprint 2B (v8.2.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, SystemsThinkingThought` | Import |
| `../../types/modes/systemsthinking.js` | `SystemDefinition, SystemComponent, FeedbackLoop, LeveragePoint` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, checkThoughtBasics, createThoughtBase, validationSuccess, validationFailure, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `SystemsThinkingHandler`

---

### `src/modes/handlers/TemporalHandler.ts` - TemporalHandler - Phase 15 (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode, TemporalThought` | Import |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, createThoughtBase, validationSuccess, validationFailure, createValidationError, createValidationWarning, resolveThoughtType` | Import |

**Exports:**
- Classes: `TemporalHandler`

---

### `src/modes/handlers/causal-fields.ts` - The causal fields of a causal thought.

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `../../types/core.js` | `CausalThought, ExtendedThoughtType` | Import (type-only) |
| `../../types/modes/causal.js` | `CausalGraph, Intervention` | Import (type-only) |
| `../../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `../../utils/type-guards.js` | `toExtendedThoughtType` | Import |

**Exports:**
- Functions: `readCausalGraph`, `readInterventions`, `createCausalFields`

---

### `src/modes/handlers/input-warnings.ts` - Input warnings

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./ModeHandler.js` | `ValidationResult` | Import (type-only) |

**Exports:**
- Functions: `unrecognisedValueWarning`, `droppedValueWarning`, `ignoredMembersWarning`, `inputWarningsField`, `validationSentences`

---

### `src/modes/handlers/resolve-mode.ts` - Mode-name resolution

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/core.js` | `ThinkingMode` | Import |
| `./input-warnings.js` | `unrecognisedValueWarning` | Import |

**Exports:**
- Functions: `resolveMode`, `unknownModeWarnings`

---

### `src/modes/index.ts` - Mode Handlers Index - v9.1.0

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./handlers/ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, ModeStatus, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Re-export |
| `./handlers/GenericModeHandler.js` | `GenericModeHandler` | Re-export |
| `./handlers/SequentialHandler.js` | `SequentialHandler` | Re-export |
| `./handlers/ShannonHandler.js` | `ShannonHandler` | Re-export |
| `./handlers/MathematicsHandler.js` | `MathematicsHandler` | Re-export |
| `./handlers/PhysicsHandler.js` | `PhysicsHandler` | Re-export |
| `./handlers/HybridHandler.js` | `HybridHandler` | Re-export |
| `./handlers/InductiveHandler.js` | `InductiveHandler` | Re-export |
| `./handlers/DeductiveHandler.js` | `DeductiveHandler` | Re-export |
| `./handlers/AbductiveHandler.js` | `AbductiveHandler` | Re-export |
| `./handlers/CausalHandler.js` | `CausalHandler` | Re-export |
| `./handlers/BayesianHandler.js` | `BayesianHandler` | Re-export |
| `./handlers/CounterfactualHandler.js` | `CounterfactualHandler` | Re-export |
| `./handlers/TemporalHandler.js` | `TemporalHandler` | Re-export |
| `./handlers/HistoricalHandler.js` | `HistoricalHandler` | Re-export |
| `./handlers/GameTheoryHandler.js` | `GameTheoryHandler` | Re-export |
| `./handlers/EvidentialHandler.js` | `EvidentialHandler` | Re-export |
| `./handlers/AnalogicalHandler.js` | `AnalogicalHandler` | Re-export |
| `./handlers/FirstPrinciplesHandler.js` | `FirstPrinciplesHandler` | Re-export |
| `./handlers/SystemsThinkingHandler.js` | `SystemsThinkingHandler` | Re-export |
| `./handlers/ScientificMethodHandler.js` | `ScientificMethodHandler` | Re-export |
| `./handlers/FormalLogicHandler.js` | `FormalLogicHandler` | Re-export |
| `./handlers/SynthesisHandler.js` | `SynthesisHandler` | Re-export |
| `./handlers/ArgumentationHandler.js` | `ArgumentationHandler` | Re-export |
| `./handlers/CritiqueHandler.js` | `CritiqueHandler` | Re-export |
| `./handlers/AnalysisHandler.js` | `AnalysisHandler` | Re-export |
| `./handlers/EngineeringHandler.js` | `EngineeringHandler` | Re-export |
| `./handlers/ComputabilityHandler.js` | `ComputabilityHandler` | Re-export |
| `./handlers/CryptanalyticHandler.js` | `CryptanalyticHandler` | Re-export |
| `./handlers/AlgorithmicHandler.js` | `AlgorithmicHandler` | Re-export |
| `./handlers/MetaReasoningHandler.js` | `MetaReasoningHandler` | Re-export |
| `./handlers/RecursiveHandler.js` | `RecursiveHandler` | Re-export |
| `./handlers/ModalHandler.js` | `ModalHandler` | Re-export |
| `./handlers/StochasticHandler.js` | `StochasticHandler` | Re-export |
| `./handlers/ConstraintHandler.js` | `ConstraintHandler` | Re-export |
| `./handlers/OptimizationHandler.js` | `OptimizationHandler` | Re-export |
| `./handlers/CustomHandler.js` | `CustomHandler` | Re-export |
| `./registry.js` | `ModeHandlerRegistry, RegistryStats, getRegistry, registerHandler, createThought` | Re-export |
| `./handlers/SequentialHandler.js` | `SequentialHandler` | Import |
| `./handlers/ShannonHandler.js` | `ShannonHandler` | Import |
| `./handlers/MathematicsHandler.js` | `MathematicsHandler` | Import |
| `./handlers/PhysicsHandler.js` | `PhysicsHandler` | Import |
| `./handlers/HybridHandler.js` | `HybridHandler` | Import |
| `./handlers/InductiveHandler.js` | `InductiveHandler` | Import |
| `./handlers/DeductiveHandler.js` | `DeductiveHandler` | Import |
| `./handlers/AbductiveHandler.js` | `AbductiveHandler` | Import |
| `./handlers/CausalHandler.js` | `CausalHandler` | Import |
| `./handlers/BayesianHandler.js` | `BayesianHandler` | Import |
| `./handlers/CounterfactualHandler.js` | `CounterfactualHandler` | Import |
| `./handlers/TemporalHandler.js` | `TemporalHandler` | Import |
| `./handlers/HistoricalHandler.js` | `HistoricalHandler` | Import |
| `./handlers/GameTheoryHandler.js` | `GameTheoryHandler` | Import |
| `./handlers/EvidentialHandler.js` | `EvidentialHandler` | Import |
| `./handlers/AnalogicalHandler.js` | `AnalogicalHandler` | Import |
| `./handlers/FirstPrinciplesHandler.js` | `FirstPrinciplesHandler` | Import |
| `./handlers/SystemsThinkingHandler.js` | `SystemsThinkingHandler` | Import |
| `./handlers/ScientificMethodHandler.js` | `ScientificMethodHandler` | Import |
| `./handlers/FormalLogicHandler.js` | `FormalLogicHandler` | Import |
| `./handlers/SynthesisHandler.js` | `SynthesisHandler` | Import |
| `./handlers/ArgumentationHandler.js` | `ArgumentationHandler` | Import |
| `./handlers/CritiqueHandler.js` | `CritiqueHandler` | Import |
| `./handlers/AnalysisHandler.js` | `AnalysisHandler` | Import |
| `./handlers/EngineeringHandler.js` | `EngineeringHandler` | Import |
| `./handlers/ComputabilityHandler.js` | `ComputabilityHandler` | Import |
| `./handlers/CryptanalyticHandler.js` | `CryptanalyticHandler` | Import |
| `./handlers/AlgorithmicHandler.js` | `AlgorithmicHandler` | Import |
| `./handlers/MetaReasoningHandler.js` | `MetaReasoningHandler` | Import |
| `./handlers/RecursiveHandler.js` | `RecursiveHandler` | Import |
| `./handlers/ModalHandler.js` | `ModalHandler` | Import |
| `./handlers/StochasticHandler.js` | `StochasticHandler` | Import |
| `./handlers/ConstraintHandler.js` | `ConstraintHandler` | Import |
| `./handlers/OptimizationHandler.js` | `OptimizationHandler` | Import |
| `./handlers/CustomHandler.js` | `CustomHandler` | Import |
| `./registry.js` | `getRegistry` | Import |

**Exports:**
- Functions: `registerAllHandlers`
- Re-exports:

  ```text
  ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, ModeStatus,
  validationSuccess, validationFailure, createValidationError, createValidationWarning,
  GenericModeHandler, SequentialHandler, ShannonHandler, MathematicsHandler, PhysicsHandler,
  HybridHandler, InductiveHandler, DeductiveHandler, AbductiveHandler, CausalHandler, BayesianHandler,
  CounterfactualHandler, TemporalHandler, HistoricalHandler, GameTheoryHandler, EvidentialHandler,
  AnalogicalHandler, FirstPrinciplesHandler, SystemsThinkingHandler, ScientificMethodHandler,
  FormalLogicHandler, SynthesisHandler, ArgumentationHandler, CritiqueHandler, AnalysisHandler,
  EngineeringHandler, ComputabilityHandler, CryptanalyticHandler, AlgorithmicHandler,
  MetaReasoningHandler, RecursiveHandler, ModalHandler, StochasticHandler, ConstraintHandler,
  OptimizationHandler, CustomHandler, ModeHandlerRegistry, RegistryStats, getRegistry,
  registerHandler, createThought
  ```


---

### `src/modes/registry.ts` - ModeHandlerRegistry - Phase 10 Sprint 1 (v8.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `ThinkingMode, Thought, isFullyImplemented` | Import |
| `../tools/thinking.js` | `ThinkingToolInput` | Import (type-only) |
| `./handlers/ModeHandler.js` | `ModeHandler, ModeStatus, ValidationResult, validationFailure, createValidationError` | Import |
| `./handlers/GenericModeHandler.js` | `GenericModeHandler` | Import |
| `./handlers/input-warnings.js` | `unrecognisedValueWarning, validationSentences` | Import |

**Exports:**
- Classes: `ModeHandlerRegistry`
- Interfaces: `RegistryStats`
- Functions: `getRegistry`, `registerHandler`, `createThought`

---

### `src/modes/stochastic/analysis/statistics.ts` - Statistical Analysis Module - Phase 12 Sprint 5

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types.js` | `SampleStatistics` | Import (type-only) |

**Exports:**
- Interfaces: `CredibleInterval`, `PosteriorSummary`, `HistogramBin`
- Functions:

  ```text
  mean, variance, stdDev, median, percentile, percentiles, skewness, kurtosis, mode, covariance,
  correlation, correlationMatrix, covarianceMatrix, equalTailedInterval, hpdInterval,
  computeSampleStatistics, mcse, estimateESS, summarizePosterior, summarizeAllPosteriors,
  probExceedsThreshold, probInRange, probAExceedsB, histogram, kde
  ```


---

### `src/modes/stochastic/models/distribution.ts` - Distribution Samplers - Phase 12 Sprint 5

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types.js` | `Distribution, SamplingResult` | Import (type-only) |

**Exports:**
- Classes: `NormalSampler`, `UniformSampler`, `ExponentialSampler`, `PoissonSampler`, `BinomialSampler`, `CategoricalSampler`, `BetaSampler`, `GammaSampler`
- Interfaces: `DistributionSampler`
- Functions: `createSampler`, `sampleWithStatistics`

---

### `src/modes/stochastic/models/moments.ts` - Closed-form mean and variance for the distributions this codebase accepts.

**Exports:**
- Interfaces: `DistributionMoments`
- Functions: `analyticMoments`

---

### `src/modes/stochastic/sampling/rng.ts` - Seeded Random Number Generator - Phase 12 Sprint 5

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types.js` | `RNGState, SeededRNGInterface` | Import (type-only) |

**Exports:**
- Classes: `SeededRNG`
- Functions: `createRNG`, `createParallelRNGs`, `generateSeed`

---

### `src/modes/stochastic/types.ts` - Monte Carlo Extension Types for Stochastic Reasoning

**Exports:**
- Interfaces:

  ```text
  StochasticVariable, Dependency, Constraint, StochasticModel, MonteCarloConfig, SimulationProgress,
  SampleStatistics, ConvergenceDiagnostics, MonteCarloResult, RNGState, SeededRNGInterface,
  SamplerConfig, SamplingResult
  ```

- Types: `Distribution`, `Domain`

---

<a id="proof-dependencies"></a>

## Proof Dependencies

### `src/proof/advisory.ts` - Advisory proof-analysis wrapper

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `Thought` | Import (type-only) |
| `../types/session.js` | `AdvisoryProofAnalysis, ProofAnalysisSource` | Import (type-only) |
| `../types/modes/mathematics.js` | `GapAnalysis, Inconsistency, MathematicsThought, ProofDecomposition, ProofStrategy, Theorem` | Import (type-only) |
| `../types/modes/formallogic.js` | `LogicalProof` | Import (type-only) |
| `../types/core.js` | `ThinkingMode` | Import |
| `./decomposer.js` | `ProofDecomposer, ProofStep` | Import |
| `./gap-analyzer.js` | `GapAnalyzer` | Import |
| `./circular-detector.js` | `CircularReasoningDetector, CircularReasoningResult` | Import |
| `./inconsistency-detector.js` | `InconsistencyDetector` | Import |
| `./extended-advisory.js` | `analyzeProofExtended, ExtendedProofDeps` | Import |

**Exports:**
- Interfaces: `ProofAnalysisDeps`
- Functions: `analyzeProofAdvisory`
- Constants: `MAX_PROOF_STEPS`, `MAX_PROOF_ATOMS`, `MAX_PROOF_GAPS`, `MAX_PROOF_ASSUMPTIONS`, `MAX_PROOF_INCONSISTENCIES`, `MAX_PROOF_CYCLES`, `MAX_PROOF_NOTES`

---

### `src/proof/assumption-tracker.ts` - Assumption Tracker - Phase 8 Sprint 2

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `DependencyGraph, AssumptionChain, AssumptionAnalysis, ImplicitAssumption, ProofDecomposition` | Import (type-only) |

**Exports:**
- Classes: `AssumptionTracker`

---

### `src/proof/branch-analyzer.ts` - Branch Analyzer - Phase 12 Sprint 2

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./decomposer.js` | `ProofStep` | Import (type-only) |
| `./branch-types.js` | `ProofBranch, BranchAnalysisResult` | Import (type-only) |

**Exports:**
- Classes: `BranchAnalyzer`
- Interfaces: `BranchAnalyzerOptions`

---

### `src/proof/branch-types.ts` - Branch Analysis Types for Proof Decomposition

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./decomposer.js` | `ProofStep` | Import (type-only) |

**Exports:**
- Interfaces:

  ```text
  ProofBranch, BranchAnalysisResult, HierarchicalProof, ProofTree, ProofTemplate,
  ProofTemplateSection, StrategyRecommendation, TheoremFeatures, VerificationError,
  VerificationWarning, VerificationCoverage, VerificationResult, StepJustification
  ```

- Types: `HierarchicalProofType`, `ProofStrategyType`, `VerificationSeverity`, `VerificationErrorType`, `JustificationType`

---

### `src/proof/circular-detector.ts` - Circular Reasoning Detector - Phase 8 Sprint 3

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `AtomicStatement, DependencyGraph, CircularPath, ProofDecomposition` | Import (type-only) |
| `./word-overlap.js` | `wordOverlap` | Import |

**Exports:**
- Classes: `CircularReasoningDetector`
- Interfaces: `CircularReasoningResult`

---

### `src/proof/decomposer.ts` - Proof Decomposer - Phase 8 Sprint 2

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `AtomicStatement, InferenceRule, ProofDecomposition, DependencyGraph, ProofGap, ImplicitAssumption, AssumptionChain` | Import (type-only) |
| `./dependency-graph.js` | `DependencyGraphBuilder` | Import |
| `./word-overlap.js` | `wordOverlap` | Import |

**Exports:**
- Classes: `ProofDecomposer`
- Interfaces: `ProofStep`

---

### `src/proof/dependency-graph.ts` - Dependency Graph Builder (Phase 8 - v7.0.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `AtomicStatement, DependencyEdge, DependencyGraph, InferenceRule` | Import (type-only) |

**Exports:**
- Classes: `DependencyGraphBuilder`

---

### `src/proof/extended-advisory.ts` - Extended advisory proof analysis — the five engines the first wiring wave

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/session.js` | `AssumptionDependencyEntry, ProofAssumptionAnalysis, ProofBranchAnalysis, ProofExtendedAnalysis, ProofFallacyAnalysis, ProofFallacyHit, ProofStrategyAnalysis, ProofStructureAnalysis, ProofVerificationAnalysis` | Import (type-only) |
| `../types/modes/mathematics.js` | `ProofDecomposition` | Import (type-only) |
| `./decomposer.js` | `ProofStep` | Import (type-only) |
| `./assumption-tracker.js` | `AssumptionTracker` | Import |
| `./verifier.js` | `ProofVerifier` | Import |
| `./branch-analyzer.js` | `BranchAnalyzer` | Import |
| `./hierarchical-proof.js` | `HierarchicalProofManager` | Import |
| `./strategy-recommender.js` | `StrategyRecommender` | Import |
| `./patterns/warnings.js` | `checkStatement` | Import |

**Exports:**
- Interfaces: `ExtendedProofDeps`
- Functions: `analyzeProofExtended`
- Constants:

  ```text
  MAX_EXTENDED_PROOF_STEPS, MAX_EXTENDED_ASSUMPTIONS, MAX_EXTENDED_CONCLUSIONS,
  MAX_VERIFICATION_ITEMS, MAX_PROOF_BRANCHES, MAX_SUB_PROOFS, MAX_STRATEGY_RECOMMENDATIONS,
  MAX_FALLACY_HITS, MAX_EXTENDED_NOTES, MAX_FALLACY_STATEMENT_CHARS, MAX_FALLACY_EXCERPT_CHARS
  ```


---

### `src/proof/gap-analyzer.ts` - Gap Analyzer - Phase 8 Sprint 2

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `AtomicStatement, DependencyGraph, ProofGap, ImplicitAssumption, GapAnalysis, ProofDecomposition` | Import (type-only) |
| `./word-overlap.js` | `wordOverlap` | Import |

**Exports:**
- Classes: `GapAnalyzer`
- Interfaces: `GapAnalyzerConfig`

---

### `src/proof/hierarchical-proof.ts` - Hierarchical Proof Manager - Phase 12 Sprint 2

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./decomposer.js` | `ProofStep` | Import (type-only) |
| `./branch-types.js` | `HierarchicalProof, HierarchicalProofType, ProofTree` | Import (type-only) |

**Exports:**
- Classes: `HierarchicalProofManager`
- Interfaces: `HierarchicalProofOptions`, `ProofElementInput`

---

### `src/proof/inconsistency-detector.ts` - Inconsistency Detector - Phase 8 Sprint 3

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/mathematics.js` | `AtomicStatement, DependencyGraph, Inconsistency, ProofDecomposition` | Import (type-only) |

**Exports:**
- Classes: `InconsistencyDetector`
- Interfaces: `InconsistencyDetectorConfig`

---

### `src/proof/index.ts` - Proof Analysis Module (Phase 8 - v7.0.0, Phase 12 - v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./advisory.js` | `analyzeProofAdvisory, ProofAnalysisDeps` | Re-export |
| `./extended-advisory.js` | `analyzeProofExtended, ExtendedProofDeps, MAX_EXTENDED_PROOF_STEPS` | Re-export |
| `./dependency-graph.js` | `DependencyGraphBuilder` | Re-export |
| `./decomposer.js` | `ProofDecomposer, ProofStep` | Re-export |
| `./gap-analyzer.js` | `GapAnalyzer, GapAnalyzerConfig` | Re-export |
| `./assumption-tracker.js` | `AssumptionTracker` | Re-export |
| `./inconsistency-detector.js` | `InconsistencyDetector, InconsistencyDetectorConfig` | Re-export |
| `./circular-detector.js` | `CircularReasoningDetector, CircularReasoningResult` | Re-export |
| `./patterns/warnings.js` | `WarningPattern, WarningCategory, ALL_WARNING_PATTERNS, getPatternsByCategory, getPatternsBySeverity, checkStatement, checkProof` | Re-export |
| `./branch-types.js` | `ProofBranch, BranchAnalysisResult, HierarchicalProof, HierarchicalProofType, ProofTree, ProofStrategyType, ProofTemplate, ProofTemplateSection, StrategyRecommendation, TheoremFeatures, VerificationSeverity, VerificationErrorType, VerificationError, VerificationWarning, VerificationCoverage, VerificationResult, JustificationType, StepJustification` | Re-export (type-only) |
| `./branch-analyzer.js` | `BranchAnalyzer, BranchAnalyzerOptions` | Re-export |
| `./strategy-recommender.js` | `StrategyRecommender, StrategyRecommenderConfig` | Re-export |
| `./verifier.js` | `ProofVerifier, ProofVerifierConfig` | Re-export |
| `./hierarchical-proof.js` | `HierarchicalProofManager, HierarchicalProofOptions, ProofElementInput` | Re-export |
| `../types/modes/mathematics.js` | `AtomicStatement, DependencyEdge, DependencyGraph, InferenceRule, ProofDecomposition, ProofGap, ImplicitAssumption, AssumptionChain, InconsistencyType, Inconsistency, CircularPath, ConsistencyReport, GapAnalysis, AssumptionAnalysis` | Re-export (type-only) |

**Exports:**
- Re-exports:

  ```text
  analyzeProofAdvisory, ProofAnalysisDeps, analyzeProofExtended, ExtendedProofDeps,
  MAX_EXTENDED_PROOF_STEPS, DependencyGraphBuilder, ProofDecomposer, ProofStep, GapAnalyzer,
  GapAnalyzerConfig, AssumptionTracker, InconsistencyDetector, InconsistencyDetectorConfig,
  CircularReasoningDetector, CircularReasoningResult, WarningPattern, WarningCategory,
  ALL_WARNING_PATTERNS, getPatternsByCategory, getPatternsBySeverity, checkStatement, checkProof,
  ProofBranch, BranchAnalysisResult, HierarchicalProof, HierarchicalProofType, ProofTree,
  ProofStrategyType, ProofTemplate, ProofTemplateSection, StrategyRecommendation, TheoremFeatures,
  VerificationSeverity, VerificationErrorType, VerificationError, VerificationWarning,
  VerificationCoverage, VerificationResult, JustificationType, StepJustification, BranchAnalyzer,
  BranchAnalyzerOptions, StrategyRecommender, StrategyRecommenderConfig, ProofVerifier,
  ProofVerifierConfig, HierarchicalProofManager, HierarchicalProofOptions, ProofElementInput,
  AtomicStatement, DependencyEdge, DependencyGraph, InferenceRule, ProofDecomposition, ProofGap,
  ImplicitAssumption, AssumptionChain, InconsistencyType, Inconsistency, CircularPath,
  ConsistencyReport, GapAnalysis, AssumptionAnalysis
  ```


---

### `src/proof/patterns/warnings.ts` - Mathematical Fallacy and Warning Patterns - Phase 8 Sprint 3

**Exports:**
- Interfaces: `WarningPattern`
- Types: `WarningCategory`
- Functions: `getPatternsByCategory`, `getPatternsBySeverity`, `checkStatement`, `checkProof`
- Constants:

  ```text
  DIVISION_BY_HIDDEN_ZERO, ASSUMING_CONCLUSION, AFFIRMING_CONSEQUENT, DENYING_ANTECEDENT,
  HASTY_GENERALIZATION, AMBIGUOUS_MIDDLE, ILLEGAL_CANCELLATION, INFINITY_ARITHMETIC,
  NECESSARY_SUFFICIENT_CONFUSION, EXISTENTIAL_INSTANTIATION_ERROR, SQRT_SIGN_ERROR,
  LIMIT_EXCHANGE_ERROR, ALL_WARNING_PATTERNS
  ```


---

### `src/proof/strategy-recommender.ts` - Strategy Recommender - Phase 12 Sprint 2

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./branch-types.js` | `ProofStrategyType, ProofTemplate, StrategyRecommendation, TheoremFeatures` | Import (type-only) |

**Exports:**
- Classes: `StrategyRecommender`
- Interfaces: `StrategyRecommenderConfig`

---

### `src/proof/verifier.ts` - Proof Verifier - Phase 12 Sprint 2

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./decomposer.js` | `ProofStep` | Import (type-only) |
| `./branch-types.js` | `StepJustification, VerificationResult, VerificationError, VerificationWarning, VerificationCoverage` | Import (type-only) |

**Exports:**
- Classes: `ProofVerifier`
- Interfaces: `ProofVerifierConfig`

---

### `src/proof/word-overlap.ts` - Word overlap shared by the proof decomposer, the gap analyzer and the circular reasoning

**Exports:**
- Interfaces: `WordOverlapOptions`
- Functions: `wordOverlap`

---

<a id="services-dependencies"></a>

## Services Dependencies

### `src/services/ExportService.ts` - Export Service (v9.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingSession, ThinkingMode, Thought, CausalThought, TemporalThought, GameTheoryThought, BayesianThought, FirstPrinciplesThought, isMetaReasoningThought, isCausalThought, isBayesianThought, isTemporalThought, isGameTheoryThought, isFirstPrinciplesThought, isSystemsThinkingThought, isSynthesisThought, isArgumentationThought, isAnalysisThought, isAlgorithmicThought, isScientificMethodThought, isHistoricalThought, isComputabilityThought, HybridThought, SequentialThought, ShannonThought, AbductiveThought, CounterfactualThought, AnalogicalThought, EvidentialThought, SystemsThinkingThought, ScientificMethodThought, OptimizationThought, FormalLogicThought` | Import |
| `../types/modes/mathematics.js` | `MathematicsThought` | Import (type-only) |
| `../types/modes/physics.js` | `PhysicsThought` | Import (type-only) |
| `../types/modes/metareasoning.js` | `MetaReasoningThought` | Import (type-only) |
| `../types/modes/engineering.js` | `EngineeringThought` | Import (type-only) |
| `../export/visual/index.js` | `VisualExporter, VisualFormat` | Import |
| `../export/visual/session-graph.js` | `renderSessionGraph, SessionGraphNode, SessionGraphEdge` | Import |
| `../utils/sanitization.js` | `escapeLatex` | Import |
| `../interfaces/ILogger.js` | `ILogger` | Import |
| `../utils/logger.js` | `createLogger, LogLevel` | Import |

**Exports:**
- Classes: `ExportService`

---

### `src/services/RecommendationService.ts` - Recommendation service

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/modes/recommendations.js` | `ModeRecommender, ProblemCharacteristics` | Import |
| `../taxonomy/advisory.js` | `renderReasoningTypeAdvice, suggestReasoningTypesAdvisory` | Import |

**Exports:**
- Interfaces: `RecommendModeInput`
- Functions: `buildModeRecommendation`

---

### `src/services/ThoughtFactory.ts` - Thought Factory Service (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingMode, Thought` | Import |
| `../tools/thinking.js` | `ThinkingToolInput` | Import |
| `../interfaces/ILogger.js` | `ILogger` | Import |
| `../utils/logger.js` | `createLogger, LogLevel` | Import |
| `../modes/index.js` | `ModeHandlerRegistry, ModeStatus, ValidationResult, registerAllHandlers` | Import |

**Exports:**
- Classes: `ThoughtFactory`
- Interfaces: `ThoughtFactoryConfig`

---

<a id="session-dependencies"></a>

## Session Dependencies

### `src/session/SessionMetricsCalculator.ts` - Session Metrics Calculator (v3.4.5)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingSession, SessionMetrics, Thought` | Import |
| `../types/core.js` | `isTemporalThought, isGameTheoryThought, isEvidentialThought` | Import |
| `../validation/cache.js` | `validationCache` | Import |

**Exports:**
- Classes: `SessionMetricsCalculator`

---

### `src/session/manager.ts` - Session Manager for DeepThinking MCP (v9.0.0)

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `randomUUID` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingSession, SessionConfig, SessionMetadata, Thought, ThinkingMode` | Import |
| `../types/modes/metareasoning.js` | `StrategyEvaluation, AlternativeStrategy, QualityMetrics, SessionContext` | Import |
| `../utils/errors.js` | `InvalidModeError, ResourceLimitError, SessionNotFoundError` | Import |
| `../utils/sanitization.js` | `sanitizeString, sanitizeThoughtContent, validateSessionId, MAX_LENGTHS` | Import |
| `../utils/logger.js` | `createLogger, LogLevel` | Import |
| `../interfaces/ILogger.js` | `ILogger` | Import |
| `../validation/advisory.js` | `validateAdvisory` | Import |
| `../proof/advisory.js` | `analyzeProofAdvisory` | Import |
| `../taxonomy/flow-advisory.js` | `summarizeReasoningFlow` | Import |
| `./storage/interface.js` | `SessionStorage` | Import |
| `../cache/lru.js` | `LRUCache` | Import |
| `../cache/types.js` | `CacheStats` | Import (type-only) |
| `./SessionMetricsCalculator.js` | `SessionMetricsCalculator` | Import |
| `../config/index.js` | `getConfig` | Import |

**Exports:**
- Classes: `SessionManager`

---

### `src/session/storage/file-store.ts` - File-based Session Storage Implementation

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `promises` |
| `path` | `*` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/index.js` | `ThinkingSession, SessionMetadata` | Import |
| `./interface.js` | `SessionStorage, StorageStats, StorageConfig, DEFAULT_STORAGE_CONFIG` | Import |
| `../../utils/logger.js` | `logger` | Import |
| `../../utils/file-lock.js` | `withLock, withSharedLock, LockOptions` | Import |
| `../../utils/sanitization.js` | `validateSessionId` | Import |
| `../../utils/errors.js` | `StorageError` | Import |

**Exports:**
- Classes: `FileSessionStore`

---

### `src/session/storage/interface.ts` - Storage Interface for Session Persistence

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/index.js` | `ThinkingSession, SessionMetadata` | Import |

**Exports:**
- Interfaces: `SessionStorage`, `StorageStats`, `StorageConfig`
- Constants: `DEFAULT_STORAGE_CONFIG`

---

<a id="taxonomy-dependencies"></a>

## Taxonomy Dependencies

### `src/taxonomy/advisory.ts` - Advisory reasoning-type wrapper

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./reasoning-types.js` | `REASONING_TAXONOMY` | Import |
| `./classifier.js` | `TaxonomyClassifier, ThoughtClassification` | Import |
| `./suggestion-engine.js` | `SuggestionEngine, ProblemCharacteristics, ReasoningSuggestion` | Import |
| `../types/modes/recommendations.js` | `ProblemCharacteristics` | Import (type-only) |

**Exports:**
- Interfaces: `SuggestedReasoningType`, `ProblemClassification`, `TaxonomyAdviceAvailable`, `TaxonomyAdviceUnavailable`, `TaxonomyAdviceInput`, `TaxonomyAdviceDeps`
- Types: `TaxonomyAdvice`
- Functions: `toTaxonomyCharacteristics`, `suggestReasoningTypesAdvisory`, `renderReasoningTypeAdvice`
- Constants: `MAX_TAXONOMY_SUGGESTIONS`, `MAX_TAXONOMY_RATIONALE`, `MAX_TAXONOMY_WARNINGS`, `MAX_TAXONOMY_KEYWORDS`

---

### `src/taxonomy/classifier.ts` - Taxonomy Classifier (v3.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `Thought` | Import (type-only) |
| `./reasoning-types.js` | `REASONING_TAXONOMY, ReasoningType, ReasoningCategory` | Import |

**Exports:**
- Classes: `TaxonomyClassifier`
- Interfaces: `ThoughtClassification`

---

### `src/taxonomy/flow-advisory.ts` - Advisory multi-modal reasoning-flow wrapper

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingSession` | Import (type-only) |
| `./multi-modal-analyzer.js` | `MultiModalAnalyzer, ReasoningFlow` | Import |

**Exports:**
- Interfaces: `FlowAdvisoryDeps`
- Functions: `summarizeReasoningFlow`
- Constants: `MIN_FLOW_THOUGHTS`, `MAX_FLOW_REPORT_CHARS`, `FLOW_TRUNCATION_MARKER`

---

### `src/taxonomy/multi-modal-analyzer.ts` - Multi-Modal Reasoning Analyzer (v3.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/index.js` | `ThinkingSession` | Import (type-only) |
| `../types/core.js` | `ThinkingMode, Thought` | Import |
| `./reasoning-types.js` | `ReasoningCategory` | Import (type-only) |

**Exports:**
- Classes: `MultiModalAnalyzer`
- Interfaces: `ModeTransition`, `ModeCombination`, `ReasoningFlow`, `MultiModalPattern`, `ModeSynergy`, `MultiModalRecommendation`

---

### `src/taxonomy/navigator.ts` - Taxonomy Navigator and Query System (v3.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./reasoning-types.js` | `REASONING_TAXONOMY, getReasoningTypesByCategory, searchReasoningTypes, getTaxonomyStats, ReasoningType, ReasoningCategory` | Import |

**Exports:**
- Classes: `TaxonomyNavigator`
- Interfaces: `TaxonomyQuery`, `QueryResult`, `NavigationPath`, `NavigationStep`, `TaxonomyExploration`

---

### `src/taxonomy/reasoning-types.ts` - Reasoning Types Taxonomy (v3.4.0)

**Exports:**
- Interfaces: `ReasoningType`
- Types: `ReasoningCategory`
- Functions: `getReasoningType`, `getReasoningTypesByCategory`, `searchReasoningTypes`, `getRelatedTypes`, `getTaxonomyStats`
- Constants: `REASONING_TAXONOMY`

---

### `src/taxonomy/suggestion-engine.ts` - Reasoning Type Suggestion Engine with Enhanced Metadata (v3.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./navigator.js` | `TaxonomyNavigator` | Import |
| `./reasoning-types.js` | `getReasoningType, ReasoningType, ReasoningCategory` | Import |
| `../types/index.js` | `ThinkingSession` | Import (type-only) |

**Exports:**
- Classes: `SuggestionEngine`
- Interfaces: `QualityMetrics`, `EnhancedMetadata`, `ProblemCharacteristics`, `ReasoningSuggestion`, `SessionAnalysis`
- Types: `CognitiveLoad`, `DualProcessType`

---

<a id="tools-dependencies"></a>

## Tools Dependencies

### `src/tools/definitions.ts` - Focused Tool Definitions (v8.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./json-schemas.js` | `jsonSchemas` | Import |
| `./schema-bounds.js` | `withZodBounds` | Import |
| `./schemas/base.js` | `SessionActionSchema` | Import |
| `./schemas/modes/core.js` | `CoreModeSchema, StandardSchema` | Import |
| `./schemas/modes/mathematics.js` | `MathSchema` | Import |
| `./schemas/modes/temporal.js` | `TemporalSchema` | Import |
| `./schemas/modes/probabilistic.js` | `ProbabilisticSchema` | Import |
| `./schemas/modes/causal.js` | `CausalSchema` | Import |
| `./schemas/modes/strategic.js` | `StrategicSchema` | Import |
| `./schemas/modes/analytical.js` | `AnalyticalSchema` | Import |
| `./schemas/modes/scientific.js` | `ScientificSchema` | Import |
| `./schemas/modes/engineering.js` | `EngineeringSchema` | Import |
| `./schemas/modes/academic.js` | `AcademicSchema` | Import |
| `./schemas/modes/academic-fields.js` | `academicHandlerFields` | Import |
| `./schemas/modes/computability.js` | `computabilityFields` | Import |
| `./schemas/analyze.js` | `analyzeInputSchema` | Import |

**Exports:**
- Functions: `getToolForMode`, `isValidTool`, `getSchemaForTool`, `ignoredFields`
- Constants: `toolSchemas`, `tools`, `toolList`, `modeToToolMap`

---

### `src/tools/json-schemas.ts` - Hand-Written JSON Schemas for MCP Tools (v4.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../export/profiles.js` | `EXPORT_PROFILES, listExportProfileIds` | Import |

**Exports:**
- Constants:

  ```text
  deepthinking_core_schema, deepthinking_standard_schema, deepthinking_mathematics_schema,
  deepthinking_temporal_schema, deepthinking_probabilistic_schema, deepthinking_causal_schema,
  deepthinking_strategic_schema, deepthinking_analytical_schema, deepthinking_scientific_schema,
  deepthinking_engineering_schema, deepthinking_academic_schema, deepthinking_session_schema,
  deepthinking_analyze_schema, jsonSchemas
  ```


---

### `src/tools/schema-bounds.ts` - Advertised-schema bounds

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Exports:**
- Functions: `withZodBounds`

---

### `src/tools/schemas/analyze.ts` - Multi-Mode Analyze Tool Schema - Phase 12 Sprint 3

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `AnalyzeInput`, `AnalyzeOutput`
- Constants: `analyzeInputSchema`, `analyzeOutputSchema`, `analyzeToolDefinition`

---

### `src/tools/schemas/base.ts` - Base Thought Schema (v4.1.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./shared.js` | `ConfidenceSchema, PositiveIntSchema, SessionActionEnum, ExportFormatEnum, ExportProfileEnum, LevelEnum, IdSchema, SessionIdSchema, TextSchema, ThoughtTextSchema, IdArraySchema` | Import |

**Exports:**
- Types: `BaseThoughtInput`, `SessionActionInput`
- Constants: `BaseThoughtSchema`, `SessionActionSchema`

---

### `src/tools/schemas/index.ts` - Schema Index (v4.3.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./base.js` | `BaseThoughtSchema, SessionActionSchema, BaseThoughtInput, SessionActionInput` | Re-export |
| `./modes/core.js` | `CoreSchema, CoreInput` | Re-export |
| `./modes/mathematics.js` | `MathSchema, MathInput` | Re-export |
| `./modes/temporal.js` | `TemporalSchema, TemporalInput` | Re-export |
| `./modes/probabilistic.js` | `ProbabilisticSchema, ProbabilisticInput` | Re-export |
| `./modes/causal.js` | `CausalSchema, CausalInput` | Re-export |
| `./modes/strategic.js` | `StrategicSchema, StrategicInput` | Re-export |
| `./modes/analytical.js` | `AnalyticalSchema, AnalyticalInput` | Re-export |
| `./modes/scientific.js` | `ScientificSchema, ScientificInput` | Re-export |

**Exports:**
- Re-exports:

  ```text
  BaseThoughtSchema, SessionActionSchema, BaseThoughtInput, SessionActionInput, CoreSchema, CoreInput,
  MathSchema, MathInput, TemporalSchema, TemporalInput, ProbabilisticSchema, ProbabilisticInput,
  CausalSchema, CausalInput, StrategicSchema, StrategicInput, AnalyticalSchema, AnalyticalInput,
  ScientificSchema, ScientificInput
  ```


---

### `src/tools/schemas/modes/academic-fields.ts` - Academic Mode Handler Fields

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../shared.js` | `IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema, boundedRecord, tolerantFields` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Constants: `academicHandlerFields`

---

### `src/tools/schemas/modes/academic.ts` - Academic Mode Schema (v7.5.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ConfidenceSchema, IdSchema, NameSchema, TextSchema, IdArraySchema` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |
| `./academic-fields.js` | `academicHandlerFields` | Import |

**Exports:**
- Types: `AcademicInput`
- Constants: `AcademicModeEnum`, `AcademicSchema`

---

### `src/tools/schemas/modes/analytical.ts` - Analytical Mode Schemas (v8.4.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ConfidenceSchema, IdSchema, IdArraySchema, TextSchema, TextArraySchema` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `AnalyticalInput`
- Constants: `AnalyticalSchema`

---

### `src/tools/schemas/modes/causal.ts` - Causal Mode Schemas (v4.1.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `CausalInput`
- Constants: `CausalSchema`

---

### `src/tools/schemas/modes/computability.ts` - Computability Mode Fields

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../shared.js` | `IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema, tolerantFields` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Constants: `computabilityFields`

---

### `src/tools/schemas/modes/core.ts` - Core Mode Schemas (v5.0.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ShannonStageEnum, IdSchema, TextSchema, IdArraySchema, TextArraySchema, LevelEnum` | Import |
| `./mathematics.js` | `MathematicalModelSchema, TensorPropertiesSchema, PhysicalInterpretationSchema` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `StandardInput`, `CoreModeInput`, `CoreInput`
- Constants: `StandardSchema`, `CoreModeSchema`, `CoreSchema`

---

### `src/tools/schemas/modes/engineering.ts` - Engineering Mode Schemas (v8.4.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema, ConfidenceSchema, boundedRecord` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `EngineeringInput`
- Constants: `EngineeringSchema`

---

### `src/tools/schemas/modes/index.ts` - Mode Schemas Index (v7.5.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./core.js` | `CoreSchema, CoreInput` | Re-export |
| `./mathematics.js` | `MathSchema, MathInput` | Re-export |
| `./temporal.js` | `TemporalSchema, TemporalInput` | Re-export |
| `./probabilistic.js` | `ProbabilisticSchema, ProbabilisticInput` | Re-export |
| `./causal.js` | `CausalSchema, CausalInput` | Re-export |
| `./strategic.js` | `StrategicSchema, StrategicInput` | Re-export |
| `./analytical.js` | `AnalyticalSchema, AnalyticalInput` | Re-export |
| `./scientific.js` | `ScientificSchema, ScientificInput` | Re-export |
| `./engineering.js` | `EngineeringSchema, EngineeringInput` | Re-export |
| `./academic.js` | `AcademicSchema, AcademicInput` | Re-export |

**Exports:**
- Re-exports:

  ```text
  CoreSchema, CoreInput, MathSchema, MathInput, TemporalSchema, TemporalInput, ProbabilisticSchema,
  ProbabilisticInput, CausalSchema, CausalInput, StrategicSchema, StrategicInput, AnalyticalSchema,
  AnalyticalInput, ScientificSchema, ScientificInput, EngineeringSchema, EngineeringInput,
  AcademicSchema, AcademicInput
  ```


---

### `src/tools/schemas/modes/mathematics.ts` - Mathematics Mode Schemas (v7.0.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ProofTypeEnum, TransformationEnum, IdSchema, TextSchema, IdArraySchema, NameSchema, TextArraySchema` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |
| `./computability.js` | `computabilityFields` | Import |

**Exports:**
- Types: `MathInput`
- Constants: `MathematicalModelSchema`, `TensorPropertiesSchema`, `PhysicalInterpretationSchema`, `MathSchema`

---

### `src/tools/schemas/modes/probabilistic.ts` - Probabilistic Mode Schemas (v8.4.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ConfidenceSchema, IdSchema, NameSchema, TextSchema, IdArraySchema, boundedRecord` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `ProbabilisticInput`
- Constants: `ProbabilisticSchema`

---

### `src/tools/schemas/modes/scientific.ts` - Scientific Mode Schemas (v8.4.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema, boundedRecord` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `ScientificInput`
- Constants: `ScientificSchema`

---

### `src/tools/schemas/modes/strategic.ts` - Strategic Mode Schemas (v8.4.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ConfidenceSchema, IdSchema, NameSchema, TextSchema, IdArraySchema, boundedRecord` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `StrategicInput`
- Constants: `StrategicSchema`

---

### `src/tools/schemas/modes/temporal.ts` - Temporal Mode Schema (v9.1.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../base.js` | `BaseThoughtSchema` | Import |
| `../shared.js` | `ConfidenceSchema, TimeUnitEnum, TemporalConstraintEnum, TemporalRelationEnum, EventTypeEnum, IdSchema, NameSchema, TextSchema, IdArraySchema, TextArraySchema, PropertyValueSchema, boundedRecord` | Import |
| `../../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types: `TemporalInput`, `HistoricalInput`
- Constants: `TemporalSchema`

---

### `src/tools/schemas/shared.ts` - Shared Schema Components (v4.1.0)

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../utils/sanitization.js` | `MAX_LENGTHS` | Import |

**Exports:**
- Types:

  ```text
  Confidence, Level, Impact, ExportFormat, SessionAction, ProofType, TimeUnit, TemporalConstraint,
  TemporalRelation, EventType, Transformation, ShannonStage
  ```

- Functions: `boundedArray`, `boundedRecord`, `tolerantFields`
- Constants:

  ```text
  ConfidenceSchema, PositiveIntSchema, IdSchema, SessionIdSchema, NameSchema, TextSchema,
  ThoughtTextSchema, IdArraySchema, TextArraySchema, PropertyValueSchema, LevelEnum, ImpactEnum,
  ExportFormatEnum, SessionActionEnum, ExportProfileEnum, ProofTypeEnum, TimeUnitEnum,
  TemporalConstraintEnum, TemporalRelationEnum, EventTypeEnum, TransformationEnum, ShannonStageEnum,
  EntitySchema, DescribedEntitySchema
  ```


---

### `src/tools/thinking.ts` - Legacy thinking tool for DeepThinking MCP v4.4.0

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../utils/sanitization.js` | `MAX_LENGTHS` | Import |
| `./schemas/shared.js` | `boundedRecord, PropertyValueSchema` | Import |

**Exports:**
- Types: `ThinkingToolInput`
- Constants: `ThinkingToolSchema`, `thinkingTool`

---

<a id="types-dependencies"></a>

## Types Dependencies

### `src/types/core.ts` - Core type definitions for the DeepThinking MCP server

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./session.js` | `AdvisoryProofAnalysis, AdvisoryValidation` | Import (type-only) |
| `./modes/sequential.js` | `SequentialThought` | Import (type-only) |
| `./modes/shannon.js` | `ShannonThought` | Import (type-only) |
| `./modes/mathematics.js` | `MathematicsThought` | Import (type-only) |
| `./modes/physics.js` | `PhysicsThought` | Import (type-only) |
| `./modes/hybrid.js` | `HybridThought` | Import (type-only) |
| `./modes/engineering.js` | `EngineeringThought` | Import (type-only) |
| `./modes/computability.js` | `ComputabilityThought` | Import (type-only) |
| `./modes/cryptanalytic.js` | `CryptanalyticThought` | Import (type-only) |
| `./modes/algorithmic.js` | `AlgorithmicThought` | Import (type-only) |
| `./modes/metareasoning.js` | `MetaReasoningThought` | Import (type-only) |
| `./modes/optimization.js` | `OptimizationThought` | Import (type-only) |
| `./modes/causal.js` | `CausalThought` | Import (type-only) |
| `./modes/bayesian.js` | `BayesianThought` | Import (type-only) |
| `./modes/counterfactual.js` | `CounterfactualThought` | Import (type-only) |
| `./modes/temporal.js` | `TemporalThought` | Import (type-only) |
| `./modes/historical.js` | `HistoricalThought` | Import (type-only) |
| `./modes/gametheory.js` | `GameTheoryThought` | Import (type-only) |
| `./modes/evidential.js` | `EvidentialThought` | Import (type-only) |
| `./modes/analogical.js` | `AnalogicalThought` | Import (type-only) |
| `./modes/firstprinciples.js` | `FirstPrinciplesThought` | Import (type-only) |
| `./modes/systemsthinking.js` | `SystemsThinkingThought` | Import (type-only) |
| `./modes/scientificmethod.js` | `ScientificMethodThought` | Import (type-only) |
| `./modes/formallogic.js` | `FormalLogicThought` | Import (type-only) |
| `./modes/synthesis.js` | `SynthesisThought` | Import (type-only) |
| `./modes/argumentation.js` | `ArgumentationThought` | Import (type-only) |
| `./modes/critique.js` | `CritiqueThought` | Import (type-only) |
| `./modes/analysis.js` | `AnalysisThought` | Import (type-only) |
| `./modes/recursive.js` | `RecursiveThought` | Import (type-only) |
| `./modes/modal.js` | `ModalThought` | Import (type-only) |
| `./modes/stochastic.js` | `StochasticThought` | Import (type-only) |
| `./modes/constraint.js` | `ConstraintThought` | Import (type-only) |
| `./modes/custom.js` | `CustomThought` | Import (type-only) |

**Exports:**
- Interfaces: `BaseThought`, `InductiveThought`, `DeductiveThought`, `Observation`, `Hypothesis`, `Evidence`, `EvaluationCriteria`, `AbductiveThought`
- Types: `ExtendedThoughtType`, `Thought`
- Enums: `ThinkingMode`, `ShannonStage`
- Functions:

  ```text
  isFullyImplemented, isInductiveThought, isDeductiveThought, isAbductiveThought, isSequentialThought,
  isShannonThought, isMathematicsThought, isPhysicsThought, isHybridThought, isEngineeringThought,
  isComputabilityThought, isCryptanalyticThought, isAlgorithmicThought, isMetaReasoningThought,
  isOptimizationThought, isCausalThought, isBayesianThought, isCounterfactualThought,
  isTemporalThought, isHistoricalThought, isGameTheoryThought, isEvidentialThought,
  isAnalogicalThought, isFirstPrinciplesThought, isSystemsThinkingThought, isScientificMethodThought,
  isFormalLogicThought, isSynthesisThought, isArgumentationThought, isCritiqueThought,
  isAnalysisThought, isRecursiveThought, isModalThought, isStochasticThought, isConstraintThought,
  isCustomThought
  ```

- Constants: `FULLY_IMPLEMENTED_MODES`, `EXPERIMENTAL_MODES`

---

### `src/types/handlers.ts` - Handler Input/Output Types - Phase 15 Type Safety Initiative

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./core.js` | `ThinkingMode` | Import |
| `./session.js` | `AdvisoryProofAnalysis, AdvisoryValidation` | Import (type-only) |
| `../tools/schemas/base.js` | `SessionActionInput` | Import (type-only) |
| `../tools/schemas/analyze.js` | `AnalyzeInput` | Import (type-only) |
| `../tools/schemas/base.js` | `SessionActionInput` | Re-export (type-only) |
| `../tools/schemas/analyze.js` | `AnalyzeInput` | Re-export (type-only) |

**Exports:**
- Interfaces:

  ```text
  MCPTextContent, MCPResponse, AddThoughtInput, SummarizeInput, ExportInput, ExportAllInput,
  SwitchModeInput, GetSessionInput, RecommendModeInput, DeleteSessionInput, ModeStatus,
  AddThoughtResponse, AnalyzeResponse
  ```

- Functions: `isAddThoughtInput`, `isSessionActionInput`, `isAnalyzeInput`
- Re-exports: `SessionActionInput`, `AnalyzeInput`

---

### `src/types/index.ts` - Type definitions index (v8.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./core.js` | `*` | Re-export |
| `./session.js` | `*` | Re-export |
| `../modes/handlers/ModeHandler.js` | `ModeHandler, ValidationResult, HandlerValidationError, ValidationWarning, ModeStatus, validationSuccess, validationFailure, createValidationError, createValidationWarning` | Re-export |
| `./modes/recommendations.js` | `*` | Re-export |
| `./modes/engineering.js` | `Requirement, RequirementPriority, RequirementSource, RequirementStatus, RequirementsTraceability, TradeAlternative, TradeCriterion, TradeScore, TradeStudy, FailureMode, FailureModeAnalysis, SeverityRating, OccurrenceRating, DetectionRating, DesignDecision, DecisionStatus, DecisionAlternative, DesignDecisionLog, EngineeringAnalysisType, isEngineeringThought` | Re-export |
| `./modes/computability.js` | `ComputabilityThoughtType, TuringTransition, TuringMachine, ComputationStep, ComputationTrace, DecisionProblem, Reduction, DiagonalizationArgument, DecidabilityProof, ComplexityAnalysis, OracleAnalysis, ClassicUndecidableProblem, isComputabilityThought, createSimpleMachine, reductionPreservesDecidability, isPolynomialReduction` | Re-export |
| `./modes/gametheory.js` | `MinimaxAnalysis, CooperativeGame, CoalitionValue, CoreAllocation, CoalitionAnalysis, ShapleyValueDetails, createCharacteristicFunction, checkSuperadditivity, calculateShapleyValue` | Re-export |
| `./modes/cryptanalytic.js` | `CryptanalyticThoughtType, DecibanEvidence, EvidenceChain, KeySpaceAnalysis, FrequencyAnalysis, BanburismusAnalysis, CribAnalysis, CipherType, CryptographicHypothesis, IsomorphismPattern, isCryptanalyticThought, toDecibans, fromDecibans, decibansToOdds, decibansToProbability, accumulateEvidence, calculateIndexOfCoincidence, LANGUAGE_IC, ENGLISH_FREQUENCIES` | Re-export |
| `./modes/synthesis.js` | `SynthesisThoughtType, SourceType, SourceQuality, Source, Concept, Theme, Finding, Pattern, ConceptRelation, LiteratureGap, Contradiction, ConceptualFramework, SynthesisConclusion, ReviewMetadata, isSynthesisThought` | Re-export |
| `./modes/argumentation.js` | `ArgumentationThoughtType, Claim, Grounds, Warrant, Backing, Qualifier, Rebuttal, RebuttalResponse, ToulminArgument, ArgumentChain, DialecticPosition, DialecticAnalysis, RhetoricalAppeal, RhetoricalStrategy, AudienceConsideration, LogicalFallacy, isArgumentationThought` | Re-export |
| `./modes/critique.js` | `CritiqueThoughtType, WorkType, CritiquedWork, DesignAssessment, SampleAssessment, AnalysisAssessment, MethodologyEvaluation, ValidityAssessment, LogicalStructure, ArgumentCritique, EvidenceQuality, EvidenceUseCritique, NoveltyAssessment, ImpactAssessment, ContributionEvaluation, CritiquePoint, ImprovementSuggestion, CritiqueVerdict, isCritiqueThought` | Re-export |
| `./modes/analysis.js` | `AnalysisThoughtType, AnalysisMethodology, DataSource, DataSegment, CodeType, Code, CodeCooccurrence, Codebook, ThemeLevel, QualitativeTheme, ThematicMap, MemoType, AnalyticalMemo, GTCategory, TheoreticalSampling, DiscoursePattern, QualitativeRigor, isAnalysisThought` | Re-export |
| `./modes/recursive.js` | `RecursiveStrategy, Subproblem, BaseCase, RecurrenceRelation, RecursiveCall, MemoizationState, isRecursiveThought` | Re-export |
| `./modes/modal.js` | `ModalLogicSystem, ModalDomain, PossibleWorld, AccessibilityRelation, ModalProposition, ModalOperator, KripkeFrame, KripkeProperty, isModalThought` | Re-export |
| `./modes/stochastic.js` | `StochasticProcessType, StochasticState, StateTransition, MarkovChain, RandomVariable, DistributionType, SimulationResult, SimulationStatistics, isStochasticThought` | Re-export |
| `./modes/constraint.js` | `CSPVariable, CSPConstraint, ConstraintType, Arc, PropagationMethod, SearchStrategy, ConsistencyLevel, Assignment, isConstraintThought` | Re-export |
| `./modes/custom.js` | `CustomField, CustomFieldType, CustomStage, CustomValidationRule, isCustomThought` | Re-export |
| `./handlers.js` | `MCPTextContent, MCPResponse, AddThoughtInput, SummarizeInput, ExportInput, ExportAllInput, SwitchModeInput, GetSessionInput, RecommendModeInput, DeleteSessionInput, ModeStatus, AddThoughtResponse, AnalyzeResponse, isAddThoughtInput, isSessionActionInput, isAnalyzeInput` | Re-export |

**Exports:**
- Re-exports:

  ```text
  * from ./core.js, * from ./session.js, ModeHandler, ValidationResult, HandlerValidationError,
  ValidationWarning, ModeStatus, validationSuccess, validationFailure, createValidationError,
  createValidationWarning, * from ./modes/recommendations.js, Requirement, RequirementPriority,
  RequirementSource, RequirementStatus, RequirementsTraceability, TradeAlternative, TradeCriterion,
  TradeScore, TradeStudy, FailureMode, FailureModeAnalysis, SeverityRating, OccurrenceRating,
  DetectionRating, DesignDecision, DecisionStatus, DecisionAlternative, DesignDecisionLog,
  EngineeringAnalysisType, isEngineeringThought, ComputabilityThoughtType, TuringTransition,
  TuringMachine, ComputationStep, ComputationTrace, DecisionProblem, Reduction,
  DiagonalizationArgument, DecidabilityProof, ComplexityAnalysis, OracleAnalysis,
  ClassicUndecidableProblem, isComputabilityThought, createSimpleMachine,
  reductionPreservesDecidability, isPolynomialReduction, MinimaxAnalysis, CooperativeGame,
  CoalitionValue, CoreAllocation, CoalitionAnalysis, ShapleyValueDetails,
  createCharacteristicFunction, checkSuperadditivity, calculateShapleyValue, CryptanalyticThoughtType,
  DecibanEvidence, EvidenceChain, KeySpaceAnalysis, FrequencyAnalysis, BanburismusAnalysis,
  CribAnalysis, CipherType, CryptographicHypothesis, IsomorphismPattern, isCryptanalyticThought,
  toDecibans, fromDecibans, decibansToOdds, decibansToProbability, accumulateEvidence,
  calculateIndexOfCoincidence, LANGUAGE_IC, ENGLISH_FREQUENCIES, SynthesisThoughtType, SourceType,
  SourceQuality, Source, Concept, Theme, Finding, Pattern, ConceptRelation, LiteratureGap,
  Contradiction, ConceptualFramework, SynthesisConclusion, ReviewMetadata, isSynthesisThought,
  ArgumentationThoughtType, Claim, Grounds, Warrant, Backing, Qualifier, Rebuttal, RebuttalResponse,
  ToulminArgument, ArgumentChain, DialecticPosition, DialecticAnalysis, RhetoricalAppeal,
  RhetoricalStrategy, AudienceConsideration, LogicalFallacy, isArgumentationThought,
  CritiqueThoughtType, WorkType, CritiquedWork, DesignAssessment, SampleAssessment,
  AnalysisAssessment, MethodologyEvaluation, ValidityAssessment, LogicalStructure, ArgumentCritique,
  EvidenceQuality, EvidenceUseCritique, NoveltyAssessment, ImpactAssessment, ContributionEvaluation,
  CritiquePoint, ImprovementSuggestion, CritiqueVerdict, isCritiqueThought, AnalysisThoughtType,
  AnalysisMethodology, DataSource, DataSegment, CodeType, Code, CodeCooccurrence, Codebook,
  ThemeLevel, QualitativeTheme, ThematicMap, MemoType, AnalyticalMemo, GTCategory,
  TheoreticalSampling, DiscoursePattern, QualitativeRigor, isAnalysisThought, RecursiveStrategy,
  Subproblem, BaseCase, RecurrenceRelation, RecursiveCall, MemoizationState, isRecursiveThought,
  ModalLogicSystem, ModalDomain, PossibleWorld, AccessibilityRelation, ModalProposition,
  ModalOperator, KripkeFrame, KripkeProperty, isModalThought, StochasticProcessType, StochasticState,
  StateTransition, MarkovChain, RandomVariable, DistributionType, SimulationResult,
  SimulationStatistics, isStochasticThought, CSPVariable, CSPConstraint, ConstraintType, Arc,
  PropagationMethod, SearchStrategy, ConsistencyLevel, Assignment, isConstraintThought, CustomField,
  CustomFieldType, CustomStage, CustomValidationRule, isCustomThought, MCPTextContent, MCPResponse,
  AddThoughtInput, SummarizeInput, ExportInput, ExportAllInput, SwitchModeInput, GetSessionInput,
  RecommendModeInput, DeleteSessionInput, HandlerModeStatus, AddThoughtResponse, AnalyzeResponse,
  isAddThoughtInput, isSessionActionInput, isAnalyzeInput
  ```


---

### `src/types/modes/algorithmic.ts` - Algorithmic Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isAlgorithmicThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  TimeComplexity, SpaceComplexity, LoopInvariant, CorrectnessProof, Recurrence, AlgorithmSpec,
  DPFormulation, GreedyProof, GraphAlgorithmContext, DataStructureSpec, AmortizedAnalysis,
  AlgorithmComparison, AlgorithmicThought
  ```

- Types: `AlgorithmicThoughtType`, `DesignPattern`, `ComplexityClass`, `AlgorithmDescription`, `CLRSCategory`, `CLRSAlgorithm`
- Functions: `suggestDesignPattern`, `applyMasterTheorem`
- Constants: `COMMON_RECURRENCES`
- Re-exports: `isAlgorithmicThought`

---

### `src/types/modes/analogical.ts` - Analogical Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isAnalogicalThought` | Re-export |

**Exports:**
- Interfaces: `Entity`, `Relation`, `Property`, `Domain`, `Mapping`, `Insight`, `Inference`, `AnalogicalThought`
- Re-exports: `isAnalogicalThought`

---

### `src/types/modes/analysis.ts` - Analysis Mode - Type Definitions (Phase 13 v7.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isAnalysisThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  DataSource, DataSegment, Code, CodeCooccurrence, Codebook, QualitativeTheme, ThematicMap,
  AnalyticalMemo, GTCategory, TheoreticalSampling, DiscoursePattern, QualitativeRigor, AnalysisThought
  ```

- Types: `AnalysisThoughtType`, `AnalysisMethodology`, `CodeType`, `ThemeLevel`, `MemoType`
- Re-exports: `isAnalysisThought`

---

### `src/types/modes/argumentation.ts` - Argumentation Mode - Type Definitions (Phase 13 v7.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isArgumentationThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  Claim, Grounds, Warrant, Backing, Qualifier, Rebuttal, RebuttalResponse, ToulminArgument,
  ArgumentChain, DialecticPosition, DialecticAnalysis, RhetoricalStrategy, AudienceConsideration,
  LogicalFallacy, ArgumentationThought
  ```

- Types: `ArgumentationThoughtType`, `RhetoricalAppeal`
- Re-exports: `isArgumentationThought`

---

### `src/types/modes/bayesian.ts` - Bayesian Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isBayesianThought` | Re-export |

**Exports:**
- Interfaces: `BayesianHypothesis`, `PriorProbability`, `Likelihood`, `BayesianEvidence`, `PosteriorProbability`, `SensitivityAnalysis`, `BayesianThought`
- Re-exports: `isBayesianThought`

---

### `src/types/modes/causal.ts` - Causal Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isCausalThought` | Re-export |

**Exports:**
- Interfaces: `CausalNode`, `CausalEdge`, `CausalGraph`, `Intervention`, `CausalMechanism`, `Confounder`, `CounterfactualScenario`, `CausalThought`
- Re-exports: `isCausalThought`

---

### `src/types/modes/computability.ts` - Computability Theory Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isComputabilityThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  TuringTransition, TuringMachine, ComputationStep, ComputationTrace, DecisionProblem, Reduction,
  DiagonalizationArgument, DecidabilityProof, ComplexityAnalysis, OracleAnalysis, ComputabilityThought
  ```

- Types: `ComputabilityThoughtType`, `ClassicUndecidableProblem`
- Functions: `createSimpleMachine`, `reductionPreservesDecidability`, `isPolynomialReduction`
- Re-exports: `isComputabilityThought`

---

### `src/types/modes/constraint.ts` - Constraint Satisfaction Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isConstraintThought` | Re-export |

**Exports:**
- Interfaces: `ConstraintThought`, `CSPVariable`, `CSPConstraint`, `Arc`, `AssignmentHistoryEntry`, `Assignment`
- Types: `ConstraintType`, `PropagationMethod`, `SearchStrategy`, `ConsistencyLevel`
- Re-exports: `isConstraintThought`

---

### `src/types/modes/counterfactual.ts` - Counterfactual Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isCounterfactualThought` | Re-export |

**Exports:**
- Interfaces: `Condition`, `Outcome`, `Scenario`, `ScenarioDifference`, `CounterfactualComparison`, `InterventionPoint`, `CausalChain`, `CounterfactualThought`
- Re-exports: `isCounterfactualThought`

---

### `src/types/modes/critique.ts` - Critique Mode - Type Definitions (Phase 13 v7.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isCritiqueThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  CritiquedWork, DesignAssessment, SampleAssessment, AnalysisAssessment, MethodologyEvaluation,
  ValidityAssessment, LogicalStructure, ArgumentCritique, EvidenceQuality, EvidenceUseCritique,
  NoveltyAssessment, ImpactAssessment, ContributionEvaluation, CritiquePoint, ImprovementSuggestion,
  CritiqueVerdict, CritiqueThought
  ```

- Types: `CritiqueThoughtType`, `WorkType`
- Re-exports: `isCritiqueThought`

---

### `src/types/modes/cryptanalytic.ts` - Cryptanalytic Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isCryptanalyticThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  DecibanEvidence, EvidenceChain, KeySpaceAnalysis, FrequencyAnalysis, BanburismusAnalysis,
  CribAnalysis, CryptographicHypothesis, IsomorphismPattern, CryptanalyticThought
  ```

- Types: `CryptanalyticThoughtType`, `CipherType`
- Functions: `toDecibans`, `fromDecibans`, `decibansToOdds`, `decibansToProbability`, `accumulateEvidence`, `calculateIndexOfCoincidence`
- Constants: `LANGUAGE_IC`, `ENGLISH_FREQUENCIES`
- Re-exports: `isCryptanalyticThought`

---

### `src/types/modes/custom.ts` - Custom Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isCustomThought` | Re-export |

**Exports:**
- Interfaces: `CustomThought`, `CustomField`, `CustomStage`, `CustomValidationRule`
- Types: `CustomFieldType`
- Re-exports: `isCustomThought`

---

### `src/types/modes/engineering.ts` - Engineering Thought Type (v7.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `ThinkingMode, BaseThought` | Import |
| `../core.js` | `isEngineeringThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  Requirement, RequirementsTraceability, TradeAlternative, TradeCriterion, TradeScore, TradeStudy,
  FailureMode, FailureModeAnalysis, DecisionAlternative, DesignDecision, DesignDecisionLog,
  EngineeringThought
  ```

- Types: `RequirementPriority`, `RequirementSource`, `RequirementStatus`, `SeverityRating`, `OccurrenceRating`, `DetectionRating`, `DecisionStatus`, `EngineeringAnalysisType`
- Re-exports: `isEngineeringThought`

---

### `src/types/modes/evidential.ts` - Evidential Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isEvidentialThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  EvidentialThought, Hypothesis, Evidence, BeliefFunction, MassAssignment, PlausibilityFunction,
  PlausibilityAssignment, Decision, Alternative
  ```

- Re-exports: `isEvidentialThought`

---

### `src/types/modes/firstprinciples.ts` - First-Principles Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isFirstPrinciplesThought` | Re-export |

**Exports:**
- Interfaces: `FirstPrinciplesThought`, `FoundationalPrinciple`, `DerivationStep`, `Conclusion`
- Types: `PrincipleType`
- Re-exports: `isFirstPrinciplesThought`

---

### `src/types/modes/formallogic.ts` - Formal Logic Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isFormalLogicThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  FormalLogicThought, Proposition, LogicalFormula, Inference, LogicalProof, ProofStep, TruthTable,
  TruthTableRow, SatisfiabilityResult, ValidityResult, LogicalArgument, Contradiction,
  LogicalEquivalence, NormalForm
  ```

- Types: `LogicalOperator`, `InferenceRule`, `ProofTechnique`
- Re-exports: `isFormalLogicThought`

---

### `src/types/modes/gametheory.ts` - Game-Theoretic Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isGameTheoryThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  GameTheoryThought, Game, Player, Strategy, PayoffMatrix, PayoffEntry, NashEquilibrium,
  DominantStrategy, GameTree, GameNode, InformationSet, BackwardInduction, MinimaxAnalysis,
  CooperativeGame, CoalitionValue, CoreAllocation, CoalitionAnalysis, ShapleyValueDetails
  ```

- Functions: `createCharacteristicFunction`, `checkSuperadditivity`, `calculateShapleyValue`
- Re-exports: `isGameTheoryThought`

---

### `src/types/modes/historical.ts` - Historical Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isHistoricalThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  DateRange, SourceBias, HistoricalEvent, HistoricalSource, PeriodTransition, HistoricalPeriod,
  CausalLink, CausalChain, ActorRelationship, HistoricalActor, HistoricalPattern,
  HistoricalInterpretation, HistoricalMethodology, HistoricalThought
  ```

- Types: `HistoricalThoughtType`
- Re-exports: `isHistoricalThought`

---

### `src/types/modes/hybrid.ts` - Hybrid Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode, ShannonStage, ExtendedThoughtType` | Import |
| `./mathematics.js` | `MathematicalModel` | Import (type-only) |
| `./physics.js` | `PhysicalInterpretation, TensorProperties` | Import (type-only) |
| `../core.js` | `isHybridThought` | Re-export |

**Exports:**
- Interfaces: `HybridThought`
- Re-exports: `isHybridThought`

---

### `src/types/modes/mathematics.ts` - Mathematics Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isMathematicsThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  AtomicStatement, DependencyEdge, DependencyGraph, ProofGap, ImplicitAssumption, AssumptionChain,
  ProofDecomposition, Inconsistency, CircularPath, ConsistencyReport, GapAnalysis, AssumptionAnalysis,
  MathematicalModel, ProofStrategy, Theorem, Reference, LogicalForm, MathematicsThought
  ```

- Types: `MathematicsThoughtType`, `InferenceRule`, `InconsistencyType`
- Re-exports: `isMathematicsThought`

---

### `src/types/modes/metareasoning.ts` - Meta-Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isMetaReasoningThought` | Re-export |

**Exports:**
- Interfaces: `CurrentStrategy`, `StrategyEvaluation`, `AlternativeStrategy`, `StrategyRecommendation`, `ResourceAllocation`, `QualityMetrics`, `SessionContext`, `MetaReasoningThought`
- Types: `MetaAction`
- Re-exports: `isMetaReasoningThought`

---

### `src/types/modes/modal.ts` - Modal Logic Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isModalThought` | Re-export |

**Exports:**
- Interfaces: `ModalThought`, `ModalInference`, `PossibleWorld`, `AccessibilityRelation`, `ModalProposition`, `KripkeFrame`
- Types: `ModalLogicSystem`, `ModalLogicType`, `ModalDomain`, `ModalOperator`, `KripkeProperty`
- Re-exports: `isModalThought`

---

### `src/types/modes/optimization.ts` - Constraint Optimization Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isOptimizationThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  OptimizationThought, OptimizationProblem, DecisionVariable, Constraint, Objective, Solution,
  ParetoSolution, FeasibleRegion, SensitivityAnalysis, ParameterSensitivity, ConstraintRelaxation,
  TradeoffAnalysis
  ```

- Types: `Domain`, `ConstraintType`
- Re-exports: `isOptimizationThought`

---

### `src/types/modes/physics.ts` - Physics Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isPhysicsThought` | Re-export |

**Exports:**
- Interfaces: `TensorProperties`, `PhysicalInterpretation`, `FieldTheoryContext`, `PhysicsThought`
- Types: `PhysicsThoughtType`
- Re-exports: `isPhysicsThought`

---

### `src/types/modes/recommendations.ts` - Mode Recommendation System (v2.4)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `ThinkingMode` | Import |

**Exports:**
- Classes: `ModeRecommender`
- Interfaces: `ProblemCharacteristics`, `ModeRecommendation`, `CombinationRecommendation`

---

### `src/types/modes/recursive.ts` - Recursive Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isRecursiveThought` | Re-export |

**Exports:**
- Interfaces: `RecursiveThought`, `Subproblem`, `BaseCase`, `RecurrenceRelation`, `RecursiveCall`, `MemoizationState`
- Types: `RecursiveStrategy`
- Re-exports: `isRecursiveThought`

---

### `src/types/modes/scientificmethod.ts` - Scientific Method Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isScientificMethodThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  ScientificMethodThought, ResearchQuestion, Hypothesis, ExperimentDesign, Variable, DataCollection,
  Observation, Measurement, StatisticalAnalysis, StatisticalTest, ScientificConclusion
  ```

- Re-exports: `isScientificMethodThought`

---

### `src/types/modes/sequential.ts` - Sequential Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isSequentialThought` | Re-export |

**Exports:**
- Interfaces: `SequentialThought`
- Re-exports: `isSequentialThought`

---

### `src/types/modes/shannon.ts` - Shannon Methodology Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode, ShannonStage` | Import |
| `../core.js` | `isShannonThought` | Re-export |

**Exports:**
- Interfaces: `ShannonThought`
- Re-exports: `isShannonThought`

---

### `src/types/modes/stochastic.ts` - Stochastic Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isStochasticThought` | Re-export |

**Exports:**
- Interfaces: `StochasticThought`, `StochasticState`, `StateTransition`, `MarkovChain`, `RandomVariable`, `SimulationResult`, `SimulationStatistics`
- Types: `StochasticProcessType`, `DistributionType`
- Re-exports: `isStochasticThought`

---

### `src/types/modes/synthesis.ts` - Synthesis Mode - Type Definitions (Phase 13 v7.4.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isSynthesisThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  SourceQuality, Source, Concept, Theme, Finding, Pattern, ConceptRelation, LiteratureGap,
  Contradiction, ConceptualFramework, SynthesisConclusion, ReviewMetadata, SynthesisThought
  ```

- Types: `SynthesisThoughtType`, `SourceType`
- Re-exports: `isSynthesisThought`

---

### `src/types/modes/systemsthinking.ts` - Systems Thinking Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isSystemsThinkingThought` | Re-export |

**Exports:**
- Interfaces:

  ```text
  SystemsThinkingThought, SystemDefinition, SystemComponent, FeedbackLoop, CausalLink, LeveragePoint,
  EmergentBehavior, StockFlow, SystemDelay
  ```

- Types: `ComponentType`, `FeedbackType`
- Re-exports: `isSystemsThinkingThought`

---

### `src/types/modes/temporal.ts` - Temporal Reasoning Mode - Type Definitions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../core.js` | `BaseThought, ThinkingMode` | Import |
| `../core.js` | `isTemporalThought` | Re-export |

**Exports:**
- Interfaces: `TemporalThought`, `Timeline`, `TemporalEvent`, `TimeInterval`, `TemporalConstraint`, `TemporalRelation`
- Re-exports: `isTemporalThought`

---

### `src/types/session.ts` - Session types for managing thinking sessions

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./core.js` | `Thought, ThinkingMode` | Import |
| `./modes/mathematics.js` | `AtomicStatement, CircularPath, ImplicitAssumption, Inconsistency, ProofGap` | Import (type-only) |
| `../proof/branch-types.js` | `HierarchicalProofType, ProofStrategyType, VerificationCoverage, VerificationError, VerificationWarning` | Import (type-only) |

**Exports:**
- Interfaces:

  ```text
  ThinkingSession, SessionConfig, ModeConfig, SessionMetrics, SessionMetadata, Attachment,
  ValidationResult, AdvisoryValidationResult, AdvisoryValidationUnavailable, ProofAnalysisTruncation,
  ProofAnalysisTotals, ProofAnalysisResult, AssumptionDependencyEntry, ExplicitAssumptionSummary,
  ProofAssumptionAnalysis, ProofVerificationAnalysis, ProofBranchSummary, ProofBranchAnalysis,
  SubProofSummary, ProofStructureAnalysis, ProofStrategySuggestion, ProofStrategyAnalysis,
  ProofFallacyHit, ProofFallacyAnalysis, ProofExtendedAnalysis, ProofAnalysisUnavailable,
  ValidationIssue
  ```

- Types: `ExportFormat`, `AdvisoryValidation`, `ProofAnalysisSource`, `AdvisoryProofAnalysis`

---

<a id="utils-dependencies"></a>

## Utils Dependencies

### `src/utils/errors.ts` - Custom error classes for DeepThinking MCP

**Exports:**
- Classes:

  ```text
  DeepThinkingError, SessionError, SessionNotFoundError, SessionAlreadyExistsError, ValidationError,
  InputValidationError, ConfigurationError, InvalidModeError, ThoughtProcessingError, ExportError,
  ResourceLimitError, ErrorFactory, RateLimitError, SecurityError, PathTraversalError, StorageError,
  BackupError
  ```


---

### `src/utils/file-lock.ts` - Cross-Process File Locking Utility

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `fs` | `promises` |
| `path` | `*` |
| `os` | `*` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./logger.js` | `createLogger, LogLevel` | Import |

**Exports:**
- Interfaces: `LockOptions`
- Functions: `acquireLock`, `withLock`, `withSharedLock`, `isLocked`, `forceUnlock`

---

### `src/utils/logger-types.ts` - Logger Types (v6.1.0)

**Exports:**
- Interfaces: `LogEntry`, `LoggerConfig`
- Enums: `LogLevel`

---

### `src/utils/logger.ts` - Logging utility for DeepThinking MCP

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../interfaces/ILogger.js` | `ILogger` | Import (type-only) |
| `./logger-types.js` | `LogLevel, LogEntry, LoggerConfig` | Import |
| `./logger-types.js` | `LogLevel, LogEntry, LoggerConfig` | Re-export |

**Exports:**
- Classes: `Logger`
- Functions: `createLogger`
- Constants: `logger`
- Re-exports: `LogLevel`, `LogEntry`, `LoggerConfig`

---

### `src/utils/sanitization.ts` - Input sanitization utilities for DeepThinking MCP

**Exports:**
- Functions:

  ```text
  sanitizeString, sanitizeOptionalString, validateSessionId, sanitizeNumber, sanitizeStringArray,
  sanitizeThoughtContent, sanitizeTitle, sanitizeDomain, sanitizeAuthor, escapeHtml, escapeLatex
  ```

- Constants: `MAX_LENGTHS`

---

### `src/utils/type-guards.ts` - Type guards for runtime type checking

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `ExtendedThoughtType` | Import |

**Exports:**
- Functions: `isExtendedThoughtType`, `toExtendedThoughtType`, `isNumber`, `isNonEmptyString`, `isArray`, `isPlainObject`, `safeCast`

---

<a id="validation-dependencies"></a>

## Validation Dependencies

### `src/validation/advisory.ts` - Advisory validation wrapper

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `Thought` | Import (type-only) |
| `../types/session.js` | `AdvisoryValidation, ValidationIssue, ValidationResult` | Import (type-only) |
| `./constants.js` | `ValidationContext` | Import (type-only) |
| `./validator.js` | `ThoughtValidator` | Import |

**Exports:**
- Interfaces: `AdvisoryValidatorLike`
- Functions: `validateAdvisory`
- Constants: `MAX_ADVISORY_ISSUES`, `MAX_ADVISORY_SUGGESTIONS`

---

### `src/validation/cache.ts` - Validation result caching for performance optimization

**Node.js Built-in Dependencies:**
| Module | Import |
|--------|--------|
| `crypto` | `createHash` |

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../config/index.js` | `getConfig` | Import |
| `../types/session.js` | `ValidationResult` | Import |

**Exports:**
- Classes: `ValidationCache`
- Interfaces: `ValidationCacheEntry`
- Constants: `validationCache`

---

### `src/validation/constants.ts` - Validation Constants and Types (v6.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `Thought` | Import (type-only) |

**Exports:**
- Interfaces: `ValidationContext`
- Types: `IssueSeverity`, `IssueSeverity`, `IssueCategory`, `IssueCategory`
- Functions: `isInRange`, `isValidProbability`, `isValidConfidence`
- Constants: `ValidationThresholds`, `ValidationMessages`

---

### `src/validation/index.ts` - Validation module exports (v7.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./constants.js` | `IssueSeverity, IssueCategory, ValidationThresholds, ValidationMessages, isInRange, isValidProbability, isValidConfidence` | Re-export |
| `./validator.js` | `ThoughtValidator, ValidationContext` | Re-export |
| `./advisory.js` | `validateAdvisory, MAX_ADVISORY_ISSUES, MAX_ADVISORY_SUGGESTIONS, AdvisoryValidatorLike` | Re-export |

**Exports:**
- Re-exports:

  ```text
  IssueSeverity, IssueCategory, ValidationThresholds, ValidationMessages, isInRange,
  isValidProbability, isValidConfidence, ThoughtValidator, ValidationContext, validateAdvisory,
  MAX_ADVISORY_ISSUES, MAX_ADVISORY_SUGGESTIONS, AdvisoryValidatorLike
  ```


---

### `src/validation/validator.ts` - Validation engine for DeepThinking MCP (v4.3.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../types/core.js` | `Thought` | Import |
| `../types/session.js` | `ValidationResult, ValidationIssue` | Import |
| `./cache.js` | `validationCache` | Import |
| `../config/index.js` | `getConfig` | Import |
| `./validators/index.js` | `getSupportedModes, getValidatorForMode` | Import |
| `./constants.js` | `ValidationContext` | Import (type-only) |
| `./constants.js` | `ValidationContext` | Re-export (type-only) |

**Exports:**
- Classes: `ThoughtValidator`
- Re-exports: `ValidationContext`

---

### `src/validation/validators/base.ts` - Mode Validator Interface (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../constants.js` | `ValidationContext` | Import (type-only) |

**Exports:**
- Interfaces: `ModeValidator`

---

### `src/validation/validators/index.ts` - Validator Module Exports (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./base.js` | `ModeValidator, BaseValidator` | Re-export (type-only) |
| `./validation-utils.js` | `validateCommon, validateDependencies, validateUncertainty, validateNumberRange, validateProbability, validateConfidence, validateRequired, validateNonEmptyArray` | Re-export |
| `./modes/sequential.js` | `SequentialValidator` | Re-export |
| `./modes/shannon.js` | `ShannonValidator` | Re-export |
| `./modes/mathematics.js` | `MathematicsValidator` | Re-export |
| `./modes/physics.js` | `PhysicsValidator` | Re-export |
| `./modes/hybrid.js` | `HybridValidator` | Re-export |
| `./modes/inductive.js` | `InductiveValidator` | Re-export |
| `./modes/deductive.js` | `DeductiveValidator` | Re-export |
| `./modes/abductive.js` | `AbductiveValidator` | Re-export |
| `./modes/causal.js` | `CausalValidator` | Re-export |
| `./modes/bayesian.js` | `BayesianValidator` | Re-export |
| `./modes/counterfactual.js` | `CounterfactualValidator` | Re-export |
| `./modes/analogical.js` | `AnalogicalValidator` | Re-export |
| `./modes/temporal.js` | `TemporalValidator` | Re-export |
| `./modes/historical.js` | `HistoricalValidator` | Re-export |
| `./modes/gametheory.js` | `GameTheoryValidator` | Re-export |
| `./modes/evidential.js` | `EvidentialValidator` | Re-export |
| `./modes/meta.js` | `MetaValidator` | Re-export |
| `./modes/modal.js` | `ModalValidator` | Re-export |
| `./modes/constraint.js` | `ConstraintValidator` | Re-export |
| `./modes/optimization.js` | `OptimizationValidator` | Re-export |
| `./modes/stochastic.js` | `StochasticValidator` | Re-export |
| `./modes/recursive.js` | `RecursiveValidator` | Re-export |
| `./modes/metareasoning.js` | `MetaReasoningValidator` | Re-export |
| `./modes/computability.js` | `ComputabilityValidator` | Re-export |
| `./modes/cryptanalytic.js` | `CryptanalyticValidator` | Re-export |
| `./registry.js` | `validatorRegistry, getValidatorForMode, getValidatorForModeSync, hasValidatorForMode, getSupportedModes, preloadValidators` | Re-export |

**Exports:**
- Re-exports:

  ```text
  ModeValidator, BaseValidator, validateCommon, validateDependencies, validateUncertainty,
  validateNumberRange, validateProbability, validateConfidence, validateRequired,
  validateNonEmptyArray, SequentialValidator, ShannonValidator, MathematicsValidator,
  PhysicsValidator, HybridValidator, InductiveValidator, DeductiveValidator, AbductiveValidator,
  CausalValidator, BayesianValidator, CounterfactualValidator, AnalogicalValidator, TemporalValidator,
  HistoricalValidator, GameTheoryValidator, EvidentialValidator, MetaValidator, ModalValidator,
  ConstraintValidator, OptimizationValidator, StochasticValidator, RecursiveValidator,
  MetaReasoningValidator, ComputabilityValidator, CryptanalyticValidator, validatorRegistry,
  getValidatorForMode, getValidatorForModeSync, hasValidatorForMode, getSupportedModes,
  preloadValidators
  ```


---

### `src/validation/validators/modes/abductive.ts` - Abductive Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `AbductiveThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateConfidence, validateProbability, validateNonEmptyArray` | Import |

**Exports:**
- Classes: `AbductiveValidator`

---

### `src/validation/validators/modes/algorithmic.ts` - Algorithmic Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/algorithmic.js` | `AlgorithmicThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `AlgorithmicValidator`

---

### `src/validation/validators/modes/analogical.ts` - Analogical Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `AnalogicalThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateConfidence, validateProbability` | Import |

**Exports:**
- Classes: `AnalogicalValidator`

---

### `src/validation/validators/modes/analysis.ts` - Analysis Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/analysis.js` | `AnalysisThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon, validateProbability` | Import |

**Exports:**
- Classes: `AnalysisValidator`

---

### `src/validation/validators/modes/argumentation.ts` - Argumentation Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/argumentation.js` | `ArgumentationThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon, validateProbability` | Import |

**Exports:**
- Classes: `ArgumentationValidator`

---

### `src/validation/validators/modes/bayesian.ts` - Bayesian Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `BayesianThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateProbability, validateNumberRange` | Import |

**Exports:**
- Classes: `BayesianValidator`

---

### `src/validation/validators/modes/causal.ts` - Causal Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `CausalThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateConfidence, validateNumberRange` | Import |

**Exports:**
- Classes: `CausalValidator`

---

### `src/validation/validators/modes/computability.ts` - Computability Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/computability.js` | `ComputabilityThought, TuringMachine, Reduction, DecidabilityProof, DiagonalizationArgument` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `ComputabilityValidator`

---

### `src/validation/validators/modes/constraint.ts` - Constraint-Based Reasoning Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `ConstraintValidator`

---

### `src/validation/validators/modes/counterfactual.ts` - Counterfactual Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `CounterfactualThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateProbability` | Import |

**Exports:**
- Classes: `CounterfactualValidator`

---

### `src/validation/validators/modes/critique.ts` - Critique Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/critique.js` | `CritiqueThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon, validateProbability` | Import |

**Exports:**
- Classes: `CritiqueValidator`

---

### `src/validation/validators/modes/cryptanalytic.ts` - Cryptanalytic Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/cryptanalytic.js` | `CryptanalyticThought, EvidenceChain, DecibanEvidence` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `CryptanalyticValidator`

---

### `src/validation/validators/modes/deductive.ts` - Deductive Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `DeductiveThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `DeductiveValidator`

---

### `src/validation/validators/modes/engineering.ts` - Engineering Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/engineering.js` | `EngineeringThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `EngineeringValidator`

---

### `src/validation/validators/modes/evidential.ts` - Evidential Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `EvidentialThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `EvidentialValidator`

---

### `src/validation/validators/modes/firstprinciples.ts` - First-Principles Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `FirstPrinciplesThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateRequired, validateNonEmptyArray, validateConfidence, validateNumberRange, validateProbability` | Import |

**Exports:**
- Classes: `FirstPrinciplesValidator`

---

### `src/validation/validators/modes/formallogic.ts` - Formal Logic Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `FormalLogicThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `FormalLogicValidator`

---

### `src/validation/validators/modes/gametheory.ts` - Game Theory Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `GameTheoryThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateProbability, validateNonEmptyArray` | Import |

**Exports:**
- Classes: `GameTheoryValidator`

---

### `src/validation/validators/modes/historical.ts` - Historical Mode Validator (v9.1.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/modes/historical.js` | `HistoricalThought` | Import (type-only) |
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateConfidence` | Import |

**Exports:**
- Classes: `HistoricalValidator`

---

### `src/validation/validators/modes/hybrid.ts` - Hybrid Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `HybridThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `HybridValidator`

---

### `src/validation/validators/modes/inductive.ts` - Inductive Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `InductiveThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `InductiveValidator`

---

### `src/validation/validators/modes/mathematics.ts` - Mathematics Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `MathematicsThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `MathematicsValidator`

---

### `src/validation/validators/modes/meta.ts` - Meta-Reasoning Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `MetaValidator`

---

### `src/validation/validators/modes/metareasoning.ts` - Meta-Reasoning Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `MetaReasoningThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `MetaReasoningValidator`

---

### `src/validation/validators/modes/modal.ts` - Modal Logic Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `ModalValidator`

---

### `src/validation/validators/modes/optimization.ts` - Optimization Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `OptimizationThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `OptimizationValidator`

---

### `src/validation/validators/modes/physics.ts` - Physics Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `PhysicsThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `PhysicsValidator`

---

### `src/validation/validators/modes/recursive.ts` - Recursive Reasoning Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `RecursiveValidator`

---

### `src/validation/validators/modes/scientificmethod.ts` - Scientific Method Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ScientificMethodThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `ScientificMethodValidator`

---

### `src/validation/validators/modes/sequential.ts` - Sequential Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `SequentialThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon` | Import |

**Exports:**
- Classes: `SequentialValidator`

---

### `src/validation/validators/modes/shannon.ts` - Shannon Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ShannonThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateUncertainty, validateDependencies` | Import |

**Exports:**
- Classes: `ShannonValidator`

---

### `src/validation/validators/modes/stochastic.ts` - Stochastic Reasoning Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon, validateUncertainty` | Import |

**Exports:**
- Classes: `StochasticValidator`

---

### `src/validation/validators/modes/synthesis.ts` - Synthesis Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `ValidationIssue` | Import (type-only) |
| `../../../types/modes/synthesis.js` | `SynthesisThought` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../validation-utils.js` | `validateCommon, validateProbability` | Import |

**Exports:**
- Classes: `SynthesisValidator`

---

### `src/validation/validators/modes/systemsthinking.ts` - Systems Thinking Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `SystemsThinkingThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateRequired, validateProbability, validateNumberRange` | Import |

**Exports:**
- Classes: `SystemsThinkingValidator`

---

### `src/validation/validators/modes/temporal.ts` - Temporal Mode Validator (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../../types/index.js` | `TemporalThought, ValidationIssue` | Import (type-only) |
| `../../validator.js` | `ValidationContext` | Import (type-only) |
| `../base.js` | `ModeValidator` | Import (type-only) |
| `../../constants.js` | `IssueCategory, IssueSeverity` | Import |
| `../validation-utils.js` | `validateCommon, validateConfidence, validateNumberRange` | Import |

**Exports:**
- Classes: `TemporalValidator`

---

### `src/validation/validators/registry.ts` - Validator Registry and Factory (v4.3.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `./base.js` | `ModeValidator` | Import (type-only) |
| `../../utils/logger.js` | `logger` | Import |
| `./modes/sequential.js` | `*` | Import |
| `./modes/shannon.js` | `*` | Import |
| `./modes/mathematics.js` | `*` | Import |
| `./modes/physics.js` | `*` | Import |
| `./modes/hybrid.js` | `*` | Import |
| `./modes/engineering.js` | `*` | Import |
| `./modes/computability.js` | `*` | Import |
| `./modes/cryptanalytic.js` | `*` | Import |
| `./modes/inductive.js` | `*` | Import |
| `./modes/deductive.js` | `*` | Import |
| `./modes/abductive.js` | `*` | Import |
| `./modes/causal.js` | `*` | Import |
| `./modes/bayesian.js` | `*` | Import |
| `./modes/counterfactual.js` | `*` | Import |
| `./modes/analogical.js` | `*` | Import |
| `./modes/temporal.js` | `*` | Import |
| `./modes/gametheory.js` | `*` | Import |
| `./modes/evidential.js` | `*` | Import |
| `./modes/firstprinciples.js` | `*` | Import |
| `./modes/systemsthinking.js` | `*` | Import |
| `./modes/scientificmethod.js` | `*` | Import |
| `./modes/optimization.js` | `*` | Import |
| `./modes/formallogic.js` | `*` | Import |
| `./modes/metareasoning.js` | `*` | Import |
| `./modes/algorithmic.js` | `*` | Import |
| `./modes/synthesis.js` | `*` | Import |
| `./modes/argumentation.js` | `*` | Import |
| `./modes/critique.js` | `*` | Import |
| `./modes/analysis.js` | `*` | Import |
| `./modes/historical.js` | `*` | Import |
| `./modes/constraint.js` | `*` | Import |
| `./modes/modal.js` | `*` | Import |
| `./modes/recursive.js` | `*` | Import |
| `./modes/stochastic.js` | `*` | Import |

**Exports:**
- Functions: `getValidatorForMode`, `getValidatorForModeSync`, `hasValidatorForMode`, `getSupportedModes`, `preloadValidators`
- Constants: `validatorRegistry`

---

### `src/validation/validators/validation-utils.ts` - Validation Utility Functions (v9.0.0)

**Internal Dependencies:**
| File | Imports | Type |
|------|---------|------|
| `../../types/index.js` | `Thought, ValidationIssue` | Import (type-only) |
| `../constants.js` | `IssueSeverity, IssueCategory, ValidationThresholds, ValidationMessages, isInRange, ValidationContext` | Import |

**Exports:**
- Functions: `validateCommon`, `validateDependencies`, `validateUncertainty`, `validateNumberRange`, `validateProbability`, `validateConfidence`, `validateRequired`, `validateNonEmptyArray`

---

<a id="templates-mode-scaffolding-dependencies"></a>

## Templates/mode scaffolding Dependencies

### `templates/mode-scaffolding/example-mode.handler.ts` - ExampleModeHandler - ModeHandler Template (v8+ Architecture)

**Exports:**
- Classes: `ExampleModeHandler`

---

### `templates/mode-scaffolding/example-mode.json-schema.ts` - ExampleMode JSON Schema Template (for MCP Tool Definition)

---

### `templates/mode-scaffolding/example-mode.schema.ts` - ExampleMode Zod Schema Template

**External Dependencies:**
| Package | Import |
|---------|--------|
| `zod` | `z` |

**Exports:**
- Types: `ExampleModeInput`
- Constants: `ExampleModeSchema`

---

### `templates/mode-scaffolding/example-mode.type.ts` - ExampleMode Reasoning - Type Definitions Template

**Exports:**
- Interfaces: `ExampleModeThought`
- Functions: `isExampleModeThought`

---

### `templates/mode-scaffolding/example-mode.validator.ts` - ExampleMode Validator Template

**Exports:**
- Classes: `ExampleModeValidator`

---

<a id="dependency-matrix"></a>
## Dependency Matrix

### File Import/Export Matrix

| File | Imports From | Exports To |
|------|--------------|------------|
| `src/types/core` | 33 files | 88 files |
| `src/types/index` | 18 files | 67 files |
| `src/tools/thinking` | 2 files | 42 files |
| `src/modes/handlers/ModeHandler` | 2 files | 41 files |
| `src/validation/validator` | 6 files | 37 files |
| `src/modes/index` | 38 files | 1 file |
| `src/validation/validators/base` | 2 files | 37 files |
| `src/validation/validators/validation-utils` | 2 files | 36 files |
| `src/validation/validators/registry` | 36 files | 1 file |
| `src/export/visual/utils` | 0 files | 29 files |
| `src/validation/validators/index` | 28 files | 1 file |
| `src/export/visual/types` | 0 files | 28 files |
| `src/export/visual/modes/index` | 23 files | 2 files |
| `src/export/visual/utils/ascii` | 1 file | 24 files |
| `src/export/visual/utils/dot` | 1 file | 24 files |
| `src/export/visual/utils/markdown` | 1 file | 24 files |
| `src/export/visual/utils/mermaid` | 1 file | 24 files |
| `src/export/visual/utils/html` | 0 files | 24 files |
| `src/export/visual/utils/json` | 0 files | 24 files |
| `src/export/visual/utils/svg` | 1 file | 23 files |
| `src/export/visual/utils/tikz` | 1 file | 23 files |
| `src/export/visual/utils/graphml` | 0 files | 23 files |
| `src/export/visual/utils/uml` | 0 files | 23 files |
| `src/export/visual/utils/modelica` | 0 files | 22 files |
| `src/export/visual/utils/dispatch` | 1 file | 20 files |
| `src/utils/sanitization` | 0 files | 20 files |
| `src/types/modes/mathematics` | 1 file | 17 files |
| `src/validation/constants` | 1 file | 17 files |
| `src/tools/definitions` | 16 files | 1 file |
| `src/export/visual/modes/abductive` | 15 files | 1 file |
| `src/export/visual/modes/analogical` | 15 files | 1 file |
| `src/export/visual/modes/causal` | 15 files | 1 file |
| `src/export/visual/modes/counterfactual` | 15 files | 1 file |
| `src/export/visual/modes/evidential` | 15 files | 1 file |
| `src/export/visual/modes/first-principles` | 15 files | 1 file |
| `src/export/visual/modes/formal-logic` | 15 files | 1 file |
| `src/export/visual/modes/game-theory` | 15 files | 1 file |
| `src/export/visual/modes/hybrid` | 15 files | 1 file |
| `src/export/visual/modes/mathematics` | 15 files | 1 file |
| `src/export/visual/modes/metareasoning` | 15 files | 1 file |

---

<a id="circular-dependency-analysis"></a>
## Circular Dependency Analysis

**2 cyclic components detected** (strongly connected components of the import graph):

- **Runtime components**: 0 (0 files; require attention)
- **Type-only components**: 2 (75 files; a type-only import closes each cycle)

### Type-Only Cyclic Components

Each component needs a type-only import to close its cycle. Type imports are erased at runtime. Each line shows the shortest cycle through the first member:

- src/proof/branch-types.ts -> src/proof/decomposer.ts -> src/types/modes/mathematics.ts -> src/types/core.ts -> src/types/session.ts -> src/proof/branch-types.ts
  - Members (37): `src/proof/branch-types.ts`, `src/proof/decomposer.ts`, `src/proof/dependency-graph.ts`, `src/types/core.ts`, `src/types/modes/algorithmic.ts`, `src/types/modes/analogical.ts`, `src/types/modes/analysis.ts`, `src/types/modes/argumentation.ts`, `src/types/modes/bayesian.ts`, `src/types/modes/causal.ts`, `src/types/modes/computability.ts`, `src/types/modes/constraint.ts`, `src/types/modes/counterfactual.ts`, `src/types/modes/critique.ts`, `src/types/modes/cryptanalytic.ts`, `src/types/modes/custom.ts`, `src/types/modes/engineering.ts`, `src/types/modes/evidential.ts`, `src/types/modes/firstprinciples.ts`, `src/types/modes/formallogic.ts`, `src/types/modes/gametheory.ts`, `src/types/modes/historical.ts`, `src/types/modes/hybrid.ts`, `src/types/modes/mathematics.ts`, `src/types/modes/metareasoning.ts`, `src/types/modes/modal.ts`, `src/types/modes/optimization.ts`, `src/types/modes/physics.ts`, `src/types/modes/recursive.ts`, `src/types/modes/scientificmethod.ts`, `src/types/modes/sequential.ts`, `src/types/modes/shannon.ts`, `src/types/modes/stochastic.ts`, `src/types/modes/synthesis.ts`, `src/types/modes/systemsthinking.ts`, `src/types/modes/temporal.ts`, `src/types/session.ts`
- src/validation/validator.ts -> src/validation/validators/index.ts -> src/validation/validators/modes/abductive.ts -> src/validation/validator.ts
  - Members (38): `src/validation/validator.ts`, `src/validation/validators/index.ts`, `src/validation/validators/modes/abductive.ts`, `src/validation/validators/modes/algorithmic.ts`, `src/validation/validators/modes/analogical.ts`, `src/validation/validators/modes/analysis.ts`, `src/validation/validators/modes/argumentation.ts`, `src/validation/validators/modes/bayesian.ts`, `src/validation/validators/modes/causal.ts`, `src/validation/validators/modes/computability.ts`, `src/validation/validators/modes/constraint.ts`, `src/validation/validators/modes/counterfactual.ts`, `src/validation/validators/modes/critique.ts`, `src/validation/validators/modes/cryptanalytic.ts`, `src/validation/validators/modes/deductive.ts`, `src/validation/validators/modes/engineering.ts`, `src/validation/validators/modes/evidential.ts`, `src/validation/validators/modes/firstprinciples.ts`, `src/validation/validators/modes/formallogic.ts`, `src/validation/validators/modes/gametheory.ts`, `src/validation/validators/modes/historical.ts`, `src/validation/validators/modes/hybrid.ts`, `src/validation/validators/modes/inductive.ts`, `src/validation/validators/modes/mathematics.ts`, `src/validation/validators/modes/meta.ts`, `src/validation/validators/modes/metareasoning.ts`, `src/validation/validators/modes/modal.ts`, `src/validation/validators/modes/optimization.ts`, `src/validation/validators/modes/physics.ts`, `src/validation/validators/modes/recursive.ts`, `src/validation/validators/modes/scientificmethod.ts`, `src/validation/validators/modes/sequential.ts`, `src/validation/validators/modes/shannon.ts`, `src/validation/validators/modes/stochastic.ts`, `src/validation/validators/modes/synthesis.ts`, `src/validation/validators/modes/systemsthinking.ts`, `src/validation/validators/modes/temporal.ts`, `src/validation/validators/registry.ts`

---

<a id="visual-dependency-graph"></a>
## Visual Dependency Graph

```mermaid
graph TD
    subgraph Cli
        N0[mcp-server-wrapper.mjs]
    end

    subgraph Cache
        N1[index]
        N2[lru]
        N3[types]
    end

    subgraph Config
        N4[index]
    end

    subgraph Export
        N5[file-exporter]
        N6[index]
        N7[profiles]
        N8[graph-render]
        N9[index]
        N10[abductive]
        N11[analogical]
        N12[bayesian]
        N13[causal]
        N14[computability]
        N15[...37 more]
    end

    subgraph Entry
        N16[index]
    end

    subgraph Interfaces
        N17[ILogger]
    end

    subgraph Modes
        N18[analyzer]
        N19[combination-types]
        N20[conflict-resolver]
        N21[index]
        N22[merger]
        N23[presets]
        N24[text-similarity]
        N25[AbductiveHandler]
        N26[AlgorithmicHandler]
        N27[AnalogicalHandler]
        N28[...44 more]
    end

    subgraph Proof
        N29[advisory]
        N30[assumption-tracker]
        N31[branch-analyzer]
        N32[branch-types]
        N33[circular-detector]
        N34[decomposer]
        N35[dependency-graph]
        N36[extended-advisory]
        N37[gap-analyzer]
        N38[hierarchical-proof]
        N39[...6 more]
    end

    subgraph Services
        N40[ExportService]
        N41[RecommendationService]
        N42[ThoughtFactory]
    end

    subgraph Session
        N43[SessionMetricsCalculator]
        N44[manager]
        N45[file-store]
        N46[interface]
    end

    subgraph Taxonomy
        N47[advisory]
        N48[classifier]
        N49[flow-advisory]
        N50[multi-modal-analyzer]
        N51[navigator]
        N52[reasoning-types]
        N53[suggestion-engine]
    end

    subgraph Tools
        N54[definitions]
        N55[json-schemas]
        N56[schema-bounds]
        N57[analyze]
        N58[base]
        N59[index]
        N60[academic-fields]
        N61[academic]
        N62[analytical]
        N63[causal]
        N64[...11 more]
    end

    subgraph Types
        N65[core]
        N66[handlers]
        N67[index]
        N68[algorithmic]
        N69[analogical]
        N70[analysis]
        N71[argumentation]
        N72[bayesian]
        N73[causal]
        N74[computability]
        N75[...27 more]
    end

    subgraph Utils
        N76[errors]
        N77[file-lock]
        N78[logger-types]
        N79[logger]
        N80[sanitization]
        N81[type-guards]
    end

    subgraph Validation
        N82[advisory]
        N83[cache]
        N84[constants]
        N85[index]
        N86[validator]
        N87[base]
        N88[index]
        N89[abductive]
        N90[algorithmic]
        N91[analogical]
        N92[...34 more]
    end

    subgraph Templates/mode-scaffolding
        N93[example-mode.handler]
        N94[example-mode.json-schema]
        N95[example-mode.schema]
        N96[example-mode.type]
        N97[example-mode.validator]
    end

    N1 --> N2
    N1 --> N3
    N2 --> N3
    N5 --> N7
    N6 --> N9
    N6 --> N7
    N6 --> N5
    N10 --> N67
    N11 --> N67
    N12 --> N67
    N13 --> N67
    N14 --> N67
    N14 --> N8
    N16 --> N42
    N16 --> N40
    N16 --> N44
    N16 --> N41
    N16 --> N45
    N16 --> N54
    N16 --> N67
    N16 --> N4
    N16 --> N5
    N16 --> N7
    N16 --> N21
    N17 --> N78
    N18 --> N65
    N18 --> N42
    N18 --> N19
    N18 --> N22
    N18 --> N20
    N18 --> N23
    N19 --> N65
    N20 --> N19
    N20 --> N24
    N21 --> N19
    N21 --> N23
    N21 --> N22
    N21 --> N20
    N21 --> N18
    N22 --> N65
    N22 --> N19
    N22 --> N24
    N23 --> N65
    N23 --> N19
    N25 --> N65
    N26 --> N65
    N26 --> N68
    N27 --> N65
    N27 --> N69
    N29 --> N65
    N29 --> N34
    N29 --> N37
    N29 --> N33
    N29 --> N36
    N31 --> N34
    N31 --> N32
    N32 --> N34
    N34 --> N35
    N36 --> N34
    N36 --> N30
    N36 --> N31
    N36 --> N38
    N38 --> N34
    N38 --> N32
    N40 --> N67
    N40 --> N9
    N40 --> N80
    N40 --> N17
    N40 --> N79
    N41 --> N47
    N42 --> N67
    N42 --> N17
    N42 --> N79
    N43 --> N67
    N43 --> N65
```

---

<a id="summary-statistics"></a>
## Summary Statistics

| Category | Count |
|----------|-------|
| Total Source Files | 602 |
| Subsystems | 16 |
| Total Lines of Code | 224962 |
| Total Exports | 2112 |
| Total Re-exports | 577 |
| Total Classes | 140 |
| Total Interfaces | 547 |
| Total Functions | 494 |
| Total Type Guards | 53 |
| Total Enums | 3 |
| Type-only Imports | 597 |
| Runtime Cyclic Components | 0 |
| Type-only Cyclic Components | 2 |
| Files in Runtime Cycles | 0 |
| Files in Type-only Cycles | 75 |

---

*Version*: 10.2.0
