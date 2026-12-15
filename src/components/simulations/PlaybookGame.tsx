"use client";
import AtlasLab from "./AtlasLab";
import { cases } from "@/content/effects/guides/playbooks/models";
import { labModel } from "@/lib/simulations/atlas-labs";
export default function PlaybookGame({ id }: { id: string }) {
  const r = cases.find((item) => item.id === id)!;
  return (
    <AtlasLab
      name={r.name}
      question={r.question}
      interpretation={r.rule}
      limitation={r.limitation}
      target={r.target}
      model={labModel([[r.label, r.min, r.max, r.start]], (x) => [
        [r.output, r.calculate(x)],
      ])}
    />
  );
}
