"use client";

/**
 * Shared, accessible form + result primitives used by every calculator.
 * Centralizing them keeps all 30 tools visually consistent and means a styling
 * tweak here updates the whole site at once.
 */
import { ReactNode } from "react";

export function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-ink-400">{hint}</span> : null}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-ink-900 shadow-sm transition placeholder:text-ink-300 hover:border-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200";

export function NumberField({
  label,
  id,
  value,
  onChange,
  min,
  max,
  step = "any",
  placeholder,
  suffix,
  hint,
}: {
  label: string;
  id?: string;
  value: number | "";
  onChange: (v: number | "") => void;
  min?: number;
  max?: number;
  step?: number | "any";
  placeholder?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className={inputClass + (suffix ? " pr-14" : "")}
          value={value}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(e) => {
            const v = e.target.value;
            onChange(v === "" ? "" : Number(v));
          }}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm font-medium text-ink-400">
            {suffix}
          </span>
        ) : null}
      </div>
    </Field>
  );
}

export function SelectField<T extends string>({
  label,
  id,
  value,
  onChange,
  options,
  hint,
}: {
  label: string;
  id?: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  hint?: string;
}) {
  return (
    <Field label={label} htmlFor={id} hint={hint}>
      <select
        id={id}
        className={inputClass + " appearance-none bg-[length:1rem] pr-10"}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2394a3b8'%3E%3Cpath d='M5.25 7.5 10 12.25 14.75 7.5'/%3E%3C/svg%3E\")",
          backgroundPosition: "right 0.75rem center",
          backgroundRepeat: "no-repeat",
        } as React.CSSProperties}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label?: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div>
      {label ? <span className="mb-1.5 block text-sm font-medium text-ink-700">{label}</span> : null}
      <div className="inline-flex w-full rounded-xl border border-ink-200 bg-ink-50 p-1">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              className={
                "flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition " +
                (active
                  ? "bg-white text-brand-700 shadow-sm"
                  : "text-ink-500 hover:text-ink-700")
              }
              aria-pressed={active}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ResultPanel({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "accent";
}) {
  const tones = {
    brand: "from-brand-600 to-brand-700",
    accent: "from-accent-500 to-accent-600",
  };
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${tones[tone]} p-5 text-white shadow-md`}>
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  unit,
  primary,
}: {
  label: string;
  value: string | number;
  unit?: string;
  primary?: boolean;
}) {
  return (
    <div>
      <div className={"text-white/80 " + (primary ? "text-sm" : "text-xs")}>{label}</div>
      <div className={"font-bold leading-tight " + (primary ? "text-4xl" : "text-xl")}>
        {value}
        {unit ? <span className="ml-1 text-base font-medium text-white/80">{unit}</span> : null}
      </div>
    </div>
  );
}

/** A neutral result row for tools that show many small values. */
export function StatRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-ink-100 py-2.5 last:border-0">
      <span className="text-sm text-ink-600">{label}</span>
      <span className="font-semibold text-ink-900">
        {value}
        {unit ? <span className="ml-1 text-sm font-normal text-ink-400">{unit}</span> : null}
      </span>
    </div>
  );
}

export function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition";
  const variants = {
    primary: "bg-brand-600 text-white shadow-sm hover:bg-brand-700",
    ghost: "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50",
  };
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}

/** Small helper to format numbers cleanly (avoids 12.000000001 noise). */
export function fmt(n: number, decimals = 0): string {
  if (!isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}
