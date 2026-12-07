import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/ecosystems";

export const ecosystemsInsight = defineLabInsight(labs, sources, {
  slug: "ecosystem-energy-transfer-decomposition-biodiversity",
  title: "How Energy, Biomass and Biodiversity Move Through an Ecosystem",
  topic: "Systems & climate",
  description:
    "Compare trophic transfer, decomposition, species evenness, habitat edges and root allocation using small ecological models.",
  intro:
    "An ecosystem can keep the same species count while one species becomes dominant. A larger reserve can have a more generous interior fraction even at the same assumed edge depth. Energy transferred up a food web can fall quickly without all the missing energy following the same pathway. These situations become easier to compare when the units and the process behind each ratio are explicit.",
  takeaway:
    "Keep rates, stocks, geometric area and composition separate. A shift in one does not automatically determine how another changes.",
  setup:
    "Imagine a chain with 1,000 teaching units of producer production and three transfers. Identify which fraction is applied at each step. Changing the efficiency at all three links has a compound effect on what reaches the final level.",
  sections: [
    {
      title: "Follow production through repeated transfers",
      paragraphs: [
        "At one link, a specified fraction of production becomes production at the next level. The remainder can leave that pathway through respiration, uneaten material and other processes. A small final transfer number does not tell you where the remaining production went without a fuller budget.",
        "Decomposition follows a stock through time instead. In the first-order board a fraction of the remaining material is removed per period, so absolute loss slows with a shrinking stock. A fixed decay parameter is a baseline that may need several pools or new inputs in a field setting.",
      ],
    },
    {
      title:
        "Abundance counts and diversity summaries answer different questions",
      paragraphs: [
        "A list of species gives richness, while evenness captures how frequently different types appear relative to one another. Fixing the list while changing the counts makes that distinction visible. A drop in evenness can be practically important even if no species disappears during the observation period.",
        "Choose the sampling unit before comparing communities. A plot of plant stems, a biomass census and repeated sightings can lead to different abundance distributions. Two identical evenness numbers can also hide different species identities, which matters when function or conservation status is the research question.",
      ],
    },
    {
      title: "Area and allocation change the meaning of a whole",
      paragraphs: [
        "A geometric edge model leaves an interior only after subtracting an edge zone on all boundaries. A narrow strip and a compact square with equal area need not provide the same interior. The model tells you what the chosen edge rule implies without estimating its biological impact.",
        "Root-to-shoot ratio tells you about how biomass is allocated. Converting it to a share requires dividing by the total of both compartments. A growing plant can add root mass even as root share falls if shoot mass grows faster, so report the underlying quantities with the ratio.",
      ],
    },
  ],
  deeper:
    "A model becomes more useful when the numerator corresponds to a measurement. If you need to discuss ecosystem productivity, biomass stock is not automatically a substitute. Changes in stored mass can combine incoming production, outgoing transfers and losses over a particular interval.",
  reflection:
    "Which ecological conclusion would change if you used biomass rather than the number of individuals?",
  checks: [
    "Label each ecological quantity as a stock, rate, ratio or area.",
    "Record the time and sampling basis used to define the numerator.",
    "Check whether an assumed edge depth applies to the species or process of interest.",
    "Report component masses when interpreting a change in their ratio.",
  ],
  tasks: [
    "Double efficiency and inspect how the difference grows with chain length.",
    "Compare equal time intervals on a first-order decay path.",
    "Hold richness fixed and change the share of the dominant species.",
    "Compare core fractions for two square reserves at fixed edge depth.",
    "Translate a biomass ratio into a root fraction and grams.",
  ],
});
