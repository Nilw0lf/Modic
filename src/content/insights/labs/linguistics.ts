import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/linguistics";

export const linguisticsInsight = defineLabInsight(labs, sources, {
  slug: "type-token-ratio-edit-distance-language-perplexity",
  title: "Type–Token Ratio, Edit Distance and Perplexity in Plain English",
  topic: "Systems in practice",
  description:
    "Explore five ways to measure text, from vocabulary diversity to edit costs, smoothed continuation probabilities and sequence perplexity.",
  intro:
    "A text can repeat common words often without losing any distinct words from its vocabulary. Two spellings can differ by one character even when a weighted comparison prefers deleting and reinserting that character. A language model can be highly confident about most tokens but struggle with one continuation. These examples show where the count, cost and probability definitions part company.",
  takeaway:
    "Write what a token is and what the measure preserves. A ratio, a minimum cost and a predictive probability each compress different information.",
  setup:
    "Begin with a constructed passage that contains twenty distinct word forms exactly once. Add repetitions only. The resulting longer passage contains as many types as before, so any drop in the ratio comes from the denominator.",
  sections: [
    {
      title: "Vocabulary counts are sensitive to how samples are made",
      paragraphs: [
        "Type–token ratio is easy to calculate, but lengths need to be comparable. Taking a small excerpt and a full transcript invites different opportunities to repeat words. Lowercasing, grouping inflected forms and splitting punctuation all change the type inventory.",
        "Weighted edit distance uses operations and costs instead of type counts. Where deletion plus insertion costs less than substitution, a longer edit sequence is the lower-cost explanation. In a real search or transcription task, costs can be calibrated to common confusions rather than set solely by convenience.",
      ],
    },
    {
      title: "Smoothing spends probability mass on unseen events",
      paragraphs: [
        "An unsmoothed count can give zero probability to a perfectly possible continuation that the sample never included. Add-one smoothing gives every allowed continuation a pseudocount, increasing both each numerator and the shared denominator. The choice of vocabulary is therefore part of the model.",
        "The method is transparent but can overallocate probability to unseen forms in a large vocabulary. For a serious comparison, inspect unseen and common continuations separately. A technique that improves one example may harm average fit across the complete evaluation set.",
      ],
    },
    {
      title:
        "Perplexity and concentration ask different questions about frequency",
      paragraphs: [
        "Perplexity follows a model’s probabilities on the tokens that actually occur. A very unlikely event adds a large log loss. In contrast, squared-share concentration describes the observed mix of types and does not need a model’s forecast probabilities.",
        "Both measurements are influenced by how a sequence is split. A word-level perplexity and a subword-level perplexity average over differently sized events. To compare models, use an evaluation unit they share or a carefully justified normalization, and keep the chosen representation visible.",
      ],
    },
  ],
  deeper:
    "A metric can reward a property your application does not need. Normalizing case may help lookup while losing distinctions important to a linguist. Inspect which detail was discarded before interpreting higher similarity, lower edit cost or lower perplexity as practical improvement. Take two equal excerpts on the same topic before comparing type–token ratios. Run the counts once treating punctuation as tokens and once excluding it, and record how the ordering changes. Repeat the exercise for spelling differences with a cost table you can justify. Each comparison is anchored to a reproducible representation.",
  reflection:
    "Which detail would you preserve when comparing two text samples, and which metric would reflect that choice?",
  checks: [
    "Use a comparable sample length or inspect length sensitivity explicitly.",
    "State which edit operations and costs are allowed.",
    "Include the full allowed vocabulary in any smoothing denominator.",
    "Compare probability scores only under compatible evaluation units.",
  ],
  tasks: [
    "Add repetitions and see which part of the ratio changes.",
    "Raise substitution cost past the tie and find the cheaper route.",
    "Start from an unseen bigram and vary vocabulary and observed counts.",
    "Reduce one probability and inspect its effect on sequence perplexity.",
    "Increase one word’s usage while all four types remain.",
  ],
});
