/*! Humanome. Artwork CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), adapted from Z-Anatomy and BodyParts3D.
MIT License

Copyright (c) 2026 Humanome (the code; the shapes of the body are artwork under CC BY-SA 4.0, see ARTWORK.md)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // src/lib/muscle-map/names.ts
  var REGIONS = [
    { "id": "upper-chest", "name": "Upper chest (pectoralis major, collarbone part)", "groups": ["chest"] },
    { "id": "mid-chest", "name": "Chest (pectoralis major)", "groups": ["chest"] },
    { "id": "pectoralis-minor", "name": "Pectoralis minor", "groups": ["chest"] },
    { "id": "front-deltoid", "name": "Front deltoid", "groups": ["deltoids"] },
    { "id": "side-deltoid", "name": "Side deltoid", "groups": ["deltoids"] },
    { "id": "rear-deltoid", "name": "Rear deltoid", "groups": ["deltoids"] },
    { "id": "upper-trapezius", "name": "Upper trapezius", "groups": ["trapezius"] },
    { "id": "middle-trapezius", "name": "Middle trapezius", "groups": ["trapezius"] },
    { "id": "lower-trapezius", "name": "Lower trapezius", "groups": ["trapezius"] },
    { "id": "latissimus-dorsi", "name": "Latissimus dorsi (lats)", "groups": ["upper-back"] },
    { "id": "supraspinatus", "name": "Supraspinatus", "groups": ["rotator-cuff"] },
    { "id": "infraspinatus", "name": "Infraspinatus", "groups": ["rotator-cuff", "upper-back"] },
    { "id": "teres-minor", "name": "Teres minor", "groups": ["rotator-cuff", "upper-back"] },
    { "id": "subscapularis", "name": "Subscapularis", "groups": ["rotator-cuff"] },
    { "id": "teres-major", "name": "Teres major", "groups": ["upper-back"] },
    { "id": "rhomboids", "name": "Rhomboids", "groups": ["upper-back"] },
    { "id": "levator-scapulae", "name": "Levator scapulae", "groups": ["neck", "upper-back"] },
    { "id": "erector-spinae", "name": "Erector spinae", "groups": ["lower-back", "core"] },
    { "id": "quadratus-lumborum", "name": "Quadratus lumborum", "groups": ["lower-back", "core"] },
    { "id": "biceps-long-head", "name": "Biceps, long head", "groups": ["biceps"] },
    { "id": "biceps-short-head", "name": "Biceps, short head", "groups": ["biceps"] },
    { "id": "brachialis", "name": "Brachialis", "groups": ["biceps"] },
    { "id": "coracobrachialis", "name": "Coracobrachialis", "groups": [] },
    { "id": "triceps-long-head", "name": "Triceps, long head", "groups": ["triceps"] },
    { "id": "triceps-lateral-head", "name": "Triceps, lateral head", "groups": ["triceps"] },
    { "id": "triceps-medial-head", "name": "Triceps, medial head", "groups": ["triceps"] },
    { "id": "brachioradialis", "name": "Brachioradialis", "groups": ["forearms"] },
    { "id": "wrist-flexors", "name": "Wrist and finger flexors", "groups": ["forearms"] },
    { "id": "pronators", "name": "Pronators", "groups": ["forearms"] },
    { "id": "wrist-extensors", "name": "Wrist and finger extensors", "groups": ["forearms"] },
    { "id": "upper-abs", "name": "Upper abs (rectus abdominis)", "groups": ["abs", "core"] },
    { "id": "lower-abs", "name": "Lower abs (rectus abdominis)", "groups": ["abs", "core"] },
    { "id": "obliques", "name": "Obliques (external oblique)", "groups": ["obliques", "core"] },
    { "id": "transversus-abdominis", "name": "Transversus abdominis (deep core)", "groups": ["abs", "core"] },
    { "id": "serratus-anterior", "name": "Serratus anterior", "groups": ["serratus", "core"] },
    { "id": "intercostals", "name": "Intercostals (between the ribs)", "groups": ["ribs"] },
    { "id": "sternocleidomastoid", "name": "Sternocleidomastoid", "groups": ["neck"] },
    { "id": "deep-neck", "name": "Deep neck muscles", "groups": ["neck"] },
    { "id": "gluteus-maximus", "name": "Gluteus maximus", "groups": ["glutes"] },
    { "id": "gluteus-medius", "name": "Gluteus medius", "groups": ["glutes", "abductors"] },
    { "id": "gluteus-minimus", "name": "Gluteus minimus", "groups": ["glutes", "abductors"] },
    { "id": "deep-hip-rotators", "name": "Piriformis and deep hip rotators", "groups": ["glutes"] },
    { "id": "tensor-fasciae-latae", "name": "Tensor fasciae latae", "groups": ["abductors", "hip-flexors"] },
    { "id": "iliopsoas", "name": "Iliopsoas (deep hip flexor)", "groups": ["hip-flexors"] },
    { "id": "sartorius", "name": "Sartorius", "groups": ["hip-flexors"] },
    { "id": "rectus-femoris", "name": "Rectus femoris", "groups": ["quadriceps", "hip-flexors"] },
    { "id": "vastus-lateralis", "name": "Vastus lateralis (outer quad)", "groups": ["quadriceps"] },
    { "id": "vastus-medialis", "name": "Vastus medialis (inner quad)", "groups": ["quadriceps"] },
    { "id": "vastus-intermedius", "name": "Vastus intermedius", "groups": ["quadriceps"] },
    { "id": "main-adductors", "name": "Adductors (longus, brevis, magnus)", "groups": ["adductors"] },
    { "id": "gracilis", "name": "Gracilis", "groups": ["adductors"] },
    { "id": "biceps-femoris", "name": "Biceps femoris", "groups": ["hamstrings"] },
    { "id": "semitendinosus", "name": "Semitendinosus", "groups": ["hamstrings"] },
    { "id": "semimembranosus", "name": "Semimembranosus", "groups": ["hamstrings"] },
    { "id": "calf-medial-head", "name": "Calf, inner head (gastrocnemius)", "groups": ["calves"] },
    { "id": "calf-lateral-head", "name": "Calf, outer head (gastrocnemius)", "groups": ["calves"] },
    { "id": "soleus", "name": "Soleus", "groups": ["calves"] },
    { "id": "popliteus", "name": "Popliteus", "groups": ["calves"] },
    { "id": "deep-calf", "name": "Deep calf muscles", "groups": ["calves"] },
    { "id": "tibialis-anterior", "name": "Tibialis anterior (shin)", "groups": ["shins"] },
    { "id": "toe-extensors", "name": "Toe extensors", "groups": ["shins"] },
    { "id": "fibularis", "name": "Fibularis (outer shin)", "groups": ["shins"] },
    { "id": "iliotibial-band", "name": "Iliotibial band (IT band)", "groups": ["tendons"] },
    { "id": "achilles-tendon", "name": "Achilles tendon", "groups": ["tendons"] },
    { "id": "hands", "name": "Hands", "groups": [] },
    { "id": "feet", "name": "Feet", "groups": [] },
    { "id": "knees", "name": "Knees", "groups": [] },
    { "id": "head", "name": "Head", "groups": [] },
    { "id": "fingers", "name": "Fingers", "groups": [] },
    { "id": "palm", "name": "Palm", "groups": [] },
    { "id": "back-of-hand", "name": "Back of the hand", "groups": [] },
    { "id": "wrist", "name": "Wrist", "groups": [] },
    { "id": "toes", "name": "Toes", "groups": [] },
    { "id": "heel", "name": "Heel", "groups": [] },
    { "id": "foot", "name": "Foot", "groups": [] },
    { "id": "ankle", "name": "Ankle", "groups": [] },
    { "id": "forehead", "name": "Forehead", "groups": [] },
    { "id": "eyes", "name": "Eyes", "groups": [] },
    { "id": "nose", "name": "Nose", "groups": [] },
    { "id": "jaw", "name": "Mouth and jaw", "groups": [] },
    { "id": "cheek", "name": "Cheek", "groups": [] },
    { "id": "temple", "name": "Temple", "groups": [] },
    { "id": "ear", "name": "Ear", "groups": [] },
    { "id": "top-of-head", "name": "Top of the head", "groups": [] },
    { "id": "back-of-head", "name": "Back of the head", "groups": [] },
    { "id": "front-of-neck", "name": "Front of the neck", "groups": [] },
    { "id": "side-of-neck", "name": "Side of the neck", "groups": [] },
    { "id": "back-of-neck", "name": "Back of the neck", "groups": [] },
    { "id": "collarbone", "name": "Collarbone", "groups": [] },
    { "id": "shoulder", "name": "Shoulder", "groups": [] },
    { "id": "breastbone", "name": "Breastbone", "groups": [] },
    { "id": "chest", "name": "Chest", "groups": [] },
    { "id": "ribs", "name": "Ribs, below and beside the chest", "groups": [] },
    { "id": "upper-belly", "name": "Upper belly", "groups": [] },
    { "id": "belly", "name": "Belly", "groups": [] },
    { "id": "flank", "name": "Side of the belly", "groups": [] },
    { "id": "lower-belly", "name": "Lower belly", "groups": [] },
    { "id": "groin", "name": "Groin", "groups": [] },
    { "id": "shoulder-blade", "name": "Shoulder blade", "groups": [] },
    { "id": "upper-back", "name": "Upper back", "groups": [] },
    { "id": "middle-back", "name": "Middle back", "groups": [] },
    { "id": "spine", "name": "Spine", "groups": [] },
    { "id": "lower-back", "name": "Lower back", "groups": [] },
    { "id": "tailbone", "name": "Sacrum and tailbone", "groups": [] },
    { "id": "buttock", "name": "Buttock", "groups": [] },
    { "id": "hip", "name": "Hip", "groups": [] },
    { "id": "front-of-arm", "name": "Front of the upper arm", "groups": [] },
    { "id": "back-of-arm", "name": "Back of the upper arm", "groups": [] },
    { "id": "elbow-crease", "name": "Inside of the elbow", "groups": [] },
    { "id": "elbow", "name": "Elbow", "groups": [] },
    { "id": "front-of-forearm", "name": "Front of the forearm", "groups": [] },
    { "id": "back-of-forearm", "name": "Back of the forearm", "groups": [] },
    { "id": "front-of-thigh", "name": "Front of the thigh", "groups": [] },
    { "id": "back-of-thigh", "name": "Back of the thigh", "groups": [] },
    { "id": "knee", "name": "Knee", "groups": [] },
    { "id": "back-of-knee", "name": "Back of the knee", "groups": [] },
    { "id": "shin", "name": "Shin", "groups": [] },
    { "id": "calf", "name": "Calf", "groups": [] }
  ];
  var ALIASES = {
    "abdominals": ["abs"],
    "abdominal": ["abs"],
    "ab": ["abs"],
    "rectus-abdominis": ["upper-abs", "lower-abs"],
    "obliquus-externus-abdominis": ["obliques"],
    "oblique": ["obliques"],
    "waist": ["abs", "obliques"],
    "stomach": ["abs"],
    "pectorals": ["upper-chest", "mid-chest"],
    "pecs": ["upper-chest", "mid-chest"],
    "pectoralis-major": ["upper-chest", "mid-chest"],
    "lower-chest": ["mid-chest"],
    "middle-chest": ["mid-chest"],
    "shoulders": ["deltoids"],
    "shoulder": ["deltoids"],
    "delts": ["deltoids"],
    "deltoid": ["deltoids"],
    "anterior-deltoid": ["front-deltoid"],
    "front-delts": ["front-deltoid"],
    "front-delt": ["front-deltoid"],
    "front-deltoids": ["front-deltoid"],
    "lateral-deltoid": ["side-deltoid"],
    "side-delts": ["side-deltoid"],
    "side-delt": ["side-deltoid"],
    "side-deltoids": ["side-deltoid"],
    "lateral-delts": ["side-deltoid"],
    "medial-deltoid": ["side-deltoid"],
    "middle-deltoid": ["side-deltoid"],
    "posterior-deltoid": ["rear-deltoid"],
    "rear-delts": ["rear-deltoid"],
    "rear-delt": ["rear-deltoid"],
    "rear-deltoids": ["rear-deltoid"],
    "back-deltoids": ["rear-deltoid"],
    "traps": ["trapezius"],
    "trap": ["trapezius"],
    "upper-traps": ["upper-trapezius"],
    "middle-traps": ["middle-trapezius"],
    "mid-traps": ["middle-trapezius"],
    "lower-traps": ["lower-trapezius"],
    "lats": ["latissimus-dorsi"],
    "lat": ["latissimus-dorsi"],
    "back": ["upper-back", "trapezius", "lower-back"],
    "middle-back": ["middle-trapezius", "lower-trapezius", "rhomboids"],
    "mid-back": ["middle-trapezius", "lower-trapezius", "rhomboids"],
    "rhomboid": ["rhomboids"],
    "teres": ["teres-major", "teres-minor"],
    "spine": ["erector-spinae"],
    "erectors": ["erector-spinae"],
    "spinal-erectors": ["erector-spinae"],
    "biceps-brachii": ["biceps-long-head", "biceps-short-head"],
    "bicep": ["biceps"],
    "triceps-brachii": ["triceps"],
    "tricep": ["triceps"],
    "forearm": ["forearms"],
    "grip-muscles": ["forearms"],
    "grip": ["forearms"],
    "wrists": ["wrist"],
    "wrist-flexor": ["wrist-flexors"],
    "wrist-extensor": ["wrist-extensors"],
    "upper-arms": ["biceps", "triceps"],
    "arms": ["biceps", "triceps", "forearms"],
    "lower-arms": ["forearms"],
    "gluteal": ["glutes"],
    "glute": ["glutes"],
    "butt": ["glutes"],
    "abductor": ["abductors"],
    "adductor": ["adductors"],
    "inner-thigh": ["adductors"],
    "inner-thighs": ["adductors"],
    "hip-abductors": ["abductors"],
    "hip-adductors": ["adductors"],
    "psoas": ["iliopsoas"],
    "hip-flexor": ["hip-flexors"],
    "it-band": ["iliotibial-band"],
    "quads": ["quadriceps"],
    "quad": ["quadriceps"],
    "quadriceps-femoris": ["quadriceps"],
    "hamstring": ["hamstrings"],
    "hams": ["hamstrings"],
    "upper-legs": ["quadriceps", "hamstrings", "adductors"],
    "thighs": ["quadriceps", "hamstrings", "adductors"],
    "legs": ["quadriceps", "hamstrings", "adductors", "calves", "shins"],
    "calf": ["calves"],
    "gastrocnemius": ["calf-medial-head", "calf-lateral-head"],
    "tibialis": ["tibialis-anterior"],
    "shin": ["shins"],
    "ankles": ["ankle"],
    "lower-legs": ["calves", "shins"],
    "achilles": ["achilles-tendon"],
    "peroneals": ["fibularis"],
    "serratus": ["serratus-anterior"]
  };

  // src/lib/muscle-map/core.ts
  var COLORS = ["#f7c3b5", "#e2452f"];
  var BASE = "#cfc6bf";
  var BODY = "#e9e4df";
  var SHADED = { base: "#cba99d", body: "#e0d9d1" };
  var PLAIN = /* @__PURE__ */ new Set(["head", "hands", "feet", "knees", "iliotibial-band", "achilles-tendon"]);
  var NAMES = new Map(REGIONS.map((r) => [r.id, r.name]));
  var regionName = (id) => NAMES.get(id) ?? id;
  var slug = (key) => key.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var GROUPS = /* @__PURE__ */ new Map();
  for (const r of REGIONS) for (const g of r.groups) GROUPS.set(g, [...GROUPS.get(g) ?? [], r.id]);
  var groups = () => Object.fromEntries(GROUPS);
  function find(key) {
    const k = slug(key);
    const own = NAMES.has(k) ? [k] : [];
    const listed = (ALIASES[k] ?? []).flatMap((t) => GROUPS.get(t) ?? [t]);
    return [.../* @__PURE__ */ new Set([...own, ...GROUPS.get(k) ?? [], ...listed])];
  }
  var hex = (c) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
    if (!m) return null;
    const s = m[1].length === 3 ? [...m[1]].map((x) => x + x).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
  };
  function colorAt(level, colors = COLORS) {
    if (colors.length < 2) return colors[0] ?? COLORS[1];
    const at = Math.min(1, Math.max(0, level)) * (colors.length - 1);
    const i = Math.min(colors.length - 2, Math.floor(at));
    const a = hex(colors[i]), b = hex(colors[i + 1]);
    if (!a || !b) return colors[Math.round(at)];
    return `#${a.map((v, k) => Math.round(v + (b[k] - v) * (at - i)).toString(16).padStart(2, "0")).join("")}`;
  }
  function paint(map, { highlight = {}, max = 1, colors = COLORS, base = BASE, body = BODY } = {}) {
    const set = { left: /* @__PURE__ */ new Map(), right: /* @__PURE__ */ new Map() };
    const here = new Set(map.regions.map((r) => r.id));
    for (const [key, value] of Object.entries(highlight)) {
      const ids2 = find(key).filter((id) => here.has(id));
      const exact = ids2.length === 1;
      for (const side of ["left", "right"]) {
        const level = typeof value === "object" && value !== null ? value[side] : value;
        if (level === void 0) continue;
        for (const id of ids2) {
          const was = set[side].get(id);
          if (!was || exact || !was.exact && !(typeof was.level === "number" && typeof level === "number" && was.level > level)) set[side].set(id, { level, exact });
        }
      }
    }
    const quiet = (id) => PLAIN.has(id) || map.layer === "body" ? body : base;
    const near = map.view === "front" ? "right" : "left", far = near === "left" ? "right" : "left";
    return [near, far].flatMap((side) => map.regions.map((r) => {
      const given = set[side].get(r.id)?.level;
      const own = typeof given === "string";
      const level = own ? 1 : max > 0 && typeof given === "number" ? Math.min(1, Math.max(0, given / max)) : 0;
      return { id: r.id, name: regionName(r.id), side, d: r.d, mirrored: side === far, level, fill: own ? given : level > 0 ? colorAt(level, colors) : quiet(r.id) };
    }));
  }
  var mirror = (map) => `translate(${map.width} 0) scale(-1 1)`;
  var esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);
  function muscleMapSvg(map, { line = "#ffffff", lineWidth = 0.8, relief, width, title, base = relief ? SHADED.base : BASE, body = relief ? SHADED.body : BODY, ...rest } = {}) {
    const shapes = paint(map, { ...rest, base, body });
    const half = (mirrored) => shapes.filter((s) => s.mirrored === mirrored).map((s) => `<path id="${s.id}-${s.side}" fill="${esc(s.fill)}" d="${s.d}"/>`).join("");
    const stroke = relief ? "" : ` stroke="${esc(line)}" stroke-width="${lineWidth}" stroke-linejoin="round"`;
    const size = width ? ` width="${width}" height="${Math.round(width * map.height / map.width)}"` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${map.width} ${map.height}"${size} role="img"><title>${esc(title ?? `Muscle map, ${map.view}`)}</title><path fill="${esc(body)}" d="${map.outline}"/><g${stroke}>${half(false)}</g><g transform="${mirror(map)}"${stroke}>${half(true)}</g>${relief ? `<image href="${esc(relief)}" width="${map.width}" height="${map.height}" preserveAspectRatio="none"/>` : ""}</svg>`;
  }
  var CREDIT = "Muscle map: Humanome (humanome.co), from Z-Anatomy and BodyParts3D, CC BY-SA 4.0";

  // src/lib/muscle-map/exercise-list.ts
  var readRows = (rows) => rows.map(([id, name, category, equipment, muscles]) => ({ id, name, category, equipment, muscles: Object.fromEntries(muscles.split(" ").map((m) => {
    const [k, v] = m.split(":");
    return [k, v ? Number(v) : 1];
  })) }));

  // src/lib/muscle-map/data/exercises.json
  var exercises_default = [
    ["3_4_Sit-Up", "3/4 Sit-Up", "strength", "body only", "upper-abs hip-flexors:0.6 obliques:0.3"],
    ["90_90_Hamstring", "90/90 Hamstring", "stretching", "body only", "hamstrings calves:0.3"],
    ["Ab_Crunch_Machine", "Ab Crunch Machine", "strength", "machine", "upper-abs obliques:0.3"],
    ["Ab_Roller", "Ab Roller", "strength", null, "abs deltoids:0.6 latissimus-dorsi:0.3 lower-back:0.3"],
    ["Adductor", "Adductor", "stretching", "foam roll", "adductors"],
    ["Adductor_Groin", "Adductor/Groin", "stretching", "body only", "adductors"],
    ["Advanced_Kettlebell_Windmill", "Advanced Kettlebell Windmill", "strength", "kettlebells", "obliques glutes:0.6 hamstrings:0.6 deltoids:0.3"],
    ["Air_Bike", "Air Bike", "strength", "body only", "upper-abs obliques hip-flexors:0.6"],
    ["All_Fours_Quad_Stretch", "All Fours Quad Stretch", "stretching", "body only", "quadriceps iliopsoas:0.6"],
    ["Alternate_Hammer_Curl", "Alternate Hammer Curl", "strength", "dumbbell", "brachialis brachioradialis biceps:0.6"],
    ["Alternate_Heel_Touchers", "Alternate Heel Touchers", "strength", "body only", "obliques upper-abs:0.6"],
    ["Alternate_Incline_Dumbbell_Curl", "Alternate Incline Dumbbell Curl", "strength", "dumbbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Alternate_Leg_Diagonal_Bound", "Alternate Leg Diagonal Bound", "plyometrics", "body only", "quadriceps glutes:0.6 hamstrings:0.6 calves:0.6 adductors:0.3"],
    ["Alternating_Cable_Shoulder_Press", "Alternating Cable Shoulder Press", "strength", "cable", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Alternating_Deltoid_Raise", "Alternating Deltoid Raise", "strength", "dumbbell", "front-deltoid side-deltoid upper-trapezius:0.3"],
    ["Alternating_Floor_Press", "Alternating Floor Press", "strength", "kettlebells", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Alternating_Hang_Clean", "Alternating Hang Clean", "strength", "kettlebells", "glutes hamstrings trapezius:0.6 forearms:0.6 lower-back:0.6 quadriceps:0.6"],
    ["Wind_Sprints", "Alternating Hanging Knee Raises", "strength", "body only", "lower-abs iliopsoas obliques:0.3 forearms:0.3"],
    ["Alternating_Kettlebell_Press", "Alternating Kettlebell Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Alternating_Kettlebell_Row", "Alternating Kettlebell Row", "strength", "kettlebells", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Alternating_Renegade_Row", "Alternating Renegade Row", "strength", "kettlebells", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 abs:0.6 chest:0.3"],
    ["Split_Squats", "Alternating Split Squat Jumps", "plyometrics", "body only", "quadriceps glutes:0.6 hamstrings:0.3 calves:0.3"],
    ["Ankle_Circles", "Ankle Circles", "stretching", "body only", "tibialis-anterior fibularis:0.6 calves:0.3"],
    ["Ankle_On_The_Knee", "Ankle On The Knee", "stretching", "body only", "glutes deep-hip-rotators:0.6"],
    ["Anterior_Tibialis-SMR", "Anterior Tibialis-SMR", "stretching", null, "tibialis-anterior fibularis:0.3"],
    ["Anti-Gravity_Press", "Anti-Gravity Press", "strength", "barbell", "front-deltoid triceps:0.6 upper-trapezius:0.3"],
    ["Aqua_Jogging", "Aqua Jogging", "cardio", null, "quadriceps hip-flexors:0.6 hamstrings:0.6 calves:0.6 glutes:0.3"],
    ["Arm_Circles", "Arm Circles", "stretching", "body only", "deltoids middle-trapezius:0.3"],
    ["Arnold_Dumbbell_Press", "Arnold Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid triceps:0.6"],
    ["Around_The_Worlds", "Around The Worlds", "strength", "dumbbell", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["Assault_Runner", "Assault Runner", "cardio", "machine", "quadriceps calves:0.6 glutes:0.6 hamstrings:0.6"],
    ["Atlas_Stone_Trainer", "Atlas Stone Trainer", "strongman", null, "glutes hamstrings lower-back:0.6 forearms:0.6 quadriceps:0.6 biceps:0.3"],
    ["Atlas_Stones", "Atlas Stones", "strongman", null, "glutes quadriceps hamstrings:0.6 lower-back:0.6 biceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Axle_Deadlift", "Axle Deadlift", "strongman", null, "glutes hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Back_Flyes_-_With_Bands", "Back Flyes - With Bands", "strength", "bands", "rear-deltoid middle-trapezius:0.6 rhomboids:0.6"],
    ["Backward_Drag", "Backward Drag", "strongman", null, "quadriceps calves:0.6 glutes:0.6 hamstrings:0.6 forearms:0.3"],
    ["Backward_Medicine_Ball_Throw", "Backward Medicine Ball Throw", "plyometrics", "medicine ball", "quadriceps glutes deltoids:0.6 latissimus-dorsi:0.6 abs:0.3"],
    ["Balance_Board", "Balance Board", "strength", null, "calves shins:0.6 quadriceps:0.3 gluteus-medius:0.3"],
    ["Ball_Leg_Curl", "Ball Leg Curl", "strength", "exercise ball", "hamstrings glutes:0.6 lower-back:0.3"],
    ["Band_Assisted_Pull-Up", "Band Assisted Pull-Up", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Band_Good_Morning", "Band Good Morning", "powerlifting", "bands", "hamstrings glutes erector-spinae adductors:0.3"],
    ["Band_Good_Morning_Pull_Through", "Band Good Morning (Pull Through)", "powerlifting", "bands", "glutes hamstrings erector-spinae:0.6"],
    ["Band_Hip_Adductions", "Band Hip Adductions", "strength", "bands", "adductors"],
    ["Band_Pull_Apart", "Band Pull Apart", "strength", "bands", "rear-deltoid middle-trapezius:0.6 rhomboids:0.6"],
    ["Band_Skull_Crusher", "Band Skull Crusher", "strength", "bands", "triceps"],
    ["Barbell_Ab_Rollout", "Barbell Ab Rollout", "strength", "barbell", "abs deltoids:0.6 latissimus-dorsi:0.6 lower-back:0.3"],
    ["Barbell_Ab_Rollout_-_On_Knees", "Barbell Ab Rollout - On Knees", "strength", "barbell", "abs deltoids:0.6 latissimus-dorsi:0.6 lower-back:0.3"],
    ["Barbell_Bench_Press_-_Medium_Grip", "Barbell Bench Press - Medium Grip", "strength", "barbell", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Barbell_Curl", "Barbell Curl", "strength", "barbell", "biceps brachialis:0.6 forearms:0.3"],
    ["Barbell_Curls_Lying_Against_An_Incline", "Barbell Curls Lying Against An Incline", "strength", "barbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Barbell_Deadlift", "Barbell Deadlift", "strength", "barbell", "glutes hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Barbell_Full_Squat", "Barbell Full Squat", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Barbell_Glute_Bridge", "Barbell Glute Bridge", "powerlifting", "barbell", "gluteus-maximus hamstrings:0.6 adductors:0.3"],
    ["Barbell_Guillotine_Bench_Press", "Barbell Guillotine Bench Press", "strength", "barbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Barbell_Hack_Squat", "Barbell Hack Squat", "strength", "barbell", "quadriceps gluteus-maximus:0.6 adductors:0.3 hamstrings:0.3 lower-back:0.3"],
    ["Barbell_Hip_Thrust", "Barbell Hip Thrust", "powerlifting", "barbell", "gluteus-maximus hamstrings:0.6 adductors:0.3"],
    ["Barbell_Incline_Bench_Press_-_Medium_Grip", "Barbell Incline Bench Press - Medium Grip", "strength", "barbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Barbell_Incline_Shoulder_Raise", "Barbell Incline Shoulder Raise", "strength", "barbell", "front-deltoid serratus-anterior:0.6 upper-chest:0.6 triceps:0.3"],
    ["Barbell_Lunge", "Barbell Lunge", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3"],
    ["Barbell_Rear_Delt_Row", "Barbell Rear Delt Row", "strength", "barbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.6 biceps:0.6 latissimus-dorsi:0.3"],
    ["Barbell_Rollout_from_Bench", "Barbell Rollout from Bench", "strength", "barbell", "abs deltoids:0.6 latissimus-dorsi:0.6 lower-back:0.3"],
    ["Barbell_Seated_Calf_Raise", "Barbell Seated Calf Raise", "strength", "barbell", "soleus calf-medial-head:0.3 calf-lateral-head:0.3"],
    ["Barbell_Shoulder_Press", "Barbell Shoulder Press", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Barbell_Shrug", "Barbell Shrug", "strength", "barbell", "upper-trapezius levator-scapulae:0.3 forearms:0.3"],
    ["Barbell_Shrug_Behind_The_Back", "Barbell Shrug Behind The Back", "strength", "barbell", "upper-trapezius middle-trapezius:0.6 forearms:0.3"],
    ["Barbell_Side_Bend", "Barbell Side Bend", "strength", "barbell", "obliques quadratus-lumborum:0.6 erector-spinae:0.3"],
    ["Barbell_Side_Split_Squat", "Barbell Side Split Squat", "strength", "barbell", "quadriceps adductors:0.6 glutes:0.6 hamstrings:0.3"],
    ["Barbell_Squat", "Barbell Squat", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Barbell_Squat_To_A_Bench", "Barbell Squat To A Bench", "strength", "barbell", "gluteus-maximus quadriceps adductors:0.6 hamstrings:0.6 erector-spinae:0.3"],
    ["Barbell_Step_Ups", "Barbell Step Ups", "strength", "barbell", "quadriceps gluteus-maximus hamstrings:0.3 calves:0.3"],
    ["Barbell_Walking_Lunge", "Barbell Walking Lunge", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3"],
    ["Battling_Ropes", "Battling Ropes", "strength", null, "deltoids forearms:0.6 abs:0.3 chest:0.3"],
    ["Bear_Crawl_Sled_Drags", "Bear Crawl Sled Drags", "strongman", null, "quadriceps glutes:0.6 deltoids:0.6 abs:0.6 calves:0.3"],
    ["Behind_Head_Chest_Stretch", "Behind Head Chest Stretch", "stretching", null, "chest front-deltoid:0.3"],
    ["Bench_Dips", "Bench Dips", "strength", "body only", "triceps front-deltoid:0.3 mid-chest:0.3"],
    ["Bench_Jump", "Bench Jump", "plyometrics", "body only", "quadriceps glutes:0.6 calves:0.6 hamstrings:0.3"],
    ["Bench_Press_-_Powerlifting", "Bench Press - Powerlifting", "powerlifting", "barbell", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Bench_Press_-_With_Bands", "Bench Press - With Bands", "strength", "bands", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Bench_Press_with_Chains", "Bench Press with Chains", "powerlifting", "barbell", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Bench_Sprint", "Bench Sprint", "plyometrics", null, "quadriceps glutes:0.6 calves:0.6 hamstrings:0.6"],
    ["Bent_Over_Barbell_Row", "Bent Over Barbell Row", "strength", "barbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3 lower-back:0.3"],
    ["Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench", "Bent Over Dumbbell Rear Delt Raise With Head On Bench", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Bent_Over_Low-Pulley_Side_Lateral", "Bent Over Low-Pulley Side Lateral", "strength", "cable", "rear-deltoid side-deltoid:0.6 middle-trapezius:0.3"],
    ["Bent_Over_One-Arm_Long_Bar_Row", "Bent Over One-Arm Long Bar Row", "strength", "barbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 lower-back:0.3"],
    ["Bent_Over_Two-Arm_Long_Bar_Row", "Bent Over Two-Arm Long Bar Row", "strength", "barbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 lower-back:0.3"],
    ["Bent_Over_Two-Dumbbell_Row", "Bent Over Two-Dumbbell Row", "strength", "dumbbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Bent_Over_Two-Dumbbell_Row_With_Palms_In", "Bent Over Two-Dumbbell Row With Palms In", "strength", "dumbbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6"],
    ["Bent_Press", "Bent Press", "strength", "kettlebells", "obliques quadratus-lumborum:0.6 deltoids:0.6 triceps:0.6 hamstrings:0.3"],
    ["Bent-Arm_Barbell_Pullover", "Bent-Arm Barbell Pullover", "strength", "barbell", "latissimus-dorsi mid-chest:0.6 teres-major:0.6 serratus-anterior:0.3"],
    ["Bent-Arm_Dumbbell_Pullover", "Bent-Arm Dumbbell Pullover", "strength", "dumbbell", "latissimus-dorsi mid-chest teres-major:0.6 serratus-anterior:0.3 triceps-long-head:0.3"],
    ["Bent-Knee_Hip_Raise", "Bent-Knee Hip Raise", "strength", "body only", "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Bicycling", "Bicycling", "cardio", null, "quadriceps glutes:0.6 calves:0.6 hamstrings:0.6"],
    ["Bicycling_Stationary", "Bicycling, Stationary", "cardio", "machine", "quadriceps glutes:0.6 calves:0.6 hamstrings:0.6"],
    ["Board_Press", "Board Press", "powerlifting", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Body_Tricep_Press", "Body Tricep Press", "strength", "body only", "triceps chest:0.3"],
    ["Body-Up", "Body-Up", "strength", "body only", "triceps abs:0.6 serratus-anterior:0.3"],
    ["Bodyweight_Flyes", "Bodyweight Flyes", "strength", "e-z curl bar", "mid-chest upper-chest:0.6 abs:0.6 front-deltoid:0.3 triceps:0.3"],
    ["Bodyweight_Mid_Row", "Bodyweight Mid Row", "strength", null, "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Bodyweight_Squat", "Bodyweight Squat", "strength", "body only", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Bodyweight_Walking_Lunge", "Bodyweight Walking Lunge", "strength", "body only", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3"],
    ["Bosu_Ball_Cable_Crunch_With_Side_Bends", "Bosu Ball Cable Crunch With Side Bends", "strength", "cable", "upper-abs obliques:0.6"],
    ["Bottoms_Up", "Bottoms Up", "strength", "body only", "lower-abs upper-abs:0.6 iliopsoas:0.6 obliques:0.3"],
    ["Bottoms-Up_Clean_From_The_Hang_Position", "Bottoms-Up Clean From The Hang Position", "strength", "kettlebells", "forearms glutes:0.6 hamstrings:0.6 biceps:0.3 deltoids:0.3"],
    ["Box_Jump_Multiple_Response", "Box Jump (Multiple Response)", "plyometrics", null, "quadriceps glutes:0.6 calves:0.6 hamstrings:0.3"],
    ["Box_Skip", "Box Skip", "plyometrics", null, "quadriceps glutes:0.6 calves:0.6 hamstrings:0.3"],
    ["Box_Squat", "Box Squat", "powerlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 lower-back:0.3"],
    ["Box_Squat_with_Bands", "Box Squat with Bands", "powerlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 lower-back:0.3"],
    ["Box_Squat_with_Chains", "Box Squat with Chains", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 lower-back:0.3"],
    ["Brachialis-SMR", "Brachialis-SMR", "stretching", "foam roll", "brachialis biceps:0.6"],
    ["Bradford_Rocky_Presses", "Bradford/Rocky Presses", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3"],
    ["Burpees", "Burpees", "cardio", "body only", "quadriceps mid-chest:0.6 triceps:0.6 front-deltoid:0.6 abs:0.6 glutes:0.6"],
    ["Butt_Kicks", "Butt Kicks", "cardio", "body only", "hamstrings quadriceps:0.6 calves:0.6 glutes:0.3"],
    ["Butt_Lift_Bridge", "Butt Lift (Bridge)", "strength", "body only", "gluteus-maximus hamstrings:0.6 erector-spinae:0.3"],
    ["Butt-Ups", "Butt-Ups", "strength", "body only", "lower-abs upper-abs:0.6 glutes:0.3 deltoids:0.3"],
    ["Butterfly", "Butterfly", "strength", "machine", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["Cable_Chest_Press", "Cable Chest Press", "strength", "cable", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Cable_Crossover", "Cable Crossover", "strength", "cable", "mid-chest upper-chest:0.3 front-deltoid:0.3"],
    ["Cable_Crunch", "Cable Crunch", "strength", "cable", "upper-abs obliques:0.3"],
    ["Cable_Deadlifts", "Cable Deadlifts", "strength", "cable", "quadriceps glutes hamstrings:0.6 lower-back:0.6 forearms:0.3"],
    ["Cable_Hammer_Curls_-_Rope_Attachment", "Cable Hammer Curls - Rope Attachment", "strength", "cable", "brachialis brachioradialis biceps:0.6"],
    ["Cable_Hip_Adduction", "Cable Hip Adduction", "strength", "cable", "adductors"],
    ["Cable_Incline_Pushdown", "Cable Incline Pushdown", "strength", "cable", "latissimus-dorsi teres-major:0.6 rear-deltoid:0.3 triceps-long-head:0.3"],
    ["Cable_Incline_Triceps_Extension", "Cable Incline Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Cable_Internal_Rotation", "Cable Internal Rotation", "strength", "cable", "subscapularis teres-major:0.3"],
    ["Cable_Iron_Cross", "Cable Iron Cross", "strength", "cable", "mid-chest upper-chest:0.3 front-deltoid:0.3"],
    ["Cable_Judo_Flip", "Cable Judo Flip", "strength", "cable", "obliques abs:0.6 deltoids:0.6 glutes:0.3"],
    ["Cable_Lying_Triceps_Extension", "Cable Lying Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Cable_One_Arm_Tricep_Extension", "Cable One Arm Tricep Extension", "strength", "cable", "triceps-lateral-head triceps-medial-head"],
    ["Cable_Preacher_Curl", "Cable Preacher Curl", "strength", "cable", "biceps-short-head brachialis:0.6"],
    ["Cable_Rear_Delt_Fly", "Cable Rear Delt Fly", "strength", "cable", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Cable_Reverse_Crunch", "Cable Reverse Crunch", "strength", "cable", "lower-abs iliopsoas:0.6"],
    ["Cable_Rope_Overhead_Triceps_Extension", "Cable Rope Overhead Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Cable_Rope_Rear-Delt_Rows", "Cable Rope Rear-Delt Rows", "strength", "cable", "rear-deltoid middle-trapezius rhomboids:0.6 biceps:0.3"],
    ["Cable_Russian_Twists", "Cable Russian Twists", "strength", "cable", "obliques upper-abs:0.6 lower-abs:0.3"],
    ["Cable_Seated_Crunch", "Cable Seated Crunch", "strength", "cable", "upper-abs obliques:0.3"],
    ["Cable_Seated_Lateral_Raise", "Cable Seated Lateral Raise", "strength", "cable", "side-deltoid middle-trapezius:0.3 upper-trapezius:0.3"],
    ["Cable_Shoulder_Press", "Cable Shoulder Press", "strength", "cable", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Cable_Shrugs", "Cable Shrugs", "strength", "cable", "upper-trapezius levator-scapulae:0.3 forearms:0.3"],
    ["Cable_Wrist_Curl", "Cable Wrist Curl", "strength", "cable", "wrist-flexors"],
    ["Calf_Press", "Calf Press", "strength", "machine", "calves"],
    ["Calf_Press_On_The_Leg_Press_Machine", "Calf Press On The Leg Press Machine", "strength", "machine", "calves"],
    ["Calf_Raise_On_A_Dumbbell", "Calf Raise On A Dumbbell", "strength", "dumbbell", "calves fibularis:0.3"],
    ["Calf_Raises_-_With_Bands", "Calf Raises - With Bands", "strength", "bands", "calves deltoids:0.3"],
    ["Calf_Stretch_Elbows_Against_Wall", "Calf Stretch Elbows Against Wall", "stretching", "body only", "calves"],
    ["Calf_Stretch_Hands_Against_Wall", "Calf Stretch Hands Against Wall", "stretching", "body only", "calves"],
    ["Calf-Machine_Shoulder_Shrug", "Calf-Machine Shoulder Shrug", "strength", "machine", "upper-trapezius levator-scapulae:0.3"],
    ["Calves-SMR", "Calves-SMR", "stretching", "foam roll", "calves"],
    ["Car_Deadlift", "Car Deadlift", "strongman", null, "glutes quadriceps hamstrings:0.6 lower-back:0.6 forearms:0.6 trapezius:0.6"],
    ["Car_Drivers", "Car Drivers", "strength", "barbell", "front-deltoid side-deltoid:0.6 forearms:0.6 upper-trapezius:0.3"],
    ["Carioca_Quick_Step", "Carioca Quick Step", "plyometrics", "body only", "adductors abductors:0.6 glutes:0.6 calves:0.3 abs:0.3"],
    ["Cat_Stretch", "Cat Stretch", "stretching", "body only", "lower-back rhomboids:0.3"],
    ["Catch_and_Overhead_Throw", "Catch and Overhead Throw", "plyometrics", "medicine ball", "latissimus-dorsi mid-chest:0.6 front-deltoid:0.6 abs:0.6 triceps:0.3"],
    ["Chain_Handle_Extension", "Chain Handle Extension", "powerlifting", null, "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Chain_Press", "Chain Press", "powerlifting", null, "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Chair_Leg_Extended_Stretch", "Chair Leg Extended Stretch", "stretching", null, "hamstrings adductors:0.6"],
    ["Chair_Lower_Back_Stretch", "Chair Lower Back Stretch", "stretching", null, "latissimus-dorsi quadratus-lumborum:0.6 obliques:0.6"],
    ["Chair_Squat", "Chair Squat", "strength", "machine", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Chair_Upper_Body_Stretch", "Chair Upper Body Stretch", "stretching", null, "chest front-deltoid:0.6"],
    ["Chest_And_Front_Of_Shoulder_Stretch", "Chest And Front Of Shoulder Stretch", "stretching", null, "chest front-deltoid:0.6"],
    ["Chest_Push_multiple_response", "Chest Push (multiple response)", "plyometrics", "medicine ball", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6 abs:0.3"],
    ["Chest_Push_single_response", "Chest Push (single response)", "plyometrics", "medicine ball", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6 abs:0.3"],
    ["Chest_Push_from_3_point_stance", "Chest Push from 3 point stance", "plyometrics", "medicine ball", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6 abs:0.3"],
    ["Chest_Push_with_Run_Release", "Chest Push with Run Release", "plyometrics", "medicine ball", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6 abs:0.3"],
    ["Chest_Stretch_on_Stability_Ball", "Chest Stretch on Stability Ball", "stretching", "exercise ball", "chest front-deltoid:0.3"],
    ["Childs_Pose", "Child's Pose", "stretching", "body only", "erector-spinae latissimus-dorsi:0.6 gluteus-maximus:0.3"],
    ["Chin_To_Chest_Stretch", "Chin To Chest Stretch", "stretching", "body only", "neck upper-trapezius:0.3"],
    ["Chin-Up", "Chin-Up", "strength", "body only", "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["Circus_Bell", "Circus Bell", "strongman", null, "front-deltoid side-deltoid:0.6 triceps:0.6 gluteus-maximus:0.6 hamstrings:0.6 upper-trapezius:0.3"],
    ["Clean", "Clean", "olympic weightlifting", "barbell", "gluteus-maximus quadriceps hamstrings trapezius:0.6 erector-spinae:0.6 deltoids:0.6 forearms:0.6 calves:0.3"],
    ["Clean_and_Jerk", "Clean and Jerk", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus front-deltoid triceps:0.6 hamstrings:0.6 trapezius:0.6 erector-spinae:0.6 forearms:0.6 abs:0.3"],
    ["Clean_and_Press", "Clean and Press", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6 trapezius:0.6 quadriceps:0.6 gluteus-maximus:0.6 hamstrings:0.3"],
    ["Clean_Deadlift", "Clean Deadlift", "olympic weightlifting", "barbell", "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Clean_from_Blocks", "Clean from Blocks", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus hamstrings:0.6 trapezius:0.6 forearms:0.6 calves:0.3"],
    ["Clean_Pull", "Clean Pull", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 forearms:0.3"],
    ["Clean_Shrug", "Clean Shrug", "olympic weightlifting", "barbell", "upper-trapezius forearms:0.6 erector-spinae:0.3 hamstrings:0.3"],
    ["Clock_Push-Up", "Clock Push-Up", "strength", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6 abs:0.3"],
    ["Close-Grip_Barbell_Bench_Press", "Close-Grip Barbell Bench Press", "strength", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Close-Grip_Dumbbell_Press", "Close-Grip Dumbbell Press", "strength", "dumbbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Close-Grip_EZ_Bar_Curl", "Close-Grip EZ Bar Curl", "strength", "barbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Close-Grip_EZ-Bar_Curl_with_Band", "Close-Grip EZ-Bar Curl with Band", "strength", "e-z curl bar", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Close-Grip_EZ-Bar_Press", "Close-Grip EZ-Bar Press", "strength", "e-z curl bar", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Close-Grip_Front_Lat_Pulldown", "Close-Grip Front Lat Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["Close-Grip_Push-Up_off_of_a_Dumbbell", "Close-Grip Push-Up off of a Dumbbell", "strength", "body only", "triceps mid-chest:0.6 front-deltoid:0.6 abs:0.3"],
    ["Close-Grip_Standing_Barbell_Curl", "Close-Grip Standing Barbell Curl", "strength", "barbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Cocoons", "Cocoons", "strength", "body only", "lower-abs upper-abs:0.6 iliopsoas:0.6"],
    ["Conans_Wheel", "Conan's Wheel", "strongman", null, "quadriceps gluteus-maximus:0.6 forearms:0.6 biceps:0.6 abs:0.6 trapezius:0.3 calves:0.3"],
    ["Concentration_Curls", "Concentration Curls", "strength", "dumbbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Cross_Body_Hammer_Curl", "Cross Body Hammer Curl", "strength", "dumbbell", "brachialis brachioradialis biceps:0.6"],
    ["Cross_Over_-_With_Bands", "Cross Over - With Bands", "strength", "bands", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["Cross-Body_Crunch", "Cross-Body Crunch", "strength", "body only", "obliques upper-abs:0.6"],
    ["Crucifix", "Crucifix", "strongman", null, "side-deltoid upper-trapezius:0.6 forearms:0.6"],
    ["Crunch_-_Hands_Overhead", "Crunch - Hands Overhead", "strength", "body only", "upper-abs lower-abs:0.3"],
    ["Crunch_-_Legs_On_Exercise_Ball", "Crunch - Legs On Exercise Ball", "strength", "exercise ball", "upper-abs lower-abs:0.3 hamstrings:0.3"],
    ["Crunches", "Crunches", "strength", "body only", "upper-abs lower-abs:0.3"],
    ["Cuban_Press", "Cuban Press", "strength", "dumbbell", "infraspinatus teres-minor rear-deltoid:0.6 lower-trapezius:0.6 middle-trapezius:0.6 side-deltoid:0.6 front-deltoid:0.3"],
    ["Dead_Bug", "Dead Bug", "strength", "body only", "transversus-abdominis upper-abs:0.6 lower-abs:0.6 obliques:0.3"],
    ["Deadlift_with_Bands", "Deadlift with Bands", "powerlifting", "barbell", "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Deadlift_with_Chains", "Deadlift with Chains", "powerlifting", "barbell", "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Decline_Barbell_Bench_Press", "Decline Barbell Bench Press", "strength", "barbell", "mid-chest triceps:0.6 front-deltoid:0.6 upper-chest:0.3"],
    ["Decline_Close-Grip_Bench_To_Skull_Crusher", "Decline Close-Grip Bench To Skull Crusher", "strength", "barbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6 mid-chest:0.6"],
    ["Decline_Crunch", "Decline Crunch", "strength", "body only", "upper-abs lower-abs:0.3"],
    ["Decline_Dumbbell_Bench_Press", "Decline Dumbbell Bench Press", "strength", "dumbbell", "mid-chest triceps:0.6 front-deltoid:0.6 upper-chest:0.3"],
    ["Decline_Dumbbell_Flyes", "Decline Dumbbell Flyes", "strength", "dumbbell", "mid-chest upper-chest:0.3"],
    ["Decline_Dumbbell_Triceps_Extension", "Decline Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Decline_EZ_Bar_Triceps_Extension", "Decline EZ Bar Triceps Extension", "strength", "barbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Decline_Oblique_Crunch", "Decline Oblique Crunch", "strength", "body only", "obliques upper-abs:0.6"],
    ["Decline_Push-Up", "Decline Push-Up", "strength", "body only", "upper-chest mid-chest front-deltoid:0.6 triceps:0.6"],
    ["Decline_Reverse_Crunch", "Decline Reverse Crunch", "strength", "body only", "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Decline_Smith_Press", "Decline Smith Press", "strength", "machine", "mid-chest triceps:0.6 front-deltoid:0.6 upper-chest:0.3"],
    ["Deficit_Deadlift", "Deficit Deadlift", "powerlifting", "barbell", "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Depth_Jump_Leap", "Depth Jump Leap", "plyometrics", null, "quadriceps gluteus-maximus calves:0.6 hamstrings:0.6 adductors:0.3"],
    ["Dip_Machine", "Dip Machine", "strength", "machine", "triceps mid-chest:0.3 front-deltoid:0.3"],
    ["Dips_-_Chest_Version", "Dips - Chest Version", "strength", null, "mid-chest triceps:0.6 front-deltoid:0.6"],
    ["Dips_-_Triceps_Version", "Dips - Triceps Version", "strength", "body only", "triceps mid-chest:0.3 front-deltoid:0.3"],
    ["Donkey_Calf_Raises", "Donkey Calf Raises", "strength", null, "calves"],
    ["Double_Kettlebell_Alternating_Hang_Clean", "Double Kettlebell Alternating Hang Clean", "strength", "kettlebells", "gluteus-maximus hamstrings quadriceps:0.6 trapezius:0.6 forearms:0.6 erector-spinae:0.3"],
    ["Double_Kettlebell_Jerk", "Double Kettlebell Jerk", "strength", "kettlebells", "front-deltoid triceps:0.6 quadriceps:0.6 gluteus-maximus:0.3"],
    ["Double_Kettlebell_Push_Press", "Double Kettlebell Push Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6 quadriceps:0.6 gluteus-maximus:0.3"],
    ["Double_Kettlebell_Snatch", "Double Kettlebell Snatch", "strength", "kettlebells", "gluteus-maximus hamstrings quadriceps:0.6 front-deltoid:0.6 triceps:0.6 trapezius:0.6 erector-spinae:0.3"],
    ["Double_Kettlebell_Windmill", "Double Kettlebell Windmill", "strength", "kettlebells", "obliques side-deltoid:0.6 hamstrings:0.6 gluteus-maximus:0.6 triceps:0.3"],
    ["Double_Leg_Butt_Kick", "Double Leg Butt Kick", "plyometrics", "body only", "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6 adductors:0.3"],
    ["Downward_Facing_Balance", "Downward Facing Balance", "strength", "exercise ball", "gluteus-maximus hamstrings:0.6 erector-spinae:0.6 lower-abs:0.3"],
    ["Drag_Curl", "Drag Curl", "strength", "barbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Drop_Push", "Drop Push", "plyometrics", null, "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Dumbbell_Alternate_Bicep_Curl", "Dumbbell Alternate Bicep Curl", "strength", "dumbbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Dumbbell_Bench_Press", "Dumbbell Bench Press", "strength", "dumbbell", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Dumbbell_Bench_Press_with_Neutral_Grip", "Dumbbell Bench Press with Neutral Grip", "strength", "dumbbell", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Dumbbell_Bicep_Curl", "Dumbbell Bicep Curl", "strength", "dumbbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Dumbbell_Clean", "Dumbbell Clean", "strength", "dumbbell", "gluteus-maximus quadriceps hamstrings:0.6 trapezius:0.6 front-deltoid:0.6 forearms:0.6 calves:0.3"],
    ["Dumbbell_Floor_Press", "Dumbbell Floor Press", "powerlifting", "dumbbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Dumbbell_Flyes", "Dumbbell Flyes", "strength", "dumbbell", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["Dumbbell_Incline_Row", "Dumbbell Incline Row", "strength", "dumbbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Dumbbell_Incline_Shoulder_Raise", "Dumbbell Incline Shoulder Raise", "strength", "dumbbell", "serratus-anterior front-deltoid:0.6 upper-chest:0.3"],
    ["Dumbbell_Lunges", "Dumbbell Lunges", "strength", "dumbbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3"],
    ["Dumbbell_Lying_One-Arm_Rear_Lateral_Raise", "Dumbbell Lying One-Arm Rear Lateral Raise", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Dumbbell_Lying_Pronation", "Dumbbell Lying Pronation", "strength", "dumbbell", "pronators brachioradialis:0.3"],
    ["Dumbbell_Lying_Rear_Lateral_Raise", "Dumbbell Lying Rear Lateral Raise", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Dumbbell_Lying_Supination", "Dumbbell Lying Supination", "strength", "dumbbell", "biceps forearms:0.6"],
    ["Dumbbell_One-Arm_Shoulder_Press", "Dumbbell One-Arm Shoulder Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3"],
    ["Dumbbell_One-Arm_Triceps_Extension", "Dumbbell One-Arm Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Dumbbell_One-Arm_Upright_Row", "Dumbbell One-Arm Upright Row", "strength", "dumbbell", "side-deltoid upper-trapezius:0.6 front-deltoid:0.6 biceps:0.3"],
    ["Dumbbell_Prone_Incline_Curl", "Dumbbell Prone Incline Curl", "strength", "dumbbell", "biceps-short-head brachialis:0.6 brachioradialis:0.3"],
    ["Dumbbell_Raise", "Dumbbell Raise", "strength", "dumbbell", "side-deltoid front-deltoid:0.6 upper-trapezius:0.3"],
    ["Dumbbell_Rear_Lunge", "Dumbbell Rear Lunge", "strength", "dumbbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3"],
    ["Dumbbell_Scaption", "Dumbbell Scaption", "strength", "dumbbell", "side-deltoid supraspinatus:0.6 lower-trapezius:0.6 serratus-anterior:0.3"],
    ["Dumbbell_Seated_Box_Jump", "Dumbbell Seated Box Jump", "plyometrics", "dumbbell", "quadriceps gluteus-maximus calves:0.6 hamstrings:0.6 adductors:0.3"],
    ["Dumbbell_Seated_One-Leg_Calf_Raise", "Dumbbell Seated One-Leg Calf Raise", "strength", "dumbbell", "soleus calf-medial-head:0.3 calf-lateral-head:0.3"],
    ["Dumbbell_Shoulder_Press", "Dumbbell Shoulder Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3"],
    ["Dumbbell_Shrug", "Dumbbell Shrug", "strength", "dumbbell", "upper-trapezius forearms:0.6"],
    ["Dumbbell_Side_Bend", "Dumbbell Side Bend", "strength", "dumbbell", "obliques quadratus-lumborum:0.6 forearms:0.3"],
    ["Dumbbell_Squat", "Dumbbell Squat", "strength", "dumbbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Dumbbell_Squat_To_A_Bench", "Dumbbell Squat To A Bench", "strength", "dumbbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Dumbbell_Step_Ups", "Dumbbell Step Ups", "strength", "dumbbell", "quadriceps gluteus-maximus hamstrings:0.3 calves:0.3"],
    ["Dumbbell_Tricep_Extension_-Pronated_Grip", "Dumbbell Tricep Extension -Pronated Grip", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Dynamic_Back_Stretch", "Dynamic Back Stretch", "stretching", "body only", "latissimus-dorsi teres-major:0.6 front-deltoid:0.3"],
    ["Dynamic_Chest_Stretch", "Dynamic Chest Stretch", "stretching", "body only", "mid-chest front-deltoid:0.6 rhomboids:0.3"],
    ["Elbow_Circles", "Elbow Circles", "stretching", "body only", "side-deltoid rear-deltoid:0.6 middle-trapezius:0.3"],
    ["Elbow_to_Knee", "Elbow to Knee", "strength", "body only", "obliques upper-abs:0.6 iliopsoas:0.3"],
    ["Elbows_Back", "Elbows Back", "stretching", "body only", "chest front-deltoid:0.6"],
    ["Elevated_Back_Lunge", "Elevated Back Lunge", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Elevated_Cable_Rows", "Elevated Cable Rows", "strength", "cable", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Elliptical_Trainer", "Elliptical Trainer", "cardio", "machine", "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6 front-deltoid:0.3"],
    ["Exercise_Ball_Crunch", "Exercise Ball Crunch", "strength", "exercise ball", "upper-abs lower-abs:0.3"],
    ["Exercise_Ball_Pull-In", "Exercise Ball Pull-In", "strength", "exercise ball", "lower-abs iliopsoas:0.6 upper-abs:0.6 triceps:0.3"],
    ["Extended_Range_One-Arm_Kettlebell_Floor_Press", "Extended Range One-Arm Kettlebell Floor Press", "strength", "kettlebells", "mid-chest triceps:0.6 front-deltoid:0.6 upper-chest:0.3"],
    ["External_Rotation", "External Rotation", "strength", "dumbbell", "infraspinatus teres-minor"],
    ["External_Rotation_with_Band", "External Rotation with Band", "strength", "bands", "infraspinatus teres-minor"],
    ["External_Rotation_with_Cable", "External Rotation with Cable", "strength", "cable", "infraspinatus teres-minor"],
    ["EZ-Bar_Curl", "EZ-Bar Curl", "strength", "e-z curl bar", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["EZ-Bar_Skullcrusher", "EZ-Bar Skullcrusher", "strength", "e-z curl bar", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Face_Pull", "Face Pull", "strength", "cable", "rear-deltoid middle-trapezius infraspinatus:0.6 rhomboids:0.6 teres-minor:0.3"],
    ["Fan_Bike", "Fan Bike", "cardio", "machine", "quadriceps hamstrings:0.6 gluteus-maximus:0.6 calves:0.6 deltoids:0.3 triceps:0.3"],
    ["Farmers_Walk", "Farmer's Walk", "strongman", null, "forearms upper-trapezius:0.6 abs:0.6 gluteus-maximus:0.3"],
    ["Fast_Skipping", "Fast Skipping", "plyometrics", "body only", "calves quadriceps:0.6 iliopsoas:0.6 gluteus-maximus:0.3 hamstrings:0.3"],
    ["Finger_Curls", "Finger Curls", "strength", "barbell", "wrist-flexors"],
    ["Flat_Bench_Cable_Flyes", "Flat Bench Cable Flyes", "strength", "cable", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["Flat_Bench_Leg_Pull-In", "Flat Bench Leg Pull-In", "strength", "body only", "lower-abs iliopsoas:0.6 upper-abs:0.3 rectus-femoris:0.3"],
    ["Flat_Bench_Lying_Leg_Raise", "Flat Bench Lying Leg Raise", "strength", "body only", "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Flexor_Incline_Dumbbell_Curls", "Flexor Incline Dumbbell Curls", "strength", "dumbbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6 brachioradialis:0.3"],
    ["Floor_Glute-Ham_Raise", "Floor Glute-Ham Raise", "strength", "body only", "hamstrings gluteus-maximus:0.6 erector-spinae:0.3"],
    ["Floor_Press", "Floor Press", "powerlifting", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Floor_Press_with_Chains", "Floor Press with Chains", "powerlifting", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Flutter_Kicks", "Flutter Kicks", "strength", "body only", "hamstrings gluteus-maximus erector-spinae:0.6"],
    ["Foot-SMR", "Foot-SMR", "stretching", null, "calves tibialis-anterior:0.3 fibularis:0.3"],
    ["Forward_Drag_with_Press", "Forward Drag with Press", "strongman", null, "quadriceps gluteus-maximus mid-chest:0.6 front-deltoid:0.6 triceps:0.6 hamstrings:0.6 calves:0.6"],
    ["Frankenstein_Squat", "Frankenstein Squat", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 abs:0.6 erector-spinae:0.3 hamstrings:0.3"],
    ["Freehand_Jump_Squat", "Freehand Jump Squat", "strength", "body only", "quadriceps gluteus-maximus adductors:0.6 calves:0.6 hamstrings:0.3"],
    ["Frog_Hops", "Frog Hops", "plyometrics", "body only", "quadriceps gluteus-maximus adductors:0.6 calves:0.6 hamstrings:0.3"],
    ["Frog_Sit-Ups", "Frog Sit-Ups", "strength", "body only", "upper-abs iliopsoas:0.6 adductors:0.3 lower-abs:0.3"],
    ["Front_Barbell_Squat", "Front Barbell Squat", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3 abs:0.3"],
    ["Front_Barbell_Squat_To_A_Bench", "Front Barbell Squat To A Bench", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Front_Box_Jump", "Front Box Jump", "plyometrics", null, "quadriceps gluteus-maximus hamstrings:0.6 calves:0.6 adductors:0.3"],
    ["Front_Cable_Raise", "Front Cable Raise", "strength", "cable", "front-deltoid upper-chest:0.3 side-deltoid:0.3"],
    ["Front_Cone_Hops_or_hurdle_hops", "Front Cone Hops (or hurdle hops)", "plyometrics", null, "quadriceps calves:0.6 gluteus-maximus:0.6 hamstrings:0.6 adductors:0.3"],
    ["Front_Dumbbell_Raise", "Front Dumbbell Raise", "strength", "dumbbell", "front-deltoid upper-chest:0.3 side-deltoid:0.3"],
    ["Front_Incline_Dumbbell_Raise", "Front Incline Dumbbell Raise", "strength", "dumbbell", "front-deltoid upper-chest:0.6 side-deltoid:0.3"],
    ["Front_Leg_Raises", "Front Leg Raises", "stretching", "body only", "hamstrings iliopsoas:0.6 rectus-femoris:0.3"],
    ["Front_Plate_Raise", "Front Plate Raise", "strength", null, "front-deltoid side-deltoid:0.3 upper-chest:0.3"],
    ["Front_Raise_And_Pullover", "Front Raise And Pullover", "strength", "barbell", "latissimus-dorsi front-deltoid:0.6 mid-chest:0.6 triceps:0.3"],
    ["Front_Squat_Clean_Grip", "Front Squat (Clean Grip)", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 abs:0.6 erector-spinae:0.3 hamstrings:0.3"],
    ["Front_Squats_With_Two_Kettlebells", "Front Squats With Two Kettlebells", "strength", "kettlebells", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Front_Two-Dumbbell_Raise", "Front Two-Dumbbell Raise", "strength", "dumbbell", "front-deltoid upper-chest:0.3 side-deltoid:0.3"],
    ["Full_Range-Of-Motion_Lat_Pulldown", "Full Range-Of-Motion Lat Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Gironda_Sternum_Chins", "Gironda Sternum Chins", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 middle-trapezius:0.6 rear-deltoid:0.3 mid-chest:0.3"],
    ["Glute_Ham_Raise", "Glute Ham Raise", "powerlifting", "machine", "hamstrings gluteus-maximus:0.6 erector-spinae:0.6 calves:0.3"],
    ["Glute_Kickback", "Glute Kickback", "strength", "body only", "gluteus-maximus hamstrings:0.3 erector-spinae:0.3"],
    ["Goblet_Squat", "Goblet Squat", "strength", "kettlebells", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Good_Morning", "Good Morning", "powerlifting", "barbell", "hamstrings erector-spinae gluteus-maximus:0.6 adductors:0.3"],
    ["Good_Morning_off_Pins", "Good Morning off Pins", "powerlifting", "barbell", "hamstrings erector-spinae gluteus-maximus:0.6 adductors:0.3"],
    ["Gorilla_Chin_Crunch", "Gorilla Chin/Crunch", "strength", "body only", "latissimus-dorsi abs iliopsoas:0.6 biceps:0.6 teres-major:0.6"],
    ["Groin_and_Back_Stretch", "Groin and Back Stretch", "stretching", "body only", "adductors hamstrings:0.3 lower-back:0.3"],
    ["Groiners", "Groiners", "stretching", "body only", "adductors hamstrings:0.6 iliopsoas:0.6 transversus-abdominis:0.3"],
    ["Hack_Squat", "Hack Squat", "strength", "machine", "quadriceps gluteus-maximus:0.6 adductors:0.6 hamstrings:0.3"],
    ["Hammer_Curls", "Hammer Curls", "strength", "dumbbell", "brachialis brachioradialis biceps:0.6 wrist-flexors:0.3"],
    ["Hammer_Grip_Incline_DB_Bench_Press", "Hammer Grip Incline DB Bench Press", "strength", "dumbbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Hamstring_Stretch", "Hamstring Stretch", "stretching", null, "hamstrings calves:0.6"],
    ["Hamstring-SMR", "Hamstring-SMR", "stretching", "foam roll", "hamstrings"],
    ["Handstand_Push-Ups", "Handstand Push-Ups", "strength", "body only", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3 serratus-anterior:0.3"],
    ["Hang_Clean", "Hang Clean", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus quadriceps:0.6 trapezius:0.6 forearms:0.6 erector-spinae:0.6 calves:0.3"],
    ["Hang_Clean_-_Below_the_Knees", "Hang Clean - Below the Knees", "olympic weightlifting", "barbell", "gluteus-maximus hamstrings quadriceps:0.6 trapezius:0.6 forearms:0.6 erector-spinae:0.6 calves:0.3"],
    ["Hang_Snatch", "Hang Snatch", "olympic weightlifting", "barbell", "gluteus-maximus hamstrings trapezius:0.6 deltoids:0.6 erector-spinae:0.6 forearms:0.6 quadriceps:0.6 calves:0.3"],
    ["Hang_Snatch_-_Below_Knees", "Hang Snatch - Below Knees", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus erector-spinae:0.6 trapezius:0.6 forearms:0.6 quadriceps:0.6 deltoids:0.6 calves:0.3"],
    ["Hanging_Bar_Good_Morning", "Hanging Bar Good Morning", "powerlifting", "barbell", "hamstrings erector-spinae gluteus-maximus:0.6 adductors:0.3"],
    ["Hanging_Leg_Raise", "Hanging Leg Raise", "strength", "body only", "lower-abs iliopsoas:0.6 forearms:0.3"],
    ["Hanging_Pike", "Hanging Pike", "strength", "body only", "lower-abs iliopsoas:0.6 latissimus-dorsi:0.3 forearms:0.3"],
    ["Heaving_Snatch_Balance", "Heaving Snatch Balance", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus:0.6 triceps:0.6 front-deltoid:0.6 trapezius:0.3 calves:0.3"],
    ["Heavy_Bag_Thrust", "Heavy Bag Thrust", "plyometrics", null, "mid-chest front-deltoid:0.6 triceps:0.6 obliques:0.6 serratus-anterior:0.3"],
    ["High_Cable_Curls", "High Cable Curls", "strength", "cable", "biceps brachialis:0.6"],
    ["High_Knees", "High Knees", "cardio", "body only", "iliopsoas rectus-femoris:0.6 calves:0.6 abs:0.3"],
    ["Hiking", "Hiking", "cardio", null, "quadriceps calves:0.6 gluteus-maximus:0.6 hamstrings:0.3"],
    ["Hill_Sprints", "Hill Sprints", "cardio", "body only", "gluteus-maximus hamstrings quadriceps calves:0.6 iliopsoas:0.6"],
    ["Hip_Circles_prone", "Hip Circles (prone)", "stretching", "body only", "gluteus-medius gluteus-minimus:0.6 deep-hip-rotators:0.6 gluteus-maximus:0.3"],
    ["Hip_Extension_with_Bands", "Hip Extension with Bands", "strength", "bands", "gluteus-maximus hamstrings:0.6 erector-spinae:0.3"],
    ["Hip_Flexion_with_Band", "Hip Flexion with Band", "strength", "bands", "iliopsoas rectus-femoris:0.3 sartorius:0.3"],
    ["Hip_Lift_with_Band", "Hip Lift with Band", "powerlifting", "bands", "gluteus-maximus hamstrings:0.6 adductors:0.3 erector-spinae:0.3"],
    ["Hug_A_Ball", "Hug A Ball", "stretching", "exercise ball", "lower-back gluteus-maximus:0.3"],
    ["Hug_Knees_To_Chest", "Hug Knees To Chest", "stretching", "body only", "lower-back gluteus-maximus:0.6"],
    ["Hurdle_Hops", "Hurdle Hops", "plyometrics", null, "calves quadriceps:0.6 gluteus-maximus:0.6 hamstrings:0.6 adductors:0.3 abductors:0.3"],
    ["Hyperextensions_Back_Extensions", "Hyperextensions (Back Extensions)", "strength", null, "erector-spinae gluteus-maximus:0.6 hamstrings:0.6"],
    ["Hyperextensions_With_No_Hyperextension_Bench", "Hyperextensions With No Hyperextension Bench", "strength", "body only", "erector-spinae gluteus-maximus:0.6 hamstrings:0.6"],
    ["Iliotibial_Tract-SMR", "Iliotibial Tract-SMR", "stretching", "foam roll", "tensor-fasciae-latae vastus-lateralis:0.6 gluteus-medius:0.3"],
    ["Inchworm", "Inchworm", "stretching", "body only", "hamstrings calves:0.6 transversus-abdominis:0.3 front-deltoid:0.3 triceps:0.3"],
    ["Incline_Barbell_Triceps_Extension", "Incline Barbell Triceps Extension", "strength", "barbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6 forearms:0.3"],
    ["Incline_Bench_Pull", "Incline Bench Pull", "strength", "barbell", "rhomboids middle-trapezius rear-deltoid:0.6 latissimus-dorsi:0.6 biceps:0.3"],
    ["Incline_Cable_Chest_Press", "Incline Cable Chest Press", "strength", "cable", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Incline_Cable_Flye", "Incline Cable Flye", "strength", "cable", "upper-chest mid-chest:0.6 front-deltoid:0.3"],
    ["Incline_Dumbbell_Bench_With_Palms_Facing_In", "Incline Dumbbell Bench With Palms Facing In", "strength", "dumbbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Incline_Dumbbell_Curl", "Incline Dumbbell Curl", "strength", "dumbbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Incline_Dumbbell_Flyes", "Incline Dumbbell Flyes", "strength", "dumbbell", "upper-chest mid-chest:0.6 front-deltoid:0.3"],
    ["Incline_Dumbbell_Flyes_-_With_A_Twist", "Incline Dumbbell Flyes - With A Twist", "strength", "dumbbell", "upper-chest mid-chest:0.6 front-deltoid:0.3"],
    ["Incline_Dumbbell_Press", "Incline Dumbbell Press", "strength", "dumbbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Incline_Hammer_Curls", "Incline Hammer Curls", "strength", "dumbbell", "brachialis brachioradialis biceps-long-head:0.6 wrist-flexors:0.3"],
    ["Incline_Inner_Biceps_Curl", "Incline Inner Biceps Curl", "strength", "dumbbell", "biceps brachialis:0.6"],
    ["Incline_Push-Up", "Incline Push-Up", "strength", "body only", "mid-chest front-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Incline_Push-Up_Close-Grip", "Incline Push-Up Close-Grip", "strength", "body only", "triceps mid-chest:0.6 front-deltoid:0.3"],
    ["Incline_Push-Up_Depth_Jump", "Incline Push-Up Depth Jump", "plyometrics", null, "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.3"],
    ["Incline_Push-Up_Medium", "Incline Push-Up Medium", "strength", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6 transversus-abdominis:0.3"],
    ["Incline_Push-Up_Reverse_Grip", "Incline Push-Up Reverse Grip", "strength", "body only", "upper-chest mid-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Incline_Push-Up_Wide", "Incline Push-Up Wide", "strength", "body only", "mid-chest front-deltoid:0.6 triceps:0.3 serratus-anterior:0.3"],
    ["Intermediate_Groin_Stretch", "Intermediate Groin Stretch", "stretching", null, "adductors hamstrings:0.6"],
    ["Intermediate_Hip_Flexor_and_Quad_Stretch", "Intermediate Hip Flexor and Quad Stretch", "stretching", null, "iliopsoas rectus-femoris vastus-lateralis:0.3"],
    ["Internal_Rotation_with_Band", "Internal Rotation with Band", "strength", "bands", "subscapularis latissimus-dorsi:0.3 teres-major:0.3"],
    ["Inverted_Row", "Inverted Row", "strength", null, "rhomboids middle-trapezius latissimus-dorsi:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Inverted_Row_with_Straps", "Inverted Row with Straps", "strength", null, "rhomboids middle-trapezius latissimus-dorsi:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Iron_Cross", "Iron Cross", "strength", "dumbbell", "side-deltoid front-deltoid:0.6 quadriceps:0.6 gluteus-maximus:0.6 chest:0.3 trapezius:0.3"],
    ["Iron_Crosses_stretch", "Iron Crosses (stretch)", "stretching", "body only", "rectus-femoris iliopsoas:0.6 vastus-lateralis:0.6 mid-chest:0.3"],
    ["Isometric_Chest_Squeezes", "Isometric Chest Squeezes", "plyometrics", "body only", "mid-chest upper-chest:0.6 triceps:0.3 front-deltoid:0.3"],
    ["Isometric_Neck_Exercise_-_Front_And_Back", "Isometric Neck Exercise - Front And Back", "strength", "body only", "neck"],
    ["Isometric_Neck_Exercise_-_Sides", "Isometric Neck Exercise - Sides", "strength", "body only", "sternocleidomastoid levator-scapulae:0.6 upper-trapezius:0.3"],
    ["Isometric_Wipers", "Isometric Wipers", "strength", "body only", "mid-chest obliques:0.6 triceps:0.6 front-deltoid:0.3 transversus-abdominis:0.3"],
    ["IT_Band_and_Glute_Stretch", "IT Band and Glute Stretch", "stretching", null, "gluteus-medius tensor-fasciae-latae:0.6 deep-hip-rotators:0.6"],
    ["Jackknife_Sit-Up", "Jackknife Sit-Up", "strength", "body only", "abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Janda_Sit-Up", "Janda Sit-Up", "strength", "body only", "abs hamstrings:0.6 gluteus-maximus:0.6 iliopsoas:0.3"],
    ["Jefferson_Squats", "Jefferson Squats", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.6 erector-spinae:0.6 forearms:0.3"],
    ["Jerk_Balance", "Jerk Balance", "olympic weightlifting", "barbell", "front-deltoid triceps:0.6 quadriceps:0.6 gluteus-maximus:0.3"],
    ["Jerk_Dip_Squat", "Jerk Dip Squat", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus:0.6 front-deltoid:0.6 triceps:0.6 calves:0.3"],
    ["JM_Press", "JM Press", "strength", "barbell", "triceps upper-chest:0.6 front-deltoid:0.3"],
    ["Jogging_Treadmill", "Jogging, Treadmill", "cardio", "machine", "quadriceps hamstrings:0.6 gluteus-maximus:0.6 calves:0.6 iliopsoas:0.3"],
    ["Jumping_Jacks", "Jumping Jacks", "cardio", "body only", "calves abductors side-deltoid:0.6 quadriceps:0.6"],
    ["Keg_Load", "Keg Load", "strongman", null, "gluteus-maximus erector-spinae quadriceps hamstrings:0.6 forearms:0.6 biceps:0.6 trapezius:0.6"],
    ["Kettlebell_Arnold_Press", "Kettlebell Arnold Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3"],
    ["Kettlebell_Dead_Clean", "Kettlebell Dead Clean", "strength", "kettlebells", "gluteus-maximus hamstrings erector-spinae:0.6 quadriceps:0.6 trapezius:0.6 forearms:0.6 calves:0.3"],
    ["Kettlebell_Figure_8", "Kettlebell Figure 8", "strength", "kettlebells", "obliques quadratus-lumborum:0.3 hamstrings:0.3 gluteus-maximus:0.3"],
    ["Kettlebell_Halo", "Kettlebell Halo", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6 transversus-abdominis:0.3"],
    ["Kettlebell_Halo_With_Overhead_Extension", "Kettlebell Halo with Overhead Extension", "strength", "kettlebells", "triceps-long-head front-deltoid:0.6 side-deltoid:0.6 triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Kettlebell_Hang_Clean", "Kettlebell Hang Clean", "strength", "kettlebells", "hamstrings gluteus-maximus trapezius:0.6 erector-spinae:0.6 forearms:0.6 quadriceps:0.6 calves:0.3"],
    ["Kettlebell_One-Legged_Deadlift", "Kettlebell One-Legged Deadlift", "strength", "kettlebells", "hamstrings gluteus-maximus erector-spinae:0.6 gluteus-medius:0.6 forearms:0.3"],
    ["Kettlebell_Overhead_Triceps_Extension", "Kettlebell Overhead Triceps Extension", "strength", "kettlebells", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6 upper-abs:0.3"],
    ["Kettlebell_Pass_Between_The_Legs", "Kettlebell Pass Between The Legs", "strength", "kettlebells", "obliques erector-spinae:0.6 hamstrings:0.6 gluteus-maximus:0.6"],
    ["Kettlebell_Pirate_Ships", "Kettlebell Pirate Ships", "strength", "kettlebells", "obliques side-deltoid:0.6 transversus-abdominis:0.6 front-deltoid:0.3"],
    ["Kettlebell_Pistol_Squat", "Kettlebell Pistol Squat", "strength", "kettlebells", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Kettlebell_Seated_Press", "Kettlebell Seated Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Kettlebell_Seesaw_Press", "Kettlebell Seesaw Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-trapezius:0.3"],
    ["Kettlebell_Sumo_High_Pull", "Kettlebell Sumo High Pull", "strength", "kettlebells", "upper-trapezius gluteus-maximus side-deltoid:0.6 adductors:0.6 quadriceps:0.6 hamstrings:0.6"],
    ["Kettlebell_Thruster", "Kettlebell Thruster", "strength", "kettlebells", "front-deltoid quadriceps gluteus-maximus:0.6 triceps:0.6 side-deltoid:0.3"],
    ["Kettlebell_Turkish_Get-Up_Lunge_style", "Kettlebell Turkish Get-Up (Lunge style)", "strength", "kettlebells", "front-deltoid triceps:0.6 obliques:0.6 quadriceps:0.6 gluteus-medius:0.6 rotator-cuff:0.6"],
    ["Kettlebell_Turkish_Get-Up_Squat_style", "Kettlebell Turkish Get-Up (Squat style)", "strength", "kettlebells", "front-deltoid quadriceps triceps:0.6 obliques:0.6 gluteus-maximus:0.6 rotator-cuff:0.6"],
    ["Kettlebell_Windmill", "Kettlebell Windmill", "strength", "kettlebells", "obliques hamstrings:0.6 gluteus-medius:0.6 triceps:0.3 rotator-cuff:0.3"],
    ["Kickboard_Swimming", "Kickboard Swimming", "cardio", null, "quadriceps iliopsoas:0.6 gluteus-maximus:0.6 hamstrings:0.6 calves:0.6"],
    ["Kipping_Muscle_Up", "Kipping Muscle Up", "strength", null, "latissimus-dorsi triceps:0.6 mid-chest:0.6 biceps:0.6 upper-abs:0.6 front-deltoid:0.3 forearms:0.3"],
    ["Knee_Across_The_Body", "Knee Across The Body", "stretching", "body only", "gluteus-maximus deep-hip-rotators:0.6 lower-back:0.6 obliques:0.3"],
    ["Knee_Circles", "Knee Circles", "stretching", "body only", "calves hamstrings:0.6 quadriceps:0.6"],
    ["Knee_Tuck_Jump", "Knee Tuck Jump", "plyometrics", "body only", "iliopsoas quadriceps calves:0.6 gluteus-maximus:0.6 hamstrings:0.6 adductors:0.3 abductors:0.3"],
    ["Knee_Hip_Raise_On_Parallel_Bars", "Knee/Hip Raise On Parallel Bars", "strength", null, "lower-abs iliopsoas:0.6 forearms:0.3 obliques:0.3"],
    ["Kneeling_Arm_Drill", "Kneeling Arm Drill", "plyometrics", "body only", "front-deltoid rear-deltoid:0.6 biceps:0.6 triceps:0.6 gluteus-maximus:0.3 hamstrings:0.3"],
    ["Kneeling_Cable_Crunch_With_Alternating_Oblique_Twists", "Kneeling Cable Crunch With Alternating Oblique Twists", "strength", "cable", "upper-abs obliques transversus-abdominis:0.3 latissimus-dorsi:0.3"],
    ["Kneeling_Cable_Triceps_Extension", "Kneeling Cable Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6 forearms:0.3"],
    ["Kneeling_Forearm_Stretch", "Kneeling Forearm Stretch", "stretching", "body only", "wrist-flexors wrist-extensors:0.3"],
    ["Kneeling_High_Pulley_Row", "Kneeling High Pulley Row", "strength", "cable", "latissimus-dorsi rhomboids middle-trapezius teres-major:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Kneeling_Hip_Flexor", "Kneeling Hip Flexor", "stretching", "body only", "iliopsoas rectus-femoris:0.6 gluteus-maximus:0.3"],
    ["Kneeling_Jump_Squat", "Kneeling Jump Squat", "olympic weightlifting", "barbell", "gluteus-maximus quadriceps calves:0.6 hamstrings:0.3 adductors:0.3"],
    ["Kneeling_Single-Arm_High_Pulley_Row", "Kneeling Single-Arm High Pulley Row", "strength", "cable", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 teres-major:0.6 rear-deltoid:0.3"],
    ["Kneeling_Squat", "Kneeling Squat", "powerlifting", "barbell", "gluteus-maximus quadriceps:0.6 hamstrings:0.6 erector-spinae:0.6 upper-abs:0.3"],
    ["Landmine_180s", "Landmine 180's", "strength", "barbell", "obliques transversus-abdominis:0.6 gluteus-maximus:0.3 side-deltoid:0.3"],
    ["Landmine_Linear_Jammer", "Landmine Linear Jammer", "strength", "barbell", "front-deltoid quadriceps gluteus-maximus:0.6 triceps:0.6 obliques:0.3"],
    ["Lateral_Bound", "Lateral Bound", "plyometrics", "body only", "adductors gluteus-medius quadriceps:0.6 calves:0.6 gluteus-maximus:0.6"],
    ["Lateral_Box_Jump", "Lateral Box Jump", "plyometrics", null, "adductors gluteus-medius quadriceps:0.6 calves:0.6 gluteus-maximus:0.6 hamstrings:0.3"],
    ["Lateral_Cone_Hops", "Lateral Cone Hops", "plyometrics", null, "adductors gluteus-medius calves quadriceps:0.6 gluteus-maximus:0.6"],
    ["Lateral_Raise_-_With_Bands", "Lateral Raise - With Bands", "strength", "bands", "side-deltoid supraspinatus:0.3 upper-trapezius:0.3 front-deltoid:0.3"],
    ["Latissimus_Dorsi-SMR", "Latissimus Dorsi-SMR", "stretching", "foam roll", "latissimus-dorsi teres-major:0.3"],
    ["Leg_Extensions", "Leg Extensions", "strength", "machine", "quadriceps"],
    ["Leg_Lift", "Leg Lift", "strength", "body only", "gluteus-maximus hamstrings:0.6"],
    ["Leg_Press", "Leg Press", "strength", "machine", "quadriceps gluteus-maximus:0.6 adductors:0.6 hamstrings:0.3 calves:0.3"],
    ["Leg_Pull-In", "Leg Pull-In", "strength", "body only", "lower-abs iliopsoas:0.6 obliques:0.3"],
    ["Leg-Over_Floor_Press", "Leg-Over Floor Press", "strength", "kettlebells", "mid-chest front-deltoid:0.6 triceps:0.6 obliques:0.3"],
    ["Leg-Up_Hamstring_Stretch", "Leg-Up Hamstring Stretch", "stretching", "body only", "hamstrings calves:0.3 lower-back:0.3"],
    ["Leverage_Chest_Press", "Leverage Chest Press", "strength", "machine", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Leverage_Deadlift", "Leverage Deadlift", "strength", "machine", "quadriceps gluteus-maximus hamstrings:0.6 adductors:0.3 erector-spinae:0.3"],
    ["Leverage_Decline_Chest_Press", "Leverage Decline Chest Press", "strength", "machine", "mid-chest front-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Leverage_High_Row", "Leverage High Row", "strength", "machine", "rhomboids middle-trapezius latissimus-dorsi:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Leverage_Incline_Chest_Press", "Leverage Incline Chest Press", "strength", "machine", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Leverage_Iso_Row", "Leverage Iso Row", "strength", "machine", "rhomboids middle-trapezius latissimus-dorsi:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Leverage_Shoulder_Press", "Leverage Shoulder Press", "strength", "machine", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Leverage_Shrug", "Leverage Shrug", "strength", "machine", "upper-trapezius forearms:0.6 levator-scapulae:0.3"],
    ["Linear_3-Part_Start_Technique", "Linear 3-Part Start Technique", "plyometrics", "body only", "hamstrings gluteus-maximus quadriceps:0.6 calves:0.6"],
    ["Linear_Acceleration_Wall_Drill", "Linear Acceleration Wall Drill", "plyometrics", "body only", "iliopsoas gluteus-maximus:0.6 quadriceps:0.6 calves:0.6 hamstrings:0.3"],
    ["Linear_Depth_Jump", "Linear Depth Jump", "plyometrics", null, "quadriceps calves gluteus-maximus:0.6 hamstrings:0.3"],
    ["Log_Lift", "Log Lift", "strongman", null, "front-deltoid gluteus-maximus quadriceps erector-spinae:0.6 hamstrings:0.6 triceps:0.6 upper-trapezius:0.6"],
    ["London_Bridges", "London Bridges", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 forearms:0.6 rhomboids:0.3"],
    ["Looking_At_Ceiling", "Looking At Ceiling", "stretching", "body only", "quadriceps iliopsoas:0.6 upper-abs:0.3"],
    ["Low_Cable_Crossover", "Low Cable Crossover", "strength", "cable", "upper-chest mid-chest:0.6 front-deltoid:0.3"],
    ["Low_Cable_Triceps_Extension", "Low Cable Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Low_Pulley_Row_To_Neck", "Low Pulley Row To Neck", "strength", "cable", "rhomboids middle-trapezius rear-deltoid:0.6 upper-trapezius:0.6 biceps:0.6 latissimus-dorsi:0.3 lower-trapezius:0.3"],
    ["Lower_Back_Curl", "Lower Back Curl", "stretching", "body only", "erector-spinae gluteus-maximus:0.6"],
    ["Lower_Back-SMR", "Lower Back-SMR", "stretching", "foam roll", "erector-spinae quadratus-lumborum:0.3"],
    ["Lunge_Pass_Through", "Lunge Pass Through", "strength", "kettlebells", "quadriceps gluteus-maximus:0.6 hamstrings:0.6 adductors:0.6 obliques:0.3 calves:0.3"],
    ["Lunge_Sprint", "Lunge Sprint", "strength", "machine", "quadriceps gluteus-maximus:0.6 adductors:0.6 hamstrings:0.3 calves:0.3"],
    ["Lying_Bent_Leg_Groin", "Lying Bent Leg Groin", "stretching", null, "adductors abductors:0.3"],
    ["Lying_Cable_Curl", "Lying Cable Curl", "strength", "cable", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Lying_Cambered_Barbell_Row", "Lying Cambered Barbell Row", "strength", "barbell", "middle-trapezius rhomboids rear-deltoid:0.6 latissimus-dorsi:0.6 biceps:0.6 upper-trapezius:0.3"],
    ["Lying_Close-Grip_Bar_Curl_On_High_Pulley", "Lying Close-Grip Bar Curl On High Pulley", "strength", "cable", "biceps-long-head brachialis:0.6 biceps-short-head:0.6"],
    ["Lying_Close-Grip_Barbell_Triceps_Extension_Behind_The_Head", "Lying Close-Grip Barbell Triceps Extension Behind The Head", "strength", "barbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Lying_Close-Grip_Barbell_Triceps_Press_To_Chin", "Lying Close-Grip Barbell Triceps Press To Chin", "strength", "e-z curl bar", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Lying_Crossover", "Lying Crossover", "stretching", "body only", "gluteus-maximus gluteus-medius:0.6 deep-hip-rotators:0.6"],
    ["Lying_Dumbbell_Tricep_Extension", "Lying Dumbbell Tricep Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Lying_Face_Down_Plate_Neck_Resistance", "Lying Face Down Plate Neck Resistance", "strength", null, "neck upper-trapezius:0.3"],
    ["Lying_Face_Up_Plate_Neck_Resistance", "Lying Face Up Plate Neck Resistance", "strength", null, "neck"],
    ["Lying_Glute", "Lying Glute", "stretching", "body only", "gluteus-maximus deep-hip-rotators:0.6 gluteus-medius:0.3"],
    ["Lying_Hamstring", "Lying Hamstring", "stretching", null, "hamstrings calves:0.3"],
    ["Lying_High_Bench_Barbell_Curl", "Lying High Bench Barbell Curl", "strength", "barbell", "biceps-short-head biceps-long-head:0.6 brachialis:0.6"],
    ["Lying_Leg_Curls", "Lying Leg Curls", "strength", "machine", "hamstrings calves:0.3"],
    ["Lying_Machine_Squat", "Lying Machine Squat", "strength", "machine", "quadriceps gluteus-maximus:0.6 hamstrings:0.3 calves:0.3"],
    ["Lying_One-Arm_Lateral_Raise", "Lying One-Arm Lateral Raise", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["Lying_Prone_Quadriceps", "Lying Prone Quadriceps", "stretching", "body only", "quadriceps"],
    ["Lying_Rear_Delt_Raise", "Lying Rear Delt Raise", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Lying_Supine_Dumbbell_Curl", "Lying Supine Dumbbell Curl", "strength", "dumbbell", "biceps-long-head biceps-short-head:0.6 brachialis:0.6"],
    ["Lying_T-Bar_Row", "Lying T-Bar Row", "strength", "machine", "rhomboids middle-trapezius latissimus-dorsi biceps:0.6 rear-deltoid:0.6"],
    ["Lying_Triceps_Press", "Lying Triceps Press", "strength", "e-z curl bar", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Machine_Bench_Press", "Machine Bench Press", "strength", "machine", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Machine_Bicep_Curl", "Machine Bicep Curl", "strength", "machine", "biceps brachialis:0.6"],
    ["Machine_Preacher_Curls", "Machine Preacher Curls", "strength", "machine", "biceps-short-head brachialis:0.6 biceps-long-head:0.3"],
    ["Machine_Shoulder_Military_Press", "Machine Shoulder (Military) Press", "strength", "machine", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Machine_Triceps_Extension", "Machine Triceps Extension", "strength", "machine", "triceps"],
    ["Medicine_Ball_Chest_Pass", "Medicine Ball Chest Pass", "plyometrics", "medicine ball", "mid-chest front-deltoid:0.6 triceps:0.6"],
    ["Medicine_Ball_Full_Twist", "Medicine Ball Full Twist", "plyometrics", "medicine ball", "obliques abs:0.6"],
    ["Medicine_Ball_Scoop_Throw", "Medicine Ball Scoop Throw", "plyometrics", "medicine ball", "quadriceps gluteus-maximus front-deltoid:0.6 hamstrings:0.6 triceps:0.3"],
    ["Middle_Back_Shrug", "Middle Back Shrug", "strength", "dumbbell", "middle-trapezius rhomboids:0.6 lower-trapezius:0.3 rear-deltoid:0.3"],
    ["Middle_Back_Stretch", "Middle Back Stretch", "stretching", "body only", "obliques erector-spinae:0.6 latissimus-dorsi:0.3"],
    ["Mixed_Grip_Chin", "Mixed Grip Chin", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Monster_Walk", "Monster Walk", "strength", "bands", "gluteus-medius gluteus-minimus:0.6 tensor-fasciae-latae:0.3"],
    ["Mountain_Climbers", "Mountain Climbers", "plyometrics", "body only", "iliopsoas abs:0.6 chest:0.6 front-deltoid:0.3 triceps:0.3 rectus-femoris:0.3"],
    ["Moving_Claw_Series", "Moving Claw Series", "plyometrics", "body only", "hamstrings gluteus-maximus:0.6 quadriceps:0.6 calves:0.6"],
    ["Muscle_Snatch", "Muscle Snatch", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus trapezius:0.6 erector-spinae:0.6 quadriceps:0.6 deltoids:0.6"],
    ["Muscle_Up", "Muscle Up", "strength", null, "latissimus-dorsi triceps:0.6 chest:0.6 biceps:0.6 forearms:0.3 upper-abs:0.3"],
    ["Narrow_Stance_Hack_Squats", "Narrow Stance Hack Squats", "strength", "machine", "quadriceps gluteus-maximus:0.6 hamstrings:0.3"],
    ["Narrow_Stance_Leg_Press", "Narrow Stance Leg Press", "strength", "machine", "quadriceps gluteus-maximus:0.6 hamstrings:0.3 calves:0.3"],
    ["Narrow_Stance_Squats", "Narrow Stance Squats", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Natural_Glute_Ham_Raise", "Natural Glute Ham Raise", "strength", "body only", "hamstrings gluteus-maximus:0.6 erector-spinae:0.3 calves:0.3"],
    ["Neck_Press", "Neck Press", "strength", "barbell", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Neck-SMR", "Neck-SMR", "stretching", null, "neck"],
    ["Oblique_Crunches", "Oblique Crunches", "strength", "body only", "obliques upper-abs:0.6"],
    ["Oblique_Crunches_-_On_The_Floor", "Oblique Crunches - On The Floor", "strength", "body only", "obliques upper-abs:0.6"],
    ["Olympic_Squat", "Olympic Squat", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["On_Your_Side_Quad_Stretch", "On Your Side Quad Stretch", "stretching", "body only", "quadriceps iliopsoas:0.6"],
    ["On-Your-Back_Quad_Stretch", "On-Your-Back Quad Stretch", "stretching", null, "quadriceps iliopsoas:0.6"],
    ["One_Arm_Against_Wall", "One Arm Against Wall", "stretching", "body only", "latissimus-dorsi"],
    ["One_Arm_Chin-Up", "One Arm Chin-Up", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 middle-trapezius:0.6"],
    ["One_Arm_Dumbbell_Bench_Press", "One Arm Dumbbell Bench Press", "strength", "dumbbell", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["One_Arm_Dumbbell_Preacher_Curl", "One Arm Dumbbell Preacher Curl", "strength", "dumbbell", "biceps-short-head brachialis:0.6 biceps-long-head:0.3"],
    ["One_Arm_Floor_Press", "One Arm Floor Press", "strength", "barbell", "mid-chest triceps:0.6 front-deltoid:0.6"],
    ["One_Arm_Lat_Pulldown", "One Arm Lat Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 biceps:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["One_Arm_Pronated_Dumbbell_Triceps_Extension", "One Arm Pronated Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["One_Arm_Supinated_Dumbbell_Triceps_Extension", "One Arm Supinated Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["One_Half_Locust", "One Half Locust", "stretching", "body only", "quadriceps iliopsoas:0.6 erector-spinae:0.6 chest:0.3"],
    ["One_Handed_Hang", "One Handed Hang", "stretching", null, "latissimus-dorsi forearms:0.3"],
    ["One_Knee_To_Chest", "One Knee To Chest", "stretching", "body only", "gluteus-maximus lower-back:0.6 hamstrings:0.6 iliopsoas:0.3"],
    ["One_Leg_Barbell_Squat", "One Leg Barbell Squat", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.3 hamstrings:0.3"],
    ["One-Arm_Dumbbell_Row", "One-Arm Dumbbell Row", "strength", "dumbbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.6"],
    ["One-Arm_Flat_Bench_Dumbbell_Flye", "One-Arm Flat Bench Dumbbell Flye", "strength", "dumbbell", "mid-chest upper-chest:0.6 front-deltoid:0.3"],
    ["One-Arm_High-Pulley_Cable_Side_Bends", "One-Arm High-Pulley Cable Side Bends", "strength", "cable", "obliques quadratus-lumborum:0.6"],
    ["One-Arm_Incline_Lateral_Raise", "One-Arm Incline Lateral Raise", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["One-Arm_Kettlebell_Clean", "One-Arm Kettlebell Clean", "strength", "kettlebells", "gluteus-maximus hamstrings erector-spinae:0.6 trapezius:0.6 forearms:0.6 quadriceps:0.6"],
    ["One-Arm_Kettlebell_Clean_and_Jerk", "One-Arm Kettlebell Clean and Jerk", "strength", "kettlebells", "front-deltoid triceps:0.6 quadriceps:0.6 gluteus-maximus:0.6 trapezius:0.6"],
    ["One-Arm_Kettlebell_Floor_Press", "One-Arm Kettlebell Floor Press", "strength", "kettlebells", "mid-chest triceps:0.6 front-deltoid:0.6"],
    ["One-Arm_Kettlebell_Jerk", "One-Arm Kettlebell Jerk", "strength", "kettlebells", "front-deltoid triceps:0.6 quadriceps:0.6 calves:0.3"],
    ["One-Arm_Kettlebell_Military_Press_To_The_Side", "One-Arm Kettlebell Military Press To The Side", "strength", "kettlebells", "front-deltoid side-deltoid triceps:0.6"],
    ["One-Arm_Kettlebell_Para_Press", "One-Arm Kettlebell Para Press", "strength", "kettlebells", "side-deltoid front-deltoid:0.6 triceps:0.6"],
    ["One-Arm_Kettlebell_Push_Press", "One-Arm Kettlebell Push Press", "strength", "kettlebells", "front-deltoid triceps:0.6 quadriceps:0.6 calves:0.3"],
    ["One-Arm_Kettlebell_Row", "One-Arm Kettlebell Row", "strength", "kettlebells", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.6"],
    ["One-Arm_Kettlebell_Snatch", "One-Arm Kettlebell Snatch", "strength", "kettlebells", "front-deltoid gluteus-maximus hamstrings:0.6 quadriceps:0.6 trapezius:0.6 triceps:0.6"],
    ["One-Arm_Kettlebell_Split_Jerk", "One-Arm Kettlebell Split Jerk", "strength", "kettlebells", "front-deltoid quadriceps:0.6 triceps:0.6 gluteus-maximus:0.6 hamstrings:0.3"],
    ["One-Arm_Kettlebell_Split_Snatch", "One-Arm Kettlebell Split Snatch", "strength", "kettlebells", "front-deltoid hamstrings:0.6 quadriceps:0.6 gluteus-maximus:0.6 trapezius:0.6 triceps:0.3"],
    ["One-Arm_Kettlebell_Swings", "One-Arm Kettlebell Swings", "strength", "kettlebells", "gluteus-maximus hamstrings erector-spinae:0.6 front-deltoid:0.3 quadriceps:0.3"],
    ["One-Arm_Long_Bar_Row", "One-Arm Long Bar Row", "strength", "barbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.6"],
    ["One-Arm_Medicine_Ball_Slam", "One-Arm Medicine Ball Slam", "strength", "medicine ball", "obliques upper-abs:0.6 latissimus-dorsi:0.6 front-deltoid:0.6 gluteus-maximus:0.3"],
    ["One-Arm_Open_Palm_Kettlebell_Clean", "One-Arm Open Palm Kettlebell Clean", "strength", "kettlebells", "hamstrings gluteus-maximus erector-spinae:0.6 forearms:0.6 quadriceps:0.6 front-deltoid:0.6"],
    ["One-Arm_Overhead_Kettlebell_Squats", "One-Arm Overhead Kettlebell Squats", "strength", "kettlebells", "quadriceps gluteus-maximus front-deltoid:0.6 adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["One-Arm_Side_Deadlift", "One-Arm Side Deadlift", "strength", "barbell", "gluteus-maximus hamstrings quadriceps:0.6 erector-spinae:0.6 trapezius:0.6 forearms:0.6 obliques:0.3"],
    ["One-Arm_Side_Laterals", "One-Arm Side Laterals", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["One-Legged_Cable_Kickback", "One-Legged Cable Kickback", "strength", "cable", "gluteus-maximus hamstrings:0.3 erector-spinae:0.3"],
    ["Open_Palm_Kettlebell_Clean", "Open Palm Kettlebell Clean", "strength", "kettlebells", "hamstrings gluteus-maximus forearms:0.6 quadriceps:0.6 erector-spinae:0.6 front-deltoid:0.6"],
    ["Otis-Up", "Otis-Up", "strength", null, "upper-abs front-deltoid:0.6 iliopsoas:0.6 chest:0.3 triceps:0.3"],
    ["Overhead_Cable_Curl", "Overhead Cable Curl", "strength", "cable", "biceps brachialis:0.6"],
    ["Overhead_Lat", "Overhead Lat", "stretching", null, "latissimus-dorsi triceps:0.3"],
    ["Overhead_Slam", "Overhead Slam", "plyometrics", "medicine ball", "latissimus-dorsi front-deltoid:0.6 triceps:0.6 upper-abs:0.6 obliques:0.3"],
    ["Overhead_Squat", "Overhead Squat", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus front-deltoid:0.6 trapezius:0.6 erector-spinae:0.6 triceps:0.6 hamstrings:0.3 adductors:0.3"],
    ["Overhead_Stretch", "Overhead Stretch", "stretching", "body only", "abs latissimus-dorsi:0.6 chest:0.3"],
    ["Overhead_Triceps", "Overhead Triceps", "stretching", "body only", "triceps-long-head latissimus-dorsi:0.3"],
    ["Pallof_Press", "Pallof Press", "strength", "cable", "obliques transversus-abdominis:0.6 upper-abs:0.6 mid-chest:0.3 triceps:0.3"],
    ["Pallof_Press_With_Rotation", "Pallof Press With Rotation", "strength", "cable", "obliques transversus-abdominis:0.6 upper-abs:0.6 mid-chest:0.3 triceps:0.3"],
    ["Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench", "Palms-Down Dumbbell Wrist Curl Over A Bench", "strength", "dumbbell", "wrist-extensors"],
    ["Palms-Down_Wrist_Curl_Over_A_Bench", "Palms-Down Wrist Curl Over A Bench", "strength", "barbell", "wrist-extensors"],
    ["Palms-Up_Barbell_Wrist_Curl_Over_A_Bench", "Palms-Up Barbell Wrist Curl Over A Bench", "strength", "barbell", "wrist-flexors"],
    ["Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench", "Palms-Up Dumbbell Wrist Curl Over A Bench", "strength", "dumbbell", "wrist-flexors"],
    ["Parallel_Bar_Dip", "Parallel Bar Dip", "strength", null, "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Pelvic_Tilt_Into_Bridge", "Pelvic Tilt Into Bridge", "stretching", "body only", "gluteus-maximus hamstrings:0.6 lower-back:0.6 lower-abs:0.3"],
    ["Peroneals_Stretch", "Peroneals Stretch", "stretching", null, "fibularis"],
    ["Peroneals-SMR", "Peroneals-SMR", "stretching", "foam roll", "fibularis"],
    ["Physioball_Hip_Bridge", "Physioball Hip Bridge", "strength", "exercise ball", "gluteus-maximus hamstrings:0.6 erector-spinae:0.3"],
    ["Pin_Presses", "Pin Presses", "powerlifting", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Piriformis-SMR", "Piriformis-SMR", "stretching", "foam roll", "deep-hip-rotators gluteus-maximus:0.6 gluteus-medius:0.3"],
    ["Plank", "Plank", "strength", "body only", "abs transversus-abdominis:0.6 obliques:0.3 front-deltoid:0.3"],
    ["Plate_Pinch", "Plate Pinch", "strength", null, "forearms"],
    ["Plate_Twist", "Plate Twist", "strength", null, "obliques upper-abs:0.6 iliopsoas:0.3"],
    ["Platform_Hamstring_Slides", "Platform Hamstring Slides", "strength", null, "hamstrings gluteus-maximus:0.3"],
    ["Plie_Dumbbell_Squat", "Plie Dumbbell Squat", "strength", "dumbbell", "quadriceps adductors:0.6 gluteus-maximus:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Plyo_Kettlebell_Pushups", "Plyo Kettlebell Pushups", "strength", "kettlebells", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Plyo_Push-up", "Plyo Push-up", "plyometrics", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Posterior_Tibialis_Stretch", "Posterior Tibialis Stretch", "stretching", null, "deep-calf soleus:0.6"],
    ["Power_Clean", "Power Clean", "strength", "barbell", "hamstrings gluteus-maximus trapezius:0.6 quadriceps:0.6 erector-spinae:0.6 forearms:0.6 calves:0.3"],
    ["Power_Clean_from_Blocks", "Power Clean from Blocks", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus quadriceps:0.6 trapezius:0.6 erector-spinae:0.6 forearms:0.3"],
    ["Power_Jerk", "Power Jerk", "olympic weightlifting", "barbell", "quadriceps front-deltoid triceps:0.6 gluteus-maximus:0.6 calves:0.3"],
    ["Power_Partials", "Power Partials", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["Power_Snatch", "Power Snatch", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus trapezius:0.6 erector-spinae:0.6 quadriceps:0.6 front-deltoid:0.6 triceps:0.3"],
    ["Power_Snatch_from_Blocks", "Power Snatch from Blocks", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus trapezius:0.6 erector-spinae:0.6 quadriceps:0.6 front-deltoid:0.6 triceps:0.3"],
    ["Power_Stairs", "Power Stairs", "strongman", null, "quadriceps gluteus-maximus hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 forearms:0.6 calves:0.3"],
    ["Preacher_Curl", "Preacher Curl", "strength", "barbell", "biceps-short-head brachialis:0.6 biceps-long-head:0.3"],
    ["Preacher_Hammer_Dumbbell_Curl", "Preacher Hammer Dumbbell Curl", "strength", "dumbbell", "brachialis brachioradialis biceps-short-head:0.6"],
    ["Press_Sit-Up", "Press Sit-Up", "strength", "barbell", "upper-abs front-deltoid:0.6 iliopsoas:0.6 triceps:0.3 mid-chest:0.3"],
    ["Prone_Manual_Hamstring", "Prone Manual Hamstring", "strength", "body only", "hamstrings calves:0.3"],
    ["Prowler_Sprint", "Prowler Sprint", "cardio", null, "gluteus-maximus quadriceps calves:0.6 hamstrings:0.6 chest:0.3 front-deltoid:0.3"],
    ["Pull_Through", "Pull Through", "strength", "cable", "gluteus-maximus hamstrings:0.6 erector-spinae:0.3"],
    ["Pullups", "Pullups", "strength", "body only", "latissimus-dorsi teres-major:0.6 biceps:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Push_Press", "Push Press", "olympic weightlifting", "barbell", "front-deltoid triceps:0.6 quadriceps:0.6 side-deltoid:0.6 calves:0.3"],
    ["Push_Press_-_Behind_the_Neck", "Push Press - Behind the Neck", "olympic weightlifting", "barbell", "front-deltoid side-deltoid triceps:0.6 quadriceps:0.6 upper-trapezius:0.3"],
    ["Push_Up_to_Side_Plank", "Push Up to Side Plank", "strength", "body only", "mid-chest triceps:0.6 front-deltoid:0.6 obliques:0.6"],
    ["Push-Up_Wide", "Push-Up Wide", "strength", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Push-Ups_-_Close_Triceps_Position", "Push-Ups - Close Triceps Position", "strength", "body only", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Push-Ups_With_Feet_Elevated", "Push-Ups With Feet Elevated", "strength", "body only", "upper-chest mid-chest front-deltoid:0.6 triceps:0.6"],
    ["Push-Ups_With_Feet_On_An_Exercise_Ball", "Push-Ups With Feet On An Exercise Ball", "strength", "exercise ball", "upper-chest mid-chest front-deltoid:0.6 triceps:0.6 abs:0.3"],
    ["Pushups", "Pushups", "strength", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Pushups_Close_and_Wide_Hand_Positions", "Pushups (Close and Wide Hand Positions)", "strength", "body only", "mid-chest upper-chest:0.6 triceps:0.6 front-deltoid:0.6"],
    ["Pyramid", "Pyramid", "stretching", "exercise ball", "lower-back latissimus-dorsi:0.3 hamstrings:0.3"],
    ["Quad_Stretch", "Quad Stretch", "stretching", null, "quadriceps iliopsoas:0.3"],
    ["Quadriceps-SMR", "Quadriceps-SMR", "stretching", "foam roll", "quadriceps"],
    ["Quick_Leap", "Quick Leap", "plyometrics", null, "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6"],
    ["Rack_Delivery", "Rack Delivery", "olympic weightlifting", "barbell", "front-deltoid trapezius:0.6 forearms:0.3"],
    ["Rack_Pull_with_Bands", "Rack Pull with Bands", "powerlifting", "barbell", "erector-spinae gluteus-maximus hamstrings trapezius:0.6 forearms:0.6 quadriceps:0.3"],
    ["Rack_Pulls", "Rack Pulls", "powerlifting", "barbell", "erector-spinae gluteus-maximus hamstrings trapezius:0.6 forearms:0.6 quadriceps:0.3"],
    ["Rear_Leg_Raises", "Rear Leg Raises", "stretching", "body only", "gluteus-maximus quadriceps hamstrings:0.3 erector-spinae:0.3"],
    ["Recumbent_Bike", "Recumbent Bike", "cardio", "machine", "quadriceps hamstrings:0.6 gluteus-maximus:0.6 calves:0.6"],
    ["Return_Push_from_Stance", "Return Push from Stance", "plyometrics", "medicine ball", "mid-chest front-deltoid:0.6 triceps:0.6"],
    ["Reverse_Band_Bench_Press", "Reverse Band Bench Press", "powerlifting", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Reverse_Band_Box_Squat", "Reverse Band Box Squat", "powerlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Reverse_Band_Deadlift", "Reverse Band Deadlift", "powerlifting", "barbell", "erector-spinae gluteus-maximus hamstrings quadriceps:0.6 trapezius:0.6 forearms:0.6"],
    ["Reverse_Band_Power_Squat", "Reverse Band Power Squat", "powerlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Reverse_Band_Sumo_Deadlift", "Reverse Band Sumo Deadlift", "powerlifting", "barbell", "gluteus-maximus hamstrings adductors erector-spinae:0.6 quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Reverse_Barbell_Curl", "Reverse Barbell Curl", "strength", "barbell", "brachialis brachioradialis biceps:0.6"],
    ["Reverse_Barbell_Preacher_Curls", "Reverse Barbell Preacher Curls", "strength", "e-z curl bar", "brachialis brachioradialis biceps-short-head:0.6"],
    ["Reverse_Cable_Curl", "Reverse Cable Curl", "strength", "cable", "brachialis brachioradialis biceps:0.6"],
    ["Reverse_Crunch", "Reverse Crunch", "strength", "body only", "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Reverse_Flyes", "Reverse Flyes", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.6"],
    ["Reverse_Flyes_With_External_Rotation", "Reverse Flyes With External Rotation", "strength", "dumbbell", "rear-deltoid infraspinatus:0.6 teres-minor:0.6 middle-trapezius:0.3"],
    ["Reverse_Grip_Bent-Over_Rows", "Reverse Grip Bent-Over Rows", "strength", "barbell", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Reverse_Grip_Triceps_Pushdown", "Reverse Grip Triceps Pushdown", "strength", "cable", "triceps forearms:0.3"],
    ["Reverse_Hyperextension", "Reverse Hyperextension", "strength", "machine", "gluteus-maximus hamstrings:0.6 erector-spinae:0.6"],
    ["Crossover_Reverse_Lunge", "Reverse Lunge with Torso Rotation", "stretching", "body only", "quadriceps gluteus-maximus obliques:0.6 adductors:0.6 hamstrings:0.3 calves:0.3"],
    ["Reverse_Machine_Flyes", "Reverse Machine Flyes", "strength", "machine", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Reverse_Plate_Curls", "Reverse Plate Curls", "strength", null, "brachialis brachioradialis biceps:0.6 wrist-extensors:0.3"],
    ["Reverse_Triceps_Bench_Press", "Reverse Triceps Bench Press", "strength", "barbell", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Rhomboids-SMR", "Rhomboids-SMR", "stretching", "foam roll", "rhomboids middle-trapezius:0.3"],
    ["Rickshaw_Carry", "Rickshaw Carry", "strongman", null, "forearms trapezius:0.6 abs:0.6 lower-back:0.6 gluteus-maximus:0.6 quadriceps:0.6 calves:0.3"],
    ["Rickshaw_Deadlift", "Rickshaw Deadlift", "strongman", null, "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Ring_Dips", "Ring Dips", "strength", null, "triceps chest:0.6 front-deltoid:0.3"],
    ["Rocket_Jump", "Rocket Jump", "plyometrics", "body only", "quadriceps gluteus-maximus:0.6 calves:0.6 hamstrings:0.3"],
    ["Rocking_Standing_Calf_Raise", "Rocking Standing Calf Raise", "strength", "barbell", "calves"],
    ["Rocky_Pull-Ups_Pulldowns", "Rocky Pull-Ups/Pulldowns", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Romanian_Deadlift", "Romanian Deadlift", "strength", "barbell", "hamstrings gluteus-maximus erector-spinae forearms:0.6 trapezius:0.6"],
    ["Romanian_Deadlift_from_Deficit", "Romanian Deadlift from Deficit", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus erector-spinae forearms:0.6 trapezius:0.6"],
    ["Rope_Climb", "Rope Climb", "strength", null, "latissimus-dorsi biceps:0.6 forearms:0.6 lower-trapezius:0.6 abs:0.3"],
    ["Rope_Crunch", "Rope Crunch", "strength", "cable", "abs"],
    ["Rope_Jumping", "Rope Jumping", "cardio", null, "calves quadriceps:0.6 shins:0.3"],
    ["Rope_Straight-Arm_Pulldown", "Rope Straight-Arm Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 serratus-anterior:0.3"],
    ["Round_The_World_Shoulder_Stretch", "Round The World Shoulder Stretch", "stretching", null, "front-deltoid chest:0.6 biceps:0.3"],
    ["Rowing_On_Water", "Rowing, On Water", "cardio", null, "quadriceps latissimus-dorsi gluteus-maximus:0.6 biceps:0.6 rhomboids:0.6 abs:0.3"],
    ["Rowing_Stationary", "Rowing, Stationary", "cardio", "machine", "quadriceps gluteus-maximus latissimus-dorsi hamstrings:0.6 biceps:0.6 rhomboids:0.6 calves:0.3"],
    ["Rucking", "Rucking", "cardio", null, "quadriceps gluteus-maximus:0.6 calves:0.6 trapezius:0.6 hamstrings:0.3 abs:0.3"],
    ["Runners_Stretch", "Runner's Stretch", "stretching", "body only", "hamstrings calves:0.3"],
    ["Running_Outdoor", "Running, Outdoor", "cardio", "body only", "quadriceps calves hamstrings:0.6 gluteus-maximus:0.6 hip-flexors:0.3"],
    ["Running_Treadmill", "Running, Treadmill", "cardio", "machine", "quadriceps calves hamstrings:0.6 gluteus-maximus:0.6 hip-flexors:0.3"],
    ["Russian_Twist", "Russian Twist", "strength", "body only", "obliques abs:0.6 erector-spinae:0.3"],
    ["Sandbag_Load", "Sandbag Load", "strongman", null, "gluteus-maximus hamstrings erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6 biceps:0.3"],
    ["Scapular_Pull-Up", "Scapular Pull-Up", "strength", "body only", "lower-trapezius latissimus-dorsi:0.6 middle-trapezius:0.3"],
    ["Scissor_Kick", "Scissor Kick", "stretching", "body only", "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Scissors_Jump", "Scissors Jump", "plyometrics", "body only", "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6 adductors:0.3"],
    ["Seated_Band_Hamstring_Curl", "Seated Band Hamstring Curl", "strength", null, "hamstrings"],
    ["Seated_Barbell_Military_Press", "Seated Barbell Military Press", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3 upper-trapezius:0.3"],
    ["Seated_Barbell_Twist", "Seated Barbell Twist", "strength", "barbell", "obliques abs:0.6"],
    ["Seated_Bent-Over_One-Arm_Dumbbell_Triceps_Extension", "Seated Bent-Over One-Arm Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Seated_Bent-Over_Rear_Delt_Raise", "Seated Bent-Over Rear Delt Raise", "strength", "dumbbell", "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Seated_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension", "Seated Bent-Over Two-Arm Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Seated_Biceps", "Seated Biceps", "stretching", "body only", "biceps chest:0.3 front-deltoid:0.3"],
    ["Seated_Cable_Rows", "Seated Cable Rows", "strength", "cable", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Seated_Cable_Shoulder_Press", "Seated Cable Shoulder Press", "strength", "cable", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Seated_Calf_Raise", "Seated Calf Raise", "strength", "machine", "soleus calf-medial-head:0.3 calf-lateral-head:0.3"],
    ["Seated_Calf_Stretch", "Seated Calf Stretch", "stretching", "body only", "calves hamstrings:0.3"],
    ["Seated_Close-Grip_Concentration_Barbell_Curl", "Seated Close-Grip Concentration Barbell Curl", "strength", "barbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Seated_Dumbbell_Curl", "Seated Dumbbell Curl", "strength", "dumbbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Seated_Dumbbell_Inner_Biceps_Curl", "Seated Dumbbell Inner Biceps Curl", "strength", "dumbbell", "biceps brachialis:0.6 brachioradialis:0.3"],
    ["Seated_Dumbbell_Palms-Down_Wrist_Curl", "Seated Dumbbell Palms-Down Wrist Curl", "strength", "dumbbell", "wrist-extensors"],
    ["Seated_Dumbbell_Palms-Up_Wrist_Curl", "Seated Dumbbell Palms-Up Wrist Curl", "strength", "dumbbell", "wrist-flexors"],
    ["Seated_Dumbbell_Press", "Seated Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Seated_Flat_Bench_Leg_Pull-In", "Seated Flat Bench Leg Pull-In", "strength", "body only", "lower-abs upper-abs:0.6 iliopsoas:0.6"],
    ["Seated_Floor_Hamstring_Stretch", "Seated Floor Hamstring Stretch", "stretching", "body only", "hamstrings calves:0.3"],
    ["Seated_Front_Deltoid", "Seated Front Deltoid", "stretching", "body only", "front-deltoid chest:0.6"],
    ["Seated_Glute", "Seated Glute", "stretching", "body only", "gluteus-maximus deep-hip-rotators:0.6 gluteus-medius:0.3"],
    ["Seated_Good_Mornings", "Seated Good Mornings", "powerlifting", "barbell", "erector-spinae hamstrings:0.6 gluteus-maximus:0.6"],
    ["Seated_Hamstring", "Seated Hamstring", "stretching", "body only", "hamstrings calves:0.3 lower-back:0.3"],
    ["Seated_Hamstring_and_Calf_Stretch", "Seated Hamstring and Calf Stretch", "stretching", null, "hamstrings calves"],
    ["Seated_Head_Harness_Neck_Resistance", "Seated Head Harness Neck Resistance", "strength", null, "neck"],
    ["Seated_Leg_Curl", "Seated Leg Curl", "strength", "machine", "hamstrings calves:0.3"],
    ["Seated_Leg_Tucks", "Seated Leg Tucks", "strength", "body only", "lower-abs upper-abs:0.6 iliopsoas:0.6"],
    ["Seated_One-arm_Cable_Pulley_Rows", "Seated One-arm Cable Pulley Rows", "strength", "cable", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl", "Seated One-Arm Dumbbell Palms-Down Wrist Curl", "strength", "dumbbell", "wrist-extensors"],
    ["Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl", "Seated One-Arm Dumbbell Palms-Up Wrist Curl", "strength", "dumbbell", "wrist-flexors"],
    ["Seated_Overhead_Stretch", "Seated Overhead Stretch", "stretching", "body only", "obliques latissimus-dorsi:0.6 quadratus-lumborum:0.6"],
    ["Seated_Palm-Up_Barbell_Wrist_Curl", "Seated Palm-Up Barbell Wrist Curl", "strength", "barbell", "wrist-flexors"],
    ["Seated_Palms-Down_Barbell_Wrist_Curl", "Seated Palms-Down Barbell Wrist Curl", "strength", "barbell", "wrist-extensors"],
    ["Seated_Side_Lateral_Raise", "Seated Side Lateral Raise", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["Dancers_Stretch", "Seated Spinal Twist", "stretching", "body only", "obliques erector-spinae:0.6 gluteus-maximus:0.3"],
    ["Seated_Triceps_Press", "Seated Triceps Press", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Seated_Two-Arm_Palms-Up_Low-Pulley_Wrist_Curl", "Seated Two-Arm Palms-Up Low-Pulley Wrist Curl", "strength", "cable", "wrist-flexors"],
    ["See-Saw_Press_Alternating_Side_Press", "See-Saw Press (Alternating Side Press)", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Shadow_Boxing", "Shadow Boxing", "cardio", "body only", "front-deltoid triceps:0.6 obliques:0.6 calves:0.3"],
    ["Shotgun_Row", "Shotgun Row", "strength", "cable", "latissimus-dorsi rhomboids:0.6 middle-trapezius:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Shoulder_Circles", "Shoulder Circles", "stretching", "body only", "upper-trapezius middle-trapezius:0.6 serratus-anterior:0.3"],
    ["Shoulder_Press_-_With_Bands", "Shoulder Press - With Bands", "strength", "bands", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Shoulder_Raise", "Shoulder Raise", "stretching", "body only", "upper-trapezius levator-scapulae:0.6"],
    ["Shoulder_Stretch", "Shoulder Stretch", "stretching", "body only", "rear-deltoid infraspinatus:0.6 teres-minor:0.3"],
    ["Shuttle_Runs", "Shuttle Runs", "cardio", null, "quadriceps hamstrings:0.6 calves:0.6 gluteus-maximus:0.6"],
    ["Side_Bridge", "Side Bridge", "strength", "body only", "obliques quadratus-lumborum:0.6 gluteus-medius:0.6 side-deltoid:0.3"],
    ["Side_Hop-Sprint", "Side Hop-Sprint", "plyometrics", null, "quadriceps abductors:0.6 adductors:0.6 calves:0.6 hamstrings:0.3"],
    ["Side_Jackknife", "Side Jackknife", "strength", "body only", "obliques abs:0.6 quadratus-lumborum:0.3"],
    ["Side_Lateral_Raise", "Side Lateral Raise", "strength", "dumbbell", "side-deltoid upper-trapezius:0.3"],
    ["Side_Laterals_to_Front_Raise", "Side Laterals to Front Raise", "strength", "dumbbell", "side-deltoid front-deltoid upper-trapezius:0.3"],
    ["Side_Leg_Raises", "Side Leg Raises", "stretching", "body only", "gluteus-medius adductors:0.6 tensor-fasciae-latae:0.3"],
    ["Side_Lying_Groin_Stretch", "Side Lying Groin Stretch", "stretching", "body only", "adductors hamstrings:0.3"],
    ["Side_Neck_Stretch", "Side Neck Stretch", "stretching", "body only", "upper-trapezius levator-scapulae:0.6 sternocleidomastoid:0.3"],
    ["Side_Standing_Long_Jump", "Side Standing Long Jump", "plyometrics", "body only", "quadriceps gluteus-maximus:0.6 calves:0.6 hamstrings:0.6 gluteus-medius:0.3"],
    ["Side_to_Side_Box_Shuffle", "Side to Side Box Shuffle", "plyometrics", null, "quadriceps abductors:0.6 adductors:0.6 calves:0.6 hamstrings:0.3"],
    ["Side_To_Side_Chins", "Side To Side Chins", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Side_Wrist_Pull", "Side Wrist Pull", "stretching", "body only", "latissimus-dorsi rear-deltoid:0.6 infraspinatus:0.3"],
    ["Side-Lying_Floor_Stretch", "Side-Lying Floor Stretch", "stretching", "body only", "latissimus-dorsi obliques:0.6"],
    ["Single_Dumbbell_Raise", "Single Dumbbell Raise", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 upper-trapezius:0.3 forearms:0.3"],
    ["Single_Leg_Butt_Kick", "Single Leg Butt Kick", "plyometrics", "body only", "calves hamstrings quadriceps:0.6 gluteus-maximus:0.6"],
    ["Single_Leg_Glute_Bridge", "Single Leg Glute Bridge", "strength", "body only", "gluteus-maximus hamstrings:0.6 gluteus-medius:0.3"],
    ["Single_Leg_Push-off", "Single Leg Push-off", "plyometrics", null, "quadriceps gluteus-maximus:0.6 calves:0.6 hamstrings:0.3"],
    ["Single-Arm_Cable_Crossover", "Single-Arm Cable Crossover", "strength", "cable", "mid-chest upper-chest:0.3 front-deltoid:0.3"],
    ["Single-Arm_Linear_Jammer", "Single-Arm Linear Jammer", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Single-Arm_Push-Up", "Single-Arm Push-Up", "strength", "body only", "mid-chest triceps:0.6 front-deltoid:0.6 abs:0.3"],
    ["Single-Cone_Sprint_Drill", "Single-Cone Sprint Drill", "plyometrics", null, "quadriceps calves:0.6 hamstrings:0.6 gluteus-maximus:0.3 hip-flexors:0.3"],
    ["Single-Leg_High_Box_Squat", "Single-Leg High Box Squat", "strength", null, "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Single-Leg_Hop_Progression", "Single-Leg Hop Progression", "plyometrics", null, "quadriceps calves:0.6 gluteus-maximus:0.6 hamstrings:0.6 adductors:0.3"],
    ["Single-Leg_Lateral_Hop", "Single-Leg Lateral Hop", "plyometrics", null, "gluteus-medius adductors:0.6 quadriceps:0.6 calves:0.6 gluteus-maximus:0.3"],
    ["Single-Leg_Leg_Extension", "Single-Leg Leg Extension", "strength", "machine", "quadriceps"],
    ["Single-Leg_Stride_Jump", "Single-Leg Stride Jump", "plyometrics", null, "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6 iliopsoas:0.6"],
    ["Sit_Squats", "Sit Squats", "stretching", "body only", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Sit-Up", "Sit-Up", "strength", "body only", "upper-abs lower-abs:0.6 iliopsoas:0.6 obliques:0.3"],
    ["Skating", "Skating", "cardio", null, "quadriceps gluteus-maximus:0.6 gluteus-medius:0.6 adductors:0.6 calves:0.6 hamstrings:0.3"],
    ["Sled_Drag_-_Harness", "Sled Drag - Harness", "strongman", null, "quadriceps gluteus-maximus hamstrings:0.6 calves:0.6"],
    ["Sled_Overhead_Backward_Walk", "Sled Overhead Backward Walk", "strength", null, "front-deltoid side-deltoid:0.6 triceps:0.6 quadriceps:0.6 calves:0.6 upper-trapezius:0.3"],
    ["Sled_Overhead_Triceps_Extension", "Sled Overhead Triceps Extension", "strength", null, "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Sled_Push", "Sled Push", "strongman", null, "quadriceps gluteus-maximus calves:0.6 hamstrings:0.6 triceps:0.6 chest:0.3"],
    ["Sled_Reverse_Flye", "Sled Reverse Flye", "strength", null, "rear-deltoid middle-trapezius:0.6 rhomboids:0.3"],
    ["Sled_Row", "Sled Row", "strength", null, "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Sledgehammer_Swings", "Sledgehammer Swings", "plyometrics", null, "obliques latissimus-dorsi:0.6 forearms:0.6 front-deltoid:0.6 abs:0.6 calves:0.3"],
    ["Smith_Incline_Shoulder_Raise", "Smith Incline Shoulder Raise", "strength", "barbell", "front-deltoid upper-chest:0.6 triceps:0.6"],
    ["Smith_Machine_Behind_the_Back_Shrug", "Smith Machine Behind the Back Shrug", "strength", "machine", "upper-trapezius levator-scapulae:0.3"],
    ["Smith_Machine_Bench_Press", "Smith Machine Bench Press", "strength", "machine", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Smith_Machine_Bent_Over_Row", "Smith Machine Bent Over Row", "strength", "machine", "latissimus-dorsi rhomboids middle-trapezius biceps:0.6 rear-deltoid:0.3"],
    ["Smith_Machine_Calf_Raise", "Smith Machine Calf Raise", "strength", "machine", "calves"],
    ["Smith_Machine_Close-Grip_Bench_Press", "Smith Machine Close-Grip Bench Press", "strength", "machine", "triceps mid-chest:0.6 front-deltoid:0.6"],
    ["Smith_Machine_Decline_Press", "Smith Machine Decline Press", "strength", "machine", "mid-chest triceps:0.6 front-deltoid:0.6 upper-chest:0.3"],
    ["Smith_Machine_Hang_Power_Clean", "Smith Machine Hang Power Clean", "strength", "machine", "gluteus-maximus hamstrings erector-spinae:0.6 quadriceps:0.6 trapezius:0.6 forearms:0.6"],
    ["Smith_Machine_Hip_Raise", "Smith Machine Hip Raise", "strength", "machine", "lower-abs upper-abs:0.6 iliopsoas:0.3"],
    ["Smith_Machine_Incline_Bench_Press", "Smith Machine Incline Bench Press", "strength", "machine", "upper-chest mid-chest:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Smith_Machine_Leg_Press", "Smith Machine Leg Press", "strength", "machine", "quadriceps gluteus-maximus:0.6 adductors:0.6 hamstrings:0.3 calves:0.3"],
    ["Smith_Machine_One-Arm_Upright_Row", "Smith Machine One-Arm Upright Row", "strength", "machine", "side-deltoid upper-trapezius:0.6 front-deltoid:0.6 biceps:0.3"],
    ["Smith_Machine_Overhead_Shoulder_Press", "Smith Machine Overhead Shoulder Press", "strength", "machine", "front-deltoid side-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Smith_Machine_Pistol_Squat", "Smith Machine Pistol Squat", "strength", "machine", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Smith_Machine_Reverse_Calf_Raises", "Smith Machine Reverse Calf Raises", "strength", "machine", "shins"],
    ["Smith_Machine_Squat", "Smith Machine Squat", "strength", "machine", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Smith_Machine_Stiff-Legged_Deadlift", "Smith Machine Stiff-Legged Deadlift", "strength", "machine", "hamstrings gluteus-maximus erector-spinae forearms:0.6 trapezius:0.6"],
    ["Smith_Machine_Upright_Row", "Smith Machine Upright Row", "strength", "machine", "side-deltoid upper-trapezius:0.6 front-deltoid:0.6 biceps:0.3"],
    ["Smith_Single-Leg_Split_Squat", "Smith Single-Leg Split Squat", "strength", "machine", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Snatch", "Snatch", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 front-deltoid:0.6 triceps:0.6 forearms:0.3"],
    ["Snatch_Balance", "Snatch Balance", "olympic weightlifting", "barbell", "quadriceps front-deltoid:0.6 triceps:0.6 gluteus-maximus:0.6 hamstrings:0.3 calves:0.3"],
    ["Snatch_Deadlift", "Snatch Deadlift", "olympic weightlifting", "barbell", "hamstrings gluteus-maximus erector-spinae quadriceps:0.6 forearms:0.6 trapezius:0.6"],
    ["Snatch_from_Blocks", "Snatch from Blocks", "olympic weightlifting", "barbell", "gluteus-maximus hamstrings erector-spinae:0.6 quadriceps:0.6 trapezius:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Snatch_Pull", "Snatch Pull", "strength", "barbell", "hamstrings gluteus-maximus erector-spinae trapezius:0.6 quadriceps:0.6 forearms:0.6"],
    ["Snatch_Shrug", "Snatch Shrug", "olympic weightlifting", "barbell", "upper-trapezius forearms:0.6 levator-scapulae:0.3"],
    ["Speed_Band_Overhead_Triceps", "Speed Band Overhead Triceps", "strength", "bands", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Speed_Box_Squat", "Speed Box Squat", "powerlifting", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.6 erector-spinae:0.3"],
    ["Speed_Squats", "Speed Squats", "strength", "barbell", "quadriceps gluteus-maximus adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Spell_Caster", "Spell Caster", "strength", "dumbbell", "obliques abs:0.6 side-deltoid:0.3 gluteus-medius:0.3"],
    ["Spider_Crawl", "Spider Crawl", "strength", "body only", "abs obliques:0.6 iliopsoas:0.6 serratus-anterior:0.3 triceps:0.3"],
    ["Spider_Curl", "Spider Curl", "strength", "e-z curl bar", "biceps-short-head brachialis:0.6 biceps-long-head:0.6"],
    ["Spinal_Stretch", "Spinal Stretch", "stretching", null, "obliques erector-spinae:0.6 latissimus-dorsi:0.3"],
    ["Split_Clean", "Split Clean", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 front-deltoid:0.6 forearms:0.6"],
    ["Split_Jerk", "Split Jerk", "olympic weightlifting", "barbell", "quadriceps front-deltoid triceps gluteus-maximus:0.6 hamstrings:0.3 upper-chest:0.3"],
    ["Split_Jump", "Split Jump", "plyometrics", "body only", "quadriceps gluteus-maximus:0.6 hamstrings:0.6 calves:0.6 adductors:0.3"],
    ["Split_Snatch", "Split Snatch", "olympic weightlifting", "barbell", "quadriceps gluteus-maximus hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 front-deltoid:0.6 triceps:0.6"],
    ["Split_Squat_with_Dumbbells", "Split Squat with Dumbbells", "strength", "dumbbell", "quadriceps glutes:0.6 hamstrings:0.3 adductors:0.3"],
    ["Sprints", "Sprints", "cardio", "body only", "hamstrings glutes quadriceps:0.6 calves:0.6 hip-flexors:0.6"],
    ["Squat_Jerk", "Squat Jerk", "strength", "barbell", "quadriceps glutes:0.6 front-deltoid:0.6 triceps:0.6 calves:0.3"],
    ["Squat_with_Bands", "Squat with Bands", "powerlifting", "barbell", "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Squat_with_Chains", "Squat with Chains", "powerlifting", "barbell", "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Squat_with_Plate_Movers", "Squat with Plate Movers", "strength", "barbell", "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Squats_-_With_Bands", "Squats - With Bands", "strength", "bands", "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Stairmaster", "Stairmaster", "cardio", "machine", "quadriceps glutes:0.6 hamstrings:0.3 calves:0.3"],
    ["Standing_Alternating_Dumbbell_Press", "Standing Alternating Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Barbell_Calf_Raise", "Standing Barbell Calf Raise", "strength", "barbell", "calves"],
    ["Standing_Barbell_Press_Behind_Neck", "Standing Barbell Press Behind Neck", "strength", "barbell", "side-deltoid front-deltoid:0.6 triceps:0.6"],
    ["Standing_Bent-Over_One-Arm_Dumbbell_Triceps_Extension", "Standing Bent-Over One-Arm Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension", "Standing Bent-Over Two-Arm Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Biceps_Cable_Curl", "Standing Biceps Cable Curl", "strength", "cable", "biceps brachialis:0.6"],
    ["Standing_Biceps_Stretch", "Standing Biceps Stretch", "stretching", null, "biceps chest:0.3 front-deltoid:0.3"],
    ["Standing_Bradford_Press", "Standing Bradford Press", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Cable_Chest_Press", "Standing Cable Chest Press", "strength", "cable", "mid-chest front-deltoid:0.6 triceps:0.6"],
    ["Standing_Cable_Lift", "Standing Cable Lift", "strength", "cable", "obliques abs:0.6 front-deltoid:0.3"],
    ["Standing_Cable_Wood_Chop", "Standing Cable Wood Chop", "strength", "cable", "obliques abs:0.6 latissimus-dorsi:0.3"],
    ["Standing_Calf_Raises", "Standing Calf Raises", "strength", "machine", "calves"],
    ["Standing_Concentration_Curl", "Standing Concentration Curl", "strength", "dumbbell", "biceps brachialis:0.6"],
    ["Standing_Dumbbell_Calf_Raise", "Standing Dumbbell Calf Raise", "strength", "dumbbell", "calves"],
    ["Standing_Dumbbell_Press", "Standing Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Dumbbell_Reverse_Curl", "Standing Dumbbell Reverse Curl", "strength", "dumbbell", "brachialis brachioradialis biceps:0.6"],
    ["Standing_Dumbbell_Straight-Arm_Front_Delt_Raise_Above_Head", "Standing Dumbbell Straight-Arm Front Delt Raise Above Head", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 upper-trapezius:0.3"],
    ["Standing_Dumbbell_Triceps_Extension", "Standing Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Dumbbell_Upright_Row", "Standing Dumbbell Upright Row", "strength", "dumbbell", "side-deltoid upper-trapezius:0.6 front-deltoid:0.6 biceps:0.3"],
    ["Standing_Elevated_Quad_Stretch", "Standing Elevated Quad Stretch", "stretching", null, "quadriceps hip-flexors:0.3"],
    ["Standing_Front_Barbell_Raise_Over_Head", "Standing Front Barbell Raise Over Head", "strength", "barbell", "front-deltoid side-deltoid:0.6 upper-trapezius:0.3"],
    ["Standing_Gastrocnemius_Calf_Stretch", "Standing Gastrocnemius Calf Stretch", "stretching", null, "calves hamstrings:0.3"],
    ["Standing_Hamstring_and_Calf_Stretch", "Standing Hamstring and Calf Stretch", "stretching", null, "hamstrings calves:0.6"],
    ["Standing_Hip_Circles", "Standing Hip Circles", "stretching", "body only", "abductors deep-hip-rotators:0.6 adductors:0.3"],
    ["Standing_Hip_Flexors", "Standing Hip Flexors", "stretching", "body only", "hip-flexors rectus-femoris:0.6"],
    ["Standing_Inner-Biceps_Curl", "Standing Inner-Biceps Curl", "strength", "dumbbell", "biceps-short-head biceps-long-head:0.6 brachialis:0.6"],
    ["Standing_Lateral_Stretch", "Standing Lateral Stretch", "stretching", "body only", "obliques quadratus-lumborum:0.6"],
    ["Standing_Leg_Curl", "Standing Leg Curl", "strength", "machine", "hamstrings calves:0.3"],
    ["Standing_Long_Jump", "Standing Long Jump", "plyometrics", "body only", "quadriceps glutes calves:0.6 hamstrings:0.6"],
    ["Standing_Low-Pulley_Deltoid_Raise", "Standing Low-Pulley Deltoid Raise", "strength", "cable", "side-deltoid front-deltoid:0.3"],
    ["Standing_Low-Pulley_One-Arm_Triceps_Extension", "Standing Low-Pulley One-Arm Triceps Extension", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Military_Press", "Standing Military Press", "strength", "barbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Olympic_Plate_Hand_Squeeze", "Standing Olympic Plate Hand Squeeze", "strength", null, "forearms"],
    ["Standing_One-Arm_Cable_Curl", "Standing One-Arm Cable Curl", "strength", "cable", "biceps brachialis:0.6"],
    ["Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench", "Standing One-Arm Dumbbell Curl Over Incline Bench", "strength", "dumbbell", "biceps brachialis:0.6"],
    ["Standing_One-Arm_Dumbbell_Triceps_Extension", "Standing One-Arm Dumbbell Triceps Extension", "strength", "dumbbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Overhead_Barbell_Triceps_Extension", "Standing Overhead Barbell Triceps Extension", "strength", "barbell", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Palm-In_One-Arm_Dumbbell_Press", "Standing Palm-In One-Arm Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Palms-In_Dumbbell_Press", "Standing Palms-In Dumbbell Press", "strength", "dumbbell", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl", "Standing Palms-Up Barbell Behind The Back Wrist Curl", "strength", "barbell", "wrist-flexors"],
    ["Standing_Pelvic_Tilt", "Standing Pelvic Tilt", "stretching", "body only", "lower-back glutes:0.3"],
    ["Standing_Rope_Crunch", "Standing Rope Crunch", "strength", "cable", "abs obliques:0.3"],
    ["Standing_Soleus_And_Achilles_Stretch", "Standing Soleus And Achilles Stretch", "stretching", "body only", "soleus"],
    ["Standing_Toe_Touches", "Standing Toe Touches", "stretching", "body only", "hamstrings calves:0.3 lower-back:0.3"],
    ["Standing_Towel_Triceps_Extension", "Standing Towel Triceps Extension", "strength", "body only", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Standing_Two-Arm_Overhead_Throw", "Standing Two-Arm Overhead Throw", "plyometrics", "medicine ball", "latissimus-dorsi chest:0.6 front-deltoid:0.6 abs:0.6"],
    ["Star_Jump", "Star Jump", "plyometrics", "body only", "quadriceps glutes:0.6 calves:0.6 side-deltoid:0.3"],
    ["Step_Mill", "Step Mill", "cardio", "machine", "quadriceps glutes:0.6 hamstrings:0.3 calves:0.3"],
    ["Step-up_with_Knee_Raise", "Step-up with Knee Raise", "strength", "body only", "quadriceps glutes iliopsoas:0.6 hamstrings:0.3"],
    ["Stiff_Leg_Barbell_Good_Morning", "Stiff Leg Barbell Good Morning", "strength", "barbell", "erector-spinae hamstrings glutes:0.6"],
    ["Stiff-Legged_Barbell_Deadlift", "Stiff-Legged Barbell Deadlift", "strength", "barbell", "hamstrings glutes erector-spinae forearms:0.6 trapezius:0.6"],
    ["Stiff-Legged_Dumbbell_Deadlift", "Stiff-Legged Dumbbell Deadlift", "strength", "dumbbell", "hamstrings glutes erector-spinae forearms:0.6 trapezius:0.6"],
    ["Stomach_Vacuum", "Stomach Vacuum", "stretching", "body only", "transversus-abdominis abs:0.3"],
    ["Straight_Bar_Bench_Mid_Rows", "Straight Bar Bench Mid Rows", "strength", "barbell", "rhomboids middle-trapezius latissimus-dorsi:0.6 rear-deltoid:0.6 biceps:0.6"],
    ["Straight_Raises_on_Incline_Bench", "Straight Raises on Incline Bench", "strength", "barbell", "front-deltoid side-deltoid:0.3 upper-trapezius:0.3"],
    ["Straight-Arm_Dumbbell_Pullover", "Straight-Arm Dumbbell Pullover", "strength", "dumbbell", "latissimus-dorsi chest:0.6 serratus-anterior:0.6 triceps:0.3"],
    ["Straight-Arm_Pulldown", "Straight-Arm Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6"],
    ["Stride_Jump_Crossover", "Stride Jump Crossover", "plyometrics", null, "quadriceps glutes:0.6 calves:0.6 adductors:0.3 abductors:0.3"],
    ["Sumo_Deadlift", "Sumo Deadlift", "powerlifting", "barbell", "glutes hamstrings erector-spinae quadriceps:0.6 adductors:0.6 forearms:0.6 trapezius:0.6"],
    ["Sumo_Deadlift_with_Bands", "Sumo Deadlift with Bands", "powerlifting", "barbell", "glutes hamstrings erector-spinae quadriceps:0.6 adductors:0.6 forearms:0.6 trapezius:0.6"],
    ["Sumo_Deadlift_with_Chains", "Sumo Deadlift with Chains", "powerlifting", "barbell", "glutes hamstrings erector-spinae quadriceps:0.6 adductors:0.6 forearms:0.6 trapezius:0.6"],
    ["Superman", "Superman", "stretching", "body only", "erector-spinae glutes:0.6 hamstrings:0.6 rear-deltoid:0.3 middle-trapezius:0.3"],
    ["Supine_Chest_Throw", "Supine Chest Throw", "plyometrics", "medicine ball", "triceps chest:0.6 front-deltoid:0.6"],
    ["Supine_One-Arm_Overhead_Throw", "Supine One-Arm Overhead Throw", "plyometrics", "medicine ball", "abs latissimus-dorsi:0.6 chest:0.6 front-deltoid:0.3"],
    ["Supine_Two-Arm_Overhead_Throw", "Supine Two-Arm Overhead Throw", "plyometrics", "medicine ball", "abs latissimus-dorsi:0.6 chest:0.6 front-deltoid:0.3"],
    ["Suspended_Fallout", "Suspended Fallout", "strength", null, "abs chest:0.6 front-deltoid:0.6"],
    ["Suspended_Push-Up", "Suspended Push-Up", "strength", null, "mid-chest triceps:0.6 front-deltoid:0.6 abs:0.3"],
    ["Suspended_Reverse_Crunch", "Suspended Reverse Crunch", "strength", null, "lower-abs iliopsoas:0.6 rectus-femoris:0.3"],
    ["Suspended_Row", "Suspended Row", "strength", null, "rhomboids middle-trapezius latissimus-dorsi:0.6 rear-deltoid:0.6 biceps:0.6"],
    ["Suspended_Split_Squat", "Suspended Split Squat", "strength", null, "quadriceps glutes:0.6 hamstrings:0.3 adductors:0.3"],
    ["Svend_Press", "Svend Press", "strength", null, "mid-chest upper-chest:0.6 forearms:0.3"],
    ["Swimming_Backstroke", "Swimming, Backstroke", "cardio", null, "latissimus-dorsi triceps:0.6 teres-major:0.6 hamstrings:0.3 calves:0.3"],
    ["Swimming_Breaststroke", "Swimming, Breaststroke", "cardio", null, "latissimus-dorsi adductors chest:0.6 hamstrings:0.6 triceps:0.3"],
    ["Swimming_Butterfly", "Swimming, Butterfly", "cardio", null, "latissimus-dorsi chest:0.6 abs:0.6 erector-spinae:0.3 triceps:0.3"],
    ["Swimming_Freestyle", "Swimming, Freestyle", "cardio", null, "latissimus-dorsi triceps:0.6 front-deltoid:0.6 obliques:0.3"],
    ["T-Bar_Row_with_Handle", "T-Bar Row with Handle", "strength", "barbell", "rhomboids middle-trapezius latissimus-dorsi:0.6 rear-deltoid:0.6 biceps:0.6"],
    ["Tate_Press", "Tate Press", "strength", "dumbbell", "triceps chest:0.3"],
    ["The_Straddle", "The Straddle", "stretching", "body only", "hamstrings adductors calves:0.3"],
    ["Thigh_Abductor", "Thigh Abductor", "strength", "machine", "abductors glutes:0.3"],
    ["Thigh_Adductor", "Thigh Adductor", "strength", "machine", "adductors glutes:0.3"],
    ["Tire_Flip", "Tire Flip", "strongman", null, "glutes quadriceps hamstrings:0.6 erector-spinae:0.6 chest:0.6 triceps:0.6 forearms:0.6"],
    ["Toe_Touchers", "Toe Touchers", "stretching", "body only", "upper-abs lower-abs:0.6 iliopsoas:0.3"],
    ["Torso_Rotation", "Torso Rotation", "stretching", "exercise ball", "obliques abs:0.6"],
    ["Trail_Running_Walking", "Trail Running/Walking", "cardio", "body only", "quadriceps glutes:0.6 calves:0.6 hamstrings:0.3"],
    ["Trap_Bar_Deadlift", "Trap Bar Deadlift", "strength", null, "quadriceps glutes hamstrings:0.6 erector-spinae:0.6 trapezius:0.6 forearms:0.6"],
    ["Tricep_Dumbbell_Kickback", "Tricep Dumbbell Kickback", "strength", "dumbbell", "triceps rear-deltoid:0.3"],
    ["Tricep_Side_Stretch", "Tricep Side Stretch", "stretching", "body only", "triceps rear-deltoid:0.3"],
    ["Triceps_Overhead_Extension_with_Rope", "Triceps Overhead Extension with Rope", "strength", "cable", "triceps-long-head triceps-lateral-head:0.6 triceps-medial-head:0.6"],
    ["Triceps_Pushdown", "Triceps Pushdown", "strength", "cable", "triceps"],
    ["Triceps_Pushdown_-_Rope_Attachment", "Triceps Pushdown - Rope Attachment", "strength", "cable", "triceps"],
    ["Triceps_Pushdown_-_V-Bar_Attachment", "Triceps Pushdown - V-Bar Attachment", "strength", "cable", "triceps"],
    ["Triceps_Stretch", "Triceps Stretch", "stretching", "body only", "triceps latissimus-dorsi:0.3"],
    ["Tuck_Crunch", "Tuck Crunch", "strength", "body only", "lower-abs iliopsoas:0.6 upper-abs:0.3"],
    ["Two-Arm_Dumbbell_Preacher_Curl", "Two-Arm Dumbbell Preacher Curl", "strength", "dumbbell", "biceps-short-head brachialis:0.6"],
    ["Two-Arm_Kettlebell_Clean", "Two-Arm Kettlebell Clean", "strength", "kettlebells", "glutes hamstrings quadriceps:0.6 trapezius:0.6 forearms:0.6 front-deltoid:0.3"],
    ["Two-Arm_Kettlebell_Jerk", "Two-Arm Kettlebell Jerk", "strength", "kettlebells", "front-deltoid quadriceps triceps:0.6 glutes:0.6 calves:0.3"],
    ["Two-Arm_Kettlebell_Military_Press", "Two-Arm Kettlebell Military Press", "strength", "kettlebells", "front-deltoid side-deltoid:0.6 triceps:0.6"],
    ["Two-Arm_Kettlebell_Row", "Two-Arm Kettlebell Row", "strength", "kettlebells", "rhomboids middle-trapezius latissimus-dorsi:0.6 rear-deltoid:0.6 biceps:0.6"],
    ["Underhand_Cable_Pulldowns", "Underhand Cable Pulldowns", "strength", "cable", "latissimus-dorsi biceps teres-major:0.6 brachialis:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["Upper_Back_Stretch", "Upper Back Stretch", "stretching", "body only", "rhomboids middle-trapezius:0.6 rear-deltoid:0.3"],
    ["Upper_Back-Leg_Grab", "Upper Back-Leg Grab", "stretching", "body only", "hamstrings erector-spinae:0.6 rhomboids:0.3"],
    ["Upright_Barbell_Row", "Upright Barbell Row", "strength", "barbell", "side-deltoid upper-trapezius:0.6 front-deltoid:0.6 biceps:0.3"],
    ["Upright_Cable_Row", "Upright Cable Row", "strength", "cable", "upper-trapezius side-deltoid:0.6 front-deltoid:0.3 biceps:0.3"],
    ["Upright_Row_-_With_Bands", "Upright Row - With Bands", "strength", "bands", "upper-trapezius side-deltoid:0.6 front-deltoid:0.3 biceps:0.3"],
    ["Upward_Stretch", "Upward Stretch", "stretching", "body only", "latissimus-dorsi chest:0.6 front-deltoid:0.6"],
    ["V-Bar_Pulldown", "V-Bar Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["V-Bar_Pullup", "V-Bar Pullup", "strength", "body only", "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["Vertical_Swing", "Vertical Swing", "plyometrics", "dumbbell", "glutes hamstrings erector-spinae:0.6 front-deltoid:0.6 quadriceps:0.3 adductors:0.3"],
    ["Walking_Outdoor", "Walking, Outdoor", "cardio", "body only", "quadriceps calves:0.6 glutes:0.6 hamstrings:0.3"],
    ["Walking_Treadmill", "Walking, Treadmill", "cardio", "machine", "quadriceps calves:0.6 glutes:0.6 hamstrings:0.3"],
    ["Weighted_Ball_Hyperextension", "Weighted Ball Hyperextension", "strength", "exercise ball", "erector-spinae glutes:0.6 hamstrings:0.6"],
    ["Weighted_Ball_Side_Bend", "Weighted Ball Side Bend", "strength", "exercise ball", "obliques quadratus-lumborum:0.6"],
    ["Weighted_Bench_Dip", "Weighted Bench Dip", "strength", null, "triceps chest:0.6 front-deltoid:0.3"],
    ["Weighted_Crunches", "Weighted Crunches", "strength", "medicine ball", "upper-abs obliques:0.3"],
    ["Weighted_Jump_Squat", "Weighted Jump Squat", "strength", "barbell", "quadriceps glutes calves:0.6 adductors:0.3 erector-spinae:0.3"],
    ["Weighted_Pull_Ups", "Weighted Pull Ups", "strength", null, "latissimus-dorsi teres-major:0.6 biceps:0.6 lower-trapezius:0.6 rear-deltoid:0.3"],
    ["Weighted_Sissy_Squat", "Weighted Sissy Squat", "strength", "barbell", "quadriceps abs:0.3 calves:0.3"],
    ["Weighted_Sit-Ups_-_With_Bands", "Weighted Sit-Ups - With Bands", "strength", null, "upper-abs iliopsoas:0.6 obliques:0.3"],
    ["Weighted_Squat", "Weighted Squat", "strength", null, "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Wide_Stance_Barbell_Squat", "Wide Stance Barbell Squat", "strength", "barbell", "quadriceps glutes adductors:0.6 hamstrings:0.3 erector-spinae:0.3"],
    ["Wide_Stance_Stiff_Legs", "Wide Stance Stiff Legs", "olympic weightlifting", "barbell", "hamstrings glutes erector-spinae adductors:0.6"],
    ["Wide-Grip_Barbell_Bench_Press", "Wide-Grip Barbell Bench Press", "strength", "barbell", "mid-chest upper-chest:0.6 front-deltoid:0.6 triceps:0.3"],
    ["Wide-Grip_Decline_Barbell_Bench_Press", "Wide-Grip Decline Barbell Bench Press", "strength", "barbell", "mid-chest front-deltoid:0.6 triceps:0.6 upper-chest:0.3"],
    ["Wide-Grip_Decline_Barbell_Pullover", "Wide-Grip Decline Barbell Pullover", "strength", "barbell", "latissimus-dorsi chest:0.6 serratus-anterior:0.3 triceps:0.3"],
    ["Wide-Grip_Lat_Pulldown", "Wide-Grip Lat Pulldown", "strength", "cable", "latissimus-dorsi teres-major:0.6 middle-trapezius:0.6 lower-trapezius:0.6 biceps:0.6 rear-deltoid:0.3"],
    ["Wide-Grip_Pulldown_Behind_The_Neck", "Wide-Grip Pulldown Behind The Neck", "strength", "cable", "latissimus-dorsi teres-major:0.6 rear-deltoid:0.6 middle-trapezius:0.6 biceps:0.3"],
    ["Wide-Grip_Rear_Pull-Up", "Wide-Grip Rear Pull-Up", "strength", "body only", "latissimus-dorsi teres-major:0.6 rear-deltoid:0.6 middle-trapezius:0.6 biceps:0.6"],
    ["Wide-Grip_Standing_Barbell_Curl", "Wide-Grip Standing Barbell Curl", "strength", "barbell", "biceps brachialis:0.6"],
    ["Windmills", "Windmills", "stretching", "body only", "abductors obliques:0.6 glutes:0.3"],
    ["Worlds_Greatest_Stretch", "World's Greatest Stretch", "stretching", "body only", "hip-flexors hamstrings:0.6 adductors:0.6 chest:0.3"],
    ["Wrist_Circles", "Wrist Circles", "stretching", "body only", "forearms"],
    ["Wrist_Roller", "Wrist Roller", "strength", null, "forearms front-deltoid:0.3"],
    ["Wrist_Rotations_with_Straight_Bar", "Wrist Rotations with Straight Bar", "strength", "barbell", "wrist-extensors wrist-flexors:0.6"],
    ["Yoke_Walk", "Yoke Walk", "strongman", null, "quadriceps glutes:0.6 calves:0.6 trapezius:0.6 erector-spinae:0.6 forearms:0.6"],
    ["Zercher_Squats", "Zercher Squats", "strength", "barbell", "quadriceps glutes adductors:0.6 erector-spinae:0.6 trapezius:0.3 abs:0.3"],
    ["Zottman_Curl", "Zottman Curl", "strength", "dumbbell", "biceps brachioradialis brachialis:0.6 wrist-extensors:0.3"],
    ["Zottman_Preacher_Curl", "Zottman Preacher Curl", "strength", "dumbbell", "biceps-short-head brachioradialis brachialis:0.6"]
  ];

  // src/lib/muscle-map/routine.ts
  var allExercises = readRows(exercises_default);
  var keys = new Map(allExercises.flatMap((e) => [[e.id.toLowerCase(), e], [e.name.toLowerCase(), e]]));
  var lookup = (key) => keys.get(key.trim().toLowerCase());
  var lifts = allExercises.filter((e) => ["strength", "powerlifting", "strongman", "olympic weightlifting"].includes(e.category));
  var valid = new Set(lifts.map((e) => e.id));
  var muscleLabel = (name) => name.split(" (")[0];

  // src/lib/muscle-map/workout-breakdown.ts
  var groupAreas = new Set(Object.entries(groups()).filter(([id, members]) => !members.includes(id)).map(([id]) => id));
  function expandedWork(muscles) {
    const resolved = Object.entries(muscles).map(([key, level]) => ({ ids: find(key), level }));
    const here = /* @__PURE__ */ new Map();
    for (const { ids: ids2, level } of resolved) {
      if (ids2.length > 1) for (const id of ids2) here.set(id, Math.max(here.get(id) ?? 0, level));
    }
    for (const { ids: ids2, level } of resolved) if (ids2.length === 1) here.set(ids2[0], level);
    return here;
  }
  function summarizeWorkout(done, byName) {
    const rows = /* @__PURE__ */ new Map();
    const skipped = [];
    let totalSets = 0;
    for (const [key, sets] of done) {
      const exercise = byName(key);
      if (!exercise || !(sets > 0) || !Number.isFinite(sets)) {
        skipped.push(key);
        continue;
      }
      totalSets += sets;
      for (const [id, level] of expandedWork(exercise.muscles)) {
        const row = rows.get(id) ?? { id, main: 0, assisting: 0, light: 0, points: 0, contributions: [] };
        row[level === 1 ? "main" : level === 0.6 ? "assisting" : "light"] += sets;
        const points = sets * (level * 10) / 10;
        row.points += points;
        row.contributions.push({ id: exercise.id, name: exercise.name, sets, level, points });
        rows.set(id, row);
      }
    }
    const muscles = [...rows.values()];
    for (const m of muscles) m.points = Number(m.points.toPrecision(14));
    muscles.sort((a, b) => b.points - a.points);
    const max = muscles[0]?.points || 1;
    const highlight = Object.fromEntries(muscles.map((m) => [m.id, Math.round(m.points / max * 100) / 100]));
    return { totalSets, muscles: muscles.filter((m) => !groupAreas.has(m.id)), highlight, skipped };
  }

  // src/lib/muscle-map/data/preview.json
  var preview_default = { front: ["pectoralis-minor", "supraspinatus", "subscapularis", "teres-major", "brachialis", "coracobrachialis", "triceps-long-head", "triceps-lateral-head", "triceps-medial-head", "wrist-flexors", "wrist-extensors", "transversus-abdominis", "serratus-anterior", "intercostals", "deep-neck", "gluteus-medius", "gluteus-minimus", "deep-hip-rotators", "iliopsoas", "vastus-lateralis", "vastus-medialis", "vastus-intermedius", "main-adductors", "semimembranosus", "soleus", "deep-calf", "toe-extensors", "fibularis", "hands", "feet", "knees", "head"], back: ["supraspinatus", "infraspinatus", "teres-minor", "teres-major", "rhomboids", "levator-scapulae", "erector-spinae", "biceps-short-head", "brachialis", "coracobrachialis", "wrist-flexors", "wrist-extensors", "transversus-abdominis", "serratus-anterior", "intercostals", "deep-neck", "gluteus-medius", "deep-hip-rotators", "sartorius", "vastus-lateralis", "main-adductors", "biceps-femoris", "semimembranosus", "soleus", "deep-calf", "fibularis", "achilles-tendon", "hands", "feet", "head"] };

  // scripts/muscle-map/compare.js
  var atlas = "https://humanome.co";
  var ids = [.../* @__PURE__ */ new Set([...preview_default.front, ...preview_default.back])];
  function mountPreview({ host, nav, views, data, show, el: el2, button: button2 }) {
    const notice = "Optional preview loads Humanome online. Only map colors pass to the preview in your browser.";
    const hint = el2("small", notice);
    const slot = el2("div");
    views.before(hint, slot);
    let frame, channel, timeout;
    const close = () => {
      window.removeEventListener("message", ready);
      clearTimeout(timeout);
      channel?.close();
      frame?.remove();
      frame = null;
      slot.replaceChildren();
      hint.textContent = notice;
      views.style.display = "";
      hint.hidden = false;
      toggle.textContent = "Preview deep muscles online";
      toggle.setAttribute("aria-expanded", "false");
    };
    function ready(e) {
      if (!frame || e.origin !== atlas || e.source !== frame.contentWindow || e.data !== "workout-preview:ready:1") return;
      window.removeEventListener("message", ready);
      const pipe = new MessageChannel();
      channel = pipe.port1;
      channel.onmessage = ({ data: reply }) => {
        if (!frame || channel !== pipe.port1) return;
        if (reply === "displayed") {
          clearTimeout(timeout);
          hint.hidden = true;
          views.style.display = "none";
          frame.hidden = false;
        } else if (ids.includes(reply)) show(reply, true);
      };
      e.source.postMessage({
        type: "workout-preview:colors:1",
        sample: data.totalSets === 5 && data.muscles.some((row) => row.contributions.some((c) => c.id === "Seated_Cable_Rows" && c.sets === 3) && row.contributions.some((c) => c.id === "Face_Pull" && c.sets === 2)),
        client: host.getAttribute("compare") === "python" ? "python" : "web",
        colors: Object.fromEntries(ids.map((id) => [id, data.highlight[id] || 0]))
      }, atlas, [pipe.port2]);
    }
    const toggle = button2("Preview deep muscles online", () => {
      if (frame) {
        close();
        return;
      }
      if (location.protocol === "file:") {
        hint.textContent = "The surface works from disk. For the online preview, run this page on localhost or your site.";
        return;
      }
      hint.textContent = "Opening the online preview…";
      toggle.textContent = "Back to surface";
      toggle.setAttribute("aria-expanded", "true");
      frame = el2("iframe");
      frame.hidden = true;
      frame.title = "Humanome deep muscle preview";
      frame.referrerPolicy = "no-referrer";
      frame.style.cssText = "width:100%;height:492px;border:0";
      window.addEventListener("message", ready);
      frame.src = atlas + "/embed/workout-map";
      slot.append(frame);
      timeout = setTimeout(() => {
        close();
        hint.textContent = "The online preview could not load. Check your connection and allow frames from humanome.co. The surface map still works offline.";
      }, 16e3);
    });
    toggle.setAttribute("aria-expanded", "false");
    nav.append(toggle);
    return close;
  }

  // src/lib/muscle-map/data/front.json
  var front_default = { view: "front", layer: "muscles", width: 400.3, height: 1e3, outline: "M243.9 86.2c.5 0 .8 .4 1.3 .4 1.8 0 3-1.7 5-.4 2.4 1.5 2.9 6.3 2.3 8.8-.3 1.4-1.2 2.7-1.7 4.1-1.6 4.5-3 14.7-7.8 17.1-1.7 .8-3.4 .4-5.2 .5-.3 .1-.6 .4-1 .4-.8 2.2-1.1 4.5-1.7 6.7-1.2 4.3-2.8 7.5-3.1 12-.2 3.9-.6 14.8 .7 18 3.5 8.5 17.4 13.7 25.1 17.1 5.2 2.4 10.4 4.5 15.5 6.9 2.9 1.4 5.6 3.1 8.5 4.2 2.7 1 5.6 1.5 8.4 2.3 4.7 1.5 9.1 3.5 13.6 5.4 2.2 .8 4.6 1.2 6.7 2.1 7.2 3 12.7 8.8 16.3 15.6 4.5 8.3 6.8 17.5 8.4 26.8 .7 3.8 1.6 8 1.5 12-.4 13.4-3.9 25.7-1.9 39.3 1.1 7.3 3.1 14.4 4.1 21.7 1.8 13.2 2.5 27 6.1 40 1.7 6.3 4.6 12.2 6.8 18.3 1.4 4.1 2.1 8.2 3.1 12.3 1.5 6.4 2.9 11.4 3.7 18 .9 7.8 1.9 17.2 1.4 25-.4 6.6-1.1 13.2-1.7 19.7-.3 3.1-.8 6.2-.8 9.3 0 9.4 1.6 18.8 3.1 28 1 6.1 3 12 4.2 18 1 5.1 1.3 9.8 4 14.4 2.2 3.8 5.7 6.8 8.4 10.3 .9 1.2 1.5 2.6 2.3 4 1 1.8 2.4 3.4 3.3 5.2 .8 1.6 1.4 3.3 2.2 4.8 1.5 3 3.8 5.7 4.7 9 .5 2 .3 4 .4 6 .1 2.1 1.9 8.5 1.6 9.7-.2 .7-.9 1.1-1.2 1.7-.8 .3-1.4 .9-2.3 1-3.7 .3-6.6-6.2-7.5-9.1-.5-1.5-.6-3.2-1.3-4.6-.8-1.7-2.3-3.1-3.6-4.3-.1 .4-.6 .6-.7 .9-.5 1.3 .1 3.1 .2 4.4 .2 3.3 .3 6.7 .8 10 .5 2.9 1.5 5.8 2.3 8.6 .8 3.2 1.4 6.5 2.2 9.7 .8 3.4 3.9 11 1.6 14-.5 .6-1.2 .7-1.7 1.2-1-.1-1.5 .3-2.6-.2-1.3-.6-3-2.8-3.7-4-1.1-1.7-1.5-3.9-2.4-5.8-1.3-3-3.1-5.7-4.3-8.8-.6-1.7-1.4-5.5-2.5-6.7-.3-.4-.9-.4-1.2-.7-.2 .4-.8 .4-1 .8-.7 1.2 .5 5.5 .7 7 .3 2.8 0 5.5 .2 8.2 .3 3.4 2.4 10.4 .3 13.3-.8 1.2-1.6 1.2-2.8 1.7-.7-.2-1.3-.1-2-.5-1.2-.6-1.7-1.7-2.4-2.7-2-3.2-1.7-6.3-2.3-9.8-.2-1.3-3.3-14.7-3.5-15-.1-.1-.4 0-.5-.2-.6 2.4-.7 4.7-.9 7.2-.2 1.8-.7 3.5-.6 5.3 .1 1.8 .8 3.6 .4 5.4-.4 1.6-1.2 1.9-2.2 2.9-2.1 .1-3.9 .3-5.4-1.6-2.9-3.6-2.5-17.7-3.9-23-.3 .3-.8 .1-1.1 .4-2.7 2.6-3.2 15.3-5 16.8-.6 .5-1.3 .5-2 .9-1.1-.6-1.7-.6-2.5-1.8-1.8-2.8-.6-6.5-.6-9.6 0-1.5-.4-2.9-.3-4.4 .1-1.9 .6-4 1-6 .5-2.4 1.3-4.8 1.3-7.3 0-2.3-.9-4.4-1.3-6.7-.7-4.3-.6-9.2-.3-13.6 .2-3.9 .9-7.7 2-11.4 1.2-3.6 3.1-7 2.9-11-.2-3.4-1.1-6.8-1.8-10.2-.9-4.3-1.8-8.5-2.8-12.8-1.9-8-3.7-16.1-6.1-24-5-16.5-11.1-32.5-15.1-49.3-2.2-9.6-3.5-19.2-4.3-29-.3-3.8-.8-7.6-.9-11.3-.1-4.5 1.4-8.9 1-13.4-.6-6.2-3.4-12.1-4.5-18.2-1.7-10-2.5-20.2-4.3-30.1-.1 .2-.5 .2-.6 .3-.8 1.1-1.5 9.4-1.7 11.4-.9 5.6-1.7 11.3-2.7 17-2.4 13.6-7.6 30.3-6.9 44 .6 9.3 4.3 18 4.9 27.3 .3 3.3 .2 6.7-.4 10-.7 4.2-2.3 8.4-1.7 12.7 .9 7.5 4.1 14.7 5.4 22.2 .8 4.5 .7 9 1.3 13.4 .3 3.3 1.5 6.5 2.2 9.7 .8 3.2 1.3 6.6 1.8 9.9 1.2 7.1 1.5 14.3 2.7 21.4 1.6 10.3 3.8 20.7 4.5 31 1.4 22.1 1 44.4-1.3 66.4-.6 5.3-.7 10.7-1.5 16-1.4 8.7-4 17-5.8 25.6-1.3 6.4-2.3 12.8-3.8 19-1.6 6.7-3.9 13.3-5.4 20-1.2 5.4-1.7 11-2.9 16.4-1.2 5.5-3.2 10.7-3.9 16.3-.7 5.5-.7 11.1-.4 16.7 .2 3.1-.2 6.2 0 9.3 .4 6.5 1.9 12.9 2.9 19.3 .6 3.8 .8 7.6 1.3 11.4 .5 3.4 1.3 6.8 1.7 10.3 .6 4.8 .8 9.5 1.1 14.3 .2 2.4 .5 4.7 .3 7-.3 5.7-.3 11.4-.7 17-.7 10.7-3.2 21.1-5.1 31.6-2.4 12.9-4.6 25.9-7.3 38.8-1.7 7.7-4.6 15.3-5.7 23.2-.7 5.3-1.1 11.1-.3 16.4 .5 3.6 2 7.1 2.1 10.7 .1 1.8-.1 3.9-.7 5.7-.7 2.4-2 3.7-1.3 6.3 2.5 9.5 16.6 13.4 18.8 21 .6 2 0 3.5-.4 5.3-.5 .2-.8 .7-1.2 .9-1 .5-2.3 .3-3.3 .5-.9 .2-1.7 .8-2.6 1-3.6 .8-8.1 1.3-11.8 1.3-3 0-6-.5-9-.5-5.6 0-11.4 .4-17-.6-2.9-.5-9.8-2.5-11.7-4.6-1-1-1.8-3-2.1-4.3-.5-2.1 .1-4.2-.1-6.3-.1-3.4-.9-6.7-.9-10 0-2.3 .5-4.4 .3-6.7-.2-4.4-.7-8.9-.2-13.3 .7-5.8 3.7-11 4.5-16.7 1.5-10.1 0-23.4-.6-33.7-.6-9.1-1.2-18.3-3.1-27.3-2.1-10.5-5.7-20.7-6.8-31.3-1.4-12.7-1-25.7 0-38.4 .3-4.3 .8-9 1.7-13.3 .9-5 2.3-9.8 2-15-.3-6.1-3.9-12.1-5.9-17.7-1.6-4.6-3-9.4-3.5-14.3-.9-8.2-.6-16.4-1.1-24.7-.5-8.1-1.4-16.2-1.9-24.3-.2-3.1 .1-6.2-.1-9.3-.7-11.9-3.1-23.6-4.3-35.4-.8-8.6-.8-17.3-1.4-26-.7-11.7-1.6-23.5-1.6-35.3 0-9-.2-18-.7-27-.1-3.1-.1-6.2-.3-9.3-.1-1.5 .2-3.2-.1-4.7-.2-.5-.5-.9-.6-1.3-.2 .3-.6 .6-.8 1-.5 1.5 0 3.7-.1 5.3-.3 4.2-.5 8.4-.7 12.7-.2 3.1 .1 6.2 0 9.3-.4 5.8-.1 11.6-.4 17.3-.5 10.7-1 21.4-1.6 32-.5 8.7-.5 17.4-1.4 26-1.1 11.8-3.5 23.5-4.3 35.4-.2 3.1 .2 6.2 0 9.3-.5 8.1-1.5 16.2-2 24.3-.5 8.4-.1 16.7-1.1 25-.6 4.9-2 9.8-3.6 14.4-2 5.5-5.4 11.3-5.8 17.3-.3 5.1 1.1 10 2.1 15 .8 4.2 1.3 8.7 1.6 13 1.1 12.8 1.4 25.9 .1 38.7-1.1 10.6-4.7 20.9-6.9 31.3-1.7 7.9-2.3 16-2.7 24-.6 11.3-2.1 22.7-1.3 34 .4 6.8 3.9 12.8 4.8 19.5 .6 5.3-.4 10.6-.2 15.8 .1 1.6 .4 3.1 .3 4.7 0 3.3-.8 6.7-.9 10-.1 1.8 .4 3.6 .1 5.3-.2 1.4-1.1 3.8-2 4.8-.9 1-2.5 1.6-3.7 2.1-9 4.3-18.4 2.7-28 3.3-6 .4-12.3 .6-18.3-.9-.9-.2-1.6-.7-2.5-.9-1.2-.3-2.4 0-3.5-.6-.4-.3-.6-.8-1-1-.3-1.6-.8-3-.3-4.8 1.9-7.7 16.2-11.8 18.9-21.3 .7-2.6-.7-3.9-1.4-6.3-.5-1.6-.7-3.4-.7-5 0-4 1.7-7.8 2.2-11.7 .7-5 .3-10.3-.3-15.3-.9-8.3-4.1-16.2-5.8-24.4-2.7-12.7-4.9-25.5-7.2-38.3-2-10.6-4.5-21.2-5.2-32-.4-5.7-.4-11.3-.7-17-.1-2.3 .2-4.4 .3-6.7 .3-4.8 .5-9.5 1.1-14.3 .5-3.5 1.3-7 1.8-10.5 .5-3.7 .7-7.5 1.2-11.2 1-6.4 2.5-12.8 2.9-19.3 .2-3.1-.1-6.2 0-9.3 .3-5.4 .3-11-.4-16.4-.6-5.5-2.4-10.6-3.7-16-1.3-5.5-1.8-11.1-3-16.6-1.5-6.9-3.8-13.6-5.5-20.4-1.5-6.4-2.5-12.9-3.8-19.3-1.9-8.4-4.4-16.7-5.7-25.2-.9-5.4-1-11-1.6-16.5-.7-7.3-1.5-14.6-1.9-22-.4-5.7 0-11.6 0-17.3 0-4.2-.3-8.5 0-12.7 .2-4.6 .4-9.3 .7-14 .6-10.5 2.9-21.2 4.6-31.6 1-6.8 1.3-13.6 2.4-20.4 .6-3.3 1.1-6.7 1.8-10 .7-3.1 1.9-6.3 2.3-9.5 .6-4.6 .5-9.2 1.3-13.8 1.3-7.5 4.5-14.7 5.5-22.3 .5-4.3-1.1-8.4-1.8-12.6-.5-3-.7-6.1-.5-9.1 .6-9.8 4.5-18.9 5-28.7 .4-7.4-1.1-14.7-2.6-22-1.4-6.8-2.8-13.7-4.1-20.6-1.2-6.2-2-12.5-2.9-18.7-.6-3.7-.8-7.5-1.9-11.2-.1 .3-.3 .3-.5 .5-.8 1.4-.8 5.6-1.1 7.4-1.1 7.4-1.8 14.9-3.1 22.3-1 6.2-3.8 12.1-4.4 18.3-.4 4.2 .9 8.5 .9 12.7 .1 4.1-.6 8.3-.9 12.3-.6 6.1-.9 12.3-2.1 18.4-1.7 9-3.8 18.1-6.5 27-3.4 10.9-7.4 21.7-10.8 32.6-2.3 7.7-4.1 15.6-5.9 23.4-1 4.4-2 8.8-2.9 13.3-.7 3.4-1.7 6.9-1.8 10.3-.2 3.9 1.6 7.1 2.7 10.7 1.2 3.9 2 7.9 2.2 12 .3 4.3 .4 9.1-.4 13.3-.3 2.3-1.2 4.4-1.2 6.7 0 2.5 .7 4.9 1.2 7.3 .4 2.1 1 4.3 1.1 6.4 0 1.5-.4 3.1-.3 4.6 .1 3 1 6.3-.7 9-.8 1.2-1.4 1.2-2.5 1.8-.9-.5-1.5-.4-2.3-1.3-1.1-1.2-.8-3-1-4.5-.4-2.1-2.3-11.2-4-12.3-.2-.1-.6 .1-.7-.1-1.1 3.7-.9 7.3-1.2 11.1-.2 2.2-.8 4.3-1.1 6.5-.3 1.5-.2 3.3-1 4.7-.8 1.2-2.3 2.3-3.7 2.6-1.4 .2-2.1-.4-3.3-.8-2.4-4.5-.5-5-.9-9.7-.3-3.5-.6-7.1-1.5-10.5 0 .2-.3 .1-.5 .2-.2 .3-3.2 13.7-3.5 15-.6 3.8-.6 11.6-5.6 13-.8 .2-1.3-.2-2-.2-1.1-.9-1.8-1-2.3-2.5-1.4-3.4 .4-8.7 .7-12.3 .2-2.7-.1-5.3 .2-8 .2-1.5 1.4-5.8 .8-7-.2-.4-.9-.5-1.1-1-.1 .1-.9 .4-1.1 .7-1.1 1.1-1.8 4.8-2.4 6.3-1.3 3.4-3.3 6.4-4.7 9.7-.8 1.7-1.1 3.7-2.1 5.3-.8 1.2-2.4 3.3-3.7 4-1.1 .5-1.6 .1-2.7 .2-.7-.6-1.3-.6-1.9-1.5-1.8-3.1 .9-10 1.8-13.4 .8-3.3 1.4-6.7 2.3-10 .7-2.8 1.8-5.7 2.2-8.6 .6-3.4 .6-6.9 .9-10.4 0-1.2 .6-2.8 .2-4-.2-.3-.7-.5-.8-.9-1.3 1.3-2.9 2.7-3.7 4.5-.4 1.1-.5 2.3-.8 3.4-.9 3.4-3.3 9.4-7.2 10.1-.9 .2-1.4-.3-2.3-.5-.7-.9-1.5-1.1-1.8-2.2-.7-1.9 .8-4.2 1.1-6 .6-2.9 .1-6.1 .7-9 .4-1.9 1.4-3.7 2.3-5.3 3.4-6 6.1-12.3 10-18 3.5-5 8.2-8.6 10.6-14.4 1.4-3.6 1.5-7.3 2.2-11 1.1-5.1 2.7-10.1 3.7-15.3 1.9-9.9 3.6-20.3 3.6-30.4 0-3.2-.5-6.5-.9-9.6-.7-6.5-1.2-12.9-1.6-19.4-.5-7.8 .5-17.2 1.4-25 .7-6.4 2.1-11.5 3.6-17.6 1-4.2 1.6-8.4 3.1-12.5 2.2-6.2 5.1-12.2 6.9-18.5 3.5-12.9 4.2-26.5 6-39.7 1-7.6 3.1-15 4.2-22.7 1.5-10.5-.2-21.1-1.3-31.6-.2-2.4-.6-4.9-.6-7.4 0-3.8 .8-7.8 1.4-11.6 1.7-9.5 4-18.9 8.7-27.4 3.7-6.5 9-12 16-15 2.1-.9 4.5-1.3 6.7-2.1 4.6-1.9 9-3.9 13.7-5.4 2.7-.8 5.6-1.3 8.3-2.3 2.9-1.1 5.6-2.8 8.3-4.1 5.2-2.4 10.5-4.6 15.7-7 7.7-3.3 22.1-8.9 25.2-17.4 1.3-3.3 .8-14.1 .6-18-.3-4.3-1.9-7.3-3-11.3-.6-2.4-1-4.8-1.8-7.1-.4 0-.6-.3-1-.4-1.8-.1-3.4 .3-5.2-.5-4.7-2.4-6-12.2-7.6-16.7-.6-1.6-1.6-3.1-1.9-4.7-.5-2.3 0-6.8 2-8.4 2.1-1.6 3.3 .1 5.4 .2 .4 0 .8-.4 1.2-.4-.7-4.4-2.3-8.9-2.4-13.4-.1-4.9 1.2-9.9 2.7-14.6 3.7-12.2 12.8-20.7 24.1-26 4.9-2.2 10.3-4.2 15.7-4.5 12.6-.7 27.2 4.2 36.4 13.1 8.3 8.1 13.5 20 13.4 31.7 0 4.6-1.6 9.2-2.4 13.7z", regions: [{ id: "upper-chest", d: "M184 204.8c-3.5 1.7-7.1 2.3-10.8 3.3-4.7 1.2-9.4 2.5-14 4-4 1.3-7.8 3.3-11.7 4.9-7.4 3.2-14.8 6.2-22 9.6-4.2 2-8.7 3.8-12.7 6.2-1.3 .8-2.1 2.2-3.3 3-.9 .7-2.3 1-3.3 1.7-2 1.4-5.7 6.5-7.6 7-.5 .1-1-.1-1.4 0-.7-3.8 .1-5.6 .7-9.3 .2-1.1 .1-2.3 .5-3.4 1.2-2.8 5.5-6.3 7.7-8.3 4.9-4.4 9.7-8.8 15.3-12.3 4.8-3 10-5.2 15.1-7.6 2.3-1 4.7-2.1 6.8-3.4 1.5-.9 3.3-3.2 4.9-3.5 1.7-.5 10 2.1 12.6 2.3 8.6 .8 17.9-2.9 23.2 5.8z" }, { id: "mid-chest", d: "M184.2 205.1c4.6 3.4 6.6 8.1 8.6 13.4 .7 1.7 1.6 3.5 1.8 5.3 .2 1.8-.6 3.6-.4 5.4 .3 2.5 2.4 4.4 2.7 7 .4 2.7-1.3 5-1.4 7.6 0 2.6 1.5 5.1 1.7 7.7 .2 2-.3 4-.2 6 .2 1.8 .7 3.5 .7 5.3 .1 3.5-.9 6.7-1.5 10-.4 2.7-.4 5.5-1.3 8-.5 1.6-1.4 2.9-2.4 4.2-1.6 2-3.7 2.9-5.6 4.5-1.1 1-2 2.3-3.1 3.3-3.4 3.5-7.6 6.8-12 9-2.4 1.2-11.2 3.5-12.4 5-.2 .4-.2 1-.4 1.4 1.6 2.1 3.9 3.6 5.8 5.6-4.1 4.7-10.3 7.7-16.3 8.8-8.5-6.6-15-19.8-20.3-29.1-.4-.8-1.4-1.8-1.7-2.6-.7-1.9-.7-4.6-1-6.6-.7-4.6-1.5-9.3-2.7-13.7-.5-2.1-1.1-4.2-2.1-6.1-.5-1-1.5-1.9-1.8-3-.5-1.8 .5-3.6 .2-5.3-.8-4-5.4-6.7-6.9-10.4-1.3-3.2 .4-4.8-.2-7-.3-1.3-2.2-1.8-2.5-3 0-.1 .4-.2 .3-.4 5.1-4.9 13.6-7.8 20-10.8 6-2.7 12-5.1 18-7.7 3.8-1.6 7.5-3.5 11.4-4.8 8.2-2.8 16.9-4.1 25-7z" }, { id: "front-deltoid", d: "M147.5 196.1c-.1 .2 .1 .5 0 .7-.8 2.8-20.8 11.3-24.3 13.3-7.4 4.2-14.5 10.3-20.4 16.4-1.6 1.6-2.9 4.2-4.6 5.6-1.3 1-2.9 1.4-4 2.6-2.1 2.3-5.7 14.6-5.9 17.8-.1 1 .4 2.3 .2 3.2-.6 3-3.8 6.3-5.8 8.5-2.2-6.6-.8-14.8-.5-21.7 .9-17.2 3.3-35.3 19.3-45 1.3-.8 2.9-2.1 4.3-2.7 1.1-.4 2.3-.2 3.4-.6 1.8-.7 3.1-2.3 5-2.9 4.5-1.6 10.4-.6 15 .1 6.9 .9 12.8-.8 18.3 4.7z" }, { id: "side-deltoid", d: "M105.8 194.8c-3.9 2.7-8.3 4.9-11.6 8.3-9 9.3-11.1 23.8-11.8 36.1-.4 6.3-.8 12.7-.7 19 0 2.1 .8 4.6 .7 6.6-.2 2.5-1.8 4.5-3.2 6.4-1.7-2-2.8-4.2-4.4-6.3-.4-.5-1.2-1.2-1.5-1.7-.7-1.4-.9-3.2-1.4-4.7-3.3-9.9-5.4-20.2-3.2-30.7 1.4-6.5 4.3-12.3 7.8-18 5.9-9.7 16.8-21.9 29.3-15z" }, { id: "rear-deltoid", d: "M73.1 263.2c1 1 5.9 7.2 6.1 8.3 .5 2.7-1.8 5.6-3.4 7.3-.5-.4-1.8-1-2.1-1.6-1.6-2.7-1.3-11-.6-14z" }, { id: "upper-trapezius", d: "M174.8 159.8c.1 .2 .5 .2 .6 .4 1.1 1.6 .4 7.6-.4 9.3-.6 1.2-1.7 2.1-2.5 3.2-2.2 3.3-3.7 7-6.3 10-1.3 1.6-3 2.7-4.4 4.1-1.1 1.2-1.5 2-3 2.5-3.3 1.1-9.8-1.8-12.6-3.5 .1-.1 .1-.4 .2-.6 .9-1.6 9-5.7 11-7 4.1-2.8 8.6-5.9 11.8-9.7 2.2-2.6 3.7-5.8 5.6-8.7z" }, { id: "latissimus-dorsi", d: "M109.5 258.8c.1 .2 .4 0 .5 0 .7 .4 3.6 5.1 5.1 6.4 .8 .6 1.5 .6 2.1 1.4 1.7 2.6 .3 9.5 .1 12.6-.1 3.1 .6 6.2 .5 9.3 0 2-.8 3.7-1 5.7-.5 3.5 .1 9.1 .7 12.6 .4 2.2 1.4 4.2 1.7 6.3 .3 2.3-.1 4.5 .3 6.7 1.2 7 3.9 9.7 1.7 17.2-3.4-5.3-4.5-11.8-6.3-17.8-1.6-5.7-2.8-11.4-4.4-17-.5-1.7-1.4-3.3-1.8-5-.4-1.8-.2-3.6-.6-5.4-.4-1.6-1.3-3-1.7-4.6-.7-3.4 .3-7.3 .6-10.7 .3-3.1-.1-14 .8-16 .4-.8 1.1-1.1 1.7-1.7z" }, { id: "teres-major", d: "M112 251.8c.1 .1 1.2 .3 1.3 .4 .5 .2 4.9 5.9 5.2 6.6 .3 .8 .5 1.8 .4 2.7-.2 1.4-1.5 3.2-2.1 4.6-2.9-1.7-4-3.6-5.9-6.3-.3-.3-1-.9-1.1-1.3-.4-2.2 1.3-4.9 2.2-6.7z" }, { id: "biceps-long-head", d: "M97.5 249.4c1.1 5.9-1.1 11.7-2.5 17.4-1.7 7-3.4 14-4.9 21-2.3 10.1-4 20.2-6.3 30.3-1 4.6-2.7 9.1-3.6 13.7-.3 1.5 0 3.3-.4 4.7-.2 .7-.9 1.6-1.2 2.3-1 2.7-1.4 5.8-1.8 8.6-.2 2.2-.7 5 1 6.7 .4 .3 1.8 .7 2 1 .6 1 0 2.4-.1 3.4 0 0-.5 1.3-.5 1.3-.3 .2-5.7-.9-6.5-1-1-3.5-1.2-7-1.7-10.6-1.2-7.9-2.5-16-2.6-24-.1-6.9 1-13.9 1.8-20.7 .4-3 0-6.4 .7-9.3 .9-3.4 3.1-6.6 4.2-10 .5-1.7 .3-3.8 .9-5.4 .5-1.2 1.8-2.3 2.4-3.6 .4-1.3 .3-2.9 .8-4 .3-.6 1.3-1.3 1.6-2 .9-1.4 .9-3.3 1.7-4.7 .9-1.8 2.9-3.3 4-5.1 .7-1.1 1.2-2.6 1.9-3.6 .5-.6 1.2-.7 1.8-1.2 1.6-1.4 2.6-3.9 4.5-4.8 1.1-.4 1.7-.2 2.8-.4z" }, { id: "biceps-short-head", d: "M104.2 246.3c.2 .5 1 .3 1.3 .8 .5 .7 .1 3.1 .2 4.1 .4 3 1.9 6.6 2.1 9.3 .1 1-.3 2.3-.4 3.3-.1 2.9 .1 5.8-.1 8.7-.2 3.3-.8 6.7-.9 10-.1 1.8 .2 3.6 0 5.3-.2 1-.7 2-.9 3-1.1 4.9-1.9 9.8-2.8 14.7-.6 3.2-.4 6.9-1.5 10-.6 1.9-1.9 3.5-2.7 5.3-.8 2-1 4.1-1.8 6-.6 1.4-1.7 2.7-2.5 4-1.9 2.9-3.3 6-5.7 8.6-.2-.1-.4 .2-.7 .1-.7-.1-1.6-1.1-2.2-1.3-2-.8-3.9-1.1-5.8-2 .1-6.6 3-12.9 4.3-19.4 3.4-16.8 6.9-33.6 11-50.3 1-4.2 2.4-8.4 2.8-12.7 .1-1.4-.4-3.3-.1-4.6 .8-2.9 4.1-3 6.4-2.9z" }, { id: "brachialis", d: "M70.5 295.8c.6 9.5-2.3 19.1-2.1 28.7 .2 8.2 1.6 16.5 2.8 24.7 .1 .9 1.4 9.9 1.4 10-.1 .2-.4 .3-.4 .5-.7 .3-.8 .9-1.7 1-.8 .1-1.8-.5-2.7-.6-.4 0-.9 .4-1.3 .1-2.1-1.4-2.7-12.3-3.2-15-.2-1-.6-1.8-.7-2.7 0-.8 .4-1.8 .5-2.7 .3-2.2 .4-4.4 .6-6.6 .9-9.6 1.9-19.3 4.2-28.7 .7-2.9 1.8-5.8 2.6-8.7zM96.8 327.7c1.2 9.4-2.7 17.5-5.8 26.1-.4 1.2-.6 3-1.1 4-.2 .4-1.1 1-1.4 1.3-2.6 2.9-1.6 3.5-5.7 5-1.6-1-3.7-1.8-3.6-4.2 0-.6 .6-1.4 .7-2.1 .1-.7-.1-2 .1-2.6 .4-1.1 2.7-4.1 3.4-5.4 1.4-2.5 2.9-5 4-7.6 .3-.8 .4-1.9 .8-2.5 .5-.9 1.6-1.6 2.2-2.5 1.2-1.7 4.6-9 5.9-9.7 .2-.1 .4 .3 .5 .2z" }, { id: "coracobrachialis", d: "M105.6 247.2c2.4 .2 6.8 1.3 6.4 4.6-.1 1-1.3 2.4-1.6 3.4-1 3 .2 2.7-2.6 5-1.4-4.2-2.4-8.6-2.2-13z" }, { id: "triceps-long-head", d: "M106.4 287.8c1.4 2.9 2.7 6.4 2.3 9.7-.2 1.5-1 3.1-1.3 4.7-1.2 6.9-1.7 13.5-4.8 20-.5-2.1-1.4-4.5-1.4-6.7 0-5 1.9-11.7 2.9-16.7 .7-3.7 1.1-7.4 2.3-11z" }, { id: "triceps-lateral-head", d: "M73.8 277.3c.4 .3 1.8 1.1 2 1.5 1.4 2.9-3.6 12.6-4.9 15.4-.3-1.6-.6-3.1-.5-4.7 0-1.6 1.5-12 2.9-12.3 .2-.1 .4 .2 .5 .1z" }, { id: "triceps-medial-head", d: "M101.2 315.8c.4 2.2 1.2 4.5 1.2 6.7 0 3.3-1.2 6.8-1.7 10-.7 5.6-1.1 11.1-2.4 16.7-.6 2.1-2.3 9-4.2 10-.8 .4-1.2 0-1.9 .1-.6-.3-2-.8-2.3-1.5-.5-1.2 2.6-7.8 3.1-9.3 1.4-3.9 3.2-7.9 3.8-12 .6-3.6-.2-6.1-.1-9.3 .2-4 2.6-8 4.5-11.4z" }, { id: "brachioradialis", d: "M62.3 343.2c0 .2 .4 .1 .5 .3 1.2 1.5 1.4 10.1 2 12.6 .4 1.4 1.4 2.7 1.7 4.1 .2 1-.1 2.3 .1 3.3 .3 2.7 1 5.3 1.2 8 .2 2.2 0 4.5 .2 6.7 .1 .7 .5 1.9 .5 2.6-.1 1.5-.9 3.2-1.2 4.7-1.3 8-3.1 14.5-5.3 22.3-.6 2.4-.9 5.1-1.7 7.4-.6 1.8-1.8 3.5-2.6 5.3-1.3 2.8-2.5 5.7-3.5 8.7-2.2 6.4-1.5 13.8-4.4 19.9-2.4-.6-4.3-1.2-6.4-2.3-1.2-9.2-.5-18.7 0-28 .6-12.4 .8-25.1 3.5-37.3 1-4.6 2.6-8.9 4.1-13.3 2.8-8.6 5.4-18 11.3-25z" }, { id: "wrist-flexors", d: "M93.8 368.5c.8 .7 1.4 .7 2 1.6 1.2 1.9 1 16.2 1.2 19.4 .9 16.3-5.9 36.3-11.1 51.7-2.2 6.8-4.1 13.6-8.1 19.7-.5 .1-.8 .6-1.3 .7-.9 .2-1.8-.7-2.7-.4-2.2 .7-3.5 4.7-4.6 6.5-.2-.2-.5 .4-.7 .3-.9-.2-.1-2.6-1.3-2.9-.5-.1-.7 .7-1 1-3 2.6-4.3 .7-7.4 1.2-.8 .1-1.2 .6-2 .8-1.6 3-2.9 6.7-3.7 10.1-.5 1.9-.3 4.9-1.5 6.6-.2 .4-.8 .6-1.1 1-.2-.2-.5-.2-.7-.3-1.3-1-2.1-3.4-2.4-5-.6-2.9 .3-5.8 .7-8.7 .7-5.7 1.2-11.5 1.9-17.3 .2-1.7-.3-3.8-.1-5.3 .2-1.4 1.1-2.9 1.4-4.4 .6-3.1 .7-6.2 1.3-9.3 1.2-6.4 4.1-14.8 7.7-20.3 1-1.6 2.4-2.9 3.5-4.3 4-5.3 7.9-10.6 11-16.4 1.8-3.3 8.4-18.6 10.8-20 1.2-.7 2.4-.3 3.7-1.3 1.3-1.2 1.5-3.5 3.1-4.4 .5-.2 1-.1 1.4-.3z" }, { id: "pronators", d: "M81.8 368.5c2.9 1.8 3.1 2.1 4.1 5.3-4.5 6.3-7.2 13.6-10.9 20.4-3.9 7.1-8.7 14.2-14.2 20.3 .6-7.4 3.9-14.7 5.5-22 .6-3 .5-8.8 2.1-11.3 .5-.8 1.4-1.1 2-1.7 2.8-2.5 6.4-8.3 9.1-10.1 .8-.5 1.6-.6 2.3-.9z" }, { id: "upper-abs", d: "M194.8 303.1c.3 .6 .7 1 .9 1.7 .5 1.7 .3 3.7 .3 5.4 .3 5.8 .2 11.5 0 17.3 0 2.4 .4 5-.1 7.3-.2 .7-.5 1.2-.7 1.8-.5 .2-.8 .7-1.3 .9-2.5 1.1-6 .4-8.7 1-4 .7-8.2 1.9-12 3.2-3.1 1-5.6 3.1-8.4 4.8-2.6 1.6-5.5 2.9-8.3 4.2-3.2-6-2.3-13.3-1.8-19.9 7.2-3.6 15.1-3.8 14.1-13.9-.4-.5-.5-1-1-1.5-.8-.7-1.8-.8-2.6-1.3-.7-.5-5.7-4.7-6-5.3-.2-.4 0-.9-.2-1.3 2.1-1.6 4.4-3 7.2-3.4 3.2-.6 6.7-.4 10-.6 2.9-.2 5.7-1 8.6-1.2 1.4-.1 2.7 .2 4 .2 1.5 0 3.2-.5 4.7-.1 .5 .2 .9 .5 1.3 .7zM194.8 344.9c.5 1 .9 1.7 1.1 2.9 .5 2.8-.1 5.9-.2 8.7-.1 3.8 .7 9.1-.1 12.7-.3 .9-.7 1.4-1.1 2.3-4.2 1.7-8.5 .4-13 2.4-7.3 3.3-13.4 9.8-21.3 11.4-3.2-8-5.3-20.1-3.3-28.5 1.8-.6 3.9-1.2 5.6-2.2 3.3-2 6.1-4.7 9.6-6.4 3.8-1.9 7.6-2.7 11.7-3.5 4.6-.9 6.8-2.4 11 .2zM194.5 379.3c.2 .7 .6 1.2 .7 1.9 .4 1.9 .5 22.2 0 23.8-.3 .8-.7 1.3-1 2.1-.5 .1-.9 .5-1.4 .7-1.4 .6-3.1 .3-4.6 .3-3.3 .1-6.8 .1-10 .6-5.2 .7-9.7 3.1-15.4 3.6-2.9-5.7-4.3-15.5-3.1-21.8 1.8 0 4 .2 5.8-.5 1.8-.7 2.8-2.2 4.3-3.1 1.3-.9 2.7-1.3 4-2.1 5.4-3.1 13.1-9.9 19.7-6.3 .4 .2 .6 .6 1 .8z" }, { id: "lower-abs", d: "M194.4 414.5c2.2 6.3 1.4 16.7 1.7 23.7 .4 10.6 1.1 21.3 1.6 32 .3 5.8 1.5 12.6-.2 18.1-.5 .2-.8 .6-1.3 .8-3.9 1.6-10 .9-13.7-.8-1.1-.5-2.1-1.3-3.2-1.8-1.4-.6-2.3-.8-3.5-1.8-2.3-2.1-4.2-7.9-5.5-10.9-6.4-14.4-14.8-40.6-8.5-56 6.5-.5 12.5-3.4 19-4.2 2.1-.3 4.3 0 6.4 0 1.8 .1 4.2-.5 6 .1 .4 .2 .7 .6 1.2 .8z" }, { id: "obliques", d: "M126.7 291.2c4.4 6.7 7.9 14 12.5 20.6 2 2.9 4.3 5.9 6.6 8.5 .7 .8 1.8 1.4 2.4 2.2 .5 .8 .7 1.8 1.1 2.7 1.3 2.4 3.1 4 5.3 5.6-.2 5.2-.8 10.3 .2 15.4 .3 1.6 1.3 3.1 1.6 4.6 .1 .3-.1 .5-.1 .7-.2 1.7 .6 3.1 .6 4.7 0 1.3-.6 2.6-.7 4-.3 4.2 .2 9.1 .8 13.3 .4 3.1 1.3 6.2 2.2 9.3 .2 .8 .8 1.8 .8 2.7 .1 .7-.5 1.6-.5 2.3-.1 1 .3 1.8 .2 2.7 0 .6-.4 1.4-.5 2-.2 2.1 .1 4.6 .3 6.7 .4 3.3 .9 6.8 1.9 10 .2 .8 1 2 1.1 2.9 .1 .9-.5 1.8-.6 2.7-.1 .8 .2 2 0 2.7-.1 .6-.7 1.4-.9 2-.7 1.9-1 4-1.2 6-.8 8.1 .6 16.7 2.2 24.7 2.3 10.7 6.7 21.3 11.7 31 .9 1.7 2.4 3.1 3.1 4.5 .4 .8 .5 2 .8 2.8 .7 1.7 1.8 3.3 2.5 5 .1 .3 .4 1 .4 1.3 0 .5-.3 .9-.3 1.4-.3 .1-.5 .5-.9 .6-1.5 .6-3.2 .1-4.8 .5-1.2 .3-2.2 1.1-3.3 1.1-2.8-.1-8.9-6.7-10.8-8.6-1.9-1.8-3.9-3.5-5.6-5.6-2.6-3.2-4.6-6.8-7.3-10-2.4-2.8-4.8-5.6-7.3-8.2-.8-.7-1.7-1.4-2.4-2.2-.9-1.1-1.4-2.5-2.3-3.7-.7-.9-1.8-1.7-2.4-2.6-.9-1.5-2.7-6-3-7.7-.2-1.3 .3-2.6-.1-4-.5-2-1.9-3.6-2.8-5.5-2-4-1.5-8.2-.6-12.5 1.7-7.8 6.5-14.3 6.4-22.6-.2-11.8-5.2-22.7-7.4-34-1-5.6-1.4-11.1-2.3-16.7-.7-4.4-1.3-8.9-1.7-13.3-.2-1.3-.6-2.8-.5-4 .2-2.3 1.3-4.3 1.1-6.7-.4-4.6-3-9.9-1.9-14.7 .5-2.3 2.3-3.8 2.4-6.3 .4-6.3-3.8-14.4 3.5-18.3 .1-.1 .4 .1 .5 0z" }, { id: "serratus-anterior", d: "M118.8 261.8c5.4 7.3 6.4 19.8 7.6 28.7-1.1 1.3-3 2.8-3.9 4.3-2.1 4.1 .7 10.8 .2 15.4-.2 1.9-1.6 2.9-2.2 4.6-.7 2.2-.1 5.1-.1 7.4-1.3-3.1-.7-6.1-1.3-9.4-.3-1.8-1-3.5-1.4-5.3-.9-3.7-1.1-8.2-1-12 0-2.6 1.1-5 1.1-7.7 0-2.2-.6-4.4-.5-6.6 0-3.6 .7-7.2 .6-10.7 0-1.6-.9-3.2-.8-4.7 .1-1.4 1.1-2.8 1.7-4z" }, { id: "sternocleidomastoid", d: "M174.4 141.8c.8 .4 1.6 .5 2.4 1 .7 .4 8.8 7.2 9 7.6 .4 .8 .4 3.6 .7 4.8 1.6 7 3.5 13.9 5.1 21 1.2 5.2 2.9 11 2 16.3-2.8 .7-5.3 .4-8.1 .7-1.7 .1-3.2 .8-4.9 1-1.7 .1-7.4-.3-8.8-1.2-.4-.3-.5-.9-.9-1.2-.2-4.8 1.8-5.8 2.8-10.3 .7-2.7 1.3-5.8 1.3-8.7 0-.8-.3-1.8-.2-2.6 .1-1.4 .8-2.7 1-4 .3-2.4-.5-4.4-.6-6.7-.1-1.9 .5-4 .4-6-.2-4-1.4-7.7-1.2-11.7z" }, { id: "deep-neck", d: "M185.9 150.5c4.1 .2 8.6 1.3 12.3 2.9-.3 6.1-.4 12.3-.4 18.4 0 5.2 .7 10.2 0 15.3-.2 2.1 .5 6.3-.3 8-.2 .5-.8 .7-1 1.2-.8-1-2.3-2.3-2.7-3.6-.2-1 .2-2.2 .2-3.2-.1-2.6-.7-5.4-1.2-8-1.1-5.7-2.4-11.4-3.9-17-1.2-4.6-2.8-9.2-3-14zM174.4 170.5c.1 .2 .4 .2 .5 .3 1.5 3-2.2 14.1-3.7 17-4.6-1.6-6.1 .7-10.7 1.1 .3-.4 .4-1 .7-1.4 1.6-2.2 4.3-3.8 6-6 2.6-3.6 4.2-7.8 7.2-11z" }, { id: "tensor-fasciae-latae", d: "M127.8 449.1c.6 .4 1.5 .4 2 .9 1 .8 3 5.9 3.2 7.2 .3 1.7-.1 3.5 0 5.3 .3 3.1 1.2 6.2 1.5 9.3 .9 7.6 2.3 15.1 1.8 22.7-.2 3-1.2 5.7-1.6 8.7-.2 1 0 2.3-.3 3.3-.4 1.4-1.5 2.9-2 4.3-3.2 9-6.2 17.4-11.5 25.4-3.2-5.7-2.6-8.6-3.7-14.6-1.2-6.5-3.2-12.8-3.4-19.4-.2-9.3 4.2-24.9 7-33.8 1.6-4.9 3.6-9.6 4.8-14.6 .3-1 .5-4 1.5-4.6 .2-.2 .6 .1 .7-.1z" }, { id: "iliopsoas", d: "M138 464.2c5 4.2 9.6 9.7 13.5 15 1.3 1.8 2.3 3.8 3.7 5.4 4.4 5.4 10.4 10.9 16.4 14.2-.1 1.3 .2 3.6-.3 4.7-.5 1-4 3.9-5.1 5.4-4.2 5.9-7 12.9-11.4 18.6-.1-.1-.4 .1-.5 0-1.5-.9-5-15.4-5.6-18-2-7.4-3.7-14.9-5.7-22.3-2.1-7.5-4.9-15.3-5-23z" }, { id: "sartorius", d: "M138.4 521.5c.3 .1 .5-.1 .8-.1 2.6 .6 7.3 5.4 8.6 7.7 .7 1.1 1.2 3 2.4 3.8 1.4 1 3.8 .4 4.5 .9 .2 .2 .2 .6 .5 .7 1.7 3.9 2.7 7.9 3.9 12 2 7.1 4 14.3 6.2 21.3 3 9.6 7 18.7 9.7 28.4 1.9 6.8 2.6 13.8 4.3 20.6 .6 2.2 1.7 4.2 2.2 6.4 .7 3.4 .6 7.1 1.1 10.6 .9 6.6 1.3 13.1 2.1 19.7 .4 3.3 1.1 6.6 1.4 10 .6 5.3 1 10.7 1.9 16 .7 3.9 .6 7.4 .7 11.3 .1 8.3-.2 16.5-1 24.7-.4 3.4 .2 10.3-3.9 11.6-.7 .2-1.3 .1-2 .2-.2-.4-.7-.5-1-.8-.5-.8-1.2-3.1-1.2-4 .1-1.1 1-2.5 1.2-3.7 .5-3.2 .2-6.7 .2-10 0-4.3-.5-8.3-1-12.6-.8-7.9-1.6-15.6-3.3-23.4-1.1-5.1-1.9-10.3-3.1-15.3-.6-2.4-1.5-4.6-2.2-7-1.6-6-2.9-12-4.3-18-2.7-11-4.7-22.3-8.2-33-1.1-3.1-2.2-6.3-3.6-9.3-.6-1.4-1.6-2.7-2.1-4-.5-1.4-.5-3.2-.8-4.7-.9-3.4-1.9-6.8-2.9-10.2-2.5-8.9-4.7-17.8-7-26.8-1.8-7.5-4.1-15.2-4.1-23z" }, { id: "rectus-femoris", d: "M134.3 506.8c0 .1 .8 .9 .9 .9 1.5 2.6 1.2 6.6 1.9 9.5 .4 1.3 1.1 2.6 1.3 4 .3 1.9 .1 4 .3 6 .6 4.2 1.7 8.5 2.7 12.6 2.2 9.4 4.5 18.7 7.1 28 1.3 4.6 4.7 13.6 4.7 18-.1 2.4-.8 4.9-.8 7.4-.2 5.1 .4 10.2 .2 15.3-.1 2.7-.5 5.3-.6 8-.3 9.3 .1 18.7 0 28-.1 3.6-.4 7.1-.3 10.7 .4 13.4 2 26.8 2.7 40.3 .2 5.3 .9 11.4-.6 16.4-4.6-1.3-5.4-4.1-10.1-1.1-1.9-4.2-2.3-8.7-3.1-13.3-1.8-9.7-3.1-19.8-5.6-29.3-2.4-8.8-4.5-17.6-7-26.4-1-3.5-2.4-6.8-3.5-10.3-2-7.1-3.5-14.7-4.8-22-1.5-8.2-2.1-16.4-2.8-24.7-.3-3-1-6.2-1-9.3-.2-6.8 2.1-13.8 2.9-20.5 .7-5 1.3-9.9 1.9-14.8 .1-1.3-.2-2.9 .2-4 .1-.6 .9-1.5 1.3-2 1.6-2.7 3.3-5.5 4.6-8.3 3-6.2 4.3-13.1 7.5-19.1z" }, { id: "vastus-lateralis", d: "M115.8 575.5c1.1 6.4 1.2 12.9 1.7 19.3 .5 5.8 1.5 11.7 2.7 17.4 1.3 6.3 2.5 12.9 4.3 19.1 1.1 3.8 2.6 7.4 3.7 11.1 2.5 9.2 5.1 18.5 7.3 27.8 1.2 5.1 1.9 10.4 3 15.6 1.4 6.9 2.1 13.9 3.6 20.7 .4 1.6 1.3 3.1 1.6 4.7 .2 1.4-.2 3.2-.2 4.6 .1 5.5 1.4 9.3-1.3 14.4-1.7 .1-3.8 .5-5.4-.8-1-.8-1.7-3.1-2.3-4.2-1.3-2.5-2.8-5-4-7.5-1.2-2.6-1.7-5.7-2.5-8.5-1.4-4.8-2.8-9.6-4.1-14.4-2.9-10.7-6-21.8-8-32.6-.4-2.2-.5-4.5-.8-6.7-.8-4.2-2-8.3-2.6-12.6-.6-4-.6-8-.9-12.1-.3-4-.8-8-1-12-.3-6.9 .4-13.8 1-20.6 .6-7.8 1.2-15.4 4.2-22.7z" }, { id: "vastus-medialis", d: "M153.1 586.8c.1 .2 .5 .2 .6 .4 4 3.8 9.5 29.1 11.1 35.6 4.5 19 10 37.8 13.4 56.9 .9 5.5 1.3 11 1.8 16.5 .6 5.1 2.3 20.3 .3 24.6-.9 2.1-1.9 1.7-3.5 3.2-1.3 1.3-2.1 3.1-3.3 4.5-2.7 3.2-6.4 5.6-10 7.3-1.1-.7-2.6-1.5-3.3-2.6-.5-1-.5-2.3-.9-3.4-.7-2.5-2-4.8-2.7-7.3-.7-2.4-.8-4.9-1.4-7.3-.3-1.1-1.1-2.3-1.1-3.4-.1-.9 .5-2.3 .5-3.3 .3-3.5 0-7.2-.1-10.7-.5-14-2.2-27.9-2.8-42-.1-4.1 .3-8.2 .3-12.3 .1-11.4-.1-22.7 .6-34 .4-7.6-1-15.2 .5-22.7z" }, { id: "main-adductors", d: "M171 503.8c6.2 1.5 12.3 4.9 18 7.7 .2 .5 .7 .8 .8 1.3 .4 1.1-.1 2.3 .3 3.4 1.1 3.2 3.6 3.1 3.5 8 0 3.3-2.9 9.9-3.7 13.6-2.2 9.5-3.8 19.1-5 28.7-1.5 11.2-2.3 22.4-2.9 33.7-.3 7.2 .5 14.7-.8 21.8-3.3-8.1-3.9-17.1-6.1-25.5-2.5-9.3-6.3-18.2-9.4-27.3-1.7-5.2-2.9-10.5-4.5-15.7-1.6-5.3-2.8-10.8-4.7-16-.5-1.3-1.5-2.7-1.9-4-.3-1.1-.4-4.2-.1-5.3 .3-1.2 1.7-2.5 2.3-3.6 4.2-7.2 7.9-15.2 14.2-20.8z" }, { id: "gracilis", d: "M193.4 526.2c.1 .2 .4 .1 .5 .3 1.6 2.5-.8 15.3-1.1 18.7-.8 7.5 0 15.1 .2 22.6 .4 12.6 1.4 25.1 1.5 37.7 .1 13.5-.7 27.8-1.3 41.3-.2 2.9-.1 5.8-.3 8.7-.3 4.7-1.1 9.3-1.7 14-.5 4.7-.6 9.4-2.4 13.9-1.7-7.2-1.9-14.6-2.9-21.9-.4-3.1-1.1-6.2-1.4-9.3-.3-3.8-.4-7.6-.8-11.4-.8-6-2.1-12.1-2.2-18.3-.1-3.1 .4-6.2 .4-9.3 .3-12.3 .7-24.5 1.9-36.7 1.5-16 3.8-35.4 9.6-50.3zM175.2 769.3c-.1 1.3 .2 3.2-.3 4.5-.5 1.5-1.9 2.9-2.7 4.4-2.2 4.6-3.8 9.6-6 14.3-.1-.5-.5-1-.5-1.7-.5-5.2 5.6-18.2 9.5-21.5z" }, { id: "calf-medial-head", d: "M175.1 774.5c1.5 3.9 1.4 7.9 2.1 12 3.4 18.7 6.3 39-1 57.2-1.4-7.5-2-14.9-4.6-22.2-1.3-3.5-3-6.8-4.2-10.3-.9-2.5-1.3-5.1-1.9-7.7-.2-.9-1-2.3-1-3.2 0-.5 1.3-6.7 1.5-7.5 .8-2.6 6.6-16.6 8.2-17.9 .2-.2 .7-.2 .9-.4z" }, { id: "soleus", d: "M164.5 800.3c1.2 3.6 1.7 7.3 2.9 10.9 1.2 3.6 3 7 4.3 10.6 2 5.6 2.8 10.9 3.6 16.7 .2 1.7 .8 3.5 .9 5.2 .1 4.5-1.9 9.2-2.8 13.5-1.9 9-2.8 18-6.4 26.6-2.2-6.6-1.5-13.7-2.3-20.6-.5-4.1-1.9-7.6-2.5-11.4-.5-3.7-.2-7.6-.2-11.3-.1-6-.3-12-.3-18 0-4.3-.4-17.4 1.4-20.7 .4-.7 1-1 1.4-1.5z" }, { id: "deep-calf", d: "M162.4 854.2c3.1 6.4 2.5 14 2.9 21 .2 3.1 1.3 6.1 1.5 9.2 .4 4.3-.3 9-.2 13.4 .1 3.8 1.5 20.3 .2 22.7 0 .2-.3 .2-.4 .3-2.5-9.2-3.7-19.2-4-29-.2-4.2 .1-8.4 0-12.6-.2-5.3-.2-10.6-.2-15.9 0-3.1-.2-6.1 .2-9.1z" }, { id: "tibialis-anterior", d: "M138.4 762.5c1.9 1 6.3 3.5 7.4 5.4 2 3.1 2.3 16.9 3.3 21.6 1.6 7.2 3.5 15.4 4 22.7 .3 3.7-.1 7.6-.1 11.3 0 8.7 0 17.3-.4 26-.3 8.3-.9 16.7-.6 25 .4 8.2 .2 16.5 .8 24.7 .1 2 1.4 8.8 .1 10.3-.3 .3-.8 .4-1.1 .8-.4-.1-.9 0-1.3-.1-1.7-.5-3.5-3.1-4-4.7-.6-1.8-.4-4.1-.8-6-1.5-8.2-3.2-16.4-4.4-24.7-1.2-7.8-3-15.5-4.4-23.3-.7-3.9-.9-8-1.4-11.9-.3-2.8-1-5.4-1.4-8.1-.5-3.9-.4-8-.5-12-.1-6.6-.2-13.1-.1-19.7 .1-12.5 .1-25.6 4.9-37.3z" }, { id: "toe-extensors", d: "M134.2 831.8c1.4 6.2 1.6 12.5 2.6 18.7 .6 4 1.7 8 2.5 12 1.5 8.4 2.6 16.9 4.1 25.3 .4 2.4 3.6 16.1 2.9 17.4-.5 .9-1.5 .9-2.3 1.3-1.3-.2-2.4 .2-3.3-1-.6-.7-2.2-14.7-2.4-16.7-1.4-10.3-3.1-20.6-4.2-31-.9-8.4-2.1-17.6 .1-26z" }, { id: "fibularis", d: "M131.2 769.6c.8 .2 2.3 .1 3 .8 1.9 1.9-.2 12.1-.3 15.1-.6 10-.6 20-.4 30 .1 5.2 .9 10.8 .5 16-.1 1.6-.5 3.1-.6 4.7-1.4 17.4 2.5 34.7 4.8 51.9 .6 4.7 1.3 9.4 1.9 14.1 .1 1 .6 2.3 .6 3.3-.1 .6-1.4 5.1-1.8 5.3-.1 .1-.4-.1-.5 0-3.9-10.1-5.3-23.5-7.2-34.3-1.7-9.8-3.1-19.5-4.5-29.3-1.2-8.7-2.4-17.3-2.7-26-.1-4.9 .5-9.8 .7-14.7 .2-9.2 1.3-18.7 3.3-27.7 .4-1.7 1-7.2 1.8-8.3 .4-.4 1-.5 1.4-.9z" }, { id: "iliotibial-band", d: "M123.5 444.7c1.2 1 3.5 2.2 3.7 4.1 0 .3-3 9.7-3.3 10.7-4.3 12.4-8.1 25-9.8 38-1.1 8.4 1.7 16.2 3.1 24.3 .4 2.5 .3 5 .8 7.4 .7 3.2 2.8 6.1 2.8 9.3 0 2.9-.9 5.8-1.2 8.7-.7 6.9-1.8 13.7-2.9 20.6-.3 2.4-.3 5-.9 7.4-.9 4-2.5 7.8-3.1 12-1.5 10.4-2.6 21.4-2.1 32 .3 6.6 1.2 13.3 1.4 20-1.5-7.1-1.2-14.2-1.6-21.4-1-14.4-.7-28.6 1.3-43 1.4-10.7 3.8-21.4 4.5-32.3 .3-4.6 .3-9.4-.3-14-.5-3.4-1.4-6.6-1.8-10-.9-8.2-1.1-16.5-1.7-24.7-.9-12 1.2-25.2 4.9-36.6 .7-2.3 3.3-10.5 4.9-11.8 .3-.3 .9-.3 1.3-.7zM112.7 645.2c1.6 5.8 2.1 11.4 3.2 17.3 2.4 11.7 5.6 23.4 8.7 35-5.3-11.3-7.5-23.4-9.6-35.7-1-5.5-2-11-2.3-16.6zM130.4 717.8c1.4 2.1 5.9 9.6 6.4 11.7 .1 .5-.2 1.4-.1 2 .1 1.8 .6 3.7 1.2 5.3 .5 1.3 1.4 2.3 1.9 3.5 .6 1.3 .8 2.6 1.4 3.9 .5 1.1 1.5 2.1 1.9 3.3 .5 1.6 .4 3.7 .6 5.3 .3 2.8 2.5 11.7 2.2 13.7 0 .4-.4 .7-.4 1-3.1-2.4-8.1-5.5-10-8.7-3.5-5.8-3.1-18.7-3.6-25.6-.4-5.1-.9-10.3-1.5-15.4z" }, { id: "hands", d: "M68 509.8c.2 2 .4 4.1 .8 6 .6 2.4 1.6 4.7 2.3 7 1.2 3.9 1.9 7.9 2.2 12 .2 3.8 .2 7.6-.2 11.4-.8 6.4-1.7 7.9-.4 14.6 .8 3.9 2.4 17.3 .3 20.4-.8 1.1-1.4 1.1-2.5 1.7-.6-.3-1.2-.2-1.8-.7-3-2.9-1.4-10.5-4.5-13.7-.3-.2-.8-.2-1-.5-.3 .4-.8 .5-1 .8-1.2 1.8-.8 4.7-.9 6.7-.3 3.9-.8 13.7-5.8 14.4-1 .2-1.6-.2-2.5-.4-.5-.6-1.1-.9-1.5-1.7-1.6-3.6 1.2-8.5-1.3-11.9-.3-.4-.8-.4-1-.7-1.7 2.6-2.5 5.5-3.1 8.6-.8 4.1-.6 11-5.3 13-.7 .3-1.3 .1-2 .2-1.1-.8-1.8-.8-2.6-2.2-1.9-3.3 0-8.8 .3-12.3 .2-2 .9-11.3 .5-12.7-.1-.3-.4-.6-.5-1-.4 .3-.9 .1-1.3 .3-1.2 .8-1.7 3.2-2.2 4.4-1.6 3.6-7.1 16.8-10.2 18.3-1.2 .7-1.8 .4-3.1 .4-.5-.6-1.1-.7-1.5-1.4-2.1-3.2 .4-8.7 1.2-12 1.9-7.8 4.5-15.9 5.3-24 .1-1.6 .9-6.7 0-8-.3-.4-.9-.4-1.2-.8-.7 .6-1.4 .9-2 1.7-2.5 3.4-3 13.7-9 13.8-.8 0-1.3-.5-2-.6-.6-.9-1.2-1.2-1.5-2.4-.2-.6 1.7-14.9 2.1-16 1.1-3.2 3.2-6 4.7-9 2.2-4.4 4.5-8.9 7.4-12.9 2-2.8 4.5-5.2 6.6-8 1.1-1.4 3.1-5.9 4.4-6.6 1-.5 2.7-.3 4-.5 10.1-1.1 20.8-.7 29.8 4.3z" }, { id: "feet", d: "M170.2 922.4c1.3 3 1.4 6.2 2.2 9.4 1 4.1 2.8 7.9 3.5 12 .9 5.2 .2 10.5 .1 15.7 0 3.1 .3 6.2 0 9.3-.3 4.1 0 11.9-1.8 15.3-2.3 4.1-8.7 5.6-13 6.3-5.3 .9-10.7 .5-16 .6-8.2 .1-15.3 .6-23.4-1.5-1-.2-2.3-.4-3.3-.9-.7-.4-1-.9-1.7-1.4-.3-1.2-.7-1.9-.6-3.2 .6-7.5 15-13 18.3-21.5 1.6-4-1.3-7.8-1.4-12-.1-4.5 1.7-8.9 2.2-13.3 .5-5-.5-9.8 .3-14.7 5.2-1.7 14-2.4 19.6-2.3 2.4 0 4.9 .5 7.3 .6 1.1 0 2.3-.3 3.3-.1 1.6 .3 3 1 4.4 1.7z" }, { id: "knees", d: "M149.2 729.8c2.9-.3 5.3 .9 8 2 1.4 .6 5.9 3 6.7 4.4 .3 .6 .4 1.9 .5 2.6 .7 6.3-4.2 10.1-9.6 12.4-1.5 .6-3 1-4.6 .7-4.1-.8-10.5-7.3-10.4-11.6 .1-1 .8-2.2 1.2-3.1 1.7-3.9 3.6-6.9 8.2-7.4z" }, { id: "head", d: "M200.2 28.5c.6 10.3 .1 20.9 .1 31.3 0 19.6 0 39.1 0 58.7 0 7.8 0 15.6 0 23.3 0 2.6 .7 6.2-.3 8.7-.3 1-.9 1.5-1.5 2.3-3.1-.5-6.4-1.5-9.7-2.1-.7-.1-2-.1-2.6-.3-3.2-1.2-6.1-5.2-8.8-7.2-.9-.6-2.2-1-2.9-1.6-.3-.2-.4-.7-.7-1-1.3-2.1-3.7-4.2-4.8-6.1-.7-1.2-.9-2.7-1.4-4-1.4-4.1-2.4-8.4-4.1-12.3-.5-.3-.8-.8-1.3-1-2.2-1.1-4.4-.6-6.4-2.5-3.7-3.5-4.4-9.6-5.9-14.2-.7-2.4-2-4.7-2.1-7.3-.1-2.3 .7-3.9 1.7-5.9 .6-.3 .9-.8 1.7-1.1 1-.4 2.3 0 3.3-.5 .4-.1 .6-.6 1-.8 .1-3.2-.8-6.1-1.2-9.4-.4-3.8 0-7.6 .8-11.3 3.5-17 14.4-28.5 30.7-34 4.8-1.7 9.4-3 14.4-1.7z" }] };

  // src/lib/muscle-map/data/back.json
  var back_default = { view: "back", layer: "muscles", width: 400.3, height: 1e3, outline: "M243.9 86.2c.5 0 .8 .4 1.3 .4 1.8 0 3-1.7 5-.4 2.4 1.5 2.9 6.3 2.3 8.8-.3 1.4-1.2 2.7-1.7 4.1-1.6 4.5-3 14.7-7.8 17.1-1.7 .8-3.4 .4-5.2 .5-.3 .1-.6 .4-1 .4-.8 2.2-1.1 4.5-1.7 6.7-1.2 4.3-2.8 7.5-3.1 12-.2 3.9-.6 14.8 .7 18 3.5 8.5 17.4 13.7 25.1 17.1 5.2 2.4 10.4 4.5 15.5 6.9 2.9 1.4 5.6 3.1 8.5 4.2 2.7 1 5.6 1.5 8.4 2.3 4.7 1.5 9.1 3.5 13.6 5.4 2.2 .8 4.6 1.2 6.7 2.1 7.2 3 12.7 8.8 16.3 15.6 4.5 8.3 6.8 17.5 8.4 26.8 .7 3.8 1.6 8 1.5 12-.4 13.4-3.9 25.7-1.9 39.3 1.1 7.3 3.1 14.4 4.1 21.7 1.8 13.2 2.5 27 6.1 40 1.7 6.3 4.6 12.2 6.8 18.3 1.4 4.1 2.1 8.2 3.1 12.3 1.5 6.4 2.9 11.4 3.7 18 .9 7.8 1.9 17.2 1.4 25-.4 6.6-1.1 13.2-1.7 19.7-.3 3.1-.8 6.2-.8 9.3 0 9.4 1.6 18.8 3.1 28 1 6.1 3 12 4.2 18 1 5.1 1.3 9.8 4 14.4 2.2 3.8 5.7 6.8 8.4 10.3 .9 1.2 1.5 2.6 2.3 4 1 1.8 2.4 3.4 3.3 5.2 .8 1.6 1.4 3.3 2.2 4.8 1.5 3 3.8 5.7 4.7 9 .5 2 .3 4 .4 6 .1 2.1 1.9 8.5 1.6 9.7-.2 .7-.9 1.1-1.2 1.7-.8 .3-1.4 .9-2.3 1-3.9 .3-7-7-7.9-10.1-.2-1.1-.3-2.3-.7-3.3-.8-1.9-2.4-3.3-3.8-4.6-.1 .4-.6 .6-.7 .9-.5 1.3 .1 3.1 .2 4.4 .2 3.3 .3 6.7 .8 10 .5 2.9 1.5 5.8 2.3 8.6 .8 3.2 1.4 6.5 2.2 9.7 .8 3.4 3.9 11 1.6 14-.5 .6-1.2 .7-1.7 1.2-1-.1-1.5 .3-2.6-.2-1.3-.6-3-2.8-3.7-4-1.1-1.7-1.5-3.9-2.4-5.8-1.3-3-3.1-5.7-4.3-8.8-.6-1.7-1.4-5.5-2.5-6.7-.3-.4-.9-.4-1.2-.7-.2 .4-.8 .4-1 .8-.7 1.2 .5 5.5 .7 7 .3 2.8 0 5.5 .2 8.2 .3 3.4 2.4 10.4 .3 13.3-.8 1.2-1.6 1.2-2.8 1.7-.7-.2-1.3-.1-2-.5-1.2-.6-1.7-1.7-2.4-2.7-2-3.2-1.7-6.3-2.3-9.8-.2-1.3-3.3-14.7-3.5-15-.1-.1-.4 0-.5-.2-.6 2.4-.7 4.7-.9 7.2-.2 1.8-.7 3.5-.6 5.3 .1 1.8 .8 3.6 .4 5.4-.4 1.6-1.2 1.9-2.2 2.9-2.1 .1-3.9 .3-5.4-1.6-2.9-3.6-2.5-17.7-3.9-23-.3 .3-.8 .1-1.1 .4-2.7 2.6-3.2 15.3-5 16.8-.6 .5-1.3 .5-2 .9-1.1-.6-1.7-.6-2.5-1.8-1.8-2.8-.6-6.5-.6-9.6 0-1.5-.4-2.9-.3-4.4 .1-1.9 .6-4 1-6 .5-2.4 1.3-4.8 1.3-7.3 0-2.3-.9-4.4-1.3-6.7-.7-4.3-.6-9.2-.3-13.6 .2-3.9 .9-7.7 2-11.4 1.2-3.6 3.1-7 2.9-11-.2-3.4-1.1-6.8-1.8-10.2-.9-4.3-1.8-8.5-2.8-12.8-1.9-8-3.7-16.1-6.1-24-5-16.5-11.1-32.5-15.1-49.3-2.2-9.6-3.5-19.2-4.3-29-.3-3.8-.8-7.6-.9-11.3-.1-4.5 1.4-8.9 1-13.4-.6-6.2-3.4-12.1-4.5-18.2-1.7-10-2.5-20.2-4.3-30.1-.1 .2-.5 .2-.6 .3-.8 1.1-1.5 9.4-1.7 11.4-.9 5.6-1.7 11.3-2.7 17-2.4 13.6-7.6 30.3-6.9 44 .6 9.3 4.3 18 4.9 27.3 .3 3.3 .2 6.7-.4 10-.7 4.2-2.3 8.4-1.7 12.7 .9 7.5 4.1 14.7 5.4 22.2 .8 4.5 .7 9 1.3 13.4 .3 3.3 1.5 6.5 2.2 9.7 .8 3.2 1.3 6.6 1.8 9.9 1.2 7.1 1.5 14.3 2.7 21.4 1.6 10.3 3.8 20.7 4.5 31 1.4 22.1 1 44.4-1.3 66.4-.6 5.3-.7 10.7-1.5 16-1.4 8.7-4 17-5.8 25.6-1.3 6.4-2.3 12.8-3.8 19-1.6 6.7-3.9 13.3-5.4 20-1.2 5.4-1.7 11-2.9 16.4-1.2 5.5-3.2 10.7-3.9 16.3-.7 5.5-.7 11.1-.4 16.7 .2 3.1-.2 6.2 0 9.3 .4 6.5 1.9 12.9 2.9 19.3 .6 3.8 .8 7.6 1.3 11.4 .5 3.4 1.3 6.8 1.7 10.3 .6 4.8 .8 9.5 1.1 14.3 .2 2.4 .5 4.7 .3 7-.3 5.7-.3 11.4-.7 17-.7 10.7-3.2 21.1-5.1 31.6-2.4 12.9-4.6 25.9-7.3 38.8-1.7 7.7-4.6 15.3-5.7 23.2-.7 5.3-1.1 11.1-.3 16.4 .5 3.6 2 7.1 2.1 10.7 .1 1.8-.1 3.9-.7 5.7-.7 2.4-2 3.7-1.3 6.3 2.5 9.5 16.6 13.4 18.8 21 .6 2 0 3.5-.4 5.3-.5 .2-.8 .7-1.2 .9-1 .5-2.3 .3-3.3 .5-.9 .2-1.7 .8-2.6 1-3.6 .8-8.1 1.3-11.8 1.3-3 0-6-.5-9-.5-5.6 0-11.4 .4-17-.6-2.9-.5-9.8-2.5-11.7-4.6-1-1-1.8-3-2.1-4.3-.5-2.1 .1-4.2-.1-6.3-.1-3.4-.9-6.7-.9-10 0-2.3 .5-4.4 .3-6.7-.2-4.4-.7-8.9-.2-13.3 .7-5.8 3.7-11 4.5-16.7 1.5-10.1 0-23.4-.6-33.7-.6-9.1-1.2-18.3-3.1-27.3-2.1-10.5-5.7-20.7-6.8-31.3-1.4-12.7-1-25.7 0-38.4 .3-4.3 .8-9 1.7-13.3 .9-5 2.3-9.8 2-15-.3-6.1-3.9-12.1-5.9-17.7-1.6-4.6-3-9.4-3.5-14.3-.9-8.2-.6-16.4-1.1-24.7-.5-8.1-1.4-16.2-1.9-24.3-.2-3.1 .1-6.2-.1-9.3-.6-10.6-2.7-20.9-3.9-31.4-1.1-10-1.1-20-1.8-30-.6-10.6-1.1-21.3-1.6-32-.3-7-.2-14-.6-21-.2-2.7 .1-6.7-.5-9.3-.2-.5-.5-.9-.6-1.3-.2 .3-.6 .6-.8 1-.7 1.9-.4 7.1-.5 9.3-.2 4-.5 8-.7 12-.1 3.1 .2 6.2 0 9.3-.5 10.7-1 21.4-1.6 32-.5 8.7-.5 17.4-1.4 26-1.1 11.8-3.5 23.5-4.3 35.4-.2 3.1 .2 6.2 0 9.3-.5 8.1-1.5 16.2-2 24.3-.5 8.4-.1 16.7-1.1 25-.6 4.9-2 9.8-3.6 14.4-2 5.5-5.4 11.3-5.8 17.3-.3 5.1 1.1 10 2.1 15 .8 4.2 1.3 8.7 1.6 13 1.1 12.8 1.4 25.9 .1 38.7-1.1 10.4-4.5 20.5-6.8 30.6-1.5 7.2-2.4 14.7-2.8 22-.8 12.2-2.2 25.2-1.3 37.4 .5 6.6 4 12.3 4.8 18.8 .5 4.4 .1 8.8-.2 13.2-.1 2.4 .4 4.8 .3 7.3 0 3.3-.8 6.7-.9 10-.1 2.1 .4 4 0 6-.3 1.2-1.1 3.2-1.9 4.1-2.2 2.5-8.4 4.1-11.7 4.7-5.6 1.1-11.6 .7-17.3 .7-3 0-6 .5-9 .5-3.8 0-8.3-.5-12-1.4-.9-.2-1.6-.7-2.5-.9-1.2-.3-2.4 0-3.5-.6-.4-.3-.6-.8-1-1-.3-1.6-.8-3-.3-4.8 1.9-7.7 16.2-11.8 18.9-21.3 .7-2.6-.7-3.9-1.4-6.3-.5-1.6-.7-3.4-.7-5 0-4 1.7-7.8 2.2-11.7 .7-5 .3-10.3-.3-15.3-.9-8.3-4.1-16.2-5.8-24.4-2.7-12.7-4.9-25.5-7.2-38.3-2-10.6-4.5-21.2-5.2-32-.4-5.7-.4-11.3-.7-17-.1-2.3 .2-4.4 .3-6.7 .3-4.8 .5-9.5 1.1-14.3 .5-3.5 1.3-7 1.8-10.5 .5-3.7 .7-7.5 1.2-11.2 1-6.4 2.5-12.8 2.9-19.3 .2-3.1-.1-6.2 0-9.3 .3-5.4 .3-11-.4-16.4-.6-5.5-2.4-10.6-3.7-16-1.3-5.5-1.8-11.1-3-16.6-1.5-6.9-3.8-13.6-5.5-20.4-1.5-6.4-2.5-12.9-3.8-19.3-1.9-8.4-4.4-16.7-5.7-25.2-.9-5.4-1-11-1.6-16.5-.7-7.3-1.5-14.6-1.9-22-.4-5.7 0-11.6 0-17.3 0-4.2-.3-8.5 0-12.7 .2-4.6 .4-9.3 .7-14 .6-10.5 2.9-21.2 4.6-31.6 1-6.8 1.3-13.6 2.4-20.4 .6-3.3 1.1-6.7 1.8-10 .7-3.1 1.9-6.3 2.3-9.5 .6-4.6 .5-9.2 1.3-13.8 1.3-7.5 4.5-14.7 5.5-22.3 .5-4.3-1.1-8.4-1.8-12.6-.5-3-.7-6.1-.5-9.1 .6-9.8 4.5-18.9 5-28.7 .4-7.4-1.1-14.7-2.6-22-1.4-6.8-2.8-13.7-4.1-20.6-1.2-6.2-2-12.5-2.9-18.7-.6-3.7-.8-7.5-1.9-11.2-.1 .3-.3 .3-.5 .5-.8 1.4-.8 5.6-1.1 7.4-1.1 7.4-1.8 14.9-3.1 22.3-1 6.2-3.8 12.1-4.4 18.3-.4 4.2 .9 8.5 .9 12.7 .1 4.1-.6 8.3-.9 12.3-.6 6.1-.9 12.3-2.1 18.4-1.7 9-3.8 18.1-6.5 27-3.4 10.9-7.4 21.7-10.8 32.6-2.3 7.7-4.1 15.6-5.9 23.4-1 4.4-2 8.8-2.9 13.3-.7 3.4-1.7 6.9-1.8 10.3-.2 3.9 1.6 7.1 2.7 10.7 1.2 3.9 2 7.9 2.2 12 .3 4.3 .4 9.1-.4 13.3-.3 2.3-1.2 4.4-1.2 6.7 0 2.5 .7 4.9 1.2 7.3 .4 2.1 1 4.3 1.1 6.4 0 1.5-.4 3.1-.3 4.6 .1 3 1 6.3-.7 9-.8 1.2-1.4 1.2-2.5 1.8-.9-.5-1.5-.4-2.3-1.3-1.1-1.2-.8-3-1-4.5-.4-2.1-2.3-11.2-4-12.3-.2-.1-.6 .1-.7-.1-1.1 3.7-.9 7.3-1.2 11.1-.2 2.2-.8 4.3-1.1 6.5-.3 1.5-.2 3.3-1 4.7-.8 1.2-2.3 2.3-3.7 2.6-1.4 .2-2.1-.4-3.3-.8-2.4-4.5-.5-5-.9-9.7-.3-3.5-.6-7.1-1.5-10.5 0 .2-.3 .1-.5 .2-.2 .3-3.2 13.7-3.5 15-.6 3.8-.6 11.6-5.6 13-.8 .2-1.3-.2-2-.2-1.1-.9-1.8-1-2.3-2.5-1.4-3.4 .4-8.7 .7-12.3 .2-2.7-.1-5.3 .2-8 .2-1.5 1.4-5.8 .8-7-.2-.4-.9-.5-1.1-1-.1 .1-.9 .4-1.1 .7-1.1 1.1-1.8 4.8-2.4 6.3-1.3 3.4-3.3 6.4-4.7 9.7-.8 1.7-1.1 3.7-2.1 5.3-.8 1.2-2.4 3.3-3.7 4-1.1 .5-1.6 .1-2.7 .2-.7-.6-1.3-.6-1.9-1.5-1.8-3.1 .9-10 1.8-13.4 .8-3.3 1.4-6.7 2.3-10 .7-2.8 1.8-5.7 2.2-8.6 .6-3.4 .6-6.9 .9-10.4 0-1.2 .6-2.8 .2-4-.2-.3-.7-.5-.8-.9-1.3 1.3-2.9 2.7-3.7 4.5-.4 1.1-.5 2.3-.8 3.4-.9 3.4-3.3 9.4-7.2 10.1-.9 .2-1.4-.3-2.3-.5-.7-.9-1.5-1.1-1.8-2.2-.7-1.9 .8-4.2 1.1-6 .6-2.9 .1-6.1 .7-9 .4-1.9 1.4-3.7 2.3-5.3 3.4-6 6.1-12.3 10-18 3.5-5 8.2-8.6 10.6-14.4 1.4-3.6 1.5-7.3 2.2-11 1.1-5.1 2.7-10.1 3.7-15.3 1.9-9.9 3.6-20.3 3.6-30.4 0-3.2-.5-6.5-.9-9.6-.7-6.5-1.2-12.9-1.6-19.4-.5-7.8 .5-17.2 1.4-25 .7-6.4 2.1-11.5 3.6-17.6 1-4.2 1.6-8.4 3.1-12.5 2.2-6.2 5.1-12.2 6.9-18.5 3.5-12.9 4.2-26.5 6-39.7 1-7.6 3.1-15 4.2-22.7 1.5-10.5-.2-21.1-1.3-31.6-.2-2.4-.6-4.9-.6-7.4 0-3.8 .8-7.8 1.4-11.6 1.7-9.5 4-18.9 8.7-27.4 3.7-6.5 9-12 16-15 2.1-.9 4.5-1.3 6.7-2.1 4.6-1.9 9-3.9 13.7-5.4 2.7-.8 5.6-1.3 8.3-2.3 2.9-1.1 5.6-2.8 8.3-4.1 5.2-2.4 10.5-4.6 15.7-7 7.7-3.3 22.1-8.9 25.2-17.4 1.3-3.3 .8-14.1 .6-18-.3-4.3-1.9-7.3-3-11.3-.6-2.4-1-4.8-1.8-7.1-.4 0-.6-.3-1-.4-1.8-.1-3.4 .3-5.2-.5-4.7-2.4-6-12.2-7.6-16.7-.6-1.6-1.6-3.1-1.9-4.7-.5-2.3 0-6.8 2-8.4 2.1-1.6 3.3 .1 5.4 .2 .4 0 .8-.4 1.2-.4-.7-4.4-2.3-8.9-2.4-13.4-.1-4.9 1.2-9.9 2.7-14.6 3.7-12.2 12.8-20.7 24.1-26 4.9-2.2 10.3-4.2 15.7-4.5 12.6-.7 27.2 4.2 36.4 13.1 8.3 8.1 13.5 20 13.4 31.7 0 4.6-1.6 9.2-2.4 13.7z", regions: [{ id: "side-deltoid", d: "M103 196.5c-.4 .8 .2 1.1-.5 1.9-.6 .7-4.2 1.8-5.3 2.4-6.3 3.4-11.9 8.1-15.7 14.1-4.9 7.8-6.8 17.6-7.9 26.6-.6 4.6-.5 9.1-1.8 13.5-.1-.2-.4 0-.6-.2-1.8-1.4-2.7-9-3-11.3-1.8-15.1 4-29.8 13.6-41.3 4.2-4.9 9.6-9.2 16.4-9.2 1.1 0 2.7 0 3.6 .8 1 .9 .7 1.7 1.2 2.7z" }, { id: "rear-deltoid", d: "M137.5 221.4c-5.2 2.6-10.7 4.8-15.1 8.8-1.1 .9-1.8 2.4-2.9 3.3-1.2 1-2.8 1.3-4 2.7-.8 .9-1.2 2.1-2 2.9-.7 .8-1.9 1.3-2.7 2-1.7 1.7-3.2 3.7-4.8 5.4-2.2 2.3-4.7 4.2-7 6.3-.9 .8-1.6 2-2.5 2.6-.9 .6-2.2 .9-3.2 1.4-3.6 1.9-7.2 4.4-10.5 6.7-3.5 2.4-6.2 5.7-9.3 8.4-1.3-4.1-.9-7.9-1.3-12.1-.1-1.2-.6-2.7-.5-4 .1-1.8 1-3.7 1.2-5.6 2-20.4 3.8-37.3 23.1-48.7 1.2-.7 5.5-3.4 6.8-3.3 .9 .1 1.9 1 2.7 1.3 1.4 .5 2.9 .6 4.3 .8 2.7 .2 5.4 0 8 .5 2.1 .4 4.1 1.3 6 2 9.1 3.5 13.6 8.6 13.7 18.6z" }, { id: "upper-trapezius", d: "M187.2 112.5c.4 1.5 .8 3 1.6 4.3 1.1 1.6 2.7 2.6 3.7 4.2 1.2 2.1 1.4 4.3 2.2 6.5 .4 1.2 1.2 2.2 1.6 3.3 2.3 7 .2 18.6-.2 26-.1 1.8 .3 3.6 0 5.4-.7 4.3-2 8.9-4.3 12.6-14.7 3.1-29.2 10.5-44.6 10 7.4-4.7 16.2-9.4 21.9-16.3 3.1-3.6 5.3-8.3 6.4-12.9 .3-1.3 .3-2.8 .6-4.1 .9-3 2.5-5.8 3.2-9 .6-2.3 .4-4.4 .7-6.7 .2-1.3 .7-2.6 .8-4 .5-6-.6-12.1-1.5-18 2.8-1.4 4.8-1.7 7.9-1.3z" }, { id: "middle-trapezius", d: "M191.5 175.5c-.7 2.2-1.5 5.8-3.3 7.4-1 .9-2.4 1-3.4 1.7-.7 .6-.7 1.1-1.2 1.6 .1 1.5-.1 3.1 .3 4.6 .4 1.4 1.2 2.6 1.5 4 .6 2.6-.4 4.9-.4 7.4 .1 1.7 .7 3.6 .9 5.3-5.5-.5-11.1-2.4-16.7-3.2-3.4-.4-6.7-.4-10-.7-5.9-.7-11.8-1.7-17.7-2-1.8 0-3.6 .5-5.3 .4-1.3-.1-3.3-.8-4.4-1.5-1.3-.9-5.2-5.6-5.6-7-.2-.8 .1-1.3 .1-2 3.6-4.1 10.7-4.4 15.9-5.5 8.3-1.6 16.9-1.9 25.2-4.2 3.4-.9 21.7-7.2 23.7-6.6 .2 0 .3 .3 .4 .3z" }, { id: "lower-trapezius", d: "M192.8 336c-.9-.8-2.6-1.9-3.3-2.8-.8-1.2-1.1-3.3-1.9-4.7-2.3-4.3-5-8.4-7.4-12.6-2.8-4.9-5.1-10.1-7.6-15.1-4.4-8.7-8.7-17.4-13.4-26-.8-1.4-2.3-2.7-3-4.1-.5-.9-.3-2.1-.7-3-.4-.9-1.3-1.5-1.7-2.4-.4-.9-.4-2.1-.8-3.1-1-2.8-2.5-5.3-3.6-8-2.9-7.2-5.6-14.8-7.6-22.2-.4-1.7-1.1-3.8-1-5.5 .1-1.7 1.1-3.1 1.5-4.7 .3-1.4 .3-7.1 .1-8.6-.6-4.1-4-7.4-5.6-11 7.3-1.4 15 .6 22.4 1.4 4.9 .5 9.7 .6 14.6 1.5 3 .5 10.1 1.6 12.4 3 2.4 1.6 3.6 4.4 5 6.7 1.5 2.6 3.5 4.9 4.5 7.7 1.7 4.8 .8 10.3 1.5 15.2 .4 3.2 0 6.3 .1 9.5 .1 2 .6 3.9 .5 6-.1 2.7-1.1 5.3-1.1 8 .1 1.5 .6 3.1 .7 4.6 0 2.3-.4 4.5-.1 6.7 .2 2 1.1 4 1.1 6 0 2-.9 3.7-1 5.7-.1 1.8 .4 3.5 .5 5.3 0 3.8-1 7.6-1.2 11.3-.1 1.4 .2 2.7 .1 4-.1 1.6-.7 3.1-.8 4.7 0 1.3 .3 2.7 .1 4-.2 2.1-1.3 3.9-1.5 6-.3 2 .2 4 .1 6-.1 3.2-.8 7.5-1.9 10.5z" }, { id: "latissimus-dorsi", d: "M112.6 257.8c1.5 1.2 3.1 2.7 4.7 3.7 4.3 2.6 10 3.9 14.9 4.7 1.3 .2 2.7 0 4 .3 .6 .2 1.3 .7 2 1 1.5 .6 3.3 .8 5 1.2 3 .6 6.2 1.4 9.3 1.7 1.2 .2 2.8-.1 3.8 .4 2.2 1.2 12.6 22.6 14.4 26.4 4.3 8.6 8.7 17 13.5 25.3 1.3 2.3 5.3 7.9 5.2 10.3 0 1.1-1.3 2.6-1.6 3.7-1.6 4.1-2.6 8.5-3.9 12.7-4.1 13.7-8.2 27.5-12.3 41.3-2.8 9.3-5.6 18.6-8.4 27.9-.7 2.3-1.5 4.5-1.9 6.8-.1 .6 .1 2.2-.2 2.6-.6 1-1.8 1.1-2.6 1.6-.7-.2-1.3 0-2-.3-1.6-.7-5.8-6.1-6.3-7.7-.3-.8-.1-1.7-.2-2.6-.2-2-.6-4-.9-6-1.3-8.6-2.5-16.1-5.9-24.3-2-5-4.5-10.1-7.3-14.7-.6-.9-1.8-1.8-2.2-2.6-.4-.8-.5-1.9-.7-2.7-.6-1.5-1.3-3-2.1-4.3-.6-1.2-1.7-2.3-2.2-3.4-.7-1.4-.8-3.1-1.3-4.6-1.2-3.2-3.2-5.9-4.4-9-1-2.6-1.3-5.6-2.2-8.2-3.5-11.3-6.9-22.6-9.6-34.2-.6-2.6-1.9-5.1-2.5-7.6-1.2-6 1.3-12.7 1.8-18.7 .5-6.7-.5-14.5 2.1-20.7z" }, { id: "infraspinatus", d: "M137.5 221.6c1.1 1.3 2.6 2.8 3.2 4.6 .7 1.8 .6 4 1.2 6 1.8 6.6 4.2 13.2 6.6 19.6 1.7 4.5 4.6 8.9 5 13.5-3.2-.7-8.7-3.2-11.3-5.1-.8-.6-1.3-1.4-1.9-2-1.4-1.4-3-2.6-4.3-4-3.3-3.7-6.1-8.1-9.2-12-2.3-3-5.1-5.9-7-9 4.3-5.8 11.2-8.9 17.7-11.6z" }, { id: "teres-minor", d: "M119.2 233.6c.1 .2 .4 0 .6 .1 2 .9 13.1 16.7 15.4 19.5 1.5 1.8 5.5 4.4 6.3 6.3 .1 .2-.1 .4 0 .6-.4-.2-.9 0-1.3-.2-2.5-.8-4.1-3.5-6.1-5.1-1-.8-2.4-1.4-3.4-2.3-1.5-1.4-2.5-3.3-4.1-4.7-1-.8-2.3-1-3.3-1.6-1.1-.7-1.7-2-2.8-2.7-1-.6-2.4-.6-3.3-1.2-.8-.5-1.6-1.8-2.4-2.4-.3-.3-.7-.4-.9-.7 0-.2 .2-.5 .1-.7 1.4-2.3 2.8-3.6 5.2-4.9z" }, { id: "teres-major", d: "M115.1 248.8c2.1 1.2 4.6 2.3 6.4 4 1.5 1.6 2.4 3.3 4.3 4.7 1.5 1.2 3.2 2.4 5 3.3 .8 .4 2 .6 2.7 1.2 .8 .6 2.2 2.8 2.2 3.8 0 .2-.2 .4-.2 .6-5.3-.1-20.7-3.6-22.7-9.2-1-2.7 .9-6.3 2.3-8.4z" }, { id: "erector-spinae", d: "M189.5 333.2c1.1 .8 2.7 1.7 3.3 2.9 .7 1.2 .6 3.3 1 4.6 1.6 5.1 4.5 10.2 5.3 15.5 .6 4.4-.2 8.9-.3 13.3 0 2 .5 4 .6 6 .1 2.6 .2 5.4 .2 8-.1 1.6-.5 3.1-.5 4.7 0 1.8 .4 3.5 .5 5.3 .2 2.9 .1 5.8 .1 8.7-.1 3.3-1.3 6.7-1.1 10 .1 2.7 1.5 5.1 1.5 8 0 1.8-.7 3.5-.8 5.3-.1 2.9 .9 5.8 .7 8.7-.2 1.8-.9 3.5-1.2 5.3-.7 4.9-.3 10.4 0 15.3 .4 5.8 1.4 12.4-.3 18-1.3 4.5-3.8 8.7-5.7 12.9-.7 1.7-1 4.8-2.6 5.8-.4 .2-1 .2-1.4 .4-3.1-4-7.2-8.7-8.5-13.7-.9-3.3-.7-7-1.2-10.4-.3-1.9-1.4-5.5-1.3-7.3 .3-2.8 2.5-2.7 1.6-7.3-1.7-8.3-11.6-20.4-18.3-25.4 .5-6.6 3.2-13.3 5.2-19.6 3.6-12.3 7.3-24.5 11-36.7 2.3-7.8 4.6-15.6 7-23.3 1.5-5.1 2.5-10.5 5.2-15z" }, { id: "triceps-long-head", d: "M114.2 239.3c.8 .8 2.6 1.8 2.9 2.9 .2 .8-1.7 5.7-2.1 6.6-.3 .6-.9 1.1-1.1 1.7-1 2.3-.6 4.4-1.1 6.7-.2 .9-.9 1.7-1.2 2.6-.5 1.8-.4 3.9-.5 5.7-.2 4.7-.3 9.4-.7 14-.4 4-1.5 8-1.8 12-.1 2 .4 4.1 .1 6-.2 1.5-.9 3-1.2 4.5-.7 4-1 7.9-1.8 11.8-.9 4.4-2.3 8.6-3.5 13-1 3.4-1.4 7.3-2.7 10.6-.6 1.3-1.6 2.7-2.3 3.9-1.8 3.3-3.1 6.7-5.4 9.7-.2 0-.4 .3-.6 .3-1.1 .1-2.6-1.3-3.7-1.6-3.5-.7-2.5 .7-6.4-1.5-.1-.5-.7-.9-.8-1.4-.2-.6 .3-1.9 .4-2.6 .2-2 0-4 .4-6 .3-2.1 1.1-4 1.5-6 1.1-4.7 1.7-9.6 2.4-14.4 .7-4.3 1.7-10.3 1.7-14.6-.1-2.3-.9-4.4-.7-6.7 .2-2.6 1-5.2 1.6-7.7 2.1-9.3 5.6-18.1 8.2-27.2 .4-1.1 .7-2.3 .8-3.4 0-.8-.4-2.1-.2-2.7 .7-1.9 6.3-5.7 7.9-7.3 1.7-1.6 7.2-8.8 9.2-9 .2-.1 .4 .2 .7 .1z" }, { id: "triceps-lateral-head", d: "M96.2 255.6c.1 .7 .4 1.2 .4 1.9 .2 3.8-4.5 15.6-5.8 19.7-1.4 4.1-2.4 8.4-3.4 12.6-.6 2.6-1.5 5.4-1.5 8 .1 2.3 .8 4.4 .7 6.7-.4 6.5-1.6 12.9-2.7 19.3-.5 2.8-.6 5.6-1.3 8.4-.3 1.8-1.1 3.5-1.4 5.3-.7 3.6-.2 6.1-1.4 9.8-3 .6-4.4 .6-7.3-.1-1.8-3.2-1.8-6-2.7-9.5-.5-2.3-1.8-4.6-2.2-6.9-.2-1.5 .2-3.1 .1-4.6-.2-3.4-1.2-6.7-1.3-10-.1-7.2 2.4-14.3 3.1-21.4 .7-6.4 1.9-12.6 3.3-18.9 .3-1.1 .3-2.7 .8-3.7 .4-.7 1.4-1.4 1.9-2 5.3-5.8 13.4-11.5 20.7-14.6z" }, { id: "triceps-medial-head", d: "M99.5 337.8c.2 4.1-1.6 17.6-4.7 20.2-.7 .6-1.3 .4-2 .8-.7-.8-1.2-.7-1.7-2-.4-1.1-.1-4.2 .3-5.3 .4-1 1.6-1.9 2.1-2.8 2.1-3.6 3.5-7.6 6-10.9z" }, { id: "wrist-flexors", d: "M94.5 373.4c.5 .6 1.1 .6 1.6 1.4 1 1.7 .8 12.1 .9 14.7 .9 17.6-6.8 38-12 54.7-1.1 3.4-6 17.4-8.2 19.4-.8 .8-1.4 .7-2.3 1.1-1.4-.5-3.2-.7-4-2.2-1-2 1.2-16.7 1.5-20 .7-7 .3-14 .8-21 .6-8.8 2.3-17.7 4.3-26.3 .6-2.4 .6-5.1 1.5-7.4 .4-1.1 5.5-10.5 5.9-10.8 .4-.3 1-.3 1.3-.6 .3 .4 .8 .5 1 .9 1.2 1.7 .4 4.3 1.9 5.9 .3 .3 .8 .2 1.1 .5 .6-.6 1-.4 1.6-1.2 1.7-2.4-.3-6.6 1.8-8.6 .3-.4 1-.2 1.3-.5z" }, { id: "wrist-extensors", d: "M61.8 352.4c.3 .9 .8 1.4 .8 2.4 .1 1.8-1 3.7-1.4 5.4-1.3 4.6-2.4 9.8-1.7 14.5 .2-.1 .5 .1 .7 0 1.3-.5 1.7-2.1 3.3-2.4 1.1-.3 2.3 .7 3.3 .2 1.5-.7 1.6-2.9 2.7-4 .5-.6 1.1-.7 1.7-1.2 .3 .2 .8 .1 1.1 .2 1.6 .6 2.7 3.1 3.5 4.5 2.8 5 2.5 6.5 2.5 11.8 0 1.4 .4 2.7 .3 4-.2 3.3-1.4 6.7-2.1 9.9-1.8 7.9-3.3 16.3-3.8 24.5-.3 5.8-.1 11.8-.4 17.6-.3 5.4-1 10.7-1.6 16-.2 2-.1 4.1-.5 6-.4 2.1-1.2 4-1.6 6-.6 3-1.2 6-1.6 9-.3 2-.3 4.1-.9 6-.6 1.8-1.8 3.3-2.5 5-.7 2-.8 4.2-1.9 6-1.8 2.7-5.6 3.8-8.5 2.5-1.3-.5-1.8-1.9-2.9-2.5-1.4-.7-4.9-1-6.5-.4-1 .4-1.5 1.2-2.3 1.8 0-.3-.3-.5-.3-.7-.3-2.1 2.1-10.3 3.9-11.3 1-.7 2.3-.3 3.4-.9 .8-.4 .9-1 1.6-1.5 .3-.9 .6-1.6 .8-2.6 .4-2.3-.4-14.7-1.2-16.7-.6-1.7-2.2-2.7-2.8-4.3-.6-1.5 0-3.2-.6-4.7-.5-1.6-2.1-2.5-2.7-4-1.1-3.1 0-17.2 .1-21.3 .1-8.7 .9-17.4 1.7-26 1-10.2 2-20.3 5.2-30 .9-2.9 1.8-6 3.1-8.7 .9-1.9 5.5-9.9 7.6-10.3 .2-.1 .4 .3 .5 .2z" }, { id: "obliques", d: "M133.5 371.2c2.8 2.5 4.2 5.9 5.9 9.3 3 5.9 5.8 11.9 7.4 18.3 1 3.9 1.4 8 2 12 .5 3.4 1.2 6.7 1.2 10-.2 .1-.3 .3-.5 .4-1.1 .4-2.8-.2-4-.2-4.2-.1-8.1 1.2-11.7 3.5-1.8 1.2-2.9 3.2-4.6 4.4-.4 .2-1 .2-1.4 .5-.1-.5-.6-.8-.7-1.2-.7-2.2 4.9-14.5 5.5-18.4 1.4-8.2-1.4-16.4-3-24.3-.5-2.3-1.6-5.3-1-7.7 .6-2.3 3.4-4.8 4.9-6.6z" }, { id: "serratus-anterior", d: "M123.1 246.2c6.5 2.5 9.6 8.9 10.1 15.5-2.8-1.1-10.6-5.1-11.4-8.4 0-.3 1.2-6.3 1.3-7.1z" }, { id: "sternocleidomastoid", d: "M168.8 113.9c.5 .2 1.5-.2 2 .3 .4 .4 .6 2 .9 2.6 .9 2.3 2.3 4.4 3.3 6.7 1.3 2.8 2.2 5.8 3.3 8.7 .5 1.2 1.4 2.6 1.7 4 .9 4.2-1.9 11.3-3.8 15-3.2-8-3.8-17.1-6-25.4-.4-1.5-3.1-10.8-2.1-11.6 .2-.2 .6-.1 .7-.3z" }, { id: "deep-neck", d: "M179.2 113.7c1.3 6.9 3 15.2 .6 21.8-1.7-3.7-2.9-7.6-4.5-11.3-1.4-3.3-3.2-6.3-4.4-9.7 .3-.1 .4-.4 .6-.6 2-1.3 5.5-.5 7.7-.2z" }, { id: "gluteus-maximus", d: "M161.8 440.3c.4 .7 1 1.1 1.3 1.9 1.3 3.5-.8 5.4 2.4 9.2 2.6 3 6.5 5.3 9.9 7.4 .6 .5 1.9 .7 2.4 1.4 1.4 1.9 1.6 14.1 2.3 17.3 1 4.4 4.1 8 6.7 11.7 .6 .9 1.7 1.9 2 2.9 1.4 4.2-.3 8.9 .6 13.1 .4 .1 .7 .5 1.1 .6 1.4 .4 2.6-.6 4 .3 2.8 1.9 2.9 8.5 3.2 11.4 .3 2.5 1.1 4.8 .7 7.3-.3 2.2-4.3 11.8-5.4 13.4-.9 1.1-2.2 1.9-3.2 2.9-.7 .9-1.1 2.1-2 2.8-1 .9-2.6 1.3-3.7 2.3-.8 .6-1.5 1.9-2.3 2.4-1 .7-2.5 .9-3.6 1.4-4.3 2-8.6 4.2-12.7 6.4-1.1 .5-2.1 1.7-3.2 2.1-.8 .3-1.9 .2-2.8 .5-2.6 .7-5.3 2.3-7.6 3.8-4.2 2.9-8.2 6.7-10.4 11.4-1.2 2.5-1.9 5.2-3.1 7.6-.2-.3-.9-.3-1.1-.6-.3-.4-.3-1.5-.4-2-.4-3.5-.6-6.7-1.7-10-.9-2.9-2.2-5.7-3-8.6-3-10.4-4.7-21.1-5.6-31.8-.4-4.5-.7-9.5-1.7-14-1.7-7-6.5-16.5-6-23.6 .1-1.4 .4-3.5 1.1-4.7 .6-1.1 1.8-1.9 2.5-2.8 1.6-2.3 2.9-4.8 4.3-7.2 2.3-3.6 4.9-6.9 7.4-10.3 2.2-3.1 4.2-6.5 6.8-9.4 4-4.2 8.5-7.8 13.2-11.3 .7-.5 6.7-5.3 6.9-5.3 .3-.1 .5 .2 .7 .1z" }, { id: "gluteus-medius", d: "M161.2 440c-7.1 6.2-15.2 10.9-21.3 18.2-2.1 2.5-3.8 5.3-5.7 8-2.2 3.1-4.6 6.1-6.7 9.3-2.3 3.5-4.1 7.3-7 10.3-.1-.2-.4-.1-.6-.3-.9-1.1-1.2-9.5-1.1-11.2 .6-8.6 3.6-23.4 7.2-31.1 1.5-3.1 3.6-6.2 5.9-8.7 1-1.1 2.2-2.8 3.6-3.5 1.2-.6 3.3-.5 4.7-.7 2.2-.3 4.7-.8 7-.6 6.1 .7 11.7 4.8 14 10.3z" }, { id: "vastus-lateralis", d: "M137.8 581.6c.1 .2 .5 .1 .6 .2 .7 .6 .8 1.9 .9 2.7 .6 3.9-1.6 8.2-2.3 12-.7 3.5-.7 7.1-.9 10.7-.5 8-.6 16-1.2 24-.5 6.9-1.5 13.7-1.4 20.6 .2 10.2 2.8 25.2-1.3 34.3-1.5-4-3-8.3-3.6-12.6-.4-2.9-.4-5.8-.7-8.7-.5-5.1-1.1-10.2-1.2-15.3-.2-10.7 1.5-20.9 3.7-31.3 1.1-5.4 2.1-10.8 3.6-16 .6-2 1.2-4 1.4-6 .3-2.6-.4-13 1.7-14.4 .2-.1 .6 0 .7-.2z" }, { id: "main-adductors", d: "M187.8 543.9c4.2 9 6.9 36.6 5.2 46.6-.3 1.6-.9 3-1.5 4.5-2.6-5.7-2.6-12.6-3.8-18.8-.3-1.6-.6-3.2-1.2-4.7-.2-.6-.8-1.4-1-2-.3-1.2-.1-2.7-.3-4-.8-5.6-2.2-11.4-3.4-16.9 1.9-2.1 3.5-3.4 6-4.7z" }, { id: "gracilis", d: "M192.7 538.5c0 .3 .3 .4 .4 .7 .8 2.3-.7 8-.8 10.6-.2 3.4-.1 6.7-.4 10-1.2-4.1-1.6-8.5-2.7-12.6-.2-.9-1.2-2.6-1.1-3.4 .1-1.9 3.2-4.1 4.6-5.3zM193.1 591.2c.5 4.1 1.1 8.4 1.2 12.6 .2 9.1-1 18.3-1.3 27.4 0 2.6 .4 5.3 .4 8 0 5.4-.1 11.2-.5 16.6-.3 4.5-1.1 8.9-1.6 13.4-.5 4.2-.7 8.4-1.1 12.6-.3 2.7-1 5.3-1.1 8 0 2.3 .3 4.5 .3 6.7-.1 6.2-.8 12.5-1 18.7-.2 3.5-.1 7.2-.6 10.6-.6 4.5-2 8.9-2.8 13.4-1 5.1-.5 10.8-2.8 15.5-.3-.3-.8-.5-1-.9-1.6-2.7 1.1-10 1.8-13 .9-4.1 1.5-9.8 1.4-14-.1-1-.7-2.4-.7-3.3 .1-.6 .7-1.4 .9-2 .5-1.7 .5-3.5 .6-5.2 .1-5.2-.3-10.3-.3-15.5-.1-3.3 .4-6.6 .4-10 .1-2.2-.3-4.4-.2-6.6 0-4.6 .6-9.4 1-14 .9-9.1 2.5-18.3 4-27.4 .7-4.4 1.7-8.8 2-13.3 .4-7 .2-14.3-.2-21.3-.3-4-1.3-8.7-.5-12.7 .3-1.5 1.1-3 1.7-4.3z" }, { id: "biceps-femoris", d: "M162.4 558.8c.6 1.2 1.7 2.8 1.9 4 .2 1.8-.8 4.2-.9 6-.5 7.5-.4 15.2-.4 22.7 0 9.3 .1 18.7-.4 28-.3 5.8-1 11.5-1.2 17.3-.2 6.4 .7 13-.2 19.4-1.1 7.8-3.3 15.5-4.4 23.3-1.2 9.2-2.6 26.2-9.3 33-1.4 1.5-2.8 1.9-4.7 2.5-.4-.2-.9-.2-1.3-.4-1.4-.7-2.3-2.2-3.7-3.1-1.6-.9-3.6-1.5-5.3-2.3-.7-4.6-.1-9.1-.2-13.7 0-2.8-.5-5.9 0-8.7 .2-1.3 .9-2.5 1.2-3.9 .6-2.8 .7-5.9 .8-8.7 .3-9.9-1.1-19.8-.6-29.7 .4-6.4 1.2-12.6 1.5-19 .5-8.7 .5-17.4 1.4-26 .4-4.5 2.4-8.8 2.7-13.3 .1-1.4-.6-2.8-.5-4 0-1.1 .6-2.4 1-3.4 .9-2.8 1.9-5.7 3.7-8.2 3.7-5.3 12.5-11.8 18.9-11.8z" }, { id: "semitendinosus", d: "M177.5 562.3c1.3 1.8 3 4.9 3.2 7.2 .2 1.4-.4 3.2-.3 4.7 .3 7.5 .8 15.1 .9 22.6 .2 9.4 .5 18.7-.1 28-.6 10.4-2 20.7-2.4 31-.4 10.2-.4 20.5-.7 30.7-.1 2.7 .2 5.3 .2 8 .2 5.6 .1 11.1 .4 16.7 .1 1.7 1.1 8.8 .6 10-.6 1.3-3 2.2-4.1 2.8-.1-.2-.5 0-.6-.2-.5-.4-4.8-19-5.4-21.3-2.8-10.3-4.4-20.7-5.9-31.3-.7-4.9-1.8-9.9-2.1-14.7-.2-3.5 .4-7.1 .4-10.7 .1-2.9-.3-5.7-.2-8.6 .2-9.4 1.4-18.7 1.6-28 .2-10.3 0-20.5 .3-30.7 .2-5.2-.2-10.2 1.1-15.3 4.4-1.3 8.6-1.9 13.1-.9z" }, { id: "semimembranosus", d: "M183.2 723.4c-1.1-.5-3-.8-3.6-1.9-.5-.8-.7-7.3-.8-8.7-.5-8.1-.7-16.4-.8-24.6 0-16 .7-32.1 1.8-48 .7-10.2 1.9-20.2 1.9-30.4 0-9.5-.4-19.1-.7-28.6-.1-2.3-1.5-9.6-.3-11.4 .1-.1 .4 0 .5-.2 1.1 0 3.6-.5 4.5 .2 1.4 1 2.1 7 2.4 8.7 .6 3.7 1 7.5 1.7 11.2 .4 2 1.3 4.1 1.5 6.1 .4 2.6 0 5.4 .2 8 .7 9.6 1.4 19.8 .2 29.4-1.7 14-4.7 27.8-5.8 42-.3 3.1-.8 6.2-.8 9.3 0 2 .3 4 .3 6-.1 3.6-.6 7.1-.5 10.7 0 4.5 1.2 16.2-.2 20-.3 .5-.3 1.6-.8 2-.2 .1-.6 0-.7 .2zM161.1 656.8c2.7 11.8 3.2 24.1 5.7 36 2.1 10.4 6.3 20.9 7.5 31.4-.8 .1-1.3 .5-2.1 .6-6.6 .5-10.9-10-12.9-15-1.5-4-2.2-8.1-3.2-12.3-.3-1.1-.9-2.3-1-3.3-.4-3.1 .7-6.4 1.1-9.4 1.3-9.3 2.6-18.8 4.9-28z" }, { id: "calf-medial-head", d: "M161.2 870c-5.5-2.8-4.4-5.3-7-10.1-.4-.6-1.4-1.5-1.7-2.1-.7-1.8-.9-15.9-.7-18.6 .2-6.2 1-12.4 1.4-18.5 .5-9.4 1-18.8 1.1-28.2 .2-10.5-.5-20.9-.3-31.3 .1-3.2 .5-6.3 .6-9.4 .1-3.1-.1-6.2 .2-9.2 .8-.1 1.2-.5 2-.6 .9 0 1.8 .5 2.7 .5 1.5-.1 2.8-.9 4.3-.7 3.7 .4 9.2 6.4 10.4 9.7 1.1 3.1 .2 6.7 .5 10 .1 2.1 .9 4 1.2 6 .1 1.5-.1 3.1-.1 4.7 .1 3.1 .5 6.2 .7 9.3 .6 6.7 2.6 13.3 3.4 20 1.7 13.5 .3 26.4-2.3 39.7-1.4 7.5-3.6 14.5-7 21.3-.6 1-.9 2.4-1.6 3.3-1.9 2.3-5.2 3.7-7.8 4.2z" }, { id: "calf-lateral-head", d: "M148.5 738.1c1.8 1.1 5.1 2.7 6 4.7 .9 2.1-.5 18.4-.5 22 0 13.8 .4 27.6 0 41.4-.4 10.6-1.6 21.2-2.2 31.8-.2 4.5 .1 9 .3 13.5 .1 1.7 .8 4.3 .4 6-.3 .9-1.4 2-2 2.7-3.4 4.5-5.4 4.8-10.7 3.5-1.5-3.1-2.6-6.5-4.2-9.5-1.5-2.7-3.9-5.1-5.1-7.9-.9-2.1-1.1-4.6-1.7-6.8-1.1-3.6-2.6-7.1-3.4-10.7-1-4.7-.9-9.8-.9-14.6-.1-15.9 3-30.8 5.6-46.4 1.7-9.4 .6-23.6 9.4-29.6 3.3-2.4 5.6-1.9 9-.1z" }, { id: "soleus", d: "M130.5 846.5c3.3 5.1 5.4 8.3 7.8 14 .5 1 1.2 2.1 1.5 3.2 .4 1.3 .4 2.7 .7 4.1 1.3 4.9 3.2 9.8 4.6 14.7 .6 2.1 4 14.6 2.7 15.9-.1 .1-.5 0-.6 .2-.4-.1-.7 .5-1 .4-1.8-.6-5.7-10.2-6.5-12.2-3.9-9.2-5.7-19.2-7.3-29-.6-3.8-1.5-7.5-1.9-11.3z" }, { id: "deep-calf", d: "M146.7 904.5c1.1 .8 2.4 1.4 3.1 2.7 1.1 1.7 4 15.4 2.8 16.6-.4 .4-1.1 0-1.4 .3-1-.1-2.6 .1-3.4-.7-.7-.9-1.4-17-1.1-18.9z" }, { id: "fibularis", d: "M125.5 829.2c1.8 5.4 3.8 11 4.9 16.6 1.9 11 3.5 21.9 6.4 32.7 1.5 5.2 3.5 10.2 6 15 .7 1.6 2.5 3.9 3 5.4 .9 2.7 .5 7.1 .6 9.9 .2 4.9 1.3 9.7 1.1 14.5-3 .5-5.1 .3-8-.7-.1-.2-.4-.2-.5-.4-.4-.8-.2-2.5-.3-3.4-.6-4.4-1.4-8.9-2.1-13.3-1.9-10.3-3.9-20.7-5.8-31-1.6-8.9-2.8-17.7-3.9-26.7-.7-6.2-1.9-12.3-1.4-18.6z" }, { id: "iliotibial-band", d: "M134.8 430.8c-.1 .2 .1 .4 0 .6-.5 1.3-2.7 2.8-3.6 3.9-1.8 2.1-3.4 4.5-4.7 6.9-3.9 7.7-7.3 23.9-7.7 32.6-.1 2.9 .2 5.9 .7 8.7 .1 .8 .6 1.9 .6 2.7-.1 2.5-1.4 4-1.1 7.3 .8 7.7 4.7 14.8 6.1 22.3 1.2 6.6 1.3 13.4 2 20 .5 4 1.2 8.1 2 12 .8 4 2.1 9.5 3.2 13.4 1.2 3.7 2.9 7.2 3.8 11 .5 2.2 .5 4.4 .8 6.6 .1 .8 .5 2 .4 2.7-.1 1-1.1 2.7-1.4 4-.7 4.2 0 8.5-.8 12.7-.7 3.3-1.9 6.6-2.7 10-2.9 12.9-5.5 25.7-5.7 39-.1 6.2 .7 12.4 1.3 18.6 .3 2.9 .2 5.8 .8 8.7 .7 4.1 2.8 8.1 3.5 12 .5 2.9 0 6.4 0 9.3 0 3.1-.3 6.3-.3 9.4 .1 1.1 .7 2.9 .5 4-.3 1.7-1.7 2.8-2.6 4-.3-.3-.9-.5-1.1-.7-1.2-1.3-4.3-12.1-5.1-14.7-1.6-4.7-3.4-9.4-4.7-14.3-2.2-8-3.6-16.2-5-24.3-3.9-22.9-6-46.5-4.1-69.7 .8-9.9 2.4-19.8 4-29.7 .9-6.2 2.1-12.3 2.4-18.6 .3-8-1.4-15.5-2.5-23.4-1-8-1.4-15.9-1.6-24-.6-17 3.2-33.8 10.1-49.3 1.7-3.9 5.5-13.8 10.5-14.2 .9-.1 1.3 .4 2 .5z" }, { id: "achilles-tendon", d: "M152.5 857.8c3.5 4.3 3 9.1 8.3 12.2 3.8-.5 4.8-1.7 7.8-3.8 .1 .2 .4 .4 .4 .6 .8 2.3-2.1 16.3-2.4 19.7-.9 7.4-1.6 14.9-2.2 22.3-.2 2.2-.6 14-1.1 15-.1 .2-.4 .3-.5 .5-3.8 .6-6.4 .6-9.9-.8-.2-4-.6-8.1-1.6-12-.4-1.6-1.3-3.1-1.6-4.7-.4-1.7 .2-3.5-.4-5.3-.3-1.2-1.1-2.2-1.4-3.3-.2-1.2 .1-2.8-.1-4-.5-3.6-1.5-7.2-2.4-10.7-1.8-6.4-4.7-12.8-5.5-19.3 8.3 .6 7.6-.7 12.6-6.4z" }, { id: "hands", d: "M34.1 506.8c2.8 .2 5.3 1.2 8.1 1.8 7.8 1.5 17.4 2.7 25.3 2.6 2.8 8 5.5 16.4 5.8 25 .1 3.5 .2 7.1-.3 10.6-.4 2.7-1.2 5.3-1.2 8 0 2.3 .6 4.5 1 6.7 .8 3.6 2.2 16.7 .2 19.7-.8 1.1-1.4 1.1-2.5 1.7-.6-.3-1.2-.2-1.8-.7-3-2.9-1.4-10.5-4.5-13.7-.1-.1-1-.5-1-.5-.3 .4-.8 .5-1 .8-1.2 1.8-.8 4.7-.9 6.7-.3 3.9-.8 13.7-5.8 14.4-1 .2-1.6-.2-2.5-.4-.5-.6-1.1-.9-1.5-1.7-1.6-3.6 1.2-8.5-1.3-11.9-.3-.4-.8-.4-1-.7-1.7 2.6-2.5 5.5-3.1 8.6-.8 4.1-.6 11-5.3 13-.7 .3-1.3 .1-2 .2-1.1-.8-1.8-.8-2.6-2.2-1.9-3.3 0-8.8 .3-12.3 .2-2 .9-11.3 .5-12.7-.1-.3-.4-.6-.5-1-.4 .3-.9 .1-1.3 .3-1.2 .8-1.7 3.2-2.2 4.4-1.6 3.6-7.1 16.8-10.2 18.3-1.2 .7-1.8 .4-3.1 .4-.5-.6-1.1-.7-1.5-1.4-2.1-3.2 .4-8.7 1.2-12 1.9-7.8 4.5-15.9 5.3-24 .1-1.6 .9-6.7 0-8-.3-.4-.9-.4-1.2-.8-.7 .6-1.4 .9-2 1.7-2.5 3.4-3 13.7-9 13.8-.8 0-1.3-.5-2-.6-.4-.6-1-.9-1.3-1.7-1-2.2 .9-8 1.1-10.7 .4-6.2 2.1-8.3 4.8-13.7 2.4-4.6 4.7-9.3 7.7-13.6 2-2.9 4.6-5.4 6.7-8.2 1.6-2 2.9-4.2 4.6-6.2z" }, { id: "feet", d: "M170.5 924.6c1 2.6 1.4 5.2 2.1 7.9 1 3.8 2.6 7.4 3.3 11.3 .9 5.2 .2 10.5 .1 15.7 0 3.4 .3 6.6 0 10-.4 4.2 .1 11-1.8 14.6-2.3 4.1-8.7 5.6-13 6.3-5.3 .9-10.7 .5-16 .6-8.2 .1-15.3 .6-23.4-1.5-1-.2-2.3-.4-3.3-.9-.7-.4-1-.9-1.7-1.4-.3-1.2-.7-1.9-.6-3.2 .6-7.5 15-13 18.3-21.5 1.6-4-1.3-7.8-1.4-12-.1-4.5 1.7-8.9 2.2-13.3 .5-4.7-.4-9.4 .3-14 1.1-.3 2.4-.9 3.6-.7 1.5 .2 3 1.1 4.6 1.2 1.4 .1 2.7-.4 4-.3 .6 0 1.4 .6 2 .7 1.2 .2 2.2-.4 3.3-.3 1.7 .2 3.1 .9 5.4 .9 1.5 0 3.2-.6 4.6-.5 .9 0 1.8 .5 2.7 .6 1.6 .2 3.2 0 4.7-.2z" }, { id: "head", d: "M200.2 28.5c.4 6.8 .1 13.8 .1 20.7 0 11.7 0 23.5 0 35.3 0 5.8 0 11.6 0 17.3 0 2.1 .5 4.7-.1 6.7-.3 .8-.7 1.2-1 1.9-3.8 1.3-5.2 .5-8.7 1.1-1.1 .2-2.2 .9-3.3 1-1.1 .1-2.3-.4-3.4-.3-1.6 .2-3.1 1.3-4.6 1.5-1.2 .2-2.8-.4-4-.4-1.7 .1-3.1 .7-4.7 .8-.8 0-4-1-4.3-.8-1.4 .8-1.2 3.2-1.4 4.5-2.6-.7-6.2-.8-8.5-2.6-4.1-3.3-4.9-10-6.4-14.7-.7-2.4-2-4.7-2.1-7.3-.1-2.3 .7-3.9 1.7-5.9 .6-.3 .9-.8 1.7-1.1 1-.4 2.3 0 3.3-.5 .4-.1 .6-.6 1-.8 .1-3.2-.8-6.1-1.2-9.4-.4-3.8 0-7.6 .8-11.3 3.5-17 14.4-28.5 30.7-34 4.8-1.7 9.4-3 14.4-1.7z" }] };

  // atlas:public
  var public_default = { muscles: [{ map: front_default }, { map: back_default }], mountPreview };

  // scripts/muscle-map/kit/workout-widget.js
  var tag = "workout-muscles";
  var el = (name, value) => {
    const node = document.createElement(name);
    if (value !== void 0) node.textContent = value;
    return node;
  };
  var button = (text, fn) => {
    const b = el("button", text);
    b.type = "button";
    b.onclick = fn;
    return b;
  };
  var css = `
:host{display:block;color-scheme:light;max-width:640px;margin:auto}
section{box-sizing:border-box;font:15px/1.45 system-ui,sans-serif;color:#18181b;background:white;border:1px solid #dedee1;border-radius:20px;padding:clamp(12px,3vw,24px)}
header,nav,summary,.views,.head,.row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
header,.head,.row{justify-content:space-between}
button{color:inherit;background:white;font:inherit;border:1px solid #dedee1;border-radius:10px;padding:9px 14px;cursor:pointer}
button[aria-pressed=true],button:hover{background:#f2f2f3;border-color:#aaa}
button:focus-visible,summary:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.views{flex-wrap:nowrap;margin:18px auto;justify-content:center;max-width:440px}
svg{display:block;min-width:0;width:47%;max-height:430px}svg g path{cursor:pointer}svg image{pointer-events:none}
aside,p{margin:10px 0}aside{background:#f6f6f7;border-radius:12px;padding:12px}
.row{width:100%;margin-top:5px;text-align:left}small,footer{display:block;color:#57575e;font-size:12px;margin-top:12px}
small[hidden]{display:none}summary{cursor:pointer;min-height:44px;text-decoration:underline}details[open] summary{font-weight:600}
`;
  var WorkoutMuscles = class extends HTMLElement {
    static get observedAttributes() {
      return ["sets", "layer", "compare"];
    }
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._sets = [];
    }
    connectedCallback() {
      if (Object.hasOwn(this, "sets")) {
        const current = this.sets;
        delete this.sets;
        this.sets = current;
      } else this.draw();
    }
    disconnectedCallback() {
      this.closePreview?.();
    }
    attributeChangedCallback(name, before, value) {
      if (before === value) return;
      if (name === "sets") {
        try {
          this.sets = JSON.parse(value || "[]");
        } catch {
          this.sets = null;
        }
      } else this.draw();
    }
    set sets(value) {
      const ok = Array.isArray(value) && value.every((pair) => Array.isArray(pair) && pair.length === 2 && typeof pair[0] === "string" && Number.isSafeInteger(pair[1]) && pair[1] > 0);
      this._sets = ok ? value.map((row) => [...row]) : null;
      this.draw();
    }
    get sets() {
      return this._sets?.map((row) => [...row]) ?? null;
    }
    get breakdown() {
      return summarizeWorkout(this._sets || [], lookup);
    }
    draw() {
      this.closePreview?.();
      this.closePreview = null;
      if (!this.isConnected) return;
      const box = el("section");
      this.shadowRoot.replaceChildren(el("style", css), box);
      if (!this._sets) return box.append(el("p", "Use exercise names or IDs paired with positive whole set counts."));
      const data = this.breakdown;
      if (data.skipped.length) return box.append(el("p", "Unrecognized exercise. Check " + data.skipped.join(", ")));
      if (!data.muscles.length) return box.append(el("p", "Add exercises to see their muscles."));
      const header = el("header"), nav = el("nav");
      nav.setAttribute("aria-label", "Muscle layer");
      header.append(el("strong", data.totalSets + (data.totalSets === 1 ? " set" : " sets")), nav);
      const layer = public_default.deep && this.getAttribute("layer") === "deep" ? "deep" : "muscles";
      const views = el("div"), detail = el("aside"), list = el("details");
      views.className = "views";
      detail.setAttribute("aria-live", "polite");
      list.append(el("summary", "All muscles worked (" + data.muscles.length + ")"));
      const show = (id, report) => {
        if (report) this.selected = id;
        const row = data.muscles.find((r) => r.id === id);
        detail.replaceChildren(el("strong", regionName(id)));
        if (!row) detail.append(el("div", "No sets counted here."));
        else {
          for (const c of row.contributions) detail.append(el("div", c.name + " · " + c.sets + " × " + c.level + " = " + c.points));
          detail.append(el("strong", "Map score " + row.points));
        }
        if (report) this.dispatchEvent(new CustomEvent("muscle-select", { bubbles: true, composed: true, detail: { id, row } }));
      };
      if (public_default.deep) for (const [key, label] of [["muscles", "Surface"], ["deep", "Deep"]]) {
        const b = button(label, () => {
          this.setAttribute("layer", key);
          this.shadowRoot.querySelector('button[aria-pressed="true"]')?.focus({ preventScroll: true });
        });
        b.setAttribute("aria-pressed", String(layer === key));
        nav.append(b);
      }
      const visible = /* @__PURE__ */ new Set();
      for (const asset of public_default[layer]) {
        for (const r of asset.map.regions) visible.add(r.id);
        views.insertAdjacentHTML("beforeend", muscleMapSvg(asset.map, { highlight: data.highlight, relief: asset.relief }));
      }
      views.addEventListener("click", (e) => {
        const shape = e.target.closest("path[id]");
        if (shape) show(shape.id.replace(/-(left|right)$/, ""), true);
      });
      for (const r of data.muscles) {
        const b = button(muscleLabel(regionName(r.id)), () => show(r.id, true));
        b.className = "row";
        b.append(el("strong", String(r.points)));
        list.append(b);
      }
      const chosen = data.muscles.find((m) => m.id === this.selected);
      if (!chosen) this.selected = null;
      const selected = chosen ?? data.muscles.find((m) => visible.has(m.id));
      if (selected) show(selected.id, false);
      else detail.append(el("div", "No highlighted muscle in this layer. Check the muscle list below."));
      box.append(
        header,
        views,
        el("p", "Tap a muscle for its sets. Darkest red marks the top score across both layers."),
        detail,
        list,
        el("small", "Map score per set · Main 1 · Assisting 0.6 · Light 0.3. Relative colors only. Weight and reps are excluded."),
        el("footer", CREDIT)
      );
      if (public_default.mountPreview && this.hasAttribute("compare")) {
        this.closePreview = public_default.mountPreview({ host: this, nav, views, data, show, el, button });
      }
    }
  };
  __publicField(WorkoutMuscles, "exercises", allExercises.map((e) => ({ id: e.id, name: e.name, category: e.category })));
  if (!customElements.get(tag)) customElements.define(tag, WorkoutMuscles);
})();
