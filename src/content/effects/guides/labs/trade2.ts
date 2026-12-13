import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/trade2";
export const sources = [
  {
    title: "OpenStax Principles of Economics 3e, International Trade",
    url: "https://openstax.org/books/principles-economics-3e/pages/33-introduction-to-international-trade",
  },
  {
    title:
      "An Introduction to International Economics, Exchange Rates and Purchasing Power Parity",
    url: "https://iie.gmu.edu/wp-content/uploads/2024/12/IIE-IM-CUP-2nd-Edition_ATI.pdf#page=67",
  },
];
export const context = {
  title: "Compare trade, currency and production ledgers",
  description:
    "Compare cross-border prices, exchange rates and the trade balance.",
  category: "markets",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "terms-of-trade-index",
    "Terms of Trade Index",
    "A country’s terms of trade compare export prices with import prices on a common index basis.",
    "Dividing an export price index by an import price index and multiplying by 100 expresses relative purchasing power per indexed export unit.",
    "Read a change in trade prices without drawing a conclusion about total exports.",
    "Both indices are positive and share a base of 100. Trade volumes and welfare effects are absent.",
    "Terms improve when export prices rise relative to import prices, even if export volume does not rise.",
    [
      "Compare export prices against a fixed import basket",
      "Begin at export index 100 and import index 125.",
      150,
      "The index rises from 80 to 120, crossing the base-period parity point.",
    ],
    [
      "An improved index guarantees a trade surplus.",
      "The trade balance also depends on quantities and spending. Relative price alone does not determine it.",
    ],
    [
      "Can both export and import prices rise with no terms change?",
      "Yes, if their indices grow by the same factor, their ratio remains constant.",
    ],
    "Which commodity weights would matter for interpreting a real index?",
    models["terms-of-trade-index"],
    sources[0],
  ),
  lesson(
    "purchasing-power-parity",
    "Basket Purchasing Power Parity",
    "Purchasing power parity compares currencies through the local cost of a specified basket.",
    "The toy implied rate is domestic basket price over foreign price. Compare it with a separately specified market rate.",
    "Interpret why equal converted buying power depends on what is in the basket.",
    "The foreign basket costs 20 foreign currency units and the market quote is 3 domestic units per foreign unit. One identical fictional basket is assumed.",
    "A ratio above three means the domestic basket costs more than converting the foreign price at the model market rate.",
    [
      "Raise one local price toward basket parity",
      "Begin with a domestic basket costing forty units.",
      60,
      "At sixty domestic units the implied rate matches the stipulated market quote.",
    ],
    [
      "A basket-implied rate predicts next month’s currency price.",
      "Relative goods prices can diverge for persistent reasons. The ratio is a comparison, not a short-run market forecast.",
    ],
    [
      "Why might nontradable services produce different basket costs?",
      "Local wages, property costs and demand matter because many services cannot be traded across locations.",
    ],
    "Which otherwise identical basket item might have different local quality?",
    models["purchasing-power-parity"],
    sources[1],
  ),
  lesson(
    "real-exchange-rate",
    "Real Exchange Rate",
    "A real exchange rate compares a foreign basket converted at the nominal rate with a domestic basket.",
    "Under the chosen direct quote E in domestic currency per foreign unit, real rate is E Pforeign/Pdomestic.",
    "Separate changes in nominal conversion from changes in local price levels.",
    "Illustrative representative baskets are fixed at 20 foreign units and adjustable domestic cost. No trade response is inferred.",
    "An increase makes the converted foreign basket more expensive relative to the domestic basket in this convention.",
    [
      "Change the exchange quote while holding both prices",
      "Begin at quote three and domestic basket cost sixty.",
      4,
      "The real rate rises from one to four-thirds under unchanged basket prices.",
    ],
    [
      "All sources define a rise as the same directional change in competitiveness.",
      "Some use the reciprocal convention. Identify the quote and labels before interpreting its sign.",
    ],
    [
      "Can domestic inflation offset nominal depreciation in this equation?",
      "Yes. A matching proportional rise in the domestic price level cancels the rise in E under fixed foreign prices.",
    ],
    "Which nominal exchange quote would you need to reproduce a published index?",
    models["real-exchange-rate"],
    sources[1],
  ),
  lesson(
    "trade-balance-accounting",
    "Trade Balance and Import Content",
    "A goods and services trade balance is exports minus imports over a defined period.",
    "The toy ledger holds baseline imports at 70 and adds imported inputs equal to a share of new exports. The net change is export gain less associated imports.",
    "Compare a gross export increase with a simplified net trade contribution.",
    "Baseline exports are 80 units and imported input share is fixed. Exchange rates, demand and broader income accounts are excluded.",
    "A large gross export increase can produce a smaller change in net exports when supply depends on imports.",
    [
      "Add forty units of export sales",
      "Start at zero incremental exports and 50% import content.",
      40,
      "Gross exports increase by forty units, but net exports rise by twenty given the added imports.",
    ],
    [
      "Every additional export unit raises the trade balance by the same amount.",
      "If the production uses additional imported inputs, those flows also enter the trade balance.",
    ],
    [
      "Is a trade balance the same as the current account?",
      "The current account includes additional income and transfer components. This board only subtracts trade flows.",
    ],
    "Which imports should be included when assessing an exported product’s net contribution?",
    models["trade-balance-accounting"],
    sources[0],
  ),
  lesson(
    "simple-tariff-wedge",
    "Tariff Wedge in a Small Market",
    "An import tariff is a tax on imported goods that can create a domestic price wedge in a stylized small-country market.",
    "With foreign price 20, a per-unit tariff t raises the domestic price to 20+t while imports remain positive. Demand is 100−2P and supply is P.",
    "Track import volume and tax revenue when the world price is assumed fixed.",
    "Competitive small-country curves, full pass-through and tariff up to 12 units are assumed. No strategic or distributional dynamics.",
    "Revenue depends on the rate multiplied by the remaining import quantity, so a higher rate can eventually reduce it.",
    [
      "Increase the tariff beyond the revenue peak",
      "Begin with a tariff of five units.",
      12,
      "Imports fall from 25 to four and revenue falls from 125 to 48 under the stipulated curves.",
    ],
    [
      "Larger tariffs necessarily collect more revenue.",
      "The taxable import base contracts as the domestic price rises, so revenue need not keep increasing.",
    ],
    [
      "Why keep imports positive in this exercise?",
      "Once trade stops the world-price-plus-tariff condition can lose its role in setting domestic price.",
    ],
    "Which observed response could violate full pass-through?",
    models["simple-tariff-wedge"],
    sources[0],
  ),
];
