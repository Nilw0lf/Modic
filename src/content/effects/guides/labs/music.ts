import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/music";
export const sources = [
  {
    title: "Open Music Theory, Sound and Pitch",
    url: "https://viva.pressbooks.pub/openmusictheory/",
  },
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
];
export const context = {
  title: "Hear relationships in pitch and rhythm",
  description: "Explore tuning, interference and time grids.",
  category: "music",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "equal-temperament",
    "Twelve-Tone Equal Temperament",
    "Twelve-tone equal temperament divides an octave into twelve equal logarithmic frequency steps.",
    "From a 440 Hz reference, n steps multiply frequency by 2^(n/12). Equal steps add equal cents while absolute Hertz gaps grow higher up.",
    "Tune interval comparisons without assuming equal steps have equal frequency differences.",
    "The reference and equal temperament are fixed. Pitch perception and instrument inharmonicity are omitted.",
    "The twelfth step doubles frequency instead of adding twelve fixed Hertz increments.",
    [
      "Raise a pitch by one octave",
      "Begin at the 440 Hz reference.",
      12,
      "Arrive at 880 Hz after twelve identical multiplicative steps.",
    ],
    [
      "A semitone is always the same number of Hertz.",
      "It is a fixed frequency ratio in equal temperament, making its absolute Hertz gap larger at higher pitches.",
    ],
    [
      "Why can two differently named notes share one frequency in this system?",
      "Enharmonic spelling can distinguish musical roles while equal temperament assigns the shared key one frequency.",
    ],
    "Where could a fixed-frequency sensor confuse musical interval size?",
    models["equal-temperament"],
    sources[0],
  ),
  lesson(
    "musical-beats",
    "Acoustic Beats",
    "Beating is the periodic change in amplitude heard when close sinusoidal tones superpose.",
    "The envelope magnitude repeats at the absolute difference of the two frequencies, independent of their arithmetic mean in the ideal pair.",
    "Compare possible tuning offsets using the speed of the amplitude fluctuations.",
    "Two sustained equal-amplitude sinusoids are assumed. There is no audio or hearing threshold model.",
    "A larger frequency gap speeds beating. Zero gap gives steady amplitude for fixed phase.",
    [
      "Bring two hypothetical tones into tune",
      "Begin with 440 Hz and a second tone three Hz above it.",
      0,
      "The difference vanishes, so there are no periodic beats in the ideal pair.",
    ],
    [
      "Beat rate equals the average frequency of the tones.",
      "The average relates to the fast oscillation, while the difference sets the slow modulation pattern.",
    ],
    [
      "Could the same beats tell you whether the second pitch is sharp or flat?",
      "Beat magnitude alone cannot determine which frequency is higher. Use another pitch cue or a controlled adjustment.",
    ],
    "How would you tell whether a sound’s fluctuation came from beating or a changing source?",
    models["musical-beats"],
    sources[0],
  ),
  lesson(
    "cents-pitch-ratio",
    "Pitch Interval in Cents",
    "Cents express musical intervals logarithmically, with 1200 representing a doubling of frequency.",
    "For ratio r, cents equal 1200 log₂ r. The signed scale makes reciprocal intervals opposite in size.",
    "Compare tuning deviations independently of absolute register.",
    "A pure frequency ratio is used with no acoustic perception claims.",
    "Ratios near one correspond to small signed intervals, while ratio two corresponds to an octave.",
    [
      "Measure a frequency ratio of three to two",
      "Begin with equal frequencies and ratio one.",
      1.5,
      "The measured interval is about 702 cents, close to but above seven equal-tempered steps.",
    ],
    [
      "A difference of one cent always means one Hertz.",
      "Cents represent multiplicative frequency differences. Hertz differences depend on the starting pitch.",
    ],
    [
      "Does the scale preserve the order of frequency ratios?",
      "Yes, logarithm is monotonic for positive ratios. It also turns multiplication of ratios into addition of interval sizes.",
    ],
    "Would your application need exact tuning or a perceptual tolerance?",
    models["cents-pitch-ratio"],
    sources[0],
  ),
  lesson(
    "polyrhythm-alignment",
    "Polyrhythm Alignment",
    "Two evenly spaced pulse patterns realign when their phase grids share a point in a common cycle.",
    "For a and b equal subdivisions of the same loop, gcd(a,b) attacks coincide per loop, counting its opening and excluding the repeated end.",
    "Identify alignments in a rehearsal grid without inferring accents or meter.",
    "Pulses start simultaneously, stay perfectly even, and share one loop. No performance timing or audio is modeled.",
    "Coprime subdivisions share only the opening. More shared factors create additional coincidences.",
    [
      "Compare four against three and four against six",
      "Start with three pulses against four in one loop.",
      6,
      "The two grids now meet twice within each loop under the counting convention.",
    ],
    [
      "Coincidences equal the least common multiple of the pulse counts.",
      "The least common multiple determines a common fine grid. Actual coincidences within a loop are counted by the greatest common divisor.",
    ],
    [
      "Why exclude the final endpoint from the count?",
      "It repeats the beginning of the next loop, so counting both would double count across consecutive cycles.",
    ],
    "Where would you place a shared accent to make a difficult pattern easier to follow?",
    models["polyrhythm-alignment"],
    sources[0],
  ),
  lesson(
    "rhythmic-swing-ratio",
    "Rhythmic Swing Ratio",
    "A swing ratio allocates the duration of a pair of nominally equal notes unequally between the first and second subdivisions.",
    "At a long-to-short ratio r, the first onset gap takes r/(1+r) of the beat. Tempo determines the milliseconds available.",
    "Translate a long–short description into editable note spacing.",
    "Only one beat and fixed tempo are used. Accent, articulation and expressive timing are omitted.",
    "Changing ratio moves the intermediate onset while the next beat still arrives on schedule.",
    [
      "Shift a straight pair toward triplet spacing",
      "Begin with ratio one and tempo 120 beats per minute.",
      2,
      "The first onset gap moves from 250 ms to roughly 333 ms, with the same 500 ms total beat.",
    ],
    [
      "Swing always means an exact triplet ratio in actual music.",
      "Musicians use different timing depending on tempo, style and phrasing. The ratio is a transparent simplification.",
    ],
    [
      "Can two tempos share the same swing ratio?",
      "Yes. Relative subdivision is preserved, but both actual onset gaps change with the beat duration.",
    ],
    "What would you measure in a recording to infer a swing ratio?",
    models["rhythmic-swing-ratio"],
    sources[0],
  ),
];
