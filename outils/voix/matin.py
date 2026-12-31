"""Enregistre la lettre du jour de chaque lecteur, morceau par morceau, et la publie sur la branche « voix ».

Usage : python matin.py [--sans-publier dossier] [--date AAAA-MM-JJ] [--limite HH:MM]

Attend les missives du jour sur main, puis lit data/lecture/<lecteur>-complet.txt.
Chaque morceau est publié dès qu'il est prêt : l'appli fait lire par le téléphone ceux qui manquent.
La branche « voix » ne garde que le jour même (un seul commit, remplacé), pour que le dépôt ne grossisse pas.
"""
import argparse
import json
import re
import shutil
import subprocess
import tempfile
import time
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ICI = Path(__file__).resolve().parent
DEPOT = ICI.parent.parent
PARIS = ZoneInfo("Europe/Paris")
TEXTE_REFERENCE = (
    "Content de te retrouver. On y va doucement, à ton rythme. Squat. Pieds écartés, dos droit, "
    "genoux dans l'axe des pieds. Descends les fesses en arrière, puis souffle en remontant."
)
MAX = 220   # signes par prise : au-delà, la voix dérive
PAUSE = 0.45
AUTEUR = ["-c", "user.name=tr8m8v4jg2-svg", "-c", "user.email=tr8m8v4jg2-svg@users.noreply.github.com"]


def git(*a, cwd=DEPOT):
    return subprocess.run(["git", *a], cwd=cwd, check=True, capture_output=True, text=True).stdout


def couper(texte):
    """Un paragraphe donne un morceau, lui-même coupé en prises d'une ou plusieurs phrases entières."""
    morceaux = []
    for p in (x.strip() for x in texte.split("\n")):
        if not p:
            continue
        prises = [""]
        for ph in re.split(r"(?<=[.!?])\s+", p):
            if prises[-1] and len(prises[-1]) + len(ph) > MAX:
                prises.append("")
            prises[-1] = f"{prises[-1]} {ph}".strip()
        morceaux.append({"texte": p, "prises": prises})
    return morceaux


def attendre(date, limite):
    while True:
        git("fetch", "-q", "origin", "main")
        if json.loads(git("show", "origin/main:data/missives.json"))["date"] == date:
            return
        if datetime.now(PARIS).strftime("%H:%M") >= limite:
            raise SystemExit(f"Pas de missives du {date} à {limite} : rien à enregistrer.")
        time.sleep(20)


def publier(dossier, date):
    with tempfile.TemporaryDirectory() as d:
        shutil.copytree(dossier, d, dirs_exist_ok=True)
        git("init", "-q", "-b", "voix", cwd=d)
        git("add", "-A", cwd=d)
        git(*AUTEUR, "commit", "-q", "-m", f"Voix du {date}", cwd=d)
        git("push", "-q", "--force", git("remote", "get-url", "origin").strip(), "voix", cwd=d)


def charger():
    import torch
    if not hasattr(torch.jit, "script"):
        torch.jit.script = lambda f, *a, **k: f
    from voxcpm import VoxCPM
    from nombres import en_lettres
    torch.set_num_threads(4)
    modele = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, optimize=False)
    analyser, memoire = modele.tts_model.build_prompt_cache, {}

    def une_fois(*a, **o):   # la référence est la même partout : analysée une seule fois
        cle = repr((a, sorted(o.items())))
        if cle not in memoire:
            memoire[cle] = analyser(*a, **o)
        return memoire[cle]

    modele.tts_model.build_prompt_cache = une_fois
    ref = str(ICI / "reference" / "reference-coach.wav")

    def dire(texte):
        texte = en_lettres(texte)   # le manifeste garde les chiffres
        for graine in (1, 2):
            torch.manual_seed(graine)
            y = modele.generate(text=texte, reference_wav_path=ref, prompt_wav_path=ref, prompt_text=TEXTE_REFERENCE,
                                cfg_value=2.0, inference_timesteps=10, max_len=int(6.3 * (1.5 + len(texte) / 11)))
            debit = len(texte) / (len(y) / modele.tts_model.sample_rate)
            if 8 <= debit <= 24:    # signes par seconde : hors de là, phrase tronquée ou répétée
                return y, modele.tts_model.sample_rate
        return None, None
    return dire


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--sans-publier", type=Path)
    p.add_argument("--date", default=datetime.now(PARIS).strftime("%Y-%m-%d"))
    p.add_argument("--limite", default="06:40")
    a = p.parse_args()
    dire = charger()                 # pendant que les missives s'écrivent
    attendre(a.date, a.limite)
    import librosa
    import numpy as np
    import son
    sortie = a.sans_publier or Path(tempfile.mkdtemp())
    sortie.mkdir(parents=True, exist_ok=True)
    debut, total = time.time(), 0.0
    for lecteur in json.loads(git("show", "origin/main:config/lecteurs.json"))["lecteurs"]:
        nom = lecteur["fichier"].removesuffix(".txt")
        morceaux = couper(git("show", f"origin/main:data/lecture/{nom}-complet.txt"))
        manifeste = {"date": a.date, "morceaux": [{"texte": m["texte"], "son": None} for m in morceaux]}
        for i, m in enumerate(morceaux):
            sons = []
            for prise in m["prises"]:
                y, sr = dire(prise)
                if y is None:
                    break
                sons += [librosa.resample(np.asarray(y, dtype="float32"), orig_sr=sr, target_sr=son.SR), np.zeros(int(PAUSE * son.SR), "float32")]
            if y is None:
                print(f"MANQUÉ {i + 1}/{len(morceaux)} : lu par le téléphone", flush=True)
                continue
            y = son.fondu(son.volume(son.ralentir(np.concatenate(sons))))
            fichier = f"{nom}-{a.date}-{i:02d}.mp3"
            son.ecrire(y, sortie / fichier)
            duree = len(y) / son.SR
            total += duree
            manifeste["morceaux"][i].update(son=fichier, duree=round(duree, 2))
            (sortie / f"{nom}.json").write_text(json.dumps(manifeste, ensure_ascii=False), encoding="utf-8")
            if not a.sans_publier:
                publier(sortie, a.date)
            print(f"FAIT {i + 1}/{len(morceaux)} {duree:.1f} s, total {total:.0f} s de voix en {time.time() - debut:.0f} s", flush=True)


if __name__ == "__main__":
    main()
