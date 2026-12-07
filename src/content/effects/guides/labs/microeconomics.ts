import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/microeconomics";
export const sources = [
  {
    title: "OpenStax Principles of Microeconomics 3e",
    url: "https://openstax.org/details/books/principles-microeconomics-3e",
  },
  {
    title: "OpenStax Principles of Macroeconomics 3e",
    url: "https://openstax.org/details/books/principles-macroeconomics-3e",
  },
];
export const context = {
  category: "markets",
  title: "Trace price and demand responses",
  description:
    "Compare elasticity, taxes, price caps, markups and differentiated offers.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "price-elasticity-of-demand",
    "Price Elasticity of Demand",
    "Price elasticity of demand measures the percentage response of quantity demanded to a percentage change in price.",
    "For a finite move, midpoint elasticity uses both variables’ endpoint averages in their percentage changes. Here Q = 100−2P.",
    "Interpret why the same linear demand slope can have different economic meaning at different prices.",
    "Demand is fixed, with reference price 20 and reference quantity 60. At an identical price the model reports point elasticity.",
    "The sign is negative because price and quantity move opposite ways. Compare absolute elasticity with one and inspect revenue.",
    [
      "Compare a price increase along the same demand line",
      "Start at the reference price of 20.",
      30,
      "The quantity falls from 60 to 40. Midpoint elasticity is minus one and endpoint revenues match at 1200 units.",
    ],
    [
      "A straight demand line has constant elasticity.",
      "Its slope is fixed, but elasticity divides relative changes whose bases vary as price and quantity move.",
    ],
    [
      "Why use midpoint bases for a two-point comparison?",
      "The midpoint convention gives the same elasticity whether the change is read forward or backward.",
    ],
    "Where would you collect evidence before assuming a comparable response in an actual market?",
    models["price-elasticity-of-demand"],
    sources[0],
  ),
  lesson(
    "price-ceiling-shortage",
    "Binding Price Ceiling",
    "A binding price ceiling is a maximum allowed price below the price at which supplied and demanded quantities would match.",
    "The model has demand Q=100−2P and supply Q=P. At a binding cap, quantity demanded exceeds quantity supplied.",
    "Trace when a hypothetical cap is binding and how a shortage emerges in a static model.",
    "Competitive curves are fixed and trades are rationed to supply if the cap binds. Quality changes and allocation are omitted.",
    "The posted cap is only constraining below the equilibrium near 33.33. Above it the market price stays at equilibrium.",
    [
      "Lower a cap below the market clearing price",
      "Start with a cap of 40, above the model equilibrium.",
      25,
      "The cap now binds, demand reaches 50 and supply 25, leaving a shortage of 25 units.",
    ],
    [
      "A ceiling above the market price forces sellers to charge the ceiling.",
      "A ceiling limits possible prices from above. Equilibrium below the limit is still permitted.",
    ],
    [
      "Does the model show which buyers get the available units?",
      "No. An allocation or rationing rule would be needed to identify recipients and welfare.",
    ],
    "What alternative rationing costs might a price-only model miss?",
    models["price-ceiling-shortage"],
    sources[0],
  ),
  lesson(
    "lerner-index",
    "Lerner Index",
    "The Lerner index is the difference between price and marginal cost as a share of price.",
    "A fixed price of 20 compared with variable marginal cost yields a margin share of (20−MC)/20. It is not margin over cost.",
    "Translate a per-unit markup into a price-based economic measure.",
    "Price and marginal cost are independent illustrative inputs. No market optimum or estimated competition is inferred.",
    "The price stays fixed while cost changes. Keep the margin in currency separate from the index.",
    [
      "Compare two marginal costs for the same selling price",
      "Begin with marginal cost 12 per unit and price 20.",
      16,
      "The price margin falls from 40% to 20% while unit markup falls from eight to four.",
    ],
    [
      "A Lerner index of 0.4 means profit is forty percent of cost.",
      "The denominator is price and the cost is marginal. Fixed costs and total quantities are absent.",
    ],
    [
      "When can inverse elasticity predict the Lerner index?",
      "Under a specified single-price profit-maximizing model with an interior optimum and differentiable demand, the first-order condition links them.",
    ],
    "What extra cost information would you need to calculate total profit?",
    models["lerner-index"],
    sources[0],
  ),
  lesson(
    "two-part-tariff",
    "Two-Part Tariff",
    "A two-part tariff combines a fixed access charge with a price per unit consumed.",
    "A person with marginal willingness to pay 10−Q consumes max(0,10−p) if joining. Joining depends on whether variable-price surplus covers the fee.",
    "Compare membership prices with per-use charges in an idealized service.",
    "This is one known continuous demand curve. The buyer joins at a nonnegative net surplus. Choice among rival services and fixed costs are omitted.",
    "Fee affects the decision to join while per-use price affects quantity conditional on joining.",
    [
      "Raise the entrance fee past surplus",
      "Start with per-use price 4 and fee 8.",
      20,
      "Usage as a member would be six, but the person declines because the fee exceeds pre-fee surplus of eighteen.",
    ],
    [
      "A fixed fee changes marginal willingness to pay on every consumed unit.",
      "Conditional on joining, the fee is already paid and marginal quantity responds to per-unit price.",
    ],
    [
      "When is the fixed fee exactly at the participation boundary?",
      "Set it equal to the area under demand above the unit price. At price four this triangle has area eighteen.",
    ],
    "Which customers would an access fee be most likely to exclude?",
    models["two-part-tariff"],
    sources[0],
  ),
  lesson(
    "cross-price-elasticity",
    "Cross-Price Elasticity",
    "Cross-price elasticity measures the relative response of demand for one good to a relative change in another good’s price.",
    "The teaching demand uses Q=100(P/10)^e, where e is the chosen constant cross-price elasticity.",
    "Compare a substitute case with a complement case under the same price change.",
    "Elasticity is supplied rather than estimated. Other conditions are fixed and the response is incompletely specified outside this two-good relationship.",
    "A positive exponent raises demand when the other price rises. A negative one reverses that direction.",
    [
      "Raise the price of a related product",
      "Begin at the other good’s reference price of 10 and positive cross-elasticity.",
      20,
      "For the same price doubling a negative elasticity would instead reduce modeled demand.",
    ],
    [
      "Cross-price elasticity of a substitute must equal the own-price elasticity.",
      "They refer to different inputs and may differ in sign and magnitude.",
    ],
    [
      "Can two products act as substitutes for some people and complements for others?",
      "Yes. Aggregate cross-price elasticity can combine different uses and consumer responses.",
    ],
    "What price variation would help isolate the effect from a shared trend?",
    models["cross-price-elasticity"],
    sources[0],
  ),
];
