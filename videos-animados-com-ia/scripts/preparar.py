#!/usr/bin/env python3
"""Confere (e, com --instalar, instala) o que o estúdio precisa. Rode DENTRO da pasta do vídeo.

  python preparar.py              só mostra o que falta, não muda nada
  python preparar.py --instalar   instala os pacotes nesta pasta (node_modules e .venv não saem daqui)
  python3 preparar.py --nuvem     na nuvem do Claude: instala tudo sozinho, inclusive o ffmpeg
  python preparar.py --instalar --conferir-voz   também o faster-whisper, que transcreve de graça

No computador da pessoa, ffmpeg, Node e Python são programas do sistema: o script só diz o comando, quem instala é ela.
Com --nuvem ele instala o ffmpeg também, porque a máquina é descartável.
"""
import argparse, importlib.util, os, platform, shutil, subprocess, sys

DICA = {
    "ffmpeg": {"Windows": "winget install Gyan.FFmpeg", "Darwin": "brew install ffmpeg", "Linux": "sudo apt install ffmpeg"},
    "node": {"Windows": "winget install OpenJS.NodeJS.LTS", "Darwin": "brew install node", "Linux": "https://nodejs.org (versão 18 ou mais nova)"},
}


def roda(cmd):
    print("  >", " ".join(cmd))
    return subprocess.run([shutil.which(cmd[0]) or cmd[0], *cmd[1:]]).returncode == 0


def acha_chrome():
    for f in (os.environ.get("CHROMIUM"), os.environ.get("CHROME_PATH"), "/usr/bin/google-chrome", "/usr/bin/chromium", "/opt/pw-browsers/chromium"):
        if f and os.path.exists(f):
            return f


def ffmpeg_nuvem():
    """Primeiro pelo apt; se a rede ou a permissão não deixar, usa o binário que vem no pacote imageio-ffmpeg, do PyPI."""
    if hasattr(os, "geteuid") and os.geteuid() == 0 and shutil.which("apt-get"):
        if roda(["apt-get", "install", "-y", "-qq", "ffmpeg"]) or (roda(["apt-get", "update", "-qq"]) and roda(["apt-get", "install", "-y", "-qq", "ffmpeg"])):
            return True
    if not pip(["imageio-ffmpeg"]):
        return False
    bin_ = subprocess.run([sys.executable, "-c", "import imageio_ffmpeg as i; print(i.get_ffmpeg_exe())"], capture_output=True, text=True).stdout.strip()
    for pasta in ("/usr/local/bin", os.path.expanduser("~/.local/bin")):
        try:
            os.makedirs(pasta, exist_ok=True)
            os.symlink(bin_, os.path.join(pasta, "ffmpeg"))
        except OSError:
            continue
        if not shutil.which("ffmpeg"):
            print(f'AVISO  rode antes de cada comando: export PATH="{pasta}:$PATH"')
        return True
    return False


def pip(pacotes):
    base = [sys.executable, "-m", "pip", "install", "-q", *pacotes]
    return roda(base) or roda([*base, "--break-system-packages"])


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--instalar", action="store_true")
    a.add_argument("--nuvem", action="store_true")
    a.add_argument("--conferir-voz", action="store_true")
    o = a.parse_args()
    o.instalar |= o.nuvem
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
    if o.nuvem and "ffmpeg" in falta and ffmpeg_nuvem():
        falta.remove("ffmpeg")
    if "node" in falta:
        sys.exit("Instale o Node primeiro e rode de novo.")
    bom = True
    if py:
        bom &= pip(py) if o.nuvem else roda([sys.executable, "-m", "pip", "install", *py])
        if not bom:
            print("Se o pip recusou por 'externally managed', crie um ambiente: python3 -m venv .venv, ative e rode de novo.")
    if js:
        if not os.path.exists("package.json"):
            open("package.json", "w").write('{"private": true}\n')
        bom &= roda(["npm", "install", *js])
    if bom and acha_chrome():
        print("ok     navegador que já existe:", acha_chrome())
    elif bom:
        if not roda(["npx", "playwright", "install", "chromium"]):
            print("AVISO  não baixei o Chromium. Se o Chrome ou o Edge estiver instalado, o estúdio usa ele; senão, instale um dos dois.")
    sys.exit(0 if bom and not falta else 1)


main()
