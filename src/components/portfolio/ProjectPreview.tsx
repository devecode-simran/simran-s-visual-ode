import { useState, type ReactNode } from "react";
import type { ProjectPreview as PreviewKind } from "@/lib/projects";

type ProjectPreviewProps = {
  kind: PreviewKind;
  /** Local controls. Off when the preview sits inside a link. */
  interactive?: boolean;
};

const riskBands = [
  { id: "low", label: "Low", width: "28%", note: "Stable weekly order rhythm. No offer." },
  { id: "mid", label: "Watch", width: "46%", note: "Gap since last order is widening. Nudge first." },
  { id: "high", label: "High", width: "72%", note: "Lapse likely. Price a coupon against revenue at risk." },
] as const;

const shelves = {
  Care: ["Crocin", "ORS", "Bandage"],
  Wellness: ["Vitamin D", "Omega-3", "Protein"],
  Cold: ["Vaporub", "Steam cap", "Lozenges"],
} as const;

export function ProjectPreview({ kind, interactive = false }: ProjectPreviewProps) {
  if (kind === "churn") return <ChurnPreview interactive={interactive} />;
  if (kind === "mendit") return <MenditPreview interactive={interactive} />;
  return <FinancePreview interactive={interactive} />;
}

function Frame({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full min-h-52 flex-col bg-[#f4f1ea] p-4 text-[#1c1915] md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6b645c]">{name}</p>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6b645c]">Sketch</p>
      </div>
      {children}
    </div>
  );
}

function ChurnPreview({ interactive }: { interactive: boolean }) {
  const [band, setBand] = useState<(typeof riskBands)[number]["id"]>("high");
  const active = riskBands.find((item) => item.id === band) ?? riskBands[2];

  return (
    <Frame name="RetainIQ">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["At risk", "1,284"],
          ["Exposure", "₹18.4L"],
          ["Sim ROI", "2.1×"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-md border border-[#e4ddd2] bg-white px-2 py-2">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#6b645c]">{label}</p>
            <p className="mt-1 font-serif text-lg leading-none">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2" role={interactive ? "group" : undefined} aria-label="Risk bands">
        {riskBands.map((item) => {
          const selected = item.id === active.id;
          const bar = (
            <>
              <span className="w-14 shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.08em]">
                {item.label}
              </span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ebe4d8]">
                <span
                  className="block h-full rounded-full bg-[#1c1915]"
                  style={{ width: selected ? item.width : "18%" }}
                />
              </span>
            </>
          );

          if (!interactive) {
            return (
              <div key={item.id} className="flex items-center gap-2">
                {bar}
              </div>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setBand(item.id)}
              className="flex min-h-11 w-full items-center gap-2 rounded-md px-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1915]"
            >
              {bar}
            </button>
          );
        })}
      </div>
      <p className="mt-3 font-mono text-xs leading-relaxed text-[#3f3a34]">{active.note}</p>
    </Frame>
  );
}

function MenditPreview({ interactive }: { interactive: boolean }) {
  const [shelf, setShelf] = useState<keyof typeof shelves>("Care");
  const items = shelves[shelf];

  return (
    <Frame name="Mendit · Indiranagar">
      <div className="rounded-full border border-[#e4ddd2] bg-white px-3 py-2 font-mono text-xs text-[#6b645c]">
        Search medicines, 18–25 min
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role={interactive ? "group" : undefined} aria-label="Shelves">
        {(Object.keys(shelves) as (keyof typeof shelves)[]).map((name) => {
          const selected = name === shelf;
          const className = `min-h-11 rounded-full border px-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] ${
            selected ? "border-[#1c1915] bg-[#1c1915] text-[#f4f1ea]" : "border-[#e4ddd2] bg-white"
          }`;
          if (!interactive) {
            return (
              <span key={name} className={className}>
                <span className="inline-flex h-11 items-center">{name}</span>
              </span>
            );
          }
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => setShelf(name)}
              className={`${className} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1915]`}
            >
              {name}
            </button>
          );
        })}
      </div>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-center justify-between rounded-md border border-[#e4ddd2] bg-white px-3 py-2"
          >
            <span className="font-serif text-base">{item}</span>
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-[#6b645c]">Add</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function FinancePreview({ interactive }: { interactive: boolean }) {
  const [mode, setMode] = useState<"income" | "spend">("spend");
  const bars = mode === "spend" ? [40, 70, 55, 88, 46] : [72, 64, 80, 58, 90];

  return (
    <Frame name="Finance Tracker">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#6b645c]">Balance</p>
          <p className="font-serif text-3xl leading-none">₹84,200</p>
        </div>
        <div className="flex rounded-full border border-[#e4ddd2] bg-white p-1" role={interactive ? "group" : undefined} aria-label="Cash flow">
          {(["income", "spend"] as const).map((item) => {
            const selected = item === mode;
            const className = `min-h-10 rounded-full px-3 font-mono text-[0.65rem] uppercase tracking-[0.08em] ${
              selected ? "bg-[#1c1915] text-[#f4f1ea]" : ""
            }`;
            if (!interactive) {
              return (
                <span key={item} className={className}>
                  <span className="inline-flex h-10 items-center">{item}</span>
                </span>
              );
            }
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setMode(item)}
                className={`${className} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1c1915]`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-5 flex h-24 items-end gap-2" aria-hidden>
        {bars.map((height, index) => (
          <span
            key={`${mode}-${index}`}
            className="flex-1 rounded-t-sm bg-[#1c1915]"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <p className="mt-3 font-mono text-xs text-[#3f3a34]">
        {mode === "spend" ? "Rent and groceries lead this month." : "Salary clears on the first week."}
      </p>
    </Frame>
  );
}
