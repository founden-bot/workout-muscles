import tempfile
import unittest
from pathlib import Path
from workout_muscles import exercises, from_hevy, from_hevy_rows, workout_html, workout_map


class MapTests(unittest.TestCase):
    def test_sessions(self):
        workout = {"notes": "private text", "exercises": [
            {"title": "Squat (Barbell)", "sets": [{"type": "warmup"}, {"type": "normal"}]},
            {"title": "My squat", "sets": [{"type": "failure"}, {"type": "dropset"}]},
        ]}
        with self.assertRaisesRegex(ValueError, "My squat"):
            from_hevy(workout)
        pairs = from_hevy(workout, aliases={"My squat": "Barbell Squat"})
        self.assertEqual(pairs, [("Barbell_Squat", 3)])
        self.assertNotIn("private text", workout_html(pairs))

    def test_csv_rows(self):
        self.assertEqual(from_hevy_rows([
            {"exercise_title": "Face Pull (Cable)", "set_type": "warmup"},
            {"exercise_title": "Face Pull (Cable)", "set_type": "normal"}
        ]), [("Face_Pull", 1)])
        with self.assertRaises(ValueError):
            from_hevy_rows([{"exercise_title": "Squat (Barbell)"}])

    def test_no_partial_data(self):
        for bad in [0, -1, 0.4, "2", True, 2**53]:
            with self.assertRaises(ValueError):
                workout_html({"Pullups": bad})
        with self.assertRaises(ValueError):
            workout_html([("Pullups", 2), ("<script>", 1)])
        with self.assertRaises(ValueError):
            workout_html([], compare=True)
        with self.assertRaises(ValueError):
            workout_html({"Face_Pull": 2}, layer="deep")

    def test_document(self):
        result = workout_map([("Face_Pull", 1), ("face pull", 2)])
        self.assertIn('[&quot;Face_Pull&quot;, 3]', result.html)
        self.assertNotIn(' compare="python"', result.html)
        self.assertIn('sandbox=', result._repr_html_())
        opted_in = workout_map({"Face_Pull": 2}, compare=True)
        self.assertIn(' compare="python"', opted_in.html)
        self.assertNotIn(" sandbox=", opted_in._repr_html_().split("srcdoc=",1)[0])
        with self.assertRaises(ValueError):
            workout_map({"Face_Pull": 2}, compare=True, widget="custom.js")
        with tempfile.TemporaryDirectory() as d:
            filename = Path(d) / "map.html"
            result.save(filename)
            self.assertEqual(filename.read_text(encoding="utf-8"), result.html)

    def test_exercises(self):
        self.assertGreater(len(exercises()), 800)
        for key, name in exercises().items():
            self.assertEqual(from_hevy_rows([{"exercise_title": name, "set_type": "normal"}])[0][0], key)
