#!/usr/bin/env python3
"""Cria a pasta de um vídeo novo, já com motor, exemplo e ferramentas.

  python <skill>/scripts/novo.py meu-video            2D
  python <skill>/scripts/novo.py meu-video --motor 3d maquete em 3D
"""
import argparse, pathlib, shutil, sys

R = pathlib.Path(__file__).resolve().parent.parent
a = argparse.ArgumentParser()
a.add_argument("pasta")
a.add_argument("--motor", choices=["2d", "3d"], default="2d")
o = a.parse_args()
d = pathlib.Path(o.pasta)
if d.exists() and any(d.iterdir()):
    sys.exit(f"{d} já existe e não está vazia: escolha outro nome.")
shutil.copytree(R / "assets/2d", d / "web", dirs_exist_ok=True)
if o.motor == "3d":
    shutil.copytree(R / "assets/3d", d / "web", dirs_exist_ok=True)
    shutil.move(d / "web/piscada.js", d / "piscada.js")
for f in ("LilitaOne-Regular.ttf", "OFL.txt"):
    shutil.copy(R / "assets/fonte" / f, d / "web" / f)
for f in ("falas.json", "seq.json", "som.json", "config.json"):
    shutil.copy(R / "assets" / f, d / f)
    if o.motor == "3d" and (d / "web" / f).exists():
        shutil.move(d / "web" / f, d / f)
for f in (R / "scripts").iterdir():
    if f.is_file() and f.name != "novo.py":
        shutil.copy(f, d / f.name)
for p in ("voz", "sfx", "out"):
    (d / p).mkdir(exist_ok=True)
print(f"Pronto: {d}. Agora, dentro dela: python preparar.py")
