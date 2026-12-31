#!/usr/bin/env python3
"""Procura defeitos de corte no vídeo pronto: quadro solto e salto forte.   python saltos.py out/video.mp4

Um corte de cena aparece como salto e é normal. Salto FORA de um corte, ou "quadro solto", é defeito: olhe o quadro.
"""
import subprocess, sys
import numpy as np

w, h = 54, 96
b = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", f"scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
F = np.frombuffer(b, np.uint8).reshape(-1, h, w, 3).astype(np.int16); N = len(F)
d = lambda a, c: np.abs(F[a] - F[c]).mean()
D = [0] + [d(i, i - 1) for i in range(1, N)]
print("saltos (s):", [round(i / 30, 2) for i in range(1, N) if D[i] > 9 and D[i] > 2.2 * max(D[i - 1], D[min(i + 1, N - 1)])])
print("quadro solto (s):", sorted({round(i / 30, 2) for g in (1, 2, 3) for i in range(1, N - g) if D[i] > 6 and D[i + g] > 6 and d(i - 1, i + g) < .55 * min(D[i], D[i + g])}))
print("emenda do fim com o começo:", round(float(d(N - 1, 0)), 1), "(quanto menor, mais redondo o looping)")
