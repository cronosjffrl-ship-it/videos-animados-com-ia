#!/usr/bin/env python3
"""Cria efeitos sonoros simples por matemática, de graça e sem direitos de ninguém, em sfx/.

  python efeitos.py                                       pop, vup, batida, toc, tec, plim, risco, bolha, splash
  python efeitos.py --elevenlabs range "slow wooden creak, close, dry" 3
        gera sfx/range.mp3 na SUA conta (medimos cerca de 10 créditos por segundo)
"""
import json, os, sys, urllib.request, wave
import numpy as np

SR = 48000
os.makedirs("sfx", exist_ok=True)
if "--elevenlabs" in sys.argv:
    nome, desc, seg = sys.argv[sys.argv.index("--elevenlabs") + 1:][:3]
    r = urllib.request.Request("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128",
                               json.dumps(dict(text=desc, duration_seconds=max(.5, float(seg)), prompt_influence=.6)).encode(),
                               {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    open(f"sfx/{nome}.mp3", "wb").write(urllib.request.urlopen(r, timeout=90).read())
    sys.exit(print(f"sfx/{nome}.mp3 pronto"))
rg = np.random.default_rng(3)
T = lambda d: np.arange(int(d * SR)) / SR
tom = lambda f: np.sin(2 * np.pi * np.cumsum(f) / SR)


def ruido(n, lo, hi):
    f = np.fft.rfft(rg.standard_normal(n)); q = np.fft.rfftfreq(n, 1 / SR)
    x = np.fft.irfft(f * np.exp(-((np.log(q + 1) - np.log((lo * hi) ** .5)) / (np.log(hi / lo) / 2)) ** 2), n)
    return x / np.abs(x).max()


t = T(.14); S = {"pop": tom(260 + 620 * (t / .14) ** .5) * np.exp(-t * 28)}
t = T(.32); S["vup"] = ruido(len(t), 500, 4200) * np.sin(np.pi * t / .32) ** 2.2
t = T(.45); S["batida"] = tom(55 + 95 * np.exp(-t * 30)) * np.exp(-t * 11) + .35 * ruido(len(t), 200, 1800) * np.exp(-t * 60)
t = T(.18); S["toc"] = (tom(0 * t + 620) + .5 * tom(0 * t + 1480)) * np.exp(-t * 45) + .3 * ruido(len(t), 800, 5000) * np.exp(-t * 160)
t = T(.05); S["tec"] = ruido(len(t), 1800, 7000) * np.exp(-t * 130)
t = T(.9); S["plim"] = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * q) for f, a, q in ((1318.5, 1, 5), (2637, .45, 7), (3951, .2, 10)))
t = T(.22); S["risco"] = ruido(len(t), 1500, 6000) * np.sin(np.pi * t / .22) * (.6 + .4 * np.sin(2 * np.pi * 38 * t))
t = T(.17); S["bolha"] = tom(300 + 460 * (t / .17) ** 1.6) * np.sin(np.pi * t / .17) ** .6
t = T(.8); S["splash"] = ruido(len(t), 400, 5000) * np.minimum(1, t / .01) * np.exp(-t * 6) + .5 * tom(90 + 80 * np.exp(-t * 20)) * np.exp(-t * 14)
for n, x in S.items():
    x = x / np.abs(x).max() * .8; k = int(.004 * SR); x[-k:] *= np.linspace(1, 0, k)
    with wave.open(f"sfx/{n}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())
print("sfx/:", ", ".join(S))
