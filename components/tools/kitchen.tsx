"use client";

/**
 * Kitchen Utility tool components.
 */
import { useState } from "react";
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

/* ─────────────────────────── Bread Hydration ────────────────────────────── */

export function BreadHydrationCalculator() {
  const [flour, setFlour] = useState<number | "">(1000);
  const [hydration, setHydration] = useState<number | "">(70);
  const [salt, setSalt] = useState<number | "">(2);
  const [starter, setStarter] = useState<number | "">(20);

  const f = Number(flour) || 0;
  const water = (f * (Number(hydration) || 0)) / 100;
  const saltG = (f * (Number(salt) || 0)) / 100;
  const starterG = (f * (Number(starter) || 0)) / 100;
  const total = f + water + saltG + starterG;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NumberField label="Flour" value={flour} min={0} onChange={setFlour} suffix="g" />
        <NumberField label="Hydration" value={hydration} min={50} max={100} onChange={setHydration} suffix="%" />
        <NumberField label="Salt" value={salt} min={0} step={0.1} onChange={setSalt} suffix="%" />
        <NumberField label="Starter / levain" value={starter} min={0} onChange={setStarter} suffix="%" />
      </div>
      <div className="card p-4">
        <StatRow label="Flour" value={fmt(f)} unit="g" />
        <StatRow label="Water" value={fmt(water)} unit="g" />
        <StatRow label="Salt" value={fmt(saltG, 1)} unit="g" />
        <StatRow label="Starter / levain" value={fmt(starterG)} unit="g" />
        <StatRow label="Total dough weight" value={fmt(total)} unit="g" />
      </div>
      <p className="text-sm text-ink-500">
        Hydration is water as a percentage of flour weight. Higher hydration = more open crumb, but stickier dough.
      </p>
    </div>
  );
}

/* ────────────────────────────── Yeast Converter ─────────────────────────── */

// Factors relative to instant yeast (= 1).
const yeastFactors: Record<string, number> = {
  "Instant / rapid-rise": 1,
  "Active dry": 1.25,
  "Fresh / cake": 3,
};

export function YeastConverter() {
  const [amount, setAmount] = useState<number | "">(7);
  const [from, setFrom] = useState("Active dry");
  // Convert input to the "instant" base, then out to every type.
  const instant = (Number(amount) || 0) / yeastFactors[from];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField label="Amount" value={amount} min={0} step={0.1} onChange={setAmount} suffix="g" />
        <SelectField label="Type you have" value={from} onChange={setFrom} options={Object.keys(yeastFactors).map((k) => ({ value: k, label: k }))} />
      </div>
      <div className="card p-4">
        <h3 className="mb-2 text-sm font-semibold text-ink-700">Equivalent amounts</h3>
        {Object.entries(yeastFactors).map(([type, factor]) => (
          <StatRow key={type} label={type} value={fmt(instant * factor, 2)} unit="g" />
        ))}
      </div>
      <p className="text-sm text-ink-500">
        Instant yeast can be mixed straight into flour. Active dry is traditionally proofed in warm water first.
      </p>
    </div>
  );
}

/* ──────────────────────────── Egg Size Converter ────────────────────────── */

// Approximate edible weight (g) per egg, shell removed.
const eggSizes: Record<string, number> = {
  Small: 38,
  Medium: 44,
  Large: 50,
  "Extra-large": 56,
  Jumbo: 63,
};

