#!/usr/bin/env python3
"""Mistura voz, efeitos e música em out/mix.wav, a -14 LUFS, seguindo som.json.

"em" aceita "a1" (início da fala), "a1:palavra" ou "a1:palavra:1" (segunda vez que ela aparece).
Opções de cada efeito: mais (s), db, rate (velocidade), dura (s), pan (-1 a 1).
"pausas_musica": [["a1:suando", "b1"]] deixa a música muda nesse trecho (desastre, piada).
"""
import json, subprocess
import numpy as np
from mixlib import SR, Mix, db, env, ff, load, pk

C = json.load(open("cues.json", encoding="utf-8"))
S = json.load(open("som.json", encoding="utf-8"))


def quando(ref):
    if isinstance(ref, (int, float)): return ref
    l, *r = ref.split(":")
    if l not in C["lines"]: raise SystemExit(f"som.json: a fala {l} não existe")
    if not r: return C["lines"][l][0]
    q = [w["a"] for w in C["words"] if w["l"] == l and w["w"].lower().startswith(r[0].lower())]
    n = int(r[1]) if len(r) > 1 else 0
    if n >= len(q): raise SystemExit(f"som.json: não achei a palavra {ref}")
    return q[n]


M = Mix(C["dur"]); N = M.N
cabe = lambda x: np.concatenate([x[:N], np.zeros((max(0, N - len(x)),) + x.shape[1:], np.float32)])
voz = cabe(load("out/voz.wav", 1))
if not C["mudo"]:
    voz = ff(voz, "highpass=f=80,equalizer=f=220:t=q:w=1.1:g=1,equalizer=f=3800:t=q:w=1:g=1.5,acompressor=threshold=-22dB:ratio=2.8:attack=6:release=110:makeup=1.7,deesser=i=0.3")
for e in S["efeitos"]:
    M.add(e["som"], quando(e["em"]) + e.get("mais", 0), e.get("db", -10), rate=e.get("rate", 1), a1=e.get("dura"), pan=e.get("pan", 0))
sfx = M.sfx[:N] * db(S["efeitos_db"])
V = -9 if C["mudo"] else pk(voz)
mus = np.zeros((N, 2), np.float32)
if S["musica"]:
    m = load(S["musica"]); m = np.concatenate([m] * (N // len(m) + 1))[:N]
    m = m / np.percentile(np.abs(m), 99.9)
    K = [(0, 1)]
    for a, b in S["pausas_musica"]:
        a, b = quando(a), quando(b); K += [(a - .02, 1), (a, 0), (b - .1, 0), (b, 1)]
    mus = m * env(N, K + [(C["dur"] - .25, 1), (C["dur"], 0)]) * db(V + S["musica_db"])
print(f"picos em dB: voz {V}, efeitos {pk(sfx)}, música {pk(mus)}  (música uns 20 abaixo da voz)")
X = (voz[:, None] + sfx + mus).astype(np.float32)


def lufs(x):
    o = subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "ebur128", "-f", "null", "-"], input=x.tobytes(), capture_output=True).stderr.decode()
    return max(-60.0, float(o[o.rindex("I:") + 2:].split()[0]))


Y = X
if not C["mudo"]:
    g = -14.3 - lufs(X)
    for _ in range(3):
        Y = ff(X * db(g), "alimiter=limit=0.86:attack=4:release=90:level=0,aresample=48000"); g += -14.3 - lufs(Y)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "out/mix.wav"], input=Y.astype(np.float32).tobytes(), check=True)
if not C["mudo"]:
    for k, (a, b) in C["lines"].items():
        q = slice(int(a * SR), int(b * SR)); d = pk(voz[q]) - pk((sfx + mus)[q])
        print(f"{k}: voz {d:.0f} dB acima do resto" + ("   BAIXA, confira se dá para entender" if d < 6 else ""))
print("out/mix.wav pronto")
