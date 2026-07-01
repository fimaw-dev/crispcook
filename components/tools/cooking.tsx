"use client";

/**
 * Cooking & Baking tool components.
 * Each export is a self-contained calculator wired into the registry by slug.
 */
import { useMemo, useState } from "react";
import {
  NumberField,
  SelectField,
  Segmented,
  ResultPanel,
  Stat,
  StatRow,
  Button,
  Field,
  fmt,
} from "@/components/ui/Controls";

/* ───────────────────────── Recipe Nutrition Calculator ──────────────────── */

interface Ingredient {
  id: number;
  name: string;
  grams: number | "";
  kcal: number | ""; // per 100 g
  protein: number | "";
  carbs: number | "";
  fat: number | "";
}

let _rid = 1;
const blankIngredient = (): Ingredient => ({
  id: _rid++,
  name: "",
  grams: "",
  kcal: "",
  protein: "",
  carbs: "",
  fat: "",
});

export function RecipeNutritionCalculator() {
  const [rows, setRows] = useState<Ingredient[]>([
    { id: _rid++, name: "Chicken breast", grams: 300, kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
    { id: _rid++, name: "Rice (cooked)", grams: 400, kcal: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  ]);
  const [servings, setServings] = useState<number | "">(4);

  const total = useMemo(() => {
    return rows.reduce(
      (acc, r) => {
        const g = Number(r.grams) || 0;
        const factor = g / 100;
        acc.kcal += (Number(r.kcal) || 0) * factor;
        acc.protein += (Number(r.protein) || 0) * factor;
        acc.carbs += (Number(r.carbs) || 0) * factor;
        acc.fat += (Number(r.fat) || 0) * factor;
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [rows]);

  const s = Number(servings) || 1;
  const update = (id: number, key: keyof Ingredient, value: string) =>
    setRows((rs) =>
      rs.map((r) => (r.id === id ? { ...r, [key]: key === "name" ? value : value === "" ? "" : Number(value) } : r))
    );

  return (
    <div className="space-y-5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-ink-400">
              <th className="pb-2 pr-2 font-medium">Ingredient</th>
              <th className="pb-2 px-2 font-medium">Grams</th>
              <th className="pb-2 px-2 font-medium">Cal/100g</th>
              <th className="pb-2 px-2 font-medium">Protein</th>
              <th className="pb-2 px-2 font-medium">Carbs</th>
              <th className="pb-2 px-2 font-medium">Fat</th>
              <th className="pb-2 pl-2" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-ink-100">
                {(["name", "grams", "kcal", "protein", "carbs", "fat"] as const).map((key) => (
                  <td key={key} className="py-1.5 pr-2">
                    <input
                      type={key === "name" ? "text" : "number"}
                      value={r[key]}
                      placeholder={key === "name" ? "Ingredient" : "0"}
                      onChange={(e) => update(r.id, key, e.target.value)}
                      className="w-full min-w-[72px] rounded-lg border border-ink-200 px-2 py-1.5 focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
                    />
                  </td>
                ))}
                <td className="py-1.5 pl-1">
                  <button
                    type="button"
                    onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
                    className="grid h-8 w-8 place-items-center rounded-lg text-ink-400 hover:bg-red-50 hover:text-red-500"
                    aria-label="Remove ingredient"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <Button variant="ghost" onClick={() => setRows((rs) => [...rs, blankIngredient()])}>
          + Add ingredient
        </Button>
        <div className="w-32">
          <NumberField label="Servings" id="servings" value={servings} min={1} onChange={setServings} />
        </div>
      </div>

      <ResultPanel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="Calories / serving" value={fmt(total.kcal / s)} unit="kcal" primary />
          <Stat label="Protein / serving" value={fmt(total.protein / s, 1)} unit="g" />
          <Stat label="Carbs / serving" value={fmt(total.carbs / s, 1)} unit="g" />
          <Stat label="Fat / serving" value={fmt(total.fat / s, 1)} unit="g" />
        </div>
        <div className="mt-4 border-t border-white/20 pt-3 text-sm text-white/80">
          Whole recipe: {fmt(total.kcal)} kcal · {fmt(total.protein)}g P · {fmt(total.carbs)}g C · {fmt(total.fat)}g F
        </div>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────── Cooking Measurement Converter ────────────────── */

// Density in grams per millilitre for common ingredients.
const densities: Record<string, number> = {
  Water: 1.0,
  "Milk": 1.03,
  "All-purpose flour": 0.53,
  "Granulated sugar": 0.85,
  "Brown sugar (packed)": 0.93,
  "Butter": 0.96,
  "Honey": 1.42,
  "Vegetable oil": 0.92,
  "Rice (uncooked)": 0.85,
  "Salt": 1.2,
};

// Volume units expressed in millilitres (US customary).
const volumeUnits: Record<string, number> = {
  Cups: 236.59,
  Tablespoons: 14.79,
  Teaspoons: 4.93,
  Milliliters: 1,
  "Fluid ounces": 29.57,
};

export function CookingMeasurementConverter() {
  const [amount, setAmount] = useState<number | "">(1);
  const [fromUnit, setFromUnit] = useState("Cups");
  const [ingredient, setIngredient] = useState("All-purpose flour");

  const ml = (Number(amount) || 0) * volumeUnits[fromUnit];
  const grams = ml * densities[ingredient];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Amount" value={amount} min={0} onChange={setAmount} />
        <SelectField
          label="From unit"
          value={fromUnit}
          onChange={setFromUnit}
          options={Object.keys(volumeUnits).map((u) => ({ value: u, label: u }))}
        />
        <SelectField
          label="Ingredient"
          value={ingredient}
          onChange={setIngredient}
          options={Object.keys(densities).map((u) => ({ value: u, label: u }))}
        />
      </div>

      <ResultPanel>
        <Stat label={`${fmt(Number(amount) || 0, 2)} ${fromUnit} of ${ingredient}`} value={fmt(grams, 1)} unit="grams" primary />
      </ResultPanel>

      <div className="card p-4">
        <h3 className="mb-2 text-sm font-semibold text-ink-700">Same amount in other units</h3>
        {Object.entries(volumeUnits).map(([u, mlPer]) => (
          <StatRow key={u} label={u} value={fmt(ml / mlPer, 2)} />
        ))}
        <StatRow label="Weight" value={fmt(grams, 1)} unit="g" />
      </div>
    </div>
  );
}

/* ───────────────────────────── Recipe Scaler ────────────────────────────── */

interface ScaleRow {
  id: number;
  name: string;
  amount: number | "";
  unit: string;
}
let _sid = 1;

export function RecipeScaler() {
  const [from, setFrom] = useState<number | "">(4);
  const [to, setTo] = useState<number | "">(6);
  const [rows, setRows] = useState<ScaleRow[]>([
    { id: _sid++, name: "Flour", amount: 500, unit: "g" },
    { id: _sid++, name: "Sugar", amount: 200, unit: "g" },
    { id: _sid++, name: "Eggs", amount: 3, unit: "" },
  ]);

  const factor = (Number(to) || 0) / (Number(from) || 1);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Original servings" value={from} min={1} onChange={setFrom} />
        <NumberField label="Desired servings" value={to} min={1} onChange={setTo} />
        <div className="flex items-end">
          <div className="w-full rounded-xl bg-brand-50 px-4 py-3 text-center">
            <div className="text-xs text-brand-700">Scale factor</div>
            <div className="text-2xl font-bold text-brand-700">×{fmt(factor, 2)}</div>
          </div>
        </div>
      </div>

      <div className="card divide-y divide-ink-100">
        {rows.map((r) => (
          <div key={r.id} className="flex items-center gap-3 p-3">
            <input
              value={r.name}
              placeholder="Ingredient"
              onChange={(e) => setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, name: e.target.value } : x)))}
              className="flex-1 rounded-lg border border-ink-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
            />
            <input
              type="number"
              value={r.amount}
              onChange={(e) =>
                setRows((rs) =>
                  rs.map((x) => (x.id === r.id ? { ...x, amount: e.target.value === "" ? "" : Number(e.target.value) } : x))
                )
              }
              className="w-24 rounded-lg border border-ink-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
            />
            <input
              value={r.unit}
              placeholder="unit"
              onChange={(e) => setRows((rs) => rs.map((x) => (x.id === r.id ? { ...x, unit: e.target.value } : x)))}
              className="w-16 rounded-lg border border-ink-200 px-2 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-200"
            />
            <div className="w-28 text-right font-semibold text-brand-700">
              {fmt((Number(r.amount) || 0) * factor, 2)} {r.unit}
            </div>
            <button
              type="button"
              onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
              className="text-ink-400 hover:text-red-500"
              aria-label="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <Button variant="ghost" onClick={() => setRows((rs) => [...rs, { id: _sid++, name: "", amount: "", unit: "" }])}>
        + Add ingredient
      </Button>
    </div>
  );
}

/* ──────────────────────── Oven Temperature Converter ─────────────────────── */

const gasMarks: { mark: string; c: number }[] = [
  { mark: "1/4", c: 110 },
  { mark: "1/2", c: 130 },
  { mark: "1", c: 140 },
  { mark: "2", c: 150 },
  { mark: "3", c: 170 },
  { mark: "4", c: 180 },
  { mark: "5", c: 190 },
  { mark: "6", c: 200 },
  { mark: "7", c: 220 },
  { mark: "8", c: 230 },
  { mark: "9", c: 240 },
];

export function OvenTemperatureConverter() {
  const [value, setValue] = useState<number | "">(350);
  const [scale, setScale] = useState<"F" | "C">("F");

  const celsius = scale === "F" ? ((Number(value) || 0) - 32) * (5 / 9) : Number(value) || 0;
  const fahrenheit = scale === "C" ? (Number(value) || 0) * (9 / 5) + 32 : Number(value) || 0;
  const fanC = celsius - 20;
  const nearestGas = gasMarks.reduce((best, g) =>
    Math.abs(g.c - celsius) < Math.abs(best.c - celsius) ? g : best
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Temperature" value={value} onChange={setValue} />
        <Segmented
          label="Input scale"
          value={scale}
          onChange={setScale}
          options={[
            { value: "F", label: "Fahrenheit" },
            { value: "C", label: "Celsius" },
          ]}
        />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Stat label="Fahrenheit" value={fmt(fahrenheit)} unit="°F" primary />
          <Stat label="Celsius" value={fmt(celsius)} unit="°C" />
          <Stat label="Fan / Convection" value={fmt(fanC)} unit="°C" />
          <Stat label="Gas Mark" value={nearestGas.mark} />
        </div>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────── Baking Pan Size Converter ─────────────────────── */

export function BakingPanConverter() {
  const [shapeA, setShapeA] = useState<"round" | "square" | "rect">("round");
  const [a1, setA1] = useState<number | "">(9);
  const [a2, setA2] = useState<number | "">(9);
  const [shapeB, setShapeB] = useState<"round" | "square" | "rect">("rect");
  const [b1, setB1] = useState<number | "">(9);
  const [b2, setB2] = useState<number | "">(13);

  const area = (shape: string, x: number, y: number) =>
    shape === "round" ? Math.PI * (x / 2) ** 2 : x * (shape === "square" ? x : y);

  const areaA = area(shapeA, Number(a1) || 0, Number(a2) || 0);
  const areaB = area(shapeB, Number(b1) || 0, Number(b2) || 0);
  const ratio = areaA ? areaB / areaA : 0;

  const shapeOpts = [
    { value: "round" as const, label: "Round (Ø)" },
    { value: "square" as const, label: "Square" },
    { value: "rect" as const, label: "Rectangle" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="card space-y-3 p-4">
          <h3 className="text-sm font-semibold text-ink-700">Original pan</h3>
          <SelectField label="Shape" value={shapeA} onChange={setShapeA} options={shapeOpts} />
          <NumberField label={shapeA === "round" ? "Diameter (in)" : "Side / length (in)"} value={a1} onChange={setA1} />
          {shapeA === "rect" ? <NumberField label="Width (in)" value={a2} onChange={setA2} /> : null}
        </div>
        <div className="card space-y-3 p-4">
          <h3 className="text-sm font-semibold text-ink-700">New pan</h3>
          <SelectField label="Shape" value={shapeB} onChange={setShapeB} options={shapeOpts} />
          <NumberField label={shapeB === "round" ? "Diameter (in)" : "Side / length (in)"} value={b1} onChange={setB1} />
          {shapeB === "rect" ? <NumberField label="Width (in)" value={b2} onChange={setB2} /> : null}
        </div>
      </div>
      <ResultPanel tone={ratio > 1.15 || ratio < 0.85 ? "accent" : "brand"}>
        <Stat label="Adjust recipe quantity by" value={`×${fmt(ratio, 2)}`} primary />
        <div className="mt-3 text-sm text-white/85">
          Original area ≈ {fmt(areaA)} in² · New area ≈ {fmt(areaB)} in².{" "}
          {ratio > 1.05
            ? "Scale the recipe up to fill the larger pan."
            : ratio < 0.95
            ? "Scale the recipe down or expect a thicker bake."
            : "These pans are close — use the recipe as-is."}
        </div>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────── Air Fryer Conversion ─────────────────────────── */

export function AirFryerConverter() {
  const [temp, setTemp] = useState<number | "">(400);
  const [unit, setUnit] = useState<"F" | "C">("F");
  const [time, setTime] = useState<number | "">(25);

  const drop = unit === "F" ? 25 : 15;
  const newTemp = (Number(temp) || 0) - drop;
  const newTime = (Number(time) || 0) * 0.8;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Oven temperature" value={temp} onChange={setTemp} suffix={`°${unit}`} />
        <Segmented label="Unit" value={unit} onChange={setUnit} options={[{ value: "F", label: "°F" }, { value: "C", label: "°C" }]} />
        <NumberField label="Oven time" value={time} onChange={setTime} suffix="min" />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Air fryer temperature" value={fmt(newTemp)} unit={`°${unit}`} primary />
          <Stat label="Air fryer time" value={fmt(newTime)} unit="min" primary />
        </div>
        <p className="mt-3 text-sm text-white/85">
          Lower the temperature by {drop}°{unit} and reduce time ~20%. Check food early and shake halfway.
        </p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────────────── Butter Converter ───────────────────────── */

// All factors expressed in grams.
const butterUnits: Record<string, number> = {
  Sticks: 113,
  Cups: 227,
  Tablespoons: 14.2,
  Grams: 1,
  Ounces: 28.35,
};

export function ButterConverter() {
  const [amount, setAmount] = useState<number | "">(1);
  const [unit, setUnit] = useState("Sticks");
  const grams = (Number(amount) || 0) * butterUnits[unit];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Amount" value={amount} min={0} onChange={setAmount} />
        <SelectField label="Unit" value={unit} onChange={setUnit} options={Object.keys(butterUnits).map((u) => ({ value: u, label: u }))} />
      </div>
      <div className="card p-4">
        {Object.entries(butterUnits).map(([u, g]) => (
          <StatRow key={u} label={u} value={fmt(grams / g, 2)} />
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────── Ingredient Substitutions ──────────────────────── */

const substitutions: { name: string; per: string; swaps: string[] }[] = [
  { name: "Buttermilk", per: "1 cup", swaps: ["1 cup milk + 1 tbsp lemon juice or vinegar (rest 5 min)", "1 cup plain yogurt thinned with milk"] },
  { name: "Egg (baking)", per: "1 egg", swaps: ["1/4 cup unsweetened applesauce", "1 mashed ripe banana", "1 tbsp ground flaxseed + 3 tbsp water"] },
  { name: "Baking powder", per: "1 tsp", swaps: ["1/4 tsp baking soda + 1/2 tsp cream of tartar"] },
  { name: "Self-rising flour", per: "1 cup", swaps: ["1 cup all-purpose flour + 1.5 tsp baking powder + 1/4 tsp salt"] },
  { name: "Brown sugar", per: "1 cup", swaps: ["1 cup white sugar + 1 tbsp molasses"] },
  { name: "Sour cream", per: "1 cup", swaps: ["1 cup plain Greek yogurt", "1 cup buttermilk (in batters)"] },
  { name: "Heavy cream", per: "1 cup", swaps: ["3/4 cup milk + 1/4 cup melted butter", "1 cup evaporated milk"] },
  { name: "Cornstarch (thickener)", per: "1 tbsp", swaps: ["2 tbsp all-purpose flour", "2 tsp arrowroot powder"] },
  { name: "Honey", per: "1 cup", swaps: ["1 1/4 cup sugar + 1/4 cup extra liquid"] },
  { name: "Fresh herbs", per: "1 tbsp", swaps: ["1 tsp dried herbs"] },
  { name: "Garlic clove", per: "1 clove", swaps: ["1/8 tsp garlic powder"] },
  { name: "Cake flour", per: "1 cup", swaps: ["1 cup all-purpose flour minus 2 tbsp, plus 2 tbsp cornstarch"] },
];

export function IngredientSubstitutions() {
  const [q, setQ] = useState("");
  const results = substitutions.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <Field label="Search for an ingredient">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. buttermilk, egg, honey…"
          className="w-full rounded-xl border border-ink-200 px-3.5 py-2.5 focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </Field>
      <div className="space-y-3">
        {results.length === 0 ? (
          <p className="text-sm text-ink-400">No match. Try another ingredient.</p>
        ) : (
          results.map((s) => (
            <div key={s.name} className="card p-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold text-ink-900">{s.name}</h3>
                <span className="text-xs text-ink-400">per {s.per}</span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {s.swaps.map((sw, i) => (
                  <li key={i} className="flex gap-2 text-sm text-ink-600">
                    <span className="text-brand-500">→</span> {sw}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ──────────────────────── Meat Cooking Time Calculator ───────────────────── */

const meats: Record<string, { label: string; doneness: Record<string, { minPerKg: number; temp: number }> }> = {
  beef: {
    label: "Beef roast",
    doneness: {
      "Rare": { minPerKg: 33, temp: 52 },
      "Medium": { minPerKg: 44, temp: 63 },
      "Well done": { minPerKg: 55, temp: 71 },
    },
  },
  chicken: { label: "Whole chicken", doneness: { "Fully cooked": { minPerKg: 45, temp: 74 } } },
  turkey: { label: "Turkey", doneness: { "Fully cooked": { minPerKg: 40, temp: 74 } } },
  pork: { label: "Pork roast", doneness: { "Medium": { minPerKg: 45, temp: 63 }, "Well done": { minPerKg: 55, temp: 71 } } },
  lamb: { label: "Lamb roast", doneness: { "Medium": { minPerKg: 44, temp: 63 }, "Well done": { minPerKg: 55, temp: 71 } } },
};

export function MeatCookingTimeCalculator() {
  const [meat, setMeat] = useState("beef");
  const donenessKeys = Object.keys(meats[meat].doneness);
  const [doneness, setDoneness] = useState(donenessKeys[0]);
  const [weight, setWeight] = useState<number | "">(1.5);

  const active = meats[meat].doneness[doneness] ?? meats[meat].doneness[donenessKeys[0]];
  const minutes = (Number(weight) || 0) * active.minPerKg;
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField
          label="Meat"
          value={meat}
          onChange={(v) => {
            setMeat(v);
            setDoneness(Object.keys(meats[v].doneness)[0]);
          }}
          options={Object.entries(meats).map(([k, m]) => ({ value: k, label: m.label }))}
        />
        <SelectField label="Doneness" value={doneness} onChange={setDoneness} options={donenessKeys.map((d) => ({ value: d, label: d }))} />
        <NumberField label="Weight" value={weight} min={0} step={0.1} onChange={setWeight} suffix="kg" />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Estimated roasting time" value={`${hrs}h ${mins}m`} primary />
          <Stat label="Target internal temp" value={active.temp} unit="°C" />
        </div>
        <p className="mt-3 text-sm text-white/85">
          Roast at ~180°C (350°F). Always confirm with a meat thermometer and rest 15–20 min before carving.
        </p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────── Coffee-to-Water Ratio Calculator ────────────────── */

export function CoffeeRatioCalculator() {
  const [ratio, setRatio] = useState<number | "">(16);
  const [known, setKnown] = useState<"coffee" | "water">("water");
  const [value, setValue] = useState<number | "">(500);

  const r = Number(ratio) || 16;
  const v = Number(value) || 0;
  const coffee = known === "coffee" ? v : v / r;
  const water = known === "water" ? v : v * r;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Ratio (1 : X)" value={ratio} min={1} onChange={setRatio} hint="Golden ratio is 16–18" />
        <Segmented label="I know my" value={known} onChange={setKnown} options={[{ value: "water", label: "Water" }, { value: "coffee", label: "Coffee" }]} />
        <NumberField label={known === "water" ? "Water (g/ml)" : "Coffee (g)"} value={value} min={0} onChange={setValue} />
      </div>
      <ResultPanel>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Coffee" value={fmt(coffee, 1)} unit="g" primary />
          <Stat label="Water" value={fmt(water)} unit="g / ml" primary />
        </div>
        <p className="mt-3 text-sm text-white/85">
          Makes about {fmt(water / 240, 1)} cup(s). A 1:{r} ratio is balanced — lower for stronger, higher for milder.
        </p>
      </ResultPanel>
    </div>
  );
}

/* ─────────────────────── Rice-to-Water Ratio Calculator ──────────────────── */

const riceTypes: Record<string, { ratio: number; minutes: number; note: string }> = {
  "White (long grain)": { ratio: 1.75, minutes: 18, note: "Simmer covered, then rest 5 min." },
  "Basmati": { ratio: 1.5, minutes: 15, note: "Rinse well; rest 10 min for separate grains." },
  "Jasmine": { ratio: 1.5, minutes: 15, note: "Rinse once; keep the lid on." },
  "Brown rice": { ratio: 2.4, minutes: 45, note: "Longer simmer; check water near the end." },
  "Short grain / sushi": { ratio: 1.25, minutes: 18, note: "Rinse until water runs clear." },
};

export function RiceWaterCalculator() {
  const [type, setType] = useState("White (long grain)");
  const [rice, setRice] = useState<number | "">(1);
  const [unit, setUnit] = useState<"cups" | "grams">("cups");

  const info = riceTypes[type];
  const riceVal = Number(rice) || 0;
  const water = riceVal * info.ratio;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField label="Rice type" value={type} onChange={setType} options={Object.keys(riceTypes).map((k) => ({ value: k, label: k }))} />
        <NumberField label="Amount of rice" value={rice} min={0} step={0.25} onChange={setRice} />
        <Segmented label="Unit" value={unit} onChange={setUnit} options={[{ value: "cups", label: "Cups" }, { value: "grams", label: "Grams" }]} />
      </div>
      <ResultPanel>
        <Stat label="Water needed" value={fmt(water, 2)} unit={unit === "cups" ? "cups" : "ml"} primary />
        <p className="mt-3 text-sm text-white/85">
          Cook ~{info.minutes} min. {info.note}
        </p>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────────── Pizza Dough Calculator ────────────────────── */

export function PizzaDoughCalculator() {
  const [balls, setBalls] = useState<number | "">(4);
  const [ballWeight, setBallWeight] = useState<number | "">(260);
  const [hydration, setHydration] = useState<number | "">(62);
  const [salt, setSalt] = useState<number | "">(2.5);
  const [yeast, setYeast] = useState<number | "">(0.3);

  const totalDough = (Number(balls) || 0) * (Number(ballWeight) || 0);
  const h = (Number(hydration) || 0) / 100;
  const s = (Number(salt) || 0) / 100;
  const y = (Number(yeast) || 0) / 100;
  const flour = totalDough / (1 + h + s + y);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Number of pizzas" value={balls} min={1} onChange={setBalls} />
        <NumberField label="Dough ball weight" value={ballWeight} min={100} onChange={setBallWeight} suffix="g" />
        <NumberField label="Hydration" value={hydration} min={50} max={90} onChange={setHydration} suffix="%" />
        <NumberField label="Salt" value={salt} min={0} step={0.1} onChange={setSalt} suffix="%" />
        <NumberField label="Instant yeast" value={yeast} min={0} step={0.05} onChange={setYeast} suffix="%" />
      </div>
      <div className="card p-4">
        <StatRow label="Flour" value={fmt(flour)} unit="g" />
        <StatRow label="Water" value={fmt(flour * h)} unit="g" />
        <StatRow label="Salt" value={fmt(flour * s, 1)} unit="g" />
        <StatRow label="Instant yeast" value={fmt(flour * y, 2)} unit="g" />
        <StatRow label="Total dough" value={fmt(totalDough)} unit="g" />
      </div>
      <p className="text-sm text-ink-500">
        Mix, knead, and cold-ferment 24–72h for the best flavor. Bake as hot as your oven allows.
      </p>
    </div>
  );
}