export function EggSizeConverter() {
  const [from, setFrom] = useState("Large");
  const [count, setCount] = useState<number | "">(3);
  const [to, setTo] = useState("Medium");

  const totalGrams = (Number(count) || 0) * eggSizes[from];
  const equivalent = totalGrams / eggSizes[to];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Number of eggs" value={count} min={0} onChange={setCount} />
        <SelectField label="You have (size)" value={from} onChange={setFrom} options={Object.keys(eggSizes).map((k) => ({ value: k, label: k }))} />
        <SelectField label="Convert to (size)" value={to} onChange={setTo} options={Object.keys(eggSizes).map((k) => ({ value: k, label: k }))} />
      </div>
      <ResultPanel>
        <Stat label={`${count || 0} ${from.toLowerCase()} eggs ≈`} value={fmt(equivalent, 1)} unit={`${to.toLowerCase()} eggs`} primary />
        <p className="mt-3 text-sm text-white/85">Total egg volume ≈ {fmt(totalGrams)} g. Most recipes assume large eggs.</p>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────── Grocery Unit Price ───────────────────────────── */

const unitBases: Record<string, number> = {
  // value = how many base units (kg, L or item); used to normalize price.
  g: 0.001,
  kg: 1,
  ml: 0.001,
  L: 1,
  oz: 0.0283495,
  lb: 0.453592,
  item: 1,
};

function ProductInput({
  title,
  price,
  setPrice,
  qty,
  setQty,
  unit,
  setUnit,
}: {
  title: string;
  price: number | "";
  setPrice: (v: number | "") => void;
  qty: number | "";
  setQty: (v: number | "") => void;
  unit: string;
  setUnit: (v: string) => void;
}) {
  return (
    <div className="card space-y-3 p-4">
      <h3 className="text-sm font-semibold text-ink-700">{title}</h3>
      <NumberField label="Price" value={price} min={0} step={0.01} onChange={setPrice} suffix="$" />
      <div className="grid grid-cols-2 gap-2">
        <NumberField label="Size / quantity" value={qty} min={0} onChange={setQty} />
        <SelectField label="Unit" value={unit} onChange={setUnit} options={Object.keys(unitBases).map((u) => ({ value: u, label: u }))} />
      </div>
    </div>
  );
}

export function GroceryUnitPriceCalculator() {
  const [p1, setP1] = useState<number | "">(3.5);
  const [q1, setQ1] = useState<number | "">(500);
  const [u1, setU1] = useState("g");
  const [p2, setP2] = useState<number | "">(5.99);
  const [q2, setQ2] = useState<number | "">(1);
  const [u2, setU2] = useState("kg");

  const unitPrice = (price: number, qty: number, unit: string) => {
    const base = qty * unitBases[unit];
    return base > 0 ? price / base : 0;
  };
  const up1 = unitPrice(Number(p1) || 0, Number(q1) || 0, u1);
  const up2 = unitPrice(Number(p2) || 0, Number(q2) || 0, u2);
  const baseLabel1 = u1 === "g" || u1 === "kg" || u1 === "oz" || u1 === "lb" ? "kg" : u1 === "item" ? "item" : "L";
  const cheaper = up1 && up2 ? (up1 < up2 ? "A" : up1 > up2 ? "B" : "tie") : "";
  const savings = up1 && up2 ? Math.abs(up1 - up2) / Math.max(up1, up2) : 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <ProductInput title="Product A" price={p1} setPrice={setP1} qty={q1} setQty={setQ1} unit={u1} setUnit={setU1} />
        <ProductInput title="Product B" price={p2} setPrice={setP2} qty={q2} setQty={setQ2} unit={u2} setUnit={setU2} />
      </div>
      <ResultPanel tone="brand">
        <div className="grid grid-cols-2 gap-4">
          <Stat label={`Product A ($/${baseLabel1})`} value={`$${fmt(up1, 2)}`} primary />
          <Stat label="Product B ($/base)" value={`$${fmt(up2, 2)}`} primary />
        </div>
        <p className="mt-3 text-sm text-white/90">
          {cheaper === "tie"
            ? "Both products cost the same per unit."
            : cheaper
            ? `Product ${cheaper} is the better value — about ${fmt(savings * 100)}% cheaper per unit.`
            : "Enter prices and sizes to compare."}
        </p>
      </ResultPanel>
      <p className="text-xs text-ink-400">Compare like units (weight vs weight, volume vs volume) for a meaningful result.</p>
    </div>
  );
}

/* ─────────────────────────── Cooking Time Converter ─────────────────────── */

export function CookingTimeConverter() {
  const [origTemp, setOrigTemp] = useState<number | "">(180);
  const [origTime, setOrigTime] = useState<number | "">(40);
  const [newTemp, setNewTemp] = useState<number | "">(160);

  const ot = Number(origTemp) || 0;
  const nt = Number(newTemp) || 1;
  // Approximate inverse relationship between temperature and time.
  const newTime = nt > 0 ? (Number(origTime) || 0) * (ot / nt) : 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <NumberField label="Original temp" value={origTemp} min={0} onChange={setOrigTemp} suffix="°" />
        <NumberField label="Original time" value={origTime} min={0} onChange={setOrigTime} suffix="min" />
        <NumberField label="New temp" value={newTemp} min={0} onChange={setNewTemp} suffix="°" />
      </div>
      <ResultPanel tone="accent">
        <Stat label="Estimated new cooking time" value={fmt(newTime)} unit="min" primary />
        <p className="mt-3 text-sm text-white/85">
          Use the same temperature scale for both. This is an estimate — always check doneness, especially when baking.
        </p>
      </ResultPanel>
    </div>
  );
}

