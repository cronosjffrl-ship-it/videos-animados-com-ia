#!/usr/bin/env python3
"""Monta a linha do tempo: tira pausas, acelera, junta as falas e escreve cues.json e web/cues.js.

  python tempo.py --mudo   sem voz gravada: estima o tempo de cada palavra (rascunho de graça)
  python tempo.py          com as gravações de voz/raw_*.mp3

seq.json: [[fala, silêncio antes em segundos], ...], "fim" = sobra no final,
"pausas" = {"a1": 0.4} deixa uma pausa interna maior nessa fala (antes de piada),
"numeros" = [["c1", "setenta e cinco", "75"]] mostra em algarismo o que foi dito por extenso.
"""
import json, os, re, subprocess, sys, wave
import numpy as np

SR = 48000
J = json.load(open("seq.json", encoding="utf-8"))
C = json.load(open("config.json", encoding="utf-8"))
F = dict(json.load(open("falas.json", encoding="utf-8")))
mudo = "--mudo" in sys.argv


def estimada(texto):
    """Perto de 3 palavras por segundo, com respiro na pontuação."""
    ws, t = [], 0.04
    for w in re.sub(r"\[[^\]]*\]", " ", texto).split():
        d = 0.10 + 0.045 * len(re.sub(r"\W", "", w))
        ws.append([w, t, t + d])
        t += d + (0.22 if re.search(r"[.!?:]$", w) else 0.10 if w.endswith(",") else 0.03)
    n = int((ws[-1][2] + 0.1) * SR)
    env = np.zeros(n, np.float32)
    for _, a, b in ws:
        i, j = int(a * SR), int(b * SR)
        x = np.arange(j - i) / SR
        env[i:j] = 0.16 * np.abs(np.sin(np.pi * 5 * x)) ** 0.7
    return env, ws


def gravada(k):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"voz/raw_{k}.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).copy()
    H = 240
    e = np.array([np.sqrt((x[j:j + H] ** 2).mean()) for j in range(0, len(x) - H, H)])
    q = e < max(.006, .04 * np.percentile(e, 95))
    mx, corta, i = J.get("pausas", {}).get(k, .12), [], 0
    while i < len(q):  # só pausas internas; as pontas saem depois
        if not q[i]:
            i += 1
            continue
        j = i
        while j < len(q) and q[j]:
            j += 1
        if i > 0 and j < len(q) and (j - i) * H / SR > mx:
            m, c = (j - i) * H / SR - mx, (i + j) / 2 * H / SR
            corta.append((c - m / 2, c + m / 2))
        i = j
    pedacos, p = [], 0
    for a, b in corta:
        pedacos.append(x[int(p * SR):int(a * SR)]); p = b
    pedacos.append(x[int(p * SR):])
    y = pedacos[0]
    for s in pedacos[1:]:
        s = s.copy(); n = min(240, len(y), len(s))
        y[-n:] = y[-n:] * np.linspace(1, 0, n); s[:n] *= np.linspace(0, 1, n)
        y = np.concatenate([y, s])
    fat = C["acelera"]
    y = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={fat}", "-f", "f32le", "-"], input=y.astype(np.float32).tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
    novo = lambda t: (t - sum(max(0, min(t, b) - a) for a, b in corta)) / fat
    A = json.load(open(f"voz/raw_{k}.json", encoding="utf-8"))
    ws, w, tag = [], "", False
    for ch, a, b in zip(A["characters"], A["character_start_times_seconds"], A["character_end_times_seconds"]):
        if ch == "[": tag = True
        if tag:  # marcação de emoção não vira legenda
            tag = ch != "]"
            continue
        if ch.isspace():
            if w: ws.append([w, novo(i0), novo(i1)]); w = ""
        else:
            if not w: i0 = a
            w += ch; i1 = b
    if w: ws.append([w, novo(i0), novo(i1)])
    on = np.where(np.array([np.sqrt((y[j:j + H] ** 2).mean()) for j in range(0, len(y) - H, H)]) > .004)[0]
    a, b = max(0, on[0] / 200 - .04), min(len(y) / SR, on[-1] / 200 + .16)
    y = y[int(a * SR):int(b * SR)].copy()
    n = int(.008 * SR); y[:n] *= np.linspace(0, 1, n); n = int(.05 * SR); y[-n:] *= np.linspace(1, 0, n)
    y *= .11 / np.sqrt((y[np.abs(y) > .01] ** 2).mean())
    return y, [[w, max(0, p - a), min(q - a, len(y) / SR)] for w, p, q in ws]


t, palavras, falas, clipes = 0, [], {}, []
for k, silencio in J["seq"]:
    y, ws = estimada(F[k]) if mudo else gravada(k)
    t += silencio
    d = len(y) / SR
    falas[k] = [round(t, 3), round(t + d, 3)]
    palavras += [dict(s="X", l=k, w=w, a=round(t + a, 3), b=round(t + b, 3)) for w, a, b in ws]
    clipes.append((t, y)); t += d
D = round(np.floor((t + J["fim"]) * 30) / 30, 4)
mx = np.zeros(int((D + .5) * SR), np.float32)
for v, y in clipes:
    i = int(v * SR); y = y[:len(mx) - i]; mx[i:i + len(y)] += y
os.makedirs("out", exist_ok=True)
with wave.open("out/voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mx * (0 if mudo else 1), -1, 1) * 32767).astype("<i2").tobytes())
boca = [round(min(1, float(np.sqrt((mx[int(k * SR / 60):int((k + 1) * SR / 60) + 200] ** 2).mean())) / .2), 2) for k in range(int(D * 60) + 1)]
Q = dict(dur=D, mudo=mudo, scenes={"X": [0, D]}, words=palavras, lines=falas, numeros=J.get("numeros", []),
         turn=[["C", a, b] for a, b in falas.values()], env={"C": boca})
json.dump(Q, open("cues.json", "w", encoding="utf-8"), ensure_ascii=False)
open("web/cues.js", "w", encoding="utf-8").write("window.CUES=" + json.dumps(Q, ensure_ascii=False) + ";")
print(f"{D:.1f} s, {len(palavras)} palavras, {len(palavras) / D:.1f} por segundo", "(ESTIMADO, sem voz)" if mudo else "")
print("  ".join(f"{k} {a:.2f}-{b:.2f}" for k, (a, b) in falas.items()))
