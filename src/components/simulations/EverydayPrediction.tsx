"use client";
import { useState } from "react";
import { SimulationShell } from "@/components/simulation/SimulationShell";
import { compare, everydayCases } from "@/content/effects/guides/everyday";
import { Choices, Slider, Stats, Actions } from "./prism/Shared";
import { labModel, labValue } from "@/lib/simulations/atlas-labs";
import AtlasLab from "./AtlasLab";

export default function EverydayPrediction({ id }: { id: string }) {
  const item = everydayCases.find((entry) => entry.id === id)!;
  const [choice, setChoice] = useState("");
  const [explore, setExplore] = useState(false);
  const [value, setValue] = useState(() => compare(item).target);
  const {
    name,
    label,
    min,
    max,
    step,
    start,
    calculate,
    output,
    rule,
    correction,
    tip,
  } = item;
  const first = labValue(calculate(start));
  const next = labValue(calculate(value));
  const answer =
    first === next
      ? "Same"
      : calculate(value) > calculate(start)
        ? "Higher"
        : "Lower";
  if (explore)
    return (
      <>
        <button
          type="button"
          onClick={() => {
            setChoice("");
            setExplore(false);
          }}
        >
          Back to prediction
        </button>
        <AtlasLab
          model={labModel([[label, min, max, start, step]], (x) => [
            [output, calculate(x)],
          ])}
          name={name}
          question={rule}
          interpretation={tip}
          limitation={correction}
        />
      </>
    );
  return (
    <SimulationShell
      label={name}
      number={null}
      actions={
        <button
          type="button"
          onClick={() => {
            setChoice("");
            setValue(compare(item).target);
          }}
        >
          Reset
        </button>
      }
    >
      <div className="simulation-intro">
        <div>
          <h2>{name}</h2>
          <p>{rule}</p>
        </div>
      </div>
      <section
        className="simple-board frontier-board depth-board prism-board atlas-lab"
        aria-label={name}
      >
        <Stats
          items={[
            [label + " at the start", String(start)],
            [output, first],
          ]}
        />
        <Slider
          label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(v) => {
            setChoice("");
            setValue(v);
          }}
        />
        <Choices
          label={`At ${value}, how will “${output}” compare with ${first}?`}
          options={["Lower", "Same", "Higher"]}
          value={choice}
          onChange={setChoice}
        />
        {choice && (
          <div role="status" className="prism-panel">
            <strong>
              {choice === answer ? "You got it." : "Look again."} {output} ·{" "}
              {next}
            </strong>
            <p>{correction}</p>
            <p>{tip}</p>
          </div>
        )}
        <Actions>
          <button type="button" onClick={() => setExplore(true)}>
            Explore the full graph
          </button>
        </Actions>
      </section>
    </SimulationShell>
  );
}
