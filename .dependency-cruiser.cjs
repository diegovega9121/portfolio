// Module boundaries of docs/ARCHITECTURE.md §3 (NFR-MAINT-01, VAL-03)
const rule = (name, from, to) => ({ name, severity: "error", from, to });

module.exports = {
  forbidden: [
    rule(
      "contracts-pure",
      { path: "^src/contracts/" },
      { pathNot: "^src/contracts/|node_modules/zod/" },
    ),
    rule("lib-pure", { path: "^src/lib/" }, { path: "^src/(app|features|ui|viz|content)/" }),
    rule("ui-no-domain", { path: "^src/ui/" }, { path: "^src/(app|features|content|viz)/" }),
    rule(
      "content-adapter-only",
      { pathNot: "^(src/content|\\.content-collections)/" }, // generated files import each other
      { path: "content-collections" },
    ),
    rule(
      "interactives-isolated",
      { path: "^interactives/([^/]+)/" },
      { path: "^(src/(app|features|ui|content|viz)|interactives)/", pathNot: "^interactives/$1/" },
    ),
    rule("no-circular", {}, { circular: true }),
    rule("no-unresolvable", {}, { couldNotResolve: true }),
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsConfig: { fileName: "tsconfig.json" },
    tsPreCompilationDeps: true,
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "types", "default"],
    },
  },
};
