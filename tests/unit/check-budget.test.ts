import { expect, test } from "vitest";
import { exceeds, limitFor, routeOf, scriptSources } from "../../scripts/check-budget";

const budgets = {
  baseline: { kb: 134 },
  routes: { "/": "B+35", "/articulos/*": "B+15" },
  tolerancePct: 2,
};

test("counts each external script once and skips nomodule and inline ones", () => {
  const html = `<script src="/_next/a.js" async=""></script><script src="/_next/a.js?x=1"></script>
    <script src="/_next/poly.js" noModule=""></script><script>self.__next_f</script>`;
  expect(scriptSources(html)).toEqual(["/_next/a.js"]);
});

test("maps build files to routes", () => {
  expect(routeOf("index.html")).toBe("/");
  expect(routeOf("articulos.html")).toBe("/articulos");
});

test("matches index and detail routes, and rejects unknown ones", () => {
  expect(limitFor("/", budgets)).toBe(169);
  expect(limitFor("/articulos", budgets)).toBe(149);
  expect(limitFor("/articulos/x", budgets)).toBe(149);
  expect(() => limitFor("/articulosx", budgets)).toThrow("Sin presupuesto");
});

test("fails only above the tolerance", () => {
  expect(exceeds(102, 100, 2)).toBe(false);
  expect(exceeds(102.1, 100, 2)).toBe(true);
});
