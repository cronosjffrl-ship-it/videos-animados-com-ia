"""Transcreve falas em português no próprio computador, de graça.

Uso:
  python preparar.py --instalar --conferir-voz
  python transcrever.py voz/raw_a1.mp3 out/video.mp4
  (com --palavras, mostra o tempo de cada palavra)

Na primeira vez baixa o modelo (uns 500 MB). Se o download travar, defina HF_HUB_DISABLE_XET=1.
Serve só para conferir palavras cortadas. Nunca para gerar voz.
"""
import subprocess
import sys

import numpy as np
from faster_whisper import WhisperModel


def carrega_audio(caminho):
    pcm = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", caminho, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(pcm, np.int16).astype(np.float32) / 32768


def main():
    args = [a for a in sys.argv[1:] if a != "--palavras"]
    palavras = "--palavras" in sys.argv
    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    for caminho in args:
        segmentos, info = modelo.transcribe(carrega_audio(caminho), language="pt", word_timestamps=True)
        segmentos = list(segmentos)
        print(f"{caminho} ({info.duration:.1f} s): {' '.join(s.text.strip() for s in segmentos)}")
        if palavras:
            for s in segmentos:
                for w in s.words:
                    print(f"  {w.start:7.2f} {w.end:7.2f} {w.word.strip()}")


if __name__ == "__main__":
    main()