/* ───────────────────────── Food Storage Guide ───────────────────────────── */

const foods: { name: string; pantry: string; fridge: string; freezer: string; tip: string }[] = [
  { name: "Cooked leftovers", pantry: "—", fridge: "3–4 days", freezer: "2–6 months", tip: "Cool within 2 hours; store airtight." },
  { name: "Raw chicken", pantry: "—", fridge: "1–2 days", freezer: "9–12 months", tip: "Keep on the bottom shelf to avoid drips." },
  { name: "Raw beef / steak", pantry: "—", fridge: "3–5 days", freezer: "6–12 months", tip: "Freeze in portions for easy thawing." },
  { name: "Eggs (in shell)", pantry: "—", fridge: "3–5 weeks", freezer: "Not in shell", tip: "Store in the carton, not the door." },
  { name: "Milk (opened)", pantry: "—", fridge: "4–7 days", freezer: "3 months", tip: "Smell before use; texture may change once frozen." },
  { name: "Hard cheese", pantry: "—", fridge: "3–4 weeks", freezer: "6 months", tip: "Wrap in parchment, then loosely in foil." },
  { name: "Bread", pantry: "2–4 days", fridge: "1–2 weeks", freezer: "3 months", tip: "Freezing keeps it fresher than the fridge." },
  { name: "Apples", pantry: "1 week", fridge: "4–6 weeks", freezer: "8 months (sliced)", tip: "Keep away from other produce to slow ripening." },
  { name: "Bananas", pantry: "2–5 days", fridge: "Skin browns", freezer: "2–3 months", tip: "Freeze peeled for smoothies." },
  { name: "Potatoes", pantry: "2–3 weeks", fridge: "Not ideal", freezer: "Cooked only", tip: "Store cool and dark, never in the fridge raw." },
  { name: "Cooked rice", pantry: "—", fridge: "3–4 days", freezer: "1–2 months", tip: "Cool quickly to limit bacteria; reheat piping hot." },
  { name: "Opened condiments", pantry: "Varies", fridge: "1–6 months", freezer: "—", tip: "Follow the label once opened." },
  { name: "Fresh fish", pantry: "—", fridge: "1–2 days", freezer: "3–6 months", tip: "Use quickly; store on ice if possible." },
  { name: "Berries", pantry: "—", fridge: "3–7 days", freezer: "8–12 months", tip: "Wash just before eating, not before storing." },
];

export function FoodStorageGuide() {
  const [q, setQ] = useState("");
  const results = foods.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <Field label="Search a food">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. chicken, milk, rice…"
          className="w-full rounded-xl border border-ink-200 px-3.5 py-2.5 focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        />
      </Field>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-ink-400">
              <th className="pb-2 pr-3 font-medium">Food</th>
              <th className="pb-2 px-3 font-medium">Pantry</th>
              <th className="pb-2 px-3 font-medium">Fridge</th>
              <th className="pb-2 px-3 font-medium">Freezer</th>
              <th className="pb-2 pl-3 font-medium">Tip</th>
            </tr>
          </thead>
          <tbody>
            {results.map((f) => (
              <tr key={f.name} className="border-t border-ink-100 align-top">
                <td className="py-2.5 pr-3 font-medium text-ink-900">{f.name}</td>
                <td className="py-2.5 px-3 text-ink-600">{f.pantry}</td>
                <td className="py-2.5 px-3 text-ink-600">{f.fridge}</td>
                <td className="py-2.5 px-3 text-ink-600">{f.freezer}</td>
                <td className="py-2.5 pl-3 text-ink-500">{f.tip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {results.length === 0 ? <p className="text-sm text-ink-400">No match — try another food.</p> : null}
      <p className="text-xs text-ink-400">
        Keep your fridge at or below 4°C (40°F) and freezer at -18°C (0°F). When in doubt, throw it out.
      </p>
    </div>
  );
}
