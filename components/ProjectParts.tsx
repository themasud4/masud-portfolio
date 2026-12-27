import type { CSSProperties } from "react";

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

/** Labelled steps whose line fills in as the visitor scrolls (see .flow in globals.css). */
export function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure className="flow">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map((step, i) => <li key={step} style={{ "--i": i } as CSSProperties}>{step}</li>)}
      </ol>
    </figure>
  );
}
