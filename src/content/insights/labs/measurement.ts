import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/measurement";

export const measurementInsight = defineLabInsight(labs, sources, {
  slug: "cohens-kappa-kaplan-meier-measurement-uncertainty",
  title: "Cohen’s Kappa, Measurement Error and Censoring Explained",
  topic: "Evidence & causality",
  description:
    "Audit agreement, relative variability, measurement error, censored follow-up and imperfect detection through five worked examples.",
  intro:
    "A high agreement percentage can hide a common default label. A missing event can mean follow-up ended before it could be observed. A single estimate of variability can be difficult to compare across scales. The common task is to understand what was observed, what was missing and which denominator makes a summary interpretable.",
  takeaway:
    "Before interpreting any measurement, name the agreement baseline or observation opportunity. A raw score can combine the process you care about with how it was measured.",
  setup:
    "Use two synthetic raters with matching positive-label rates. The board constructs a feasible raw agreement from the marginals and the selected position within the agreement range. Compare observed agreement, chance agreement and kappa for the two settings.",
  sections: [
    {
      title: "Agreement depends on what the raters can agree about",
      paragraphs: [
        "If both raters use a dominant label most of the time, high raw agreement can arise even when labels are assigned independently under their marginal frequencies. Kappa subtracts that expected agreement and scales by remaining room for improvement.",
        "Changing positive-label prevalence can affect both expected agreement and the space of feasible tables. Read the raw and chance columns together. For a consequential labeling audit, inspect which kinds of errors the raters disagree about rather than assigning quality from a metric alone.",
      ],
    },
    {
      title: "Variation on a relative versus absolute scale",
      paragraphs: [
        "A coefficient of variation relates spread to mean on a ratio scale. Standard error of measurement in classical test theory instead puts error variation back in the original score units. Those outputs solve different comparison problems.",
        "A ratio can improve merely because the typical measurement is larger. A more reliable measure can still be systematically biased with respect to the task. Compare a score with a reference criterion when validity, not repeatability, is the main question.",
      ],
    },
    {
      title: "Censoring and missed detection need an observation process",
      paragraphs: [
        "Kaplan–Meier updates survival conditional on a risk set at each event time. A subject censored before the second time is no longer in that denominator. No event is added just because their observation record ended.",
        "In a detection survey, no observation can occur even when a target exists. The board’s independent probability calculation estimates the chance visits would find a stipulated target. Inferring actual presence requires more information, such as a prior or an occupancy model that also accounts for false observations where relevant.",
      ],
    },
  ],
  deeper:
    "When a measurement suggests strong agreement or high survival, ask whether the denominator is partly a result of selection. A changed mix of labels or different follow-up opportunities can make a comparison shift while the underlying phenomenon is unchanged. Try writing one row per observation with the original score, the time at which observation stops and an explicit event indicator. Keeping those fields separate prevents a missing observation from becoming an invented event. A similar ledger for two raters preserves their disagreements before any chance correction compresses them.",
  reflection:
    "Which observation would help tell whether your measure reflects more agreement or simply more use of the same label?",
  checks: [
    "Inspect raw observations alongside normalized or chance-adjusted summaries.",
    "Write which people or records remain at risk before each event step.",
    "Distinguish scale invariance from invariance after an arbitrary origin shift.",
    "Check whether observation failures could share a common cause.",
  ],
  tasks: [
    "Try different annotation mixes and inspect observed versus expected agreement.",
    "Hold standard deviation fixed while changing average size.",
    "Compare error spread at 64% and 91% reliability.",
    "Keep later events fixed and vary the number of censored records.",
    "Compare detection from two visits and five visits.",
  ],
});
