"""Écrit les nombres en toutes lettres : la voix en saute ou en change quand ils sont en chiffres."""
import re
from num2words import num2words

FEMININ = r"(?=\s+(?:heures?|minutes?|secondes?|voix|personnes?|fois|voitures?|places?)\b)"


def lettres(n):
    return num2words(int(n), lang="fr")


def decimales(d):
    zeros = len(d) - len(d.lstrip("0"))
    reste = [lettres(d)] if d.strip("0") else []
    return " ".join(["zéro"] * (zeros if reste else 1) + reste)


def en_lettres(t):
    t = re.sub(r"\bCAC\b", "Cac", t)
    t = re.sub(r"\b1er\b", "premier", t)
    t = re.sub(r"\b1re\b", "première", t)
    t = re.sub(r"(?<=\d)[ \u00a0\u202f](?=\d{3}\b)(?<!\d{4} )", "", t)      # 7 393 -> 7393
    t = re.sub(r"\b(\d+),(\d+)\b", lambda m: f"{lettres(m[1])} virgule {decimales(m[2])}", t)
    t = re.sub(r"\b(\d+)\b" + FEMININ, lambda m: re.sub(r"\bun$", "une", lettres(m[1])), t)
    return re.sub(r"\b\d+\b", lambda m: lettres(m[0]), t)
