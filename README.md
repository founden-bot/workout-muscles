# Workout muscle maps for Streamlit, Jupyter and the web

Turn exercise names and working sets into an interactive front and back map. Tap a muscle to see which lifts contributed. Use your own set log, a Hevy workout object or a selection of CSV rows. The surface map runs locally with no account, dependencies or API calls.

[Change the sets in a live example](https://founden-bot.github.io/workout-muscles/examples/) · [Open the runnable notebook in Colab](https://colab.research.google.com/github/founden-bot/workout-muscles/blob/main/examples/workout.ipynb) · [Download the project](https://github.com/founden-bot/workout-muscles/releases/latest) · [Try the workout editor](https://humanome.co/muscle-map/workout?utm_source=workout-muscles&utm_medium=readme&utm_campaign=workout)

![Interactive front and back map of three sets of cable rows and two sets of face pulls](examples/workout.png)

## Python 3.10 or later

Install the wheel from this release or run `python -m pip install .` from the extracted source directory.

```sh
python -m pip install https://github.com/founden-bot/workout-muscles/releases/download/v1.0.1/workout_muscles-1.0.1-py3-none-any.whl
```

In a trusted Jupyter notebook, run this cell. In a script, open the saved HTML in a browser.

```python
from workout_muscles import workout_map
sets = {"Seated_Cable_Rows": 3, "Face_Pull": 2}
chart = workout_map(sets)
chart.save("my-session.html")
chart
```

**Check the math.** Expand the list and pick Rhomboids. Three rows contribute 3 points and two face pulls add 1.2. Change the pulls to three for 4.8 points. Each set contributes 1 for a main muscle, 0.6 for an assisting muscle or 0.3 for a light contribution. Colors are relative to the highest score across both layers. These are drawing weights. They ignore load, reps and effort, and cannot measure recovery or fatigue.

## In an existing Streamlit dashboard

```python
import streamlit as st
from workout_muscles import workout_html

rows = st.number_input("Cable row sets", 1, 99, 3)
st.iframe(workout_html({"Seated_Cable_Rows": rows, "Face_Pull": 2}, compare=True), height=960)
```

For a complete local dashboard, install Streamlit with `python -m pip install -U streamlit` and run `streamlit run examples/dashboard.py`. Try the included two-session CSV, select a session, then replace it with a Hevy export. Keep the dashboard on your own machine for private logs. A hosted dashboard processes uploaded CSV files on its server.

## Hevy or another workout log

```python
import csv
from workout_muscles import exercises, from_hevy_rows, workout_map
with open("examples/session.csv", encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))
one_session = [row for row in rows if row["start_time"] == rows[0]["start_time"]]
chart = workout_map(from_hevy_rows(one_session))
```

Each row needs `exercise_title` and `set_type`. For one [Hevy API](https://developers.hevy.com/) workout use `from_hevy(workout)` with its exercises, titles and set types. Both adapters count non-warmup sets once each. Common labels have explicit mappings in the Python source. Bench Press (Barbell) uses medium grip by default. Override a label with `aliases={"My row": "Seated_Cable_Rows"}`. Unmatched labels raise an error so a chart cannot silently omit part of a session. Use `exercises()` to list IDs and names. Other apps can pass a dictionary or pairs directly. Exercise names and IDs are case insensitive. Counts must be positive integers.

## Plain HTML

Open `examples/index.html` on disk or copy the widget beside a page in your app.

```html
<script src="workout-muscles.js"></script>
<workout-muscles sets='[["Seated_Cable_Rows",3],["Face_Pull",2]]'></workout-muscles>
```

Update `element.sets` with an array of pairs, read `element.breakdown` for totals, scores and skipped names, and listen for `muscle-select` to get `event.detail.id` and `event.detail.row`. Use `customElements.get("workout-muscles").exercises` to populate a picker.

## Decide whether you need the kit

The surface widget is free for commercial projects and works offline. For a live comparison, add the HTML attribute `compare` or pass `compare=True` in Python, then press **Preview deep muscles online**. This optional button loads a frame from humanome.co. Your browser passes the frame color levels and generic integration flags. The site records preview activity by environment and whether the example was used. Exercise names, counts and notes stay out of those requests. Use HTTP or HTTPS and permit humanome.co in frame-src. Only enable comparison in a trusted notebook. It uses the notebook origin for the built-in widget so the embedded web view can load. Sandboxed notebook hosts may block frames or links. Omit the option for a fully disconnected app.

The [Humanome offline kit](https://humanome.co/muscle-map/developers?utm_source=workout-muscles&utm_medium=readme&utm_campaign=workout#kit) costs $79 once. It adds shaded surface and deep views, editable artwork and a 3D model. Copy the kit's workout/workout-muscles.js over the starter script in your web project or place it next to dashboard.py. In Python use `workout_map(sets, widget="workout/workout-muscles.js", layer="deep")` instead of compare=True. Only pass trusted JavaScript you control. The same set counts, breakdown and selection events work with both.

## Credits and tests

Code under MIT. The artwork and its adaptations are CC BY-SA 4.0. Keep the credit in ARTWORK.md. Humanome derived the drawings from Z-Anatomy and BodyParts3D. Exercise names are from [free-exercise-db](https://github.com/yuhonas/free-exercise-db), with muscle contributions graded by Humanome with AI assistance. Run `python -m unittest discover -s tests` from the source directory.
