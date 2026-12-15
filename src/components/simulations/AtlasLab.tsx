"use client";

import { useState } from "react";
import type { LabModel } from "@/lib/simulations/atlas-labs";
import { labResults, labValue } from "@/lib/simulations/atlas-labs";
import { Actions, Slider, Stats, Plot } from "./prism/Shared";
import { SimulationShell } from "@/components/simulation/SimulationShell";

export default function AtlasLab({
  model,
  name,
  question,
  interpretation,
  target,
  limitation,
}: {
  model: LabModel;
  name: string;
  question: string;
  interpretation: string;
  target?: number;
  limitation: string;
}) {
  const defaults = model.dials.map((dial) => dial[3]);
  const [values, setValues] = useState(defaults);
  const [comparison, setComparison] = useState<number[] | null>(null);
  const results = labResults(model, values);
  const previous = comparison ? labResults(model, comparison) : null;
  const [axis, low, high, , step = 1] = model.dials[0];
  const intervals = Math.round((high - low) / step);
  function trace(settings: number[]): [number, number][] {
    const samples = Math.min(intervals, 40);
    return Array.from({ length: samples + 1 }, (_, i) => {
      const tick = Math.round((i * intervals) / samples);
      const x = Number((low + tick * step).toFixed(9));
      return [x, labResults(model, [x, ...settings.slice(1)])[model.trace][1]];
    });
  }
  const series = [{ name: results[model.trace][0], points: trace(values) }];
  if (comparison && comparison[1] !== values[1]) {
    series.push({ name: "At pinned second input", points: trace(comparison) });
  }
  const yValues = series.flatMap(({ points }) => points.map(([, y]) => y));
  if (previous) yValues.push(previous[model.trace][1]);
  yValues.push(results[model.trace][1]);
  const minY = Math.min(0, ...yValues);
  const maxY = Math.max(0, ...yValues);

  return (
    <SimulationShell
      label={name}
      number={null}
      actions={
        <button
          type="button"
          onClick={() => {
            setValues(defaults);
            setComparison(null);
          }}
        >
          Reset
        </button>
      }
    >
      <div className="simulation-intro">
        <div>
          <h2>{name}</h2>
          <p>{question}</p>
        </div>
      </div>
      <section
        className="simple-board frontier-board depth-board prism-board atlas-lab"
        aria-label={`Explore ${name}`}
      >
        {model.dials.map(([label, min, max, , step], i) => (
          <Slider
            key={label}
            label={label}
            min={min}
            max={max}
            step={step}
            value={values[i]}
            onChange={(value) =>
              setValues((current) =>
                current.map((old, index) => (index === i ? value : old)),
              )
            }
          />
        ))}
        {target !== undefined && (
          <div role="status" className="prism-panel">
            <strong>Goal · {labValue(target)}</strong>
            <p>
              {labValue(results[0][1]) === labValue(target)
                ? "Target reached! Try another setting and compare."
                : results[0][1] < target
                  ? "Your result is below the goal."
                  : "Your result is above the goal."}
            </p>
          </div>
        )}
        <Actions>
          <button type="button" onClick={() => setComparison([...values])}>
            Pin current result
          </button>
          {comparison && (
            <button type="button" onClick={() => setComparison(null)}>
              Clear comparison
            </button>
          )}
        </Actions>
        <Stats
          items={results.map(([label, value, unit]) => [
            label,
            labValue(value, unit),
          ])}
        />
        {previous && (
          <div className="prism-panel">
            <p>
              Pinned inputs:{" "}
              {model.dials
                .map(([label], i) => `${label} = ${comparison?.[i]}`)
                .join(" · ")}
            </p>
            <Stats
              items={previous.map(([label, value, unit], i) => [
                `Pinned ${label}`,
                `${labValue(value, unit)} · change ${labValue(results[i][1] - value, unit === "%" ? "pp" : unit)}`,
              ])}
            />
          </div>
        )}
        <Plot
          series={series}
          xLabel={axis}
          yLabel={
            results[model.trace][2]
              ? `${results[model.trace][0]} (${results[model.trace][2]})`
              : results[model.trace][0]
          }
          minX={low}
          maxX={high}
          minY={minY}
          maxY={maxY === minY ? minY + 1 : maxY}
          discretePoint={[values[0], results[model.trace][1]]}
          referencePoint={
            comparison && previous
              ? [comparison[0], previous[model.trace][1]]
              : undefined
          }
        />
        <p>{interpretation}</p>
      </section>
      <p className="simulation-disclaimer">{limitation}</p>
    </SimulationShell>
  );
}
