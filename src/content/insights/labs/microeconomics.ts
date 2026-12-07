import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/microeconomics";

export const microeconomicsInsight = defineLabInsight(labs, sources, {
  slug: "price-elasticity-ceilings-markups-market-response",
  title: "Price Elasticity, Price Ceilings and Markups Explained",
  topic: "Markets & incentives",
  description:
    "Compare a demand response, a binding price cap, marginal markup and two-part pricing with a worked midpoint-elasticity example.",
  intro:
    "Price is an input to several economic questions. How much do customers change their purchases? Does a maximum price create a shortage? How much does a seller charge above marginal cost? The same price number can lead to different calculations depending on the mechanism. The five experiments separate demand responsiveness from institutional rules and accounting definitions.",
  takeaway:
    "State which price changes and which quantity responds. Separate an elasticity along a demand curve from a constraint on the transactions allowed.",
  setup:
    "Use the synthetic demand curve Q = 100 − 2P. Start at price twenty and quantity sixty, then compare with a price of thirty. The midpoint method uses the average price and the average quantity as the two change bases.",
  sections: [
    {
      title: "An equal revenue result can hide a demand change",
      paragraphs: [
        "Revenue can be equal at two prices even when the quantities differ. Here sixty units at twenty and forty at thirty each yield 1,200. The midpoint elasticity over that interval has magnitude one, which is compatible with the revenue equality.",
        "A ceiling changes which prices can be charged. When the cap falls below competitive equilibrium, the demand at that price exceeds the supply. The number sold can then be constrained by availability. A quoted purchase price understates the allocation question if not every willing buyer can transact.",
      ],
    },
    {
      title: "Margin above marginal cost has a specific denominator",
      paragraphs: [
        "The Lerner index divides price minus marginal cost by price. A separate question about markup on cost uses marginal cost as the denominator and produces a different percentage. Either can be useful if the reader can recover the original price and cost.",
        "This index alone does not establish why margins are high. Demand elasticity, the competitive environment, costs and firm decisions matter when interpreting a price gap. A firm may also face fixed costs that make an apparently attractive per-unit margin insufficient for total profit.",
      ],
    },
    {
      title: "Membership charges and related prices change distinct inputs",
      paragraphs: [
        "A two-part tariff can alter whether a customer participates and how many units they consume after joining. The access fee works through total surplus, while the per-use price changes the marginal decision. A flat fee need not change usage for members who keep joining.",
        "Cross-price elasticity follows the demand of one item when another item’s price changes. A positive response is consistent with substitution. An observed change could also reflect a common event, which is why the experiment fixes the other causes and makes the elasticity an input.",
      ],
    },
  ],
  deeper:
    "Demand curves that look linear can still imply different elasticities along the line. Always report the interval or point at which responsiveness is measured, especially if someone intends to use it for a price far outside the observed range.",
  reflection:
    "What evidence would distinguish a shift in a demand curve from movement along it after a price change?",
  checks: [
    "Write down both prices and quantities before calculating the percentage changes.",
    "Check whether a rule binds at the unconstrained comparison point.",
    "Label the denominator when describing a margin or markup.",
    "Identify which firm or customer decision changes when a fee is introduced.",
  ],
  tasks: [
    "Compare demand response and revenue after a price change.",
    "Move a cap through equilibrium and inspect demand in excess of supply.",
    "Change marginal cost and compare currency markup with its price share.",
    "Pass the participation threshold without changing per-use price.",
    "Switch the elasticity sign and inspect opposite demand responses.",
  ],
});
