import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/inheritance";
export const sources = [
  {
    title: "OpenStax Biology 2e",
    url: "https://openstax.org/details/books/biology-2e",
  },
  {
    title: "OpenStax Biology, Mendel’s experiments",
    url: "https://openstax.org/books/biology-2e/pages/12-introduction",
  },
];
export const context = {
  category: "evolution",
  title: "Track Mendelian inheritance",
  description:
    "Compare recessive traits, independent assortment, linkage and chromosome effects.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "mendelian-monohybrid-cross",
    "Mendelian Monohybrid Cross",
    "A monohybrid cross tracks segregation of two alleles at one genetic locus.",
    "Each parent supplies one allele. Independent parental transmissions give recessive genotype probability equal to the product of both recessive transmission chances.",
    "Use probabilities to explain why identical-looking parents can have different genotype combinations.",
    "Random fertilisation, one locus and complete dominance are assumed. Transmission chances are inputs, with 0, 50 and 100 percent representing standard diploid cases.",
    "Recessive phenotype requires two recessive alleles. The two routes to a heterozygote are counted separately.",
    [
      "Compare a carrier with a recessive parent",
      "Start with both parents transmitting the recessive allele half the time.",
      100,
      "Replacing one parent with a recessive homozygote raises the recessive-offspring chance from one quarter to one half.",
    ],
    [
      "A dominant-looking offspring always has two dominant alleles.",
      "A heterozygote can express the dominant trait under complete dominance while carrying the recessive allele.",
    ],
    [
      "Does a quarter chance guarantee one recessive offspring in four?",
      "No. Independent draws can produce any count from zero to four, even when the expected count is one.",
    ],
    "How would genotype information change your prediction for the next cross?",
    models["mendelian-monohybrid-cross"],
    sources[1],
  ),
  lesson(
    "incomplete-dominance",
    "Incomplete Dominance",
    "Incomplete dominance describes a heterozygote with a phenotype intermediate between the two homozygotes in the studied trait.",
    "A 50% chance of allele A from one parent combines with the other parent’s transmission probability. Here the heterozygote has one specific intermediate phenotype.",
    "Explain the colour classes in a stylized flower cross.",
    "One locus and fixed phenotype per genotype are assumed. Colour variation and viability differences are omitted.",
    "Compare the intermediate class to both extremes. The two routes to heterozygosity still work by normal segregation.",
    [
      "Trade the two extreme flower classes",
      "Start at 50% A transmission from each parent.",
      100,
      "The intermediate class stays at half. The pure AA share rises to half while aa disappears.",
    ],
    [
      "A pink flower has permanently blended the red and white alleles.",
      "The phenotype is intermediate but the alleles still segregate as separate variants into gametes.",
    ],
    [
      "When is an offspring guaranteed to be intermediate in a standard cross?",
      "Cross opposite homozygotes. Each parent then always gives one of the two different alleles.",
    ],
    "Which observations would distinguish alleles blending from phenotypes appearing intermediate?",
    models["incomplete-dominance"],
    sources[0],
  ),
  lesson(
    "independent-assortment",
    "Independent Assortment",
    "Independent assortment means inheritance outcomes at two loci factor into their separate probabilities under the relevant cross conditions.",
    "The chance to inherit both specified variants is pA times pB when the gamete indicators are independent.",
    "Compute a joint inheritance probability for two unlinked markers.",
    "Percentages are teaching input marginals. Linkage, segregation distortion and viability effects are omitted.",
    "Compare both-marker probability to at-least-one probability. The latter subtracts double counting.",
    [
      "Count two transmitted markers",
      "Start with each marker transmitted half the time.",
      100,
      "If marker A is always passed, inheriting both is now exactly as likely as inheriting marker B.",
    ],
    [
      "Add the two probabilities to get the chance of both.",
      "Addition can double count unions. Under independence, the intersection equals the product of the two probabilities.",
    ],
    [
      "What if the two loci are closely linked on a chromosome?",
      "Gamete indicators can be dependent. The product rule for independent events may no longer describe the offspring.",
    ],
    "What cross could show that two markers travel together more often than expected?",
    models["independent-assortment"],
    sources[1],
  ),
  lesson(
    "genetic-linkage",
    "Genetic Linkage and Recombination",
    "Genetic linkage is the tendency for nearby loci on a chromosome to be inherited together.",
    "In a coupling-phase AB/ab heterozygote with recombinant fraction r, each parental gamete has frequency (1−r)/2 and each recombinant r/2.",
    "Read a two-marker testcross by comparing parental and recombinant classes.",
    "Only two loci, equal reciprocal classes and no viability differences are assumed. Centimorgan distance is not inferred.",
    "A recombinant fraction below 50% gives more parental than recombinant gametes. Read the fraction across both recombinant classes.",
    [
      "Compare linked and freely assorting markers",
      "Start at 10% recombinant gametes.",
      50,
      "All four gamete classes become equally frequent at the 50% setting.",
    ],
    [
      "A 20% recombination fraction gives 20% to each recombinant class.",
      "The fraction covers both reciprocal classes, so each receives half under the symmetry assumed here.",
    ],
    [
      "Why does the recombinant fraction stop at one half in the model?",
      "At one half the two markers assort as independent indicators. Additional crossover opportunities need not increase observable recombinant proportion.",
    ],
    "Which pairing of alleles would you classify as parental if the homologues were Ab and aB?",
    models["genetic-linkage"],
    sources[0],
  ),
  lesson(
    "x-linked-recessive-inheritance",
    "X-Linked Recessive Inheritance",
    "An X-linked recessive trait can be expressed in XY offspring who inherit one recessive X allele, while an XX offspring usually needs two in the simple model.",
    "The XX parent supplies an X to every offspring. The XY parent supplies their X to XX offspring and Y to XY offspring in this model.",
    "Follow the two conditional risks separately in a textbook pedigree.",
    "The board assumes XX and XY karyotypes, complete penetrance and standard chromosome transmission. It is an abstract genetics example.",
    "Read conditional probabilities within each karyotype, not as percentages of all offspring.",
    [
      "Change the XX parent’s transmission",
      "Begin with a carrier XX parent and an XY parent whose X lacks the recessive variant.",
      100,
      "The chance within XY offspring rises to 100%, while the XX chance remains zero with the same other parent.",
    ],
    [
      "The XY parent can pass their X directly to XY offspring in this model.",
      "The XY parent supplies Y to XY offspring, so their X allele changes the XX calculation only.",
    ],
    [
      "What if the second parent’s X carries the variant too?",
      "Then XX offspring express the trait whenever they also receive the recessive X from the first parent under complete penetrance.",
    ],
    "What difference would parental karyotype assumptions make to this pedigree rule?",
    models["x-linked-recessive-inheritance"],
    sources[0],
  ),
];
