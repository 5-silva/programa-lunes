# -*- coding: utf-8 -*-
"""Auditoría mecánica de los entregables (citas, reglas, marcadores).
Uso: py auditoria.py <carpeta_07-trabajo> <repo_root>
"""
import sys, os, re, io, csv, collections
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")

work = sys.argv[1]
repo = sys.argv[2]

# --- índices de IDs válidos ---
valid = {}
idx = os.path.join(repo, "03-evidencia", "papers", "pubmed-2026-11-20", "indice.tsv")
with open(idx, encoding="utf-8") as f:
    rd = csv.DictReader(f, delimiter="\t")
    for row in rd:
        valid[row["id"].strip()] = row["nivel"].strip()
# Noom N01..N50 (+N51-web)
for i in range(1, 51):
    valid[f"N{i:02d}"] = "NOOM"
valid["N51-web"] = "NOOM"
for i in range(1, 15):
    valid[f"H{i}"] = "MACKLIN"

level_to_tipo = {
    "N1": {"ensayo"}, "N2": {"ensayo"}, "GA": {"ensayo"},
    "N3": {"asociación", "asociacion"}, "N4": {"asociación", "asociacion"},
    "N5": {"opinión", "opinion"}, "GB": {"opinión", "opinion"},
    "REG": {"regulatorio"}, "FAB": {"regulatorio"}, "REF": {"referencia", "marco", "opinión"},
}

cite_re = re.compile(r"\[([A-Z]{1,2}\d{2,3}(?:-web)?|H\d{1,2}|[A-Z][a-zé]+(?: y [A-Z][a-z]+)? \d{4}[a-z]?|[^\]·]{3,40}) · ([^\]]+?)\]")

files = []
for root, _, names in os.walk(work):
    for n in names:
        if n.endswith(".md"):
            files.append(os.path.join(root, n))
files.sort()

tot_cites = 0
bad_id = collections.Counter()
bad_tipo = collections.Counter()
examples_bad_tipo = []
per_file = {}

forbidden = {
    "noom (en lecciones)": re.compile(r"\bNoom\b"),
    "mg con número": re.compile(r"\b\d+(?:[.,]\d+)?\s?mg\b", re.I),
    "clics": re.compile(r"\bclics?\b", re.I),
    "marca comercial": re.compile(r"\b(Ozempic|Wegovy|Mounjaro|Saxenda|Rybelsus|Victoza|Trulicity|Foundayz|Zepbound)\b"),
    "fuerza de voluntad": re.compile(r"fuerza de voluntad", re.I),
    "semáforo noom": re.compile(r"\b(verde|amarillo|naranja)s?\b", re.I),
    "racha": re.compile(r"\brachas?\b", re.I),
    "teléfono (10 dígitos)": re.compile(r"\b\d{3}[ -]?\d{3}[ -]?\d{4}\b"),
    "kg promesa": re.compile(r"\b\d+\s?(?:kg|kilos)\b", re.I),
    "porcentaje": re.compile(r"\b\d+(?:[.,]\d+)?\s?%"),
    "terapia": re.compile(r"\bterapia\b", re.I),
    "reeducación/reprogramar": re.compile(r"(reeducaci[oó]n celular|reprogramar)", re.I),
}

print(f"Archivos .md: {len(files)}")
for fp in files:
    rel = os.path.relpath(fp, work)
    txt = open(fp, encoding="utf-8").read()
    cites = cite_re.findall(txt)
    tot_cites += len(cites)
    nb_id = 0; nb_tipo = 0
    for cid, tipo in cites:
        cid = cid.strip(); tipo = tipo.strip().lower()
        if re.fullmatch(r"[A-Z]{1,2}\d{2,3}(?:-web)?|H\d{1,2}", cid):
            if cid not in valid:
                bad_id[(rel, cid)] += 1; nb_id += 1
            else:
                lvl = valid[cid]
                if lvl in level_to_tipo:
                    ok = any(tipo.startswith(t) for t in level_to_tipo[lvl])
                    if not ok:
                        bad_tipo[(rel, cid, lvl, tipo)] += 1; nb_tipo += 1
    has_prp = ("pendiente de revisión profesional" in txt.lower())
    first = txt.strip().splitlines()[0:3]
    status_line = next((l for l in first if l.lower().startswith("estado")), "")
    forb = {k: len(v.findall(txt)) for k, v in forbidden.items()}
    forb = {k: c for k, c in forb.items() if c}
    per_file[rel] = (len(cites), nb_id, nb_tipo, has_prp, status_line[:90], forb)

print(f"Citas [ID · tipo] totales: {tot_cites}")
print(f"IDs inexistentes: {sum(bad_id.values())}")
for (rel, cid), c in sorted(bad_id.items()):
    print(f"  {rel}: {cid} x{c}")
print(f"Tipo no coincide con nivel: {sum(bad_tipo.values())}")
for (rel, cid, lvl, tipo), c in sorted(bad_tipo.items())[:60]:
    print(f"  {rel}: {cid} nivel={lvl} tipo='{tipo}' x{c}")
print()
print("Por archivo: citas | ids malos | tipos malos | marca PRP | estado | términos a revisar")
for rel, (nc, nb, nt, prp, st, forb) in per_file.items():
    print(f"- {rel}: {nc} | {nb} | {nt} | {'sí' if prp else 'NO'} | {st}")
    if forb:
        print(f"    términos: {forb}")
