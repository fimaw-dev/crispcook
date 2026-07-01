"use client";

/**
 * Nutrition & Health tool components.
 * Formulas are industry-standard (Mifflin-St Jeor for BMR, U.S. Navy method for
 * body fat, etc.). Every tool shows estimates only — see the on-page disclaimer.
 */
import { useMemo, useState } from "react";
import {
  NumberField,
  SelectField,
  Segmented,
  ResultPanel,
  Stat,
  StatRow,
  Field,
  fmt,
} from "@/components/ui/Controls";

type Units = "metric" | "imperial";
type Sex = "male" | "female";

const lbToKg = (lb: number) => lb * 0.453592;
const inToCm = (inch: number) => inch * 2.54;

/** Shared sex + units selector used by several body-metric tools. */
function BodyBasics({
  units,
  setUnits,
  sex,
  setSex,
}: {
  units: Units;
  setUnits: (u: Units) => void;
  sex: Sex;
  setSex: (s: Sex) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Segmented label="Units" value={units} onChange={setUnits} options={[{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }]} />
      <Segmented label="Sex" value={sex} onChange={setSex} options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }]} />
    </div>
  );
}

/* ─────────────────────────── Calorie / TDEE ─────────────────────────────── */

const activityLevels: { value: string; label: string; mult: number }[] = [
  { value: "sed", label: "Sedentary (little exercise)", mult: 1.2 },
  { value: "light", label: "Lightly active (1–3 days/wk)", mult: 1.375 },
  { value: "mod", label: "Moderately active (3–5 days/wk)", mult: 1.55 },
  { value: "very", label: "Very active (6–7 days/wk)", mult: 1.725 },
  { value: "extra", label: "Extra active (physical job)", mult: 1.9 },
];

export function CalorieCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState<number | "">(30);
  const [weight, setWeight] = useState<number | "">(70);
  const [heightCm, setHeightCm] = useState<number | "">(175);
  const [ft, setFt] = useState<number | "">(5);
  const [inch, setInch] = useState<number | "">(9);
  const [act, setAct] = useState("mod");

  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);
  const cm = units === "metric" ? Number(heightCm) || 0 : inToCm((Number(ft) || 0) * 12 + (Number(inch) || 0));
  const a = Number(age) || 0;
  const bmr = 10 * kg + 6.25 * cm - 5 * a + (sex === "male" ? 5 : -161);
  const mult = activityLevels.find((l) => l.value === act)!.mult;
  const tdee = bmr * mult;

  return (
    <div className="space-y-5">
      <BodyBasics units={units} setUnits={setUnits} sex={sex} setSex={setSex} />
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Age" value={age} min={10} max={100} onChange={setAge} suffix="yrs" />
        <NumberField label="Weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
        {units === "metric" ? (
          <NumberField label="Height" value={heightCm} min={0} onChange={setHeightCm} suffix="cm" />
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <NumberField label="Height" value={ft} min={0} onChange={setFt} suffix="ft" />
            <NumberField label="&nbsp;" value={inch} min={0} max={11} onChange={setInch} suffix="in" />
          </div>
        )}
      </div>
      <SelectField label="Activity level" value={act} onChange={setAct} options={activityLevels} />
      <ResultPanel>
        <Stat label="Maintenance calories (TDEE)" value={fmt(tdee)} unit="kcal/day" primary />
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/20 pt-3 text-sm sm:grid-cols-4">
          <div><div className="text-white/70">Mild loss</div><div className="font-semibold">{fmt(tdee - 250)} kcal</div></div>
          <div><div className="text-white/70">Weight loss</div><div className="font-semibold">{fmt(tdee - 500)} kcal</div></div>
          <div><div className="text-white/70">Mild gain</div><div className="font-semibold">{fmt(tdee + 250)} kcal</div></div>
          <div><div className="text-white/70">Weight gain</div><div className="font-semibold">{fmt(tdee + 500)} kcal</div></div>
        </div>
        <p className="mt-3 text-xs text-white/70">Resting metabolism (BMR): {fmt(bmr)} kcal/day · Mifflin-St Jeor equation.</p>
      </ResultPanel>
    </div>
  );
}

/* ────────────────────────────────── BMI ─────────────────────────────────── */

function bmiCategory(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", tone: "accent" as const };
  if (bmi < 25) return { label: "Healthy weight", tone: "brand" as const };
  if (bmi < 30) return { label: "Overweight", tone: "accent" as const };
  return { label: "Obese", tone: "accent" as const };
}

