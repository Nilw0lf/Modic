import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/model-evaluation";
export const insight = releaseInsight(labs, sources, {
  slug: "data-leakage-ridge-calibration-log-loss",
  title: "How to Audit a Prediction Model Beyond Its Accuracy",
  topic: "Evidence & causality",
  description:
    "Use leakage, ridge shrinkage, a majority baseline, log loss and calibration to diagnose different sources of apparent model quality.",
  intro:
    "A model can score well by memorizing leaked evaluations or by predicting the most common outcome. It can give a sensible average probability and still be unhelpful for choosing which case to inspect. Start with a target decision, then trace what the model saw and which performance details you need.",
  takeaway:
    "Audit the split before interpreting the score. Compare against a relevant baseline and inspect probability quality separately from hard classifications.",
  setup:
    "Start with a fixed clean-case result and allow a separate category of test cases answered perfectly through contamination. The model uses synthetic rates and keeps clean accuracy one fixed number as its headline rises.",
  analysis: [
    {
      title: "The evaluation has to preserve the real prediction boundary",
      paragraphs: [
        "When a later value enters a predictor, the score can reflect information that will be absent in use. A clean split can require grouping records from one person or organisation, honoring time or fitting transformations only inside training. Random row splitting is a convenient procedure when the row is the appropriate independent unit.",
        "Ridge shrinkage addresses a different source of instability. It changes the size of a coefficient after fitting the same relationship. That can reduce variation in estimates in appropriate situations, but the penalty does not repair a contaminated evaluation.",
      ],
    },
    {
      title: "A baseline reveals what accuracy can reward",
      paragraphs: [
        "When positive events are rare, an always-negative classifier can get a high fraction right. Compare its confusion outcomes with those of the model you care about. A missed event and an unnecessary intervention can have very different costs.",
        "A view by subgroup can reveal which members of a class the model serves. It is especially useful when one average would let a large, easy subgroup dominate. Deciding on a threshold then requires more than one number from the training notebook.",
      ],
    },
    {
      title: "Probability quality matters before a threshold is chosen",
      paragraphs: [
        "Log loss changes when a predicted probability moves even if the same side of a decision threshold is retained. It strongly penalizes assigning a very small probability to an outcome that occurred. A score across many examples summarizes more than count of correct hard labels.",
        "Calibration asks how actual frequencies compare with stated probabilities. A single group can have matching frequencies while a tool makes poor distinctions among people. Make clear whether your decision needs good probabilities, discrimination or a threshold-based action.",
      ],
    },
  ],
  checks: [
    "Write the latest time at which predictors can enter.",
    "Choose a majority baseline and a task-based baseline.",
    "Read separate false and true outcomes by class.",
    "Use a calibration comparison suited to the evaluation samples.",
  ],
  deep: "Validation losses and model settings are linked through a selection process. Choosing a penalty by watching repeatedly how it performs on an evaluation set can turn that set into part of development. Preserve a genuinely independent final check where the decision warrants it.",
  reflection:
    "Which already available feature would you remove if you discovered it came from after the decision point?",
  tasks: [
    "Add leaked rows and compare clean with headline accuracy.",
    "Increase regularization and measure the retained slope.",
    "Lower prevalence and see why recall remains zero.",
    "Push both probabilities away from one half and compare losses.",
    "Bring the forecast to the observed rate and inspect the sign.",
  ],
});
