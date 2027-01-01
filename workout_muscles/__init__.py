"""Local workout maps. Nothing is fetched or uploaded on import or render."""
from collections import Counter
from collections.abc import Mapping
from html import escape
from importlib.resources import files
import json
from operator import index
from pathlib import Path

__all__ = ["exercises", "from_hevy", "from_hevy_rows", "workout_html", "workout_map"]
_resources = files(__package__)
_names = json.loads(_resources.joinpath("exercises.json").read_text(encoding="utf-8"))
_ids = {key.lower(): code for code, name in _names.items() for key in (code, name)}
_hevy = {
    "Bench Press (Barbell)": "Barbell_Bench_Press_-_Medium_Grip",
    "Bench Press (Dumbbell)": "Dumbbell_Bench_Press",
    "Squat (Barbell)": "Barbell_Squat",
    "Deadlift (Barbell)": "Barbell_Deadlift",
    "Romanian Deadlift (Barbell)": "Romanian_Deadlift",
    "Shoulder Press (Dumbbell)": "Dumbbell_Shoulder_Press",
    "Lateral Raise (Dumbbell)": "Side_Lateral_Raise",
    "Seated Cable Row - V Grip (Cable)": "Seated_Cable_Rows",
    "Seated Cable Row (Cable)": "Seated_Cable_Rows",
    "Bent Over Row (Barbell)": "Bent_Over_Barbell_Row",
    "Face Pull (Cable)": "Face_Pull",
    "Bicep Curl (Dumbbell)": "Dumbbell_Bicep_Curl",
    "Hammer Curl (Dumbbell)": "Hammer_Curls",
    "Triceps Pushdown (Cable)": "Triceps_Pushdown",
    "Pull Up": "Pullups",
    "Push Up": "Pushups",
}


def exercises():
    """Return a fresh dictionary of exercise IDs and display names."""
    return dict(_names)


def _normalize(sets, aliases=None):
    counts, missing = Counter(), []
    for label, amount in sets.items() if isinstance(sets, Mapping) else sets:
        if not isinstance(label, str) or not label.strip():
            raise ValueError("An exercise needs a name or ID.")
        key = (aliases or {}).get(label.strip(), label.strip())
        code = _ids.get(key.strip().lower()) if isinstance(key, str) else None
        if not code:
            missing.append(label)
            continue
        try:
            n = index(amount)
        except TypeError as exc:
            raise ValueError("Use whole numbers for set counts.") from exc
        if isinstance(amount, bool) or n < 1:
            raise ValueError("Use positive whole numbers for set counts.")
        counts[code] += n
    if missing:
        raise ValueError("Choose IDs from exercises() for: " + ", ".join(dict.fromkeys(missing)))
    if not counts or sum(counts.values()) > 2**53 - 1:
        raise ValueError("Provide at least one working set with a safe total count.")
    return list(counts.items())


def from_hevy_rows(rows, *, aliases=None):
    """Count one working set per CSV row in the caller's selection, skipping warmups."""
    counts = Counter()
    for row in rows:
        if not isinstance(row, Mapping) or not isinstance(row.get("set_type"), str) or not row["set_type"].strip():
            raise ValueError("Each row needs a set_type.")
        if row["set_type"].strip().lower() == "warmup":
            continue
        label = row.get("exercise_title")
        if not isinstance(label, str) or not label.strip():
            raise ValueError("Each working set needs an exercise_title.")
        counts[label.strip()] += 1
    return _normalize(counts, {**_hevy, **(aliases or {})})


def from_hevy(workout, *, aliases=None):
    """Accept one workout object from Hevy. No credentials or API requests."""
    if not isinstance(workout, Mapping) or not isinstance(workout.get("exercises"), list):
        raise ValueError("Pass one workout containing an exercises list.")

    def rows():
        for move in workout["exercises"]:
            if not isinstance(move, Mapping) or not isinstance(move.get("sets"), list):
                raise ValueError("Every exercise needs a sets list.")
            for entry in move["sets"]:
                if not isinstance(entry, Mapping):
                    raise ValueError("Every set needs a type.")
                yield {"exercise_title": move.get("title"), "set_type": entry.get("type")}
    return from_hevy_rows(rows(), aliases=aliases)


def workout_html(sets, *, compare=False, widget=None, layer="muscles"):
    """Build a self-contained HTML document. widget accepts a trusted local kit JS path."""
    pairs = _normalize(sets)
    if layer not in ("muscles", "deep") or (layer == "deep" and widget is None):
        raise ValueError("Use layer='muscles' or pass the kit widget for layer='deep'.")
    if compare and widget is not None:
        raise ValueError("The kit already has both layers. Remove compare=True.")
    source = Path(widget) if widget is not None else _resources.joinpath("workout-muscles.js")
    script = source.read_text(encoding="utf-8")
    if "</script" in script.lower():
        raise ValueError("Choose the original workout-muscles.js file.")
    data = escape(json.dumps(pairs), quote=True)
    opt = ' compare="python"' if compare else ""
    return (
        '<!doctype html><html lang="en"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>Workout muscle map</title><body style="margin:0">'
        f'<workout-muscles sets="{data}" layer="{layer}"{opt}></workout-muscles>'
        f'<script>{script}</script></body></html>'
    )


class _Map:
    def __init__(self, content, *, compare):
        self.html = content
        self._compare = compare

    def _repr_html_(self):
        # Only the built-in, opt-in comparison uses the trusted notebook origin.
        # An opaque srcdoc gives the nested web frame no usable origin. Keep offline
        # documents and any third-party script supplied by the caller isolated.
        policy = "" if self._compare else 'sandbox="allow-scripts" '
        return ('<iframe title="Workout muscle map" width="100%" height="940" '
                f'style="border:0" {policy}'
                f'srcdoc="{escape(self.html, quote=True)}"></iframe>')

    def save(self, filename):
        """Write a standalone document, including the selected widget."""
        Path(filename).write_text(self.html, encoding="utf-8")


def workout_map(sets, **options):
    """Display in a trusted Jupyter cell, or call .save('map.html')."""
    return _Map(workout_html(sets, **options), compare=bool(options.get("compare")))
