#!/usr/bin/env python3
"""Grava as falas na ElevenLabs, com o tempo de cada letra. Usa a SUA conta e a SUA chave.

  python voz.py            só mostra quantos créditos vai gastar (não gasta nada)
  python voz.py --gravar   grava as falas que ainda não existem em voz/
  python voz.py --gravar a1 b2   regrava só estas

Chave na variável de ambiente ELEVENLABS_API_KEY. Nunca escreva a chave em arquivo.
"""
import base64, json, os, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

C = json.load(open("config.json", encoding="utf-8"))
F = json.load(open("falas.json", encoding="utf-8"))
args = sys.argv[1:]
so = [a for a in args if not a.startswith("--")]
fila = [(k, x) for k, x in F if (k in so if so else not os.path.exists(f"voz/raw_{k}.mp3"))]
custo = round(sum(len(x) for _, x in fila) * 0.44)
print(f"{len(fila)} falas, {sum(len(x) for _, x in fila)} letras, perto de {custo} créditos (0,44 por letra foi o que medimos no eleven_v4; confira no seu plano)")
if "--gravar" not in args or not fila:
    sys.exit()
if custo > C["teto_creditos"]:
    sys.exit(f"Passa do teto de {C['teto_creditos']} créditos em config.json. Encurte o texto ou mude o teto.")
if not C["voz_id"]:
    sys.exit("Escolha uma voz na Voice Library da ElevenLabs e ponha o ID dela em config.json (voz_id).")
if not os.environ.get("ELEVENLABS_API_KEY"):
    sys.exit("Falta a variável de ambiente ELEVENLABS_API_KEY.")


def grava(a):
    k, x = a
    corpo = json.dumps(dict(text=x, model_id=C["modelo_voz"], language_code=C["idioma"])).encode()
    r = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{C['voz_id']}/with-timestamps?output_format=mp3_44100_128",
        corpo, {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    try:
        j = json.loads(urllib.request.urlopen(r, timeout=180).read())
    except urllib.error.HTTPError as e:
        return f"{k}: ERRO {e.code} {e.read().decode(errors='replace')[:200]}"
    open(f"voz/raw_{k}.mp3", "wb").write(base64.b64decode(j["audio_base64"]))
    json.dump(j["alignment"], open(f"voz/raw_{k}.json", "w", encoding="utf-8"), ensure_ascii=False)
    return f"{k}: ok"


with ThreadPoolExecutor(3) as e:
    print("\n".join(e.map(grava, fila)))