export function BmiCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [weight, setWeight] = useState<number | "">(70);
  const [heightCm, setHeightCm] = useState<number | "">(175);
  const [ft, setFt] = useState<number | "">(5);
  const [inch, setInch] = useState<number | "">(9);

  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);
  const cm = units === "metric" ? Number(heightCm) || 0 : inToCm((Number(ft) || 0) * 12 + (Number(inch) || 0));
  const m = cm / 100;
  const bmi = m > 0 ? kg / (m * m) : 0;
  const cat = bmiCategory(bmi);

  return (
    <div className="space-y-5">
      <Segmented label="Units" value={units} onChange={setUnits} options={[{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
        {units === "metric" ? (
          <NumberField label="Height" value={heightCm} min={0} onChange={setHeightCm} suffix="cm" />
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <NumberField label="Height" value={ft} min={0} onChange={setFt} suffix="ft" />
            <NumberField label="&nbsp;" value={inch} min={0} max={11} onChange={setInch} suffix="in" />
          </div>
        )}
      </div>
      <ResultPanel tone={cat.tone}>
        <div className="flex items-end justify-between">
          <Stat label="Your BMI" value={fmt(bmi, 1)} primary />
          <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">{cat.label}</span>
        </div>
        <p className="mt-3 text-sm text-white/85">Healthy BMI range: 18.5 – 24.9. BMI is a screening tool, not a diagnosis.</p>
      </ResultPanel>
    </div>
  );
}

/* ──────────────────────────────── Macros ────────────────────────────────── */

const macroSplits: Record<string, { p: number; c: number; f: number; label: string }> = {
  balanced: { p: 30, c: 40, f: 30, label: "Balanced (30/40/30)" },
  highProtein: { p: 40, c: 30, f: 30, label: "High protein (40/30/30)" },
  lowCarb: { p: 40, c: 20, f: 40, label: "Low carb (40/20/40)" },
  keto: { p: 25, c: 5, f: 70, label: "Keto (25/5/70)" },
};

export function MacroCalculator() {
  const [calories, setCalories] = useState<number | "">(2000);
  const [split, setSplit] = useState("balanced");
  const s = macroSplits[split];
  const cal = Number(calories) || 0;
  const protein = (cal * s.p) / 100 / 4;
  const carbs = (cal * s.c) / 100 / 4;
  const fat = (cal * s.f) / 100 / 9;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Daily calorie goal" value={calories} min={0} onChange={setCalories} suffix="kcal" />
        <SelectField label="Macro split" value={split} onChange={setSplit} options={Object.entries(macroSplits).map(([k, v]) => ({ value: k, label: v.label }))} />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-3 gap-4">
          <Stat label={`Protein (${s.p}%)`} value={fmt(protein)} unit="g" primary />
          <Stat label={`Carbs (${s.c}%)`} value={fmt(carbs)} unit="g" primary />
          <Stat label={`Fat (${s.f}%)`} value={fmt(fat)} unit="g" primary />
        </div>
        <p className="mt-3 text-sm text-white/85">Protein & carbs = 4 kcal/g · Fat = 9 kcal/g.</p>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────────── Water Intake ─────────────────────────────── */

export function WaterIntakeCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [weight, setWeight] = useState<number | "">(70);
  const [exercise, setExercise] = useState<number | "">(30);
  const [hot, setHot] = useState<"no" | "yes">("no");

  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);
  const baseMl = kg * 33;
  const exerciseMl = ((Number(exercise) || 0) / 30) * 350;
  const climateMl = hot === "yes" ? 500 : 0;
  const totalMl = baseMl + exerciseMl + climateMl;

  return (
    <div className="space-y-5">
      <Segmented label="Units" value={units} onChange={setUnits} options={[{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }]} />
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
        <NumberField label="Daily exercise" value={exercise} min={0} onChange={setExercise} suffix="min" />
        <Segmented label="Hot climate?" value={hot} onChange={setHot} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Daily water target" value={fmt(totalMl / 1000, 1)} unit="liters" primary />
          <Stat label="Roughly" value={fmt(totalMl / 240)} unit="cups" primary />
        </div>
        <p className="mt-3 text-sm text-white/85">Drink to thirst and increase on hot or very active days.</p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────────── Body Fat (Navy) ────────────────────────────── */

export function BodyFatCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [sex, setSex] = useState<Sex>("male");
  const [heightCm, setHeightCm] = useState<number | "">(175);
  const [neck, setNeck] = useState<number | "">(38);
  const [waist, setWaist] = useState<number | "">(85);
  const [hip, setHip] = useState<number | "">(95);
  const [weight, setWeight] = useState<number | "">(70);

  const toCm = (v: number) => (units === "metric" ? v : inToCm(v));
  const h = toCm(Number(heightCm) || 0);
  const n = toCm(Number(neck) || 0);
  const w = toCm(Number(waist) || 0);
  const hp = toCm(Number(hip) || 0);
  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);

  const bf = useMemo(() => {
    if (h <= 0) return 0;
    if (sex === "male") {
      if (w - n <= 0) return 0;
      return 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    }
    if (w + hp - n <= 0) return 0;
    return 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.221 * Math.log10(h)) - 450;
  }, [sex, h, n, w, hp]);

  const lean = kg * (1 - bf / 100);
  const u = units === "metric" ? "cm" : "in";

  return (
    <div className="space-y-5">
      <BodyBasics units={units} setUnits={setUnits} sex={sex} setSex={setSex} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Height" value={heightCm} min={0} onChange={setHeightCm} suffix={u} />
        <NumberField label="Neck" value={neck} min={0} onChange={setNeck} suffix={u} />
        <NumberField label="Waist" value={waist} min={0} onChange={setWaist} suffix={u} />
        {sex === "female" ? <NumberField label="Hip" value={hip} min={0} onChange={setHip} suffix={u} /> : null}
        <NumberField label="Weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Body fat" value={fmt(Math.max(bf, 0), 1)} unit="%" primary />
          <Stat label="Lean body mass" value={fmt(Math.max(lean, 0), 1)} unit={units === "metric" ? "kg" : "kg"} primary />
        </div>
        <p className="mt-3 text-sm text-white/85">U.S. Navy circumference method. Measure relaxed, without compressing the skin.</p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────────── Ideal Weight ───────────────────────────────── */

export function IdealWeightCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [sex, setSex] = useState<Sex>("male");
  const [heightCm, setHeightCm] = useState<number | "">(175);
  const [ft, setFt] = useState<number | "">(5);
  const [inch, setInch] = useState<number | "">(9);

  const cm = units === "metric" ? Number(heightCm) || 0 : inToCm((Number(ft) || 0) * 12 + (Number(inch) || 0));
  const inchesOver5ft = Math.max(cm / 2.54 - 60, 0);

  const formulas = useMemo(() => {
    const m = sex === "male";
    return [
      { name: "Devine", kg: (m ? 50 : 45.5) + 2.3 * inchesOver5ft },
      { name: "Robinson", kg: (m ? 52 : 49) + (m ? 1.9 : 1.7) * inchesOver5ft },
      { name: "Miller", kg: (m ? 56.2 : 53.1) + (m ? 1.41 : 1.36) * inchesOver5ft },
      { name: "Hamwi", kg: (m ? 48 : 45.5) + (m ? 2.7 : 2.2) * inchesOver5ft },
    ];
  }, [sex, inchesOver5ft]);

  const m = cm / 100;
  const bmiLow = 18.5 * m * m;
  const bmiHigh = 24.9 * m * m;
  const toDisplay = (kg: number) => (units === "metric" ? `${fmt(kg, 1)} kg` : `${fmt(kg / 0.453592, 1)} lb`);

  return (
    <div className="space-y-5">
      <BodyBasics units={units} setUnits={setUnits} sex={sex} setSex={setSex} />
      {units === "metric" ? (
        <NumberField label="Height" value={heightCm} min={0} onChange={setHeightCm} suffix="cm" />
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <NumberField label="Height" value={ft} min={0} onChange={setFt} suffix="ft" />
          <NumberField label="&nbsp;" value={inch} min={0} max={11} onChange={setInch} suffix="in" />
        </div>
      )}
      <ResultPanel>
        <Stat label="Healthy weight range (BMI)" value={`${toDisplay(bmiLow)} – ${toDisplay(bmiHigh)}`} primary />
      </ResultPanel>
      <div className="card p-4">
        <h3 className="mb-2 text-sm font-semibold text-ink-700">By established formula</h3>
        {formulas.map((f) => (
          <StatRow key={f.name} label={`${f.name} formula`} value={toDisplay(f.kg)} />
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────────── Protein Intake ───────────────────────────── */

const proteinGoals: { value: string; label: string; low: number; high: number }[] = [
  { value: "sed", label: "Sedentary / general health", low: 0.8, high: 1.0 },
  { value: "active", label: "Active / recreational", low: 1.2, high: 1.6 },
  { value: "build", label: "Build muscle", low: 1.6, high: 2.0 },
  { value: "athlete", label: "Athlete / cutting", low: 1.8, high: 2.2 },
];

export function ProteinIntakeCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [weight, setWeight] = useState<number | "">(70);
  const [goal, setGoal] = useState("build");
  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);
  const g = proteinGoals.find((x) => x.value === goal)!;

  return (
    <div className="space-y-5">
      <Segmented label="Units" value={units} onChange={setUnits} options={[{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Body weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
        <SelectField label="Goal" value={goal} onChange={setGoal} options={proteinGoals} />
      </div>
      <ResultPanel>
        <Stat label="Daily protein target" value={`${fmt(kg * g.low)} – ${fmt(kg * g.high)}`} unit="g/day" primary />
        <p className="mt-3 text-sm text-white/85">Based on {g.low}–{g.high} g per kg. Spread across meals (~20–40 g each).</p>
      </ResultPanel>
    </div>
  );
}

/* ──────────────────────────── Calories Burned ───────────────────────────── */

const metActivities: { value: string; label: string; met: number }[] = [
  { value: "walk", label: "Walking (5 km/h)", met: 3.5 },
  { value: "jog", label: "Jogging (8 km/h)", met: 8.3 },
  { value: "run", label: "Running (11 km/h)", met: 11.0 },
  { value: "cycle", label: "Cycling (moderate)", met: 7.5 },
  { value: "swim", label: "Swimming (moderate)", met: 6.0 },
  { value: "weights", label: "Weight training", met: 5.0 },
  { value: "hiit", label: "HIIT", met: 9.0 },
  { value: "yoga", label: "Yoga", met: 3.0 },
  { value: "dance", label: "Dancing", met: 5.5 },
  { value: "hike", label: "Hiking", met: 6.5 },
  { value: "clean", label: "House cleaning", met: 3.3 },
  { value: "soccer", label: "Soccer", met: 7.0 },
];

export function CaloriesBurnedCalculator() {
  const [units, setUnits] = useState<Units>("metric");
  const [activity, setActivity] = useState("run");
  const [weight, setWeight] = useState<number | "">(70);
  const [minutes, setMinutes] = useState<number | "">(30);

  const kg = units === "metric" ? Number(weight) || 0 : lbToKg(Number(weight) || 0);
  const met = metActivities.find((a) => a.value === activity)!.met;
  const kcal = met * kg * ((Number(minutes) || 0) / 60);

  return (
    <div className="space-y-5">
      <Segmented label="Units" value={units} onChange={setUnits} options={[{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }]} />
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField label="Activity" value={activity} onChange={setActivity} options={metActivities} />
        <NumberField label="Weight" value={weight} min={0} onChange={setWeight} suffix={units === "metric" ? "kg" : "lb"} />
        <NumberField label="Duration" value={minutes} min={0} onChange={setMinutes} suffix="min" />
      </div>
      <ResultPanel tone="accent">
        <Stat label="Calories burned" value={fmt(kcal)} unit="kcal" primary />
        <p className="mt-3 text-sm text-white/85">Based on MET = {met}. Estimates vary with intensity and fitness.</p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────────── Meal Calorie Splitter ──────────────────────── */

interface Meal {
  id: number;
  name: string;
  pct: number | "";
}
let _mid = 1;

export function MealCalorieSplitter() {
  const [calories, setCalories] = useState<number | "">(2000);
  const [meals, setMeals] = useState<Meal[]>([
    { id: _mid++, name: "Breakfast", pct: 25 },
    { id: _mid++, name: "Lunch", pct: 35 },
    { id: _mid++, name: "Dinner", pct: 30 },
    { id: _mid++, name: "Snacks", pct: 10 },
  ]);

  const cal = Number(calories) || 0;
  const totalPct = meals.reduce((a, m) => a + (Number(m.pct) || 0), 0);

  return (
    <div className="space-y-5">
      <NumberField label="Daily calorie goal" value={calories} min={0} onChange={setCalories} suffix="kcal" />
      <div className="card divide-y divide-ink-100">
        {meals.map((m) => (
          <div key={m.id} className="flex items-center gap-3 p-3">
            <input
              value={m.name}
              onChange={(e) => setMeals((ms) => ms.map((x) => (x.id === m.id ? { ...x, name: e.target.value } : x)))}
              className="flex-1 rounded-lg border border-ink-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
            />
            <div className="relative w-24">
              <input
                type="number"
                value={m.pct}
                onChange={(e) => setMeals((ms) => ms.map((x) => (x.id === m.id ? { ...x, pct: e.target.value === "" ? "" : Number(e.target.value) } : x)))}
                className="w-full rounded-lg border border-ink-200 px-3 py-2 pr-7 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
              />
              <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-xs text-ink-400">%</span>
            </div>
            <div className="w-24 text-right font-semibold text-brand-700">{fmt((cal * (Number(m.pct) || 0)) / 100)} kcal</div>
            <button type="button" onClick={() => setMeals((ms) => ms.filter((x) => x.id !== m.id))} className="text-ink-400 hover:text-red-500" aria-label="Remove">✕</button>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={() => setMeals((ms) => [...ms, { id: _mid++, name: "Meal", pct: 0 }])}
          className="font-medium text-brand-700 hover:underline"
        >
          + Add meal
        </button>
        <span className={totalPct === 100 ? "text-brand-600" : "text-accent-600"}>Total: {totalPct}%{totalPct !== 100 ? " (should be 100%)" : " ✓"}</span>
      </div>
    </div>
  );
}

/* ────────────────────────────── Sugar Intake ────────────────────────────── */

export function SugarIntakeCalculator() {
  const [grams, setGrams] = useState<number | "">(40);
  const g = Number(grams) || 0;
  const tsp = g / 4;
  // AHA daily added-sugar limits.
  const ahaWomen = 25;
  const ahaMen = 36;

  return (
    <div className="space-y-5">
      <NumberField label="Sugar amount" value={grams} min={0} onChange={setGrams} suffix="g" hint="Check the 'added sugars' line on the label" />
      <ResultPanel tone={g > ahaMen ? "accent" : "brand"}>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="That's about" value={fmt(tsp, 1)} unit="tsp" primary />
          <Stat label="of sugar" value={fmt(g)} unit="grams" primary />
        </div>
      </ResultPanel>
      <div className="card p-4">
        <h3 className="mb-2 text-sm font-semibold text-ink-700">Daily added-sugar limits (AHA)</h3>
        <StatRow label="Women" value="25 g" unit="(6 tsp)" />
        <StatRow label="Men" value="36 g" unit="(9 tsp)" />
        <StatRow label="Your amount vs. men's limit" value={fmt((g / ahaMen) * 100)} unit="%" />
      </div>
    </div>
  );
}

/* ───────────────────────────── Glycemic Load ────────────────────────────── */

export function GlycemicLoadCalculator() {
  const [gi, setGi] = useState<number | "">(55);
  const [carbs, setCarbs] = useState<number | "">(30);
  const gl = ((Number(gi) || 0) * (Number(carbs) || 0)) / 100;
  const cat = gl <= 10 ? "Low" : gl < 20 ? "Medium" : "High";

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Glycemic index (GI)" value={gi} min={0} max={110} onChange={setGi} />
        <NumberField label="Carbs per serving" value={carbs} min={0} onChange={setCarbs} suffix="g" />
      </div>
      <ResultPanel tone={cat === "High" ? "accent" : "brand"}>
        <div className="flex items-end justify-between">
          <Stat label="Glycemic load" value={fmt(gl, 1)} primary />
          <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">{cat}</span>
        </div>
        <p className="mt-3 text-sm text-white/85">GL = (GI × carbs) ÷ 100. Low ≤ 10 · Medium 11–19 · High ≥ 20.</p>
      </ResultPanel>
    </div>
  );
}

/* ────────────────────────────────── Carbs ───────────────────────────────── */

const carbLevels: { value: string; label: string; pct: number }[] = [
  { value: "keto", label: "Keto (~5%)", pct: 5 },
  { value: "low", label: "Low carb (25%)", pct: 25 },
  { value: "moderate", label: "Moderate (45%)", pct: 45 },
  { value: "high", label: "High carb (60%)", pct: 60 },
];

export function CarbCalculator() {
  const [calories, setCalories] = useState<number | "">(2000);
  const [level, setLevel] = useState("moderate");
  const pct = carbLevels.find((l) => l.value === level)!.pct;
  const grams = ((Number(calories) || 0) * pct) / 100 / 4;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Daily calorie goal" value={calories} min={0} onChange={setCalories} suffix="kcal" />
        <SelectField label="Carb level" value={level} onChange={setLevel} options={carbLevels} />
      </div>
      <ResultPanel>
        <Stat label={`Daily carbs (${pct}% of calories)`} value={fmt(grams)} unit="g/day" primary />
        <p className="mt-3 text-sm text-white/85">Carbs provide 4 kcal/g. Prioritize whole grains, fruit, vegetables and legumes.</p>
      </ResultPanel>
    </div>
  );
}
