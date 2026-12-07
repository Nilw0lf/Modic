import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/inheritance";

export const inheritanceInsight = defineLabInsight(labs, sources, {
  slug: "mendelian-inheritance-linkage-incomplete-dominance",
  title: "Mendelian Inheritance: When Punnett Square Ratios Change",
  topic: "Systems & climate",
  description:
    "Compare crossing probabilities, incomplete dominance, independent assortment, linkage and X-linked recessive outcomes with five interactive models.",
  intro:
    "A Punnett square shows the combinations produced by a stated cross. To interpret the ratios, distinguish which alleles a parent transmits, which combinations form, and how the resulting genotype is expressed. These five models isolate changes to each of those steps with hypothetical traits. They make it possible to see exactly where a familiar three-to-one or equal-four-class prediction applies.",
  takeaway:
    "Separate transmission from expression. An allele can pass through a cross under ordinary segregation while a different phenotype rule changes the traits that appear.",
  setup:
    "Start with a single-locus cross in which both parents transmit the recessive allele half the time. Consider separate hypothetical offspring under independent fertilisation. This makes the genotype chance a product of the two parental probabilities.",
  sections: [
    {
      title: "Why heterozygotes can look different across models",
      paragraphs: [
        "In complete dominance, an individual with one copy of each allele may match the dominant homozygote on the measured trait. In incomplete dominance, the heterozygote is classified separately, for example as intermediate flower colour. The model of phenotype does not alter the segregation rule.",
        "When both parents transmit each allele half the time, the genotype pattern is one quarter of each extreme and one half heterozygotes. Depending on how those genotypes are expressed, the same cross can give one apparent class of three quarters, or three distinct phenotype classes in a one-to-two-to-one pattern.",
      ],
    },
    {
      title: "From separate probabilities to joint outcomes",
      paragraphs: [
        "Independent assortment permits multiplying the marginal probabilities for inheritance at two loci. Linkage changes the joint distribution. In the linked-marker exercise, each marker can retain a one-half marginal chance even when the two jointly appear more often than the independence calculation predicts.",
        "Identify the alleles that began on the same chromosome. Recombination can produce other pairings, but calling a class recombinant requires knowing the original phase. Summing both recombinant classes gives a different quantity from the chance of one specific class.",
      ],
    },
    {
      title: "Choose the denominator before describing a conditional outcome",
      paragraphs: [
        "The X-linked board reports probabilities within stipulated XX and XY groups. They answer different questions from the fraction of all offspring expected to express a trait. The latter would also need a probability for membership of each group.",
        "Sample counts can depart from the exact teaching ratios even if the assumptions fit. A small cross that happens to show no offspring in one class is not by itself enough to remove that outcome from the probability model. Compare counts across replicate observations with a stated denominating group.",
      ],
    },
  ],
  deeper:
    "A diagram that predicts a genotype ratio and one that predicts a phenotype ratio serve different purposes. Observed departures may involve linkage, incomplete expression, differential viability or sample uncertainty. Identify a mechanism with new evidence before changing the probabilities to match a small tally. The useful feature of a testcross is the way it exposes transmissions from one parent by holding the other contribution fixed. Before assigning offspring to classes, record the parental genotype and which phenotype reveals each combination. A count of recombinant phenotypes can otherwise hide cases where the observed trait cannot distinguish the required genotypes.",
  reflection:
    "Which observation would tell you whether unexpected ratios come from expression rather than inheritance?",
  checks: [
    "Write down allele transmission chances for each parent.",
    "State the genotype-to-phenotype rule before counting observed groups.",
    "Check whether a probability is conditional on an offspring group.",
    "Label parental marker phase before classifying recombinant outcomes.",
  ],
  tasks: [
    "Compare two carriers with a carrier crossed to a recessive homozygote.",
    "Check how one parental change redistributes the two extremes.",
    "Separate inheritance of both markers from inheritance of either.",
    "Move to the independent-assortment boundary and compare all four classes.",
    "Compare conditional outcomes before and after changing one parent.",
  ],
});
