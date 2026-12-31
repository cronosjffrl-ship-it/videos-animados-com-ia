#!/usr/bin/env python3
"""Cria a pasta de um vídeo novo, com motor, ferramentas e um vídeo de teste SORTEADO: assunto, visual e apresentador mudam a cada vez.

  python3 <skill>/scripts/novo.py teste                          sorteia tudo
  python3 <skill>/scripts/novo.py teste --nicho culinária        assunto do nicho da pessoa
  python3 <skill>/scripts/novo.py teste --tema tema.json         assunto escrito por você, para qualquer nicho
  python3 <skill>/scripts/novo.py meu-video --visual minimal --quem ninguem      escolhas fixas do canal
  python3 <skill>/scripts/novo.py meu-video --motor 3d           maquete em 3D
  python3 <skill>/scripts/novo.py --lista                        nichos, visuais e apresentadores disponíveis
"""
import argparse, json, pathlib, random, shutil, sys, unicodedata

R = pathlib.Path(__file__).resolve().parent.parent
VISUAIS = ["papel", "neon", "pixel", "giz", "pop", "minimal", "planta"]
QUEM = ["gato", "robo", "coruja", "monstro", "pessoa", "vaso"]
TEMAS = json.load(open(R / "assets/temas.json", encoding="utf-8"))
limpo = lambda s: unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode().strip()

a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
a.add_argument("pasta", nargs="?")
a.add_argument("--motor", choices=["2d", "3d"], default="2d")
a.add_argument("--nicho")
a.add_argument("--tema", help="arquivo .json no mesmo formato de um item de assets/temas.json")
a.add_argument("--visual", choices=VISUAIS)
a.add_argument("--quem", choices=["ninguem", *QUEM])
a.add_argument("--semente", type=int, help="repete um sorteio")
a.add_argument("--lista", action="store_true")
o = a.parse_args()
if o.lista:
    print("nichos: ", ", ".join(t["nicho"] for t in TEMAS)); print("visuais:", ", ".join(VISUAIS)); sys.exit(print("quem:    ninguem,", ", ".join(QUEM)))
if not o.pasta:
    a.error("diga o nome da pasta")
d = pathlib.Path(o.pasta)
if d.exists() and any(d.iterdir()):
    sys.exit(f"{d} já existe e não está vazia: escolha outro nome.")
semente = o.semente if o.semente is not None else random.SystemRandom().randrange(1, 100000)
g = random.Random(semente)
visual, quem, sorteado = g.choice(VISUAIS), g.choice(["ninguem"] * 4 + QUEM), g.choice(TEMAS)  # 4 em 10 saem sem apresentador
visual, quem, tema = o.visual or visual, o.quem or quem, sorteado
if o.tema:
    tema = json.load(open(o.tema, encoding="utf-8"))
elif o.nicho:
    n = limpo(o.nicho)
    achou = [t for t in TEMAS if any(limpo(x) in n.split() or limpo(x) == n for x in [t["nicho"], *t["tambem"]])]
    if not achou:
        sys.exit(f"Não tenho teste pronto para '{o.nicho}'. Escreva um tema.json (modelo em references/teste.md) e use --tema tema.json. Nada foi criado.")
    tema = g.choice(achou)

shutil.copytree(R / "assets/2d", d / "web", dirs_exist_ok=True)
if o.motor == "3d":
    shutil.copytree(R / "assets/3d", d / "web", dirs_exist_ok=True)
    shutil.move(d / "web/piscada.js", d / "piscada.js")
for f in (R / "assets/fonte").iterdir():
    shutil.copy(f, d / "web" / f.name)
shutil.copy(R / "assets/config.json", d / "config.json")
for f in (R / "scripts").iterdir():
    if f.is_file() and f.name != "novo.py":
        shutil.copy(f, d / f.name)
for p in ("voz", "sfx", "out"):
    (d / p).mkdir(exist_ok=True)


def grava(nome, x):
    json.dump(x, open(d / nome, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if o.motor == "3d":  # o teste em 3D é sempre a tábua que entorta; o que muda é o apresentador
    for f in ("falas.json", "seq.json", "som.json"):
        shutil.move(d / "web" / f, d / f)
    visual, quem = o.visual or "papel", quem if quem != "ninguem" or o.quem else g.choice(QUEM)
else:
    F = tema["formato"]
    vira = tema.get("vira") or tema["dados"].get("itens", [{}, {}])[-1].get("em") or "b1"
    grava("falas.json", tema["falas"])
    grava("seq.json", {"seq": [["a1", .05], ["b1", .3], ["c1", .3]], "fim": .6, "numeros": tema.get("numeros", [])})
    ef = [{"som": g.choice(["pop", "bolha", "toc"]), "em": "a1", "mais": .25, "db": -9}, {"som": "vup", "em": "b1", "mais": -.2, "db": -13},
          {"som": {"revela": "batida", "conta": "plim"}.get(F, "toc"), "em": vira, "db": -7}, {"som": "vup", "em": "c1", "mais": -.2, "db": -13}, {"som": g.choice(["plim", "pop"]), "em": "c1", "mais": .2, "db": -10}]
    if F == "conta":
        ef += [{"som": "tec", "em": "b1", "mais": round(.1 + i * .16, 2), "db": -16} for i in range(8)]
    grava("som.json", {"musica": None, "musica_db": -20, "efeitos_db": -5.5, "pausas_musica": [], "efeitos": ef})
E = {"visual": visual, "tinta": g.randrange(3), "semente": semente, "quem": None if quem == "ninguem" else quem, "tema": tema}
(d / "web/escolha.js").write_text(
    "// O que foi sorteado ou escolhido. No canal, fixe aqui o visual, a tinta (0 a 2) e quem apresenta (null = ninguém).\n"
    "// quem aceita uma forma ('gato'), que é completada pela semente, ou o desenho inteiro: {forma:'gato',cor:'#F29E4C',cor2:'#FFE8B8',roupa:'#2E86AB',cabelo:1}\n"
    "window.ESCOLHA=" + json.dumps(E, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(f"Pronto: {d}  |  assunto: {tema['nicho'] if o.motor == '2d' else 'tábua em 3D'}  |  visual: {visual}  |  apresentador: {quem}  |  semente: {semente}")
if o.motor == "2d":
    print(f"Fonte do fato: {tema.get('fonte', 'FALTA a fonte')}")
print("Agora, dentro da pasta: python3 preparar.py (na nuvem do Claude: python3 preparar.py --nuvem)")
