"use client";
import { useState } from "react";
import { SimulationShell } from "@/components/simulation/SimulationShell";
import { Choices, Actions } from "./prism/Shared";
import type { ChallengeGroup } from "@/content/effects/guides/challenges/types";

export default function ChallengeGame({
  group,
  start,
}: {
  group: ChallengeGroup;
  start: number;
}) {
  const [choices, setChoices] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState(false);
  const rounds = group.rounds.slice(start).concat(group.rounds.slice(0, start));
  const current = rounds[step];
  const score = choices.filter(
    (answer, i) => answer === rounds[i].answer,
  ).length;
  const options = [current.answer, current.alternative];
  if (current.id.split("").reduce((total, c) => total + c.charCodeAt(0), 0) % 2)
    options.reverse();
  const chosen = choices[step];
  function reset() {
    setStep(0);
    setHint(false);
    setChoices([]);
  }
  return (
    <SimulationShell
      label={group.title}
      number={null}
      actions={
        <button type="button" onClick={reset}>
          Reset
        </button>
      }
    >
      <section
        className="prism-board simple-board frontier-board depth-board challenge-game"
        aria-label={group.title}
      >
        <div className="simulation-intro" aria-live="polite">
          <div>
            <span className="eyebrow">
              Round {step + 1} of {rounds.length} · {score} correct
            </span>
            <h2>{current.name}</h2>
          </div>
        </div>
        <Choices
          label={current.prompt}
          options={options}
          value={chosen ?? ""}
          disabled={!!chosen}
          onChange={(choice) => setChoices([...choices, choice])}
        />
        {!chosen && !hint && (
          <Actions>
            <button type="button" onClick={() => setHint(true)}>
              Show hint
            </button>
          </Actions>
        )}
        {hint && !chosen && <p className="prism-panel">{current.hint}</p>}
        {chosen && (
          <>
            <div role="status" className="prism-panel">
              <strong>
                {chosen === current.answer ? "Correct." : "Correct choice ·"}{" "}
                {current.answer}
              </strong>
              <p>{current.reason}</p>
              <details>
                <summary>{current.question}</summary>
                <p>{current.reply}</p>
              </details>
              {step === rounds.length - 1 && (
                <p>
                  Final score · {score} / {rounds.length}
                </p>
              )}
            </div>
            <Actions>
              {step === rounds.length - 1 ? (
                <button type="button" onClick={reset}>
                  Play again
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setHint(false);
                    setStep(step + 1);
                  }}
                >
                  Next round
                </button>
              )}
            </Actions>
          </>
        )}
      </section>
    </SimulationShell>
  );
}
