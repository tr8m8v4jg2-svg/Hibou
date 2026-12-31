"""Finition commune : silences, vitesse et volume identiques pour toutes les phrases."""
import subprocess
import tempfile
from pathlib import Path

import librosa
import numpy as np
import soundfile as sf

SR = 48000
TEMPO = 0.92      # un peu plus posé que la prise brute
VOLUME = -13.0    # dBFS efficaces de la parole, soit environ -15 LUFS


def groupes(y, ecart=0.2, seuil=35):
    """Passages parlés [début, fin], séparés par au moins `ecart` secondes."""
    iv = librosa.effects.split(y, top_db=seuil, frame_length=2048, hop_length=512)
    g = [list(iv[0])]
    for a, b in iv[1:]:
        if a - g[-1][1] < ecart * SR:
            g[-1][1] = b
        else:
            g.append([a, b])
    return [x for x in g if x[1] - x[0] > 0.08 * SR]


def ralentir(y, tempo=TEMPO):
    with tempfile.TemporaryDirectory() as d:
        a, b = Path(d) / "a.wav", Path(d) / "b.wav"
        sf.write(a, y, SR, subtype="FLOAT")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-af",
                        f"rubberband=tempo={tempo}:formant=preserved", "-c:a", "pcm_f32le", b], check=True)
        return sf.read(b, dtype="float32")[0]


def fondu(y, entree=0.01, sortie=0.05):
    y = y.copy()
    n, m = int(entree * SR), int(sortie * SR)
    y[:n] *= np.linspace(0, 1, n)
    y[-m:] *= np.linspace(1, 0, m)
    return y


def volume(y):
    """Rapproche le volume des passages entre eux, puis règle l'ensemble."""
    g = groupes(y)
    db = np.array([10 * np.log10((y[a:b] ** 2).mean()) for a, b in g])
    m = np.median(db)
    xs, gs = [], []
    for (a, b), d in zip(g, db):
        k = float(np.clip(0.6 * (m - d), -4, 4))
        xs += [a, b]
        gs += [k, k]
    y = y * 10 ** (np.interp(np.arange(len(y)), xs, gs) / 20)
    e = np.concatenate([y[a:b] for a, b in g])
    return (y * 10 ** ((VOLUME - 10 * np.log10((e ** 2).mean())) / 20)).astype("float32")


def ecrire(y, chemin):
    with tempfile.TemporaryDirectory() as d:
        a = Path(d) / "a.wav"
        sf.write(a, y, SR, subtype="FLOAT")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a, "-af", "alimiter=limit=0.8:level=false",
                        "-ar", str(SR), "-ac", "1", "-b:a", "64k", str(chemin)], check=True)
