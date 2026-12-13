import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/macro2";
export const insight = releaseInsight(labs, sources, {
  extension: {
    title: "Read the same price story across a border",
    paragraphs: [
      "Start with [Purchasing Power Parity](/effects/purchasing-power-parity). If comparable baskets cost 40 domestic units and 20 foreign units, a basket-implied exchange rate is two domestic units per foreign unit. At a market quote of three, the [Real Exchange Rate](/effects/real-exchange-rate) model puts the foreign basket at 60 domestic units, or 1.5 times the domestic price. Reverse the rate quotation and the algebra must change with it. These baskets are a teaching setup and exclude practical differences in goods and transaction costs.",
      "Use the [Terms of Trade Index](/effects/terms-of-trade-index) to ask how export prices changed relative to import prices. Hold their base periods fixed and raise both series by the same percentage. The ratio stays fixed while both price levels move. Check quantities separately before interpreting the value of trade.",
      "In [Trade Balance Accounting](/effects/trade-balance-accounting), a rise of 40 units in gross exports adds only 20 to net exports when half the new sales value requires imports and everything else is held fixed. [A Simple Tariff Wedge](/effects/simple-tariff-wedge) instead lets the number of imported units fall as the per-unit tax rises. Compare the change in invoice price with the change in revenue. For a real policy analysis you would need estimates of demand, substitution, and how much of the tax reaches buyers.",
    ],
  },
  slug: "consumer-price-index-gdp-deflator-real-wages-participation",
  title: "How to Read Inflation, Real Wages and Labor-Market Headlines",
  topic: "Markets & incentives",
  description:
    "Compare a consumer basket, the GDP deflator, real wages, unemployment and the quantity equation.",
  intro:
    "An economy can report higher nominal wages while purchasing power falls. Unemployment can decline without adding jobs. Price measures can disagree because they cover different things. These activities help you reconstruct an aggregate from its numerator, its denominator and the population or basket underneath it.",
  takeaway:
    "Read what stays fixed before explaining why an aggregate moved. Distinguish changes in people, weights, price levels and recorded values.",
  setup:
    "Use one fixed basket with two components, then raise the base spending share of the component whose price rose more. Keep both component price changes fixed so the comparison isolates composition.",
  analysis: [
    {
      title: "Price measures compare specific things",
      paragraphs: [
        "An index uses chosen weights to turn many prices into one comparison. A household that spends much more on one category may feel a different change from the model’s basket. Ask which year and expenditure pattern determine the weights before applying an aggregate to one person.",
        "The GDP deflator compares nominal domestic production with a real valuation. The measures covered may differ from those in a consumer index. When a series uses chain weighting or frequently updated baskets, the published documentation matters for exact comparisons across long intervals.",
      ],
    },
    {
      title: "A real wage claim has a price denominator",
      paragraphs: [
        "Dividing the nominal growth factor by the price growth factor gives the real change under the selected index. Subtraction works as a first approximation at small rates and can depart substantially when rates are large. A positive nominal change can still buy less.",
        "If work hours, prices and taxes all move, aggregate real wages and individual after-tax purchasing power can behave differently. Specify which wage series and price index enter the calculation before inferring a living-standard result.",
      ],
    },
    {
      title: "Some headlines move through composition or accounting",
      paragraphs: [
        "Unemployment depends on who is actively counted in the labor force. If people stop searching, the ratio can fall even if employment never rises. Read participation and employment shares together to distinguish this composition change from job creation.",
        "The quantity equation likewise helps name the factors of nominal spending. It is possible for velocity, money and real output to move simultaneously. A calculation that fixes two factors is a conditional comparison. Observations or a model of behavior are needed to argue a causal story.",
      ],
    },
  ],
  checks: [
    "State the basket and base date.",
    "Retain price growth factors before subtracting percentage changes.",
    "Read participation alongside unemployment.",
    "Separate one-factor scenarios from economic forecasts.",
  ],
  deep: "A rise in one component price can affect spending shares after the base period. A fixed-basket reading holds those shares as a comparison convention. Updating the basket changes the statistical question and can be useful when real households substitute among purchases.",
  reflection:
    "Which denominator would you check first the next time a headline says a situation improved?",
  tasks: [
    "Change a basket weight and isolate its contribution.",
    "Keep real output fixed and test the implied price index.",
    "Cross the price-growth threshold and compare both outputs.",
    "Move job seekers outside the force and compare all three rates.",
    "Change money under a stated fixed-output scenario.",
  ],
});
