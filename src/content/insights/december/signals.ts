import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/signals";
export const insight = releaseInsight(labs, sources, {
  slug: "sampling-aliasing-decibels-quantization-fourier",
  title: "Nyquist Aliasing, Decibels and Quantization Explained",
  topic: "Systems in practice",
  description:
    "Separate aliasing, numerical resolution, logarithmic power, averaging delay and harmonic reconstruction.",
  intro:
    "A digital measurement can look smooth and still represent the wrong frequency. It can also have plenty of samples while recording values on a coarse grid. Both problems affect what a signal looks like later, but their causes and remedies differ. Use these five models to identify what information the original measurement preserved.",
  takeaway:
    "Check sample timing before inferring frequency, value resolution before inspecting small magnitudes, and the reference ratio before comparing levels.",
  setup:
    "Place a single ideal sinusoid into a sampler running at 20 Hz. Compare a tone below half that rate with one above it. Frequency is the observable in this exercise, so the plotted alias is not a full reconstruction of the waveform.",
  analysis: [
    {
      title: "Sample spacing can hide the difference between two tones",
      paragraphs: [
        "Once two source frequencies fit the same samples, working harder on interpolation cannot settle which was present without new assumptions. An anti-alias filter restricts what reaches the sampler. Measuring at a faster rate changes which frequencies can be distinguished in the first place.",
        "A decibel level difference answers another question. It compares powers on a logarithmic scale, and the reported number needs a reference. Equal ratios can carry very different absolute power differences depending on the baseline.",
      ],
    },
    {
      title: "Resolution cannot undo a sampling mistake",
      paragraphs: [
        "A finer uniform amplitude grid reduces the hypothetical rounding error. If the sampling time grid aliases a tone, greater bit depth can simply measure the already ambiguous samples more precisely.",
        "Compare resolution and accuracy at separate stages in a data trace. Use repeated measurements to see when raw noise dwarfs rounding. Keep overload in view if the sensor input can exceed the numerical range.",
      ],
    },
    {
      title: "Smoothing and reconstruction both reshape features",
      paragraphs: [
        "A longer moving average can reduce independent noise at the cost of lag. To check a practical setting, mark a known transition, compare its estimated arrival time before and after smoothing, and report how a fixed threshold moved.",
        "A harmonic approximation can reconstruct a smooth interior while leaving overshoot near a jump. That makes edge quality a separate criterion from typical error. Inspect values close to and far from the edge before deciding whether another term helped your task.",
      ],
    },
  ],
  checks: [
    "Label the frequency units and sampling rate.",
    "Keep decibels tied to their reference and power convention.",
    "Check available range as well as quantization width.",
    "Compare noise reduction with the delay or distortion it adds.",
  ],
  deep: "The single-tone folding example is intentionally sparse. A real sample stream can contain many above-band components that fold into the same observed band. Once folded, the resulting frequencies can look perfectly legitimate, which is why avoiding that ambiguity at measurement time is useful.",
  reflection:
    "Which artifact would you investigate first if a new low-frequency feature appeared after replacing a sensor?",
  tasks: [
    "Find a higher tone that appears at a lower sampled frequency.",
    "Compare zero decibels with a tenfold power increase.",
    "Compare eight-bit and ten-bit step sizes.",
    "Compare the noise–delay tradeoff at two window lengths.",
    "Add harmonics and compare different phase angles.",
  ],
});
