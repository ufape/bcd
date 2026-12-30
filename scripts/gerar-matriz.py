"""Extrai a matriz curricular e as ementas do PPC (.docx) para src/data/matriz.json.

Uso: python scripts/gerar-matriz.py "caminho/para/PPC BCD.docx"
Requer o Pandoc no PATH. O script para com erro se as somas de carga horária não fecharem.
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path

DESTINO = Path(__file__).resolve().parent.parent / "src" / "data" / "matriz.json"


def texto(x):
    if isinstance(x, list):
        return "".join(texto(i) for i in x)
    if isinstance(x, dict):
        t = x.get("t")
        if t == "Str":
            return x["c"]
        if t in ("Space", "SoftBreak", "LineBreak"):
            return " "
        if t in ("Para", "Plain"):
            return texto(x["c"]) + " "
        if t in ("Link", "Span", "Quoted"):
            return texto(x["c"][1])
        if t == "Image":
            return ""
        return texto(x.get("c", ""))
    return ""


def linhas(tabela):
    c = tabela["c"]
    rows = c[3][1][:]
    for corpo in c[4]:
        rows += corpo[2] + corpo[3]
    return [[re.sub(r"\s+", " ", texto(cel[4])).strip() for cel in r[1]] for r in rows]


def tabelas(no):
    """Todas as tabelas do documento, inclusive as aninhadas."""
    if isinstance(no, dict):
        if no.get("t") == "Table":
            yield linhas(no)
        yield from tabelas(no.get("c"))
    elif isinstance(no, list):
        for i in no:
            yield from tabelas(i)


def chave(nome):
    s = unicodedata.normalize("NFKD", nome).encode("ascii", "ignore").decode().lower()
    s = s.replace("estruturas de dados", "estrutura de dados").replace("(tcc)", "")
    s = s.replace("aprendizagem de maquina m", "aprendizado de maquina m").replace("sistema de apoio", "sistemas de apoio")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


CORRECOES = {  # só grafia; o PPC alterna formas do mesmo nome
    "aprendizado-nao-supervisionado": "Aprendizado Não Supervisionado",
    "series-temporais": "Séries Temporais",
    "qualidade-e-governanca-de-dados": "Qualidade e Governança de Dados",
    "gestao-e-inovacao-em-ciencia-de-dados": "Gestão e Inovação em Ciência de Dados",
    "trabalho-de-conclusao-de-curso": "Trabalho de Conclusão de Curso",
}
nome_ok = lambda n: CORRECOES.get(chave(n), re.sub(r"\s+", " ", n).strip())
num = lambda s: int(s) if s.isdigit() else 0

doc = json.loads(subprocess.run(["pandoc", sys.argv[1], "-t", "json"], capture_output=True, check=True).stdout)
todas = list(tabelas(doc["blocks"]))
quadro6 = next(t for t in todas if t[0][0] == "Matriz Curricular")
quadro8 = next(t for t in todas if t[0][0] == "Componentes curriculares optativos")
quadro4 = next(t for t in todas if "NÚCLEOS DE CONHECIMENTO" in t[0][0])

nucleos, atual = {}, None
for r in quadro4[2:]:
    if r[0].startswith("Núcleo"):
        atual, r = r[0], r[1:]
    elif r[0].startswith("Disciplinas Optativas"):
        break
    nucleos[chave(r[0])] = atual

ementas = {}
for t in todas:
    campos = {r[0]: r for r in t if len(r) > 1}
    if "Ementa" in campos and "Componente curricular" in campos:
        ementas.setdefault(chave(campos["Componente curricular"][1]), campos["Ementa"][1])


def componente(r):
    cod, nome, *_, pre = r
    k = chave(nome)
    pres = [] if re.match(r"(?i)n[ãa]o existe|-$", pre) else re.split(r"\s*[;,]\s*|\s+e\s+(?=Infer)", pre.rstrip("."))
    return {"id": k, "nome": nome_ok(nome), "teorica": num(r[2]), "pratica": num(r[3]), "total": num(r[4]),
            "preRequisitos": pres, "nucleo": nucleos.get(k), "ementa": ementas.get(k)}


periodos = []
for r in quadro6:
    if m := re.match(r"Período: (\d)", r[0]):
        periodos.append({"numero": int(m[1]), "componentes": []})
    elif len(r) == 6:
        periodos[-1]["componentes"].append(componente(r))
    elif r[0].startswith("Carga horária total"):
        periodos[-1]["total"] = int(r[1])

eixos = []
for r in quadro8:
    if r[0].startswith("Área/Eixo:"):
        eixos.append({"nome": r[0].split(":", 1)[1].strip(), "componentes": []})
    elif len(r) == 6 and r[4].isdigit():
        eixos[-1]["componentes"].append(componente(r))

# Pré-requisitos com a grafia oficial do componente, e erro se algum não existir
todos = {c["id"]: c["nome"] for g in periodos + eixos for c in g["componentes"]}
for g in periodos + eixos:
    for c in g["componentes"]:
        faltam = [p for p in c["preRequisitos"] if chave(p) not in todos]
        assert not faltam, (c["nome"], faltam)
        c["preRequisitos"] = [todos[chave(p)] for p in c["preRequisitos"]]
        if c["nome"] != "Optativas" and not c["ementa"]:
            print("sem ementa no PPC:", c["nome"])

for p in periodos:
    assert sum(c["total"] for c in p["componentes"]) == p["total"], p["numero"]
obrig = sum(p["total"] for p in periodos[:6])
carga = [("Disciplinas obrigatórias", obrig), ("Disciplinas optativas", 420), ("Extensão (ACEX)", 320),
         ("Estágio obrigatório", 300), ("Trabalho de Conclusão de Curso", 150), ("Projeto Interdisciplinar", 120),
         ("Atividades complementares (ACC)", 90)]
assert obrig == 1800 and sum(h for _, h in carga) == 3200
assert sum(p["total"] for p in periodos) + 320 + 90 == 3200
assert all(c["nucleo"] for p in periodos[:6] for c in p["componentes"])

DESTINO.parent.mkdir(parents=True, exist_ok=True)
DESTINO.write_text(json.dumps({"carga": [{"nome": n, "horas": h} for n, h in carga], "periodos": periodos, "eixos": eixos},
                              ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("ok:", len(periodos), "períodos;", sum(len(e["componentes"]) for e in eixos), "optativas em", len(eixos), "eixos")
