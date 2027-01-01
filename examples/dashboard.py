"""Run locally with streamlit run examples/dashboard.py."""
import csv
from io import StringIO
from pathlib import Path

import streamlit as st
from workout_muscles import exercises, from_hevy_rows, workout_html

st.set_page_config(page_title="Workout muscle map")
st.title("Which muscles did I train?")
st.caption("Run locally for private logs. Uploaded CSV files are read by your Streamlit server.")
log = st.file_uploader("Hevy CSV export", type="csv")
catalog = exercises()
if log is None:
    moves = st.multiselect("Exercises", list(catalog), default=["Seated_Cable_Rows", "Face_Pull"],
                           format_func=catalog.get)
    sets = {code: st.number_input(catalog[code] + " sets", 1, 99,
                                  2 if code == "Face_Pull" else 3, key=code) for code in moves}
    if not sets:
        st.info("Choose an exercise to start.")
        st.stop()
else:
    try:
        reader = csv.DictReader(StringIO(log.getvalue().decode("utf-8-sig")))
        if not {"exercise_title", "set_type", "start_time"} <= set(reader.fieldnames or []):
            raise ValueError("Expected exercise_title, set_type and start_time columns.")
        sessions = {}
        for row in reader:
            if not row.get("start_time"):
                raise ValueError("A set is missing its start time.")
            sessions.setdefault(row["start_time"], []).append(row)
        if not sessions:
            raise ValueError("The file contains no sets.")
        session = st.selectbox("Session start", list(sessions))
        rows = sessions[session]
        aliases = {}
        for title in dict.fromkeys(r["exercise_title"] for r in rows):
            if not title:
                raise ValueError("An exercise title is missing.")
            try:
                from_hevy_rows([dict(exercise_title=title, set_type="normal")])
            except ValueError:
                aliases[title] = st.selectbox("Match " + title, list(catalog), index=None,
                                               format_func=catalog.get)
        if None in aliases.values():
            st.info("Match each custom lift to see the full session.")
            st.stop()
        sets = from_hevy_rows(rows, aliases=aliases)
    except (ValueError, csv.Error) as error:
        st.error(str(error))
        st.stop()
kit = Path(__file__).with_name("workout-muscles.js")
options = {"widget": kit} if kit.exists() else {"compare": True}
content = workout_html(sets, **options)
st.iframe(content, height=960)
st.download_button("Save offline HTML", workout_html(sets, widget=kit if kit.exists() else None),
                   file_name="workout.html", mime="text/html")
