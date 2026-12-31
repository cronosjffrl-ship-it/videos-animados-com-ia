#!/usr/bin/env python3
"""Confere (e, com --instalar, instala) o que o estúdio precisa. Rode DENTRO da pasta do vídeo.

  python preparar.py              só mostra o que falta, não muda nada
  python preparar.py --instalar   instala os pacotes nesta pasta (node_modules e .venv não saem daqui)
  python preparar.py --instalar --conferir-voz   também o faster-whisper, que transcreve de graça

ffmpeg, Node e Python são programas do sistema: o script só diz o comando, quem instala é a pessoa.
"""
import argparse, importlib.util, os, platform, shutil, subprocess, sys

DICA = {
    "ffmpeg": {"Windows": "winget install Gyan.FFmpeg", "Darwin": "brew install ffmpeg", "Linux": "sudo apt install ffmpeg"},
    "node": {"Windows": "winget install OpenJS.NodeJS.LTS", "Darwin": "brew install node", "Linux": "https://nodejs.org (versão 18 ou mais nova)"},
}


def roda(cmd):
    print("  >", " ".join(cmd))
    return subprocess.run([shutil.which(cmd[0]) or cmd[0], *cmd[1:]]).returncode == 0


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--instalar", action="store_true")
    a.add_argument("--conferir-voz", action="store_true")
    o = a.parse_args()
    so, falta = platform.system(), []
    for prog in ("ffmpeg", "node"):
        ok = shutil.which(prog)
        print(("ok     " if ok else "FALTA  ") + prog + ("" if ok else "   instale com: " + DICA[prog].get(so, DICA[prog]["Linux"])))
        if not ok:
            falta.append(prog)
    py = [("numpy", "numpy"), ("PIL", "pillow")] + ([("faster_whisper", "faster-whisper")] if o.conferir_voz else [])
    py = [p for m, p in py if not importlib.util.find_spec(m)]
    print("ok     pacotes de Python" if not py else "FALTA  pacotes de Python: " + ", ".join(py))
    js = [p for p in ("playwright", "three") if not os.path.isdir(os.path.join("node_modules", p))]
    print("ok     pacotes de Node" if not js else "FALTA  pacotes de Node: " + ", ".join(js))
    print("ok     chave da ElevenLabs" if os.environ.get("ELEVENLABS_API_KEY") else "AVISO  sem ELEVENLABS_API_KEY: dá para fazer tudo em rascunho mudo, menos gravar a voz")
    if not o.instalar:
        return sys.exit(1 if falta or py or js else 0)
    if "node" in falta:
        sys.exit("Instale o Node primeiro e rode de novo.")
    bom = True
    if py:
        bom &= roda([sys.executable, "-m", "pip", "install", *py])
        if not bom:
            print("Se o pip recusou por 'externally managed', crie um ambiente: python3 -m venv .venv, ative e rode de novo.")
    if js:
        if not os.path.exists("package.json"):
            open("package.json", "w").write('{"private": true}\n')
        bom &= roda(["npm", "install", *js])
    if bom:
        if not roda(["npx", "playwright", "install", "chromium"]):
            print("AVISO  não baixei o Chromium. Se o Chrome ou o Edge estiver instalado, o estúdio usa ele; senão, instale um dos dois.")
    sys.exit(0 if bom and not falta else 1)


main()
