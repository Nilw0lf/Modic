"use client";
import { useState } from "react";
import { SimulationShell } from "@/components/simulation/SimulationShell";
import { Actions, Choices } from "./prism/Shared";
import type { WattsExercise as Exercise } from "@/lib/watts-exercise";

export default function WattsExercise({ exercise }: { exercise: Exercise }) {
  const [choice, setChoice] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [revised, setRevised] = useState("");
  const option = exercise.options.find((item) => item.label === choice);
  const alternative = exercise.options.find((item) => item.label !== choice);
  return (
    <SimulationShell
      label={exercise.name}
      number={null}
      actions={
        <button
          type="button"
          onClick={() => {
            setChoice("");
            setRevealed(false);
            setRevised("");
          }}
        >
          Reset
        </button>
      }
    >
      <div className="simulation-intro">
        <div>
          <h2>{exercise.name}</h2>
          <p>
            Choose an interpretation, then see what changes when a new detail
            enters.
          </p>
        </div>
      </div>
      <section
        aria-label={`Explore ${exercise.name}`}
        className="prism-board simple-board frontier-board depth-board watts-board"
      >
        <p>{exercise.scenario}</p>
        <Choices
          label="Your first interpretation"
          options={exercise.options.map((item) => item.label)}
          value={choice}
          disabled={revealed}
          onChange={setChoice}
        />
        {option && (
          <p className="prism-panel" role="status">
            {option.consequence}
          </p>
        )}
        {option && !revealed && (
          <Actions>
            <button type="button" onClick={() => setRevealed(true)}>
              Reveal the new detail
            </button>
          </Actions>
        )}
        {revealed && (
          <>
            <p className="prism-panel" role="status">
              {exercise.reveal}
            </p>
            <Choices
              label="After the reveal"
              options={["Keep my interpretation", "Revise my interpretation"]}
              value={revised}
              onChange={setRevised}
            />
            {revised && (
              <div aria-live="polite" className="prism-panel">
                <p>
                  {revised === "Keep my interpretation"
                    ? `You kept “${choice}.” ${option?.consequence}`
                    : `Compare “${alternative?.label}.” ${alternative?.consequence}`}
                </p>
                <p>{exercise.discussion}</p>
                <p>{exercise.reflection}</p>
              </div>
            )}
          </>
        )}
      </section>
      <p className="simulation-disclaimer">{exercise.limitation}</p>
    </SimulationShell>
  );
}
