import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/signals";
export const sources = [
  {
    title: "MIT OpenCourseWare, Signals and Systems",
    url: "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/",
  },
  {
    title: "NIST Engineering Statistics Handbook",
    url: "https://www.itl.nist.gov/div898/handbook/",
  },
];
export const context = {
  title: "Read sampling and noise",
  description: "Connect frequency, sampling, dynamic range and averaging.",
  category: "information",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "nyquist-aliasing",
    "Nyquist Sampling and Aliasing",
    "Aliasing occurs when different continuous frequencies produce indistinguishable discrete samples.",
    "For a real sinusoid sampled at fs, frequencies fold into [0,fs/2]. The readout gives distance to the nearest multiple of fs.",
    "Predict a false low tone caused by insufficient sampling in an idealized measurement.",
    "A single real tone, uniform sampling and no anti-alias filter are assumed. Special phase behavior at the boundary is omitted.",
    "The triangle-like trace folds at half the sampling rate and at its multiples.",
    [
      "Sample beyond the Nyquist boundary",
      "Start with an 8 Hz tone sampled at 20 Hz.",
      14,
      "The 14 Hz tone folds to 6 Hz in the sampled frequency range.",
    ],
    [
      "Sampling faster than the tone frequency always prevents aliasing.",
      "For ideal band-limited reconstruction the sample rate must exceed twice the highest frequency component under standard assumptions.",
    ],
    [
      "Can interpolation recover the right original tone after aliasing?",
      "The samples alone cannot distinguish every candidate. Recovery requires extra information or preventing aliasing before sampling.",
    ],
    "Which signals might enter above your intended sensor bandwidth?",
    models["nyquist-aliasing"],
    sources[0],
  ),
  lesson(
    "decibels-power-ratio",
    "Decibels and Power Ratios",
    "A decibel expresses a power ratio on a base-ten logarithmic scale.",
    "A power ratio r yields 10 log₁₀(r) dB. Equal multiplicative power changes add the same number of decibels.",
    "Convert a reported level difference into an actual power comparison.",
    "A dimensionless positive power ratio is used, with no loudness model.",
    "The zero reading means equal powers. A negative value denotes a ratio below one.",
    [
      "Make a tenfold power comparison",
      "Start at equal power with ratio one.",
      10,
      "The power ratio ten corresponds to a 10 dB increase.",
    ],
    [
      "Zero decibels always means no power.",
      "Zero decibels means equality to the chosen reference, so the absolute power can be nonzero.",
    ],
    [
      "When does the amplitude form use twenty times the logarithm?",
      "If power is proportional to squared amplitude with matching impedance, the square becomes a factor of two in the logarithm.",
    ],
    "What reference would you need to compare two absolute level readings?",
    models["decibels-power-ratio"],
    sources[0],
  ),
  lesson(
    "quantization-error",
    "Uniform Quantization Error",
    "Quantization replaces a continuous value with a selected value on a discrete numerical grid.",
    "A unit interval divided into 2ᵇ equal bins gives maximum nearest-centre rounding error half a bin, within range.",
    "Compare amplitude resolution before choosing a teaching digital encoder.",
    "The quantizer uses bin centres, no overload and exact arithmetic. Error is reported as a bound.",
    "An extra bit doubles the number of levels and halves the maximum within-range error.",
    [
      "Increase numerical resolution by two bits",
      "Begin with eight bits for the unit interval.",
      10,
      "Four times as many levels reduce the error bound to one quarter.",
    ],
    [
      "More bits make noisy measurements precisely true.",
      "More bits can reduce rounding error while the original noise and bias remain.",
    ],
    [
      "Why distinguish an error bound from typical error?",
      "A bound guarantees a maximum under the stated model. Actual errors depend on where samples land inside the bins.",
    ],
    "Which source of error should you measure before adding resolution?",
    models["quantization-error"],
    sources[0],
  ),
  lesson(
    "moving-average-filter",
    "Moving Average Filter",
    "A moving average replaces a sample with the mean across a specified window.",
    "For a trailing window of n on steady independent noise, variance falls by n. Its linear-phase delay is (n−1)/2 samples.",
    "Trade simpler noise reduction against a slower response in a stream of readings.",
    "Noise is uncorrelated and the window is filled. Signal distortion varies with frequency.",
    "Increasing window size reduces output noise while increasing delay, so both outputs should be tracked.",
    [
      "Smooth a signal over a longer window",
      "Start with four samples and input noise SD two.",
      16,
      "Output noise SD halves, while the delay rises by six samples.",
    ],
    [
      "A longer moving average improves every measurement task.",
      "Longer windows attenuate fluctuations but also smear transitions and delay features of interest.",
    ],
    [
      "What if the input noise has persistent trends?",
      "Correlated noise terms do not average out at the independent 1/√n rate.",
    ],
    "How much delay could you accept to detect a real change?",
    models["moving-average-filter"],
    sources[0],
  ),
  lesson(
    "fourier-series-square-wave",
    "Square Wave Fourier Series",
    "A Fourier series represents a periodic signal using differently weighted harmonics of a base frequency.",
    "For the unit square wave with positive first half-cycle, odd sine terms enter as 4 sin(nx)/(πn).",
    "Compare a finite harmonic reconstruction to the target near a jump.",
    "The activity evaluates at an adjustable angle and uses a finite number of odd harmonics.",
    "Additional terms can improve values away from jumps while leaving overshoot near them.",
    [
      "Add harmonics near an edge",
      "Start with one harmonic at phase 15 degrees.",
      8,
      "Read whether the selected point moves toward one. Move the phase afterward to find remaining edge distortion.",
    ],
    [
      "Every added harmonic reduces pointwise error at every angle.",
      "Sine terms alternate in sign at some angles, so a finite sum can improve one point and worsen another.",
    ],
    [
      "What happens exactly at the jump in the ideal series?",
      "At the jump the series converges to the midpoint of the one-sided limits, which is zero for this square wave.",
    ],
    "Would you inspect the average error or the worst edge distortion for your use?",
    models["fourier-series-square-wave"],
    sources[0],
  ),
];
