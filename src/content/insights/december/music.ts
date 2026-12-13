import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/music";
export const insight = releaseInsight(labs, sources, {
  slug: "musical-beats-equal-temperament-cents-polyrhythm",
  title: "Pitch, Beats and Rhythm Measured with Ratios",
  topic: "Systems in practice",
  description:
    "Compare equal temperament, acoustic beats, pitch in cents, polyrhythm alignment and swing timing with editable examples.",
  intro:
    "A pair of tones can be close in musical interval and produce a readily distinguishable pattern of beating. Two parallel rhythmic grids can start together and diverge before meeting again. Ratios help explain these phenomena so long as the measurement is clear. Frequency, pulse position and timing feel describe separate things.",
  takeaway:
    "Write which feature repeats and on which scale. A logarithmic pitch step, a frequency difference and a timed subdivision should not be compared as one number.",
  setup:
    "Anchor the tuning model at 440 Hz. Advance by twelve equal-tempered semitones and read the doubled frequency. Compare the ratio between consecutive steps before considering their difference in Hertz.",
  analysis: [
    {
      title: "Equal pitch steps have unequal Hertz gaps",
      paragraphs: [
        "The ratio per semitone stays fixed in equal temperament, while subtraction between nearby pitches gives a larger absolute gap higher in the range. A cents reading is therefore useful when you want to compare an interval consistently across registers.",
        "Beats in a simple two-tone case depend on the difference in frequency. If a tone’s adjustment makes beating slower, it can indicate the frequencies are moving closer. The same slow beat count alone does not reveal which side of the reference the adjusted tone occupies.",
      ],
    },
    {
      title: "Cents turn a frequency ratio into an additive interval",
      paragraphs: [
        "A musician can combine intervals with logarithmic units because multiplying their ratios adds their logarithms. Three-to-two is about 702 cents, slightly wider than seven equal-tempered semitones. That comparison specifies a numerical difference without declaring how noticeable it will be in practice.",
        "A higher base tone with the same ratio preserves the computed interval while altering the Hertz separation. When testing a tuner, record the reference and the convention behind any rounded reading.",
      ],
    },
    {
      title: "Rhythm can be measured with more than one grid",
      paragraphs: [
        "A three-against-four cycle has three equally spaced attacks in one pattern and four in the other. With both beginning together they coincide at a subset of positions. A common finer grid can display them without making all of those positions actual joint attacks.",
        "Swing changes a different part of the grid. At a fixed tempo, redefining the long-to-short ratio shifts an intermediate onset but leaves the next beat time fixed. Real performance also varies with articulation, placement and style, so a timing ratio is one focused observation.",
      ],
    },
  ],
  checks: [
    "Use a Hertz difference to describe the ideal beat frequency.",
    "Use a ratio or cents for musical interval size.",
    "Count the loop boundary only once.",
    "Record actual onset times when discussing performance feel.",
  ],
  deep: "The beat-count calculation assumes sustained ideal tones. Real instruments have partials and transients. When different components interact, their fluctuations can be more complicated than a single envelope, which makes explicit listening or spectral measurement valuable alongside any simple ratio.",
  reflection:
    "Which of your own musical comparisons would become clearer if you wrote it first as a ratio?",
  tasks: [
    "Find the pitch after twelve steps.",
    "Set the frequency gap to zero and compare both outputs.",
    "Compare unison with a three-to-two frequency ratio.",
    "Change one pulse count and find recurring shared attacks.",
    "Change timing feel while keeping total beat duration fixed.",
  ],
});
