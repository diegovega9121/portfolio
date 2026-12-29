#!/usr/bin/env python3
"""Coherencia de la especificación SDD: constitución, requisitos, matriz, features (spec/plan/tasks), pruebas, ADR y enlaces."""
import os, re, sys, pathlib
sys.stdout.reconfigure(encoding="utf-8")
root = pathlib.Path(__file__).resolve().parent.parent
files = list(root.glob("*.md")) + list((root/"docs").rglob("*.md")) + list((root/"specs").rglob("*.md")) + list((root/".specify/memory").rglob("*.md"))
docs = {p: p.read_text(encoding="utf-8") for p in files}
ID = r"(?:G|FR|UX|NFR-PERF|NFR-COMP|NFR-A11Y|NFR-I18N|NFR-MAINT|NFR-COST|DS|CONF|IP|SEC|PRIV|SEO|DATA|CNT|OPS|VAL)-\d{2}"
E = []
matrix_p, val_p = root/"docs/TRACEABILITY_MATRIX.md", root/"docs/VALIDATION_PLAN.md"
audit, specs_dir = root/"docs/audit", root/"specs"
if not (root/".specify/memory/constitution.md").exists(): E.append("Falta la constitución")
defined = {}
for p, t in docs.items():
    if p == matrix_p or audit in p.parents or specs_dir in p.parents: continue
    for m in re.finditer(rf"\|\s*\*\*({ID})\*\*\s*\|", t):
        if m.group(1) in defined: E.append(f"ID duplicado {m.group(1)}")
        defined[m.group(1)] = p
vals = {k for k in defined if k.startswith("VAL-")}; reqs = set(defined) - vals
for v in vals:
    if defined[v] != val_p: E.append(f"{v} definido fuera de VALIDATION_PLAN")
rows = re.findall(rf"^\| ({ID}) \|(.*)$", docs[matrix_p], re.M)
mids = {r[0] for r in rows}
E += [f"Requisito sin fila en la matriz: {r}" for r in reqs - mids] + [f"Fila sin definición: {r}" for r in mids - reqs]
# features
features = {d.name[:3]: d for d in specs_dir.iterdir() if d.is_dir() and re.match(r"\d{3}-", d.name)}
declared = {}
for num, d in features.items():
    for f in ("spec.md", "plan.md", "tasks.md"):
        if not (d/f).exists(): E.append(f"{d.name}: falta {f}")
    spec = (d/"spec.md").read_text(encoding="utf-8"); plan = (d/"plan.md").read_text(encoding="utf-8"); tasks = (d/"tasks.md").read_text(encoding="utf-8")
    m = re.search(r"Requisitos cubiertos:\s*(.+)", spec)
    if not m: E.append(f"{d.name}: spec sin 'Requisitos cubiertos'"); continue
    for r in re.findall(ID, m.group(1)):
        if r in declared: E.append(f"{r} declarado en {declared[r]} y {num}")
        declared[r] = num
    if "Verificación constitucional" not in plan: E.append(f"{d.name}: plan sin verificación constitucional")
    if not re.search(r"\*\*Dado\*\*.+\*\*cuando\*\*.+\*\*entonces\*\*", spec): E.append(f"{d.name}: spec sin escenarios Dado/cuando/entonces")
    if not re.search(r"^- \[[ x]\] T\d{3}", tasks, re.M): E.append(f"{d.name}: tasks sin tareas T###")
    for line in re.findall(r"^- \[[ x]\] (T\d{3}.*)$", tasks, re.M):
        if not re.search(r"VAL-\d{2}", line): E.append(f"{d.name}: tarea sin prueba: {line[:50]}")
    features[num] = (d, tasks)
backlog = (specs_dir/"BACKLOG.md").read_text(encoding="utf-8") if (specs_dir/"BACKLOG.md").exists() else ""
used_vals = set()
for rid, rest in rows:
    c = [x.strip() for x in rest.split("|")]
    owner, rel, sp, valc = c[1], c[2], c[3], c[4]
    if rid in defined and owner != "constitution" and not defined[rid].name.startswith(owner): E.append(f"{rid}: dueño '{owner}' ≠ {defined[rid].name}")
    if rel not in {"MVP","V1","V1.1","V2"}: E.append(f"{rid}: release inválido")
    vs = set(re.findall(r"VAL-\d{2}", valc)); used_vals |= vs
    E += [f"{rid}: prueba inexistente {v}" for v in vs - vals]
    if sp == "BACKLOG":
        if rid not in backlog: E.append(f"{rid}: no figura en specs/BACKLOG.md")
        continue
    if sp not in features: E.append(f"{rid}: feature inexistente {sp}"); continue
    if declared.get(rid) != sp: E.append(f"{rid}: la matriz dice {sp}, la spec declara {declared.get(rid)}")
    if not vs: E.append(f"{rid}: sin validación")
    for v in vs:
        if v not in features[sp][1]: E.append(f"{rid}: {v} no aparece en tasks.md de {sp}")
E += [f"Requisito declarado en spec pero no en matriz: {r}" for r in set(declared) - mids]
E += [f"Prueba sin requisito: {v}" for v in vals - used_vals]
for p, t in docs.items():
    if audit in p.parents: continue
    E += [f"Referencia a ID inexistente {r} en {p.relative_to(root)}" for r in set(re.findall(rf"\b{ID}\b", t)) - set(defined)]
    for dd in set(re.findall(r"\bD-0\d\b", t)):
        if f"| {dd} |" not in docs[root/"docs/PROJECT_CONTEXT.md"]: E.append(f"Decisión {dd} no definida")
    for a in set(re.findall(r"ADR-(\d{4})", t)):
        if not list((root/"docs/adr").glob(f"{a}-*.md")): E.append(f"ADR-{a} sin archivo")
    for link in re.findall(r"\]\(([^)#]+?)(?:#[^)]*)?\)", t):
        if link.startswith("http"): continue
        # Antes de tocar el disco: ni esquemas, ni unidades, ni rutas UNC, ni salir del repo
        target = os.path.normpath(p.parent/link) if not re.search(r"^[A-Za-z][A-Za-z0-9+.-]*:|^/|\\", link) else ""
        if not target.startswith(str(root) + os.sep): E.append(f"Enlace fuera del repo {link} en {p.relative_to(root)}"); continue
        if not os.path.exists(target): E.append(f"Enlace roto {link} en {p.relative_to(root)}")
    for name in set(re.findall(r"(?<![-\w/])([A-Z][A-Z_]{3,}\.md)\b", t)):
        if not (list(root.glob(name)) or list((root/"docs").rglob(name)) or list(specs_dir.glob(name))): E.append(f"Documento inexistente {name} en {p.relative_to(root)}")
print(f"Requisitos: {len(reqs)} · Pruebas: {len(vals)} · Features: {len(features)} · Documentos: {len(docs)}")
if E: print("\n".join(sorted(set(E)))); sys.exit(1)
print("Coherencia OK")
