import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/demography";
export const sources = [
  {
    title: "United Nations, World Population Prospects 2024 methodology",
    url: "https://population.un.org/wpp/assets/Files/WPP2024_Methodology.pdf",
  },
  {
    title: "NIST Engineering Statistics Handbook",
    url: "https://www.itl.nist.gov/div898/handbook/",
  },
];
export const context = {
  title: "Read populations through rates and cohorts",
  description: "Compare growth, composition, migration and age structure.",
  category: "demography",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "demographic-balancing-equation",
    "Demographic Balancing Equation",
    "The demographic balancing equation changes population by births minus deaths plus arrivals minus departures.",
    "At a baseline 1000, fixed births 35 and deaths 20 give natural increase 15. A signed net migration term is added separately.",
    "Check how population can shrink while births exceed deaths.",
    "This is an accounting period with complete, hypothetical counts and fixed boundaries.",
    "The sign of total change can differ from natural increase whenever net migration outweighs it.",
    [
      "Offset births with outward migration",
      "Begin at zero net migration.",
      -25,
      "Natural increase remains 15 but population falls by ten under the specified net departure.",
    ],
    [
      "A growing population must have more births than deaths.",
      "Net arrivals can outweigh natural decrease. The total combines both independent accounting terms.",
    ],
    [
      "Does a net migration total reveal how much movement happened?",
      "No. Large opposing gross flows can produce the same net balance as almost no movement.",
    ],
    "Which boundary definition would change who counts as a migrant?",
    models["demographic-balancing-equation"],
    sources[0],
  ),
  lesson(
    "age-dependency-ratio",
    "Age Dependency Ratio",
    "Age dependency ratio compares the population in stipulated younger and older age groups with the working-age group.",
    "The board fixes a youth share of 20%. The older share moves, with the remaining fraction classified as working age.",
    "Compare demographic composition without assuming individuals’ actual employment or support status.",
    "These are stylized age bands, not observed workers or dependents. Group shares always sum to one.",
    "A larger older share also reduces the denominator in this fixed-total exercise.",
    [
      "Shift ten people per hundred into the older age band",
      "Begin at 15% older and 65% working-age population.",
      25,
      "Total age dependency rises as the numerator grows and working-age share shrinks.",
    ],
    [
      "Everyone of working age is economically active and every older person is dependent.",
      "The ratio uses ages only. Employment, caregiving and income need separate data.",
    ],
    [
      "Can a falling youth share offset a rising older share?",
      "Yes. The total age ratio can stay stable even when its younger and older parts change in opposing directions.",
    ],
    "Which real support measure would better answer your question?",
    models["age-dependency-ratio"],
    sources[0],
  ),
  lesson(
    "direct-age-standardization",
    "Direct Age Standardization",
    "Direct standardization compares populations by applying each set of age-specific rates to one common reference age distribution.",
    "Both groups here have rates of two for younger and ten for older people per 1000. Differences in actual age mix change their crude rates.",
    "Show how composition can make population comparisons misleading at unchanged age-specific rates.",
    "Two age strata and known synthetic rates are assumed, using the same 25% older standard for both.",
    "The crude rate moves with mix. The standardized rate stays four per 1000 when rates within strata stay fixed.",
    [
      "Compare younger and older population mixtures",
      "Begin at 25% older, matching the reference.",
      50,
      "The crude rate rises from four to six per 1000 while the age-standardized rate remains four.",
    ],
    [
      "Standardized rates tell you how many events a population actually experienced.",
      "The common weights describe a hypothetical reference mix. Event counts depend on the observed mix and population size.",
    ],
    [
      "What if the two populations also have different within-age rates?",
      "Their standardized rates can then differ because the weighting holds composition fixed while retaining those rate differences.",
    ],
    "Which reference population would make your comparison useful?",
    models["direct-age-standardization"],
    sources[0],
  ),
  lesson(
    "cohort-projection",
    "Cohort Survival Projection",
    "A cohort survival projection ages a group forward by applying a conditional survival fraction to those initially present.",
    "For one cohort of size n and supplied survival probability p, the expected remaining population is np in one step.",
    "Check the difference between aging a cohort and comparing same-age groups in successive years.",
    "Only one closed cohort is used. No migration, fertility or uncertainty is represented.",
    "A larger starting group yields more survivors at the same survival probability. Those survivors age into the next band.",
    [
      "Compare cohorts with the same survival assumptions",
      "Start with 200 people and 90% survival over the interval.",
      400,
      "The expected number surviving doubles, while individual survival probability stays fixed.",
    ],
    [
      "The modeled expected survivor count is guaranteed in any actual cohort.",
      "The expected value summarizes repetitions or many individuals. Observed counts and future conditions can differ.",
    ],
    [
      "What would net migration add to a cohort forecast?",
      "Arrivals and departures affect group size beyond changes due to survival.",
    ],
    "How could you tell that a later age group contains newcomers?",
    models["cohort-projection"],
    sources[0],
  ),
  lesson(
    "cohort-size-echo",
    "Cohort Size Echo",
    "A cohort size echo occurs when an unusually large or small generation changes the size of later cohorts as it contributes births.",
    "This toy population has two stages. Young people replace the current older stage next period and each older person contributes one young replacement, so each original group exactly replaces itself across two periods.",
    "Explain why a large cohort can drive a short-run change even under a replacement rule.",
    "The simple two-stage case has 100% young-to-old survival, older members exit and one-for-one replacement. It oscillates in timing and is illustrative, not a long-run projection.",
    "Compare next-period births and later age structure, while noting total size stays fixed in this extreme synchronous case.",
    [
      "Shift the opening age structure toward older people",
      "Begin at 25% young in a fixed population of 1000.",
      60,
      "Fewer older people at the new opening means fewer next-period births, even at the same per-older-person rule.",
    ],
    [
      "Replacement conditions immediately put age shares at their stable distribution.",
      "Cohort sizes depend on earlier age structure and can produce transition dynamics even with a fixed replacement setting.",
    ],
    [
      "Does this particular toy model show continuing growth after replacement?",
      "It shows cohort lag but holds total exactly fixed. Real population momentum requires richer stage durations and survival and fertility schedules.",
    ],
    "Which history would make birth counts temporarily high at constant fertility?",
    models["cohort-size-echo"],
    sources[0],
  ),
];
