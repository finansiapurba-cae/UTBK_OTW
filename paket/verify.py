"""Cek isi seluruh paket tanpa memasang pustaka tambahan."""
import json
from collections import Counter
from pathlib import Path
from html import unescape

HERE = Path(__file__).resolve().parent
SUBJECTS = ("pu", "ppu", "pbm", "pk", "lip", "lbi", "pm")
REQUIRED = Counter({subject: 10 for subject in SUBJECTS})


def normalize(value):
    # Capitalization and punctuation matter in writing and science questions.
    return " ".join(unescape(value).split())


def check():
    seen = set()
    for number in range(1, 101):
        rows = json.loads((HERE / f"{number}.json").read_text(encoding="utf-8"))
        if Counter(row["s"] for row in rows) != REQUIRED:
            raise ValueError(f"Paket {number}: pembagian subtes tidak sesuai")
        for position, row in enumerate(rows, 1):
            label = f"Paket {number}, soal {position}"
            if not all(isinstance(row.get(k), str) and row[k].strip() for k in ("t", "q", "e")):
                raise ValueError(f"{label}: teks atau pembahasan kosong")
            choices = row["o"]
            if not isinstance(choices, list) or len(choices) != 5 or not all(isinstance(c,str) and c.strip() for c in choices):
                raise ValueError(f"{label}: perlu lima pilihan berisi teks")
            if type(row["a"]) is not int or not 0 <= row["a"] < len(choices):
                raise ValueError(f"{label}: kunci di luar pilihan")
            choices = tuple(sorted(normalize(c) for c in choices))
            if len(set(choices)) != 5:
                raise ValueError(f"{label}: dua pilihan sama")
            key = (normalize(row.get("p","")), normalize(row["q"]), choices)
            if key in seen:
                raise ValueError(f"{label}: soal muncul dua kali")
            seen.add(key)
    print(f"100 paket, {len(seen)} soal. Semua paket memuat 10 soal per subtes.")


if __name__ == "__main__":
    check()
