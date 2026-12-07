import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/linguistics";
export const sources = [
  {
    title: "Jurafsky and Martin, Speech and Language Processing",
    url: "https://web.stanford.edu/~jurafsky/slp3/",
  },
  {
    title: "Stanford, Introduction to Information Retrieval",
    url: "https://nlp.stanford.edu/IR-book/",
  },
];
export const context = {
  category: "linguistics",
  title: "Measure variation in language",
  description:
    "Compare vocabulary, edit cost, bigrams, token surprise and word concentration.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "type-token-ratio",
    "Type–Token Ratio",
    "Type–token ratio divides the number of different word forms by the number of running tokens.",
    "Repeating a word increases token count without adding a distinct type. That can reduce the ratio without losing vocabulary.",
    "Compare two transcripts after standardizing tokenization and passage length.",
    "The board starts with 20 distinct words and adds repeats only. Case, morphology and punctuation conventions are held fixed.",
    "Compare the falling ratio with the unchanged distinct count. Longer text samples can contain more repetitions.",
    [
      "Repeat words without changing vocabulary",
      "Begin with 20 unique tokens and no extra repeats.",
      20,
      "The token count doubles while types stay fixed. The ratio becomes one half.",
    ],
    [
      "A lower ratio always proves a writer knows fewer words.",
      "Text length, topic and tokenization can change the ratio even if underlying vocabulary does not.",
    ],
    [
      "Why match sample length before using this metric?",
      "Longer samples offer more chances to repeat common words, so fair comparisons need comparable lengths or a different measure.",
    ],
    "Which tokenization choice would change the type count in your sample?",
    models["type-token-ratio"],
    sources[0],
  ),
  lesson(
    "weighted-edit-distance",
    "Weighted Edit Distance",
    "Weighted edit distance is the minimum total cost among allowed edit sequences transforming one string into another.",
    "For one distinct source and target letter, substitution competes with deletion plus insertion. Each insertion and deletion costs one here.",
    "Explain why different edit penalties can choose different alignments under the same spellings.",
    "The example is one letter changed to another, with three allowed edits and no transposition.",
    "At substitution cost two, both paths tie. Above two, the longer sequence costs less.",
    [
      "Change one letter with weighted edits",
      "Begin with substitution cost one.",
      3,
      "A two-operation sequence now beats one expensive substitution, so minimum cost caps at two.",
    ],
    [
      "Minimum edit distance always chooses the fewest operations.",
      "The weighted objective minimizes total cost, which may differ from operation count.",
    ],
    [
      "When would substitution and delete–insert tie?",
      "They tie when substitution costs exactly the sum of deletion and insertion, here two units.",
    ],
    "What costs would distinguish typing errors from phonetic similarities?",
    models["weighted-edit-distance"],
    sources[0],
  ),
  lesson(
    "bigram-smoothing",
    "Bigram Add-One Smoothing",
    "Add-one smoothing adds a pseudocount for every possible next token before normalizing a conditional bigram distribution.",
    "The prefix has ten observations, with the target occurring a of those times. With vocabulary B, smoothing gives (a+1)/(10+B).",
    "Inspect why a sentence model can assign a positive probability to an unseen continuation.",
    "A fixed prefix count of ten and closed vocabulary are assumed. Add-one is a teaching baseline.",
    "Compare smoothed and raw probabilities. Additional vocabulary shares the redistributed probability mass.",
    [
      "Give a new continuation nonzero probability",
      "Start with zero observations for the target and four candidates.",
      3,
      "The smoothed probability increases with evidence, while probability mass remains reserved for alternatives.",
    ],
    [
      "Add one only to the observed target and keep the old denominator.",
      "Every vocabulary item receives a pseudocount, so the denominator increases by the full vocabulary size.",
    ],
    [
      "Can smoothing reduce the most common continuation’s probability?",
      "Yes. Adding equal counts moves the distribution toward uniformity and can reduce dominant probabilities.",
    ],
    "What would a very large vocabulary do to your probability estimates here?",
    models["bigram-smoothing"],
    sources[0],
  ),
  lesson(
    "surprisal-perplexity",
    "Surprisal and Perplexity",
    "Surprisal is the negative log probability of an observed token. Perplexity exponentiates the mean surprisal over a sequence.",
    "For two realised tokens, perplexity equals the inverse geometric mean of their assigned conditional probabilities.",
    "Compare models that disagree strongly about one continuation despite assigning the other token the same probability.",
    "Only two assigned probabilities are used. No tokenisation or language-model training is performed.",
    "One tiny probability produces a large penalty because the statistics work multiplicatively across tokens.",
    [
      "Score a surprising continuation",
      "Begin with probabilities of one half for both realised tokens.",
      10,
      "Lowering one probability to 10% drives its surprisal upward and raises sequence perplexity.",
    ],
    [
      "Perplexity equals the reciprocal arithmetic mean of probabilities.",
      "It uses an average in log space, so the underlying mean probability is geometric.",
    ],
    [
      "Should perplexity be compared across different tokenisations?",
      "Changing token units changes the average denominator and events. Use a common evaluation basis before comparing.",
    ],
    "What kinds of rare continuation would dominate the error on a short sequence?",
    models["surprisal-perplexity"],
    sources[0],
  ),
  lesson(
    "herfindahl-word-concentration",
    "Word-Use Concentration",
    "A squared-share concentration index measures how strongly a token distribution is concentrated in a small number of types.",
    "Four word types divide all uses. One takes the adjustable share and the others split the remainder evenly, then squared shares sum.",
    "Compare distribution concentration even when the exact same words occur in both passages.",
    "Four positive shares are used. This measure ignores order, meaning and how text was tokenised.",
    "A high index means usage is more concentrated. Its reciprocal is an effective number under this order-two diversity measure.",
    [
      "Make one of four words dominate",
      "Begin at 25% share for each word.",
      70,
      "The concentration increases and effective word count falls despite the same four word types remaining present.",
    ],
    [
      "Concentration can change only if some types disappear.",
      "A redistribution of counts toward a dominant word can raise concentration without removing any type.",
    ],
    [
      "When is concentration lowest with four fixed types?",
      "Equal shares minimize squared-share concentration, giving a value of one quarter for four types.",
    ],
    "Which has more explanatory value for your text, total vocabulary or how much a few words dominate?",
    models["herfindahl-word-concentration"],
    sources[0],
  ),
];
