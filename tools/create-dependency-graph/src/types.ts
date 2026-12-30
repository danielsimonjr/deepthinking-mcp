/**
 * Shared shapes for the dependency-graph generator.
 *
 * Pure type declarations only -- this module is the graph's leaf, so every
 * other module may import it without creating a cycle.
 */

// Types
/** Symbols that a file imports or re-exports from another project file. */
export interface Dependency {
  file: string;
  imports: string[];
  reExport?: boolean;
  typeOnly?: boolean;  // Track type-only imports
}

/** Symbols that a file imports from an external package. */
export interface ExternalDependency {
  package: string;
  imports: string[];
}

/** Imports from a Node.js built-in module. */
export interface NodeDependency {
  module: string;
  imports: string[];
}

/** Declarations and re-exports grouped by kind for one source file. */
export interface FileExports {
  named: string[];
  default: string | null;
  types: string[];
  interfaces: string[];
  enums: string[];
  classes: string[];
  functions: string[];
  constants: string[];
  reExported: string[];  // Track re-exported symbols
}

/** Module imports, exports and description for one source path. */
export interface ParsedFile {
  path: string;
  name: string;
  externalDependencies: ExternalDependency[];
  nodeDependencies: NodeDependency[];
  internalDependencies: Dependency[];
  exports: FileExports;
  description: string | null;
}

/** Import targets and reverse connections indexed by path. */
export interface DependencyMatrix {
  [path: string]: {
    importsFrom: string[];
    exportsTo: string[];
  };
}

/** Source counts and cycle totals for the dependency report. */
export interface Statistics {
  totalTypeScriptFiles: number;
  totalModules: number;
  totalLinesOfCode: number;
  totalExports: number;
  totalClasses: number;
  totalInterfaces: number;
  totalFunctions: number;
  totalTypeGuards: number;
  totalEnums: number;
  totalConstants: number;
  totalReExports: number;
  totalTypeOnlyImports: number;
  runtimeCircularDeps: number;  // Excludes type-only cycles
  typeOnlyCircularDeps: number; // Type-only cycles (not runtime issues)
  unusedFilesCount: number;
  unusedExportsCount: number;
}

/** Declaration with no detected consumer, identified by file, name and kind. */
export interface UnusedExport {
  file: string;
  name: string;
  type: 'function' | 'class' | 'interface' | 'type' | 'constant' | 'enum' | 'other';
}

/** Files and exported symbols without detected importers. */
export interface UnusedAnalysis {
  unusedFiles: string[];
  unusedExports: UnusedExport[];
}

/** Parsed source files grouped by module and path. */
export interface ModuleMap {
  [moduleName: string]: {
    [filePath: string]: ParsedFile;
  };
}

/** Package identity that the graph generator reads from the manifest. */
export interface PackageJson {
  name: string;
  version: string;
}

/**
 * The circular dependencies that the scan finds.
 * `all` lists every cycle. `runtime` lists the cycles that exist at run time.
 * `typeOnly` lists the cycles that use type imports only. These cycles have no run-time effect.
 */
export interface CircularDependencyResult {
  all: string[][];
  runtime: string[][];   // Non-type-only cycles (real runtime issues)
  typeOnly: string[][];  // Type-only cycles (safe, no runtime impact)
}
