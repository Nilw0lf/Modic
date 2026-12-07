import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/finance";

export const financeInsight = defineLabInsight(labs, sources, {
  slug: "bond-yield-option-delta-futures-basis-operating-leverage",
  title: "Bond Yield, Option Delta and Basis Risk: What Each Number Measures",
  topic: "Finance & risk",
  description:
    "Read five financial quantities through cash flow timing, payoff slope, hedge mismatch, cost leverage and the working-capital cycle.",
  intro:
    "Financial terms often make a compact claim about a table of inputs. Yield links a price with a schedule of future payments. Delta measures a slope. A cash conversion cycle summarizes timing between operations and payment. This guide compares these quantities so you can see what evidence each number contains and which additional assumptions would be needed to apply it.",
  takeaway:
    "Write the cash flows, payoff or dates before reading a rate, ratio or sensitivity. Match the number to the question it answers.",
  setup:
    "Use a hypothetical three-year bond with face value one hundred and coupon five each year. At a five-percent annual yield the model price is par. Reprice the same promised payments at ten percent without changing their size.",
  sections: [
    {
      title: "A coupon is a payment and a yield is a discount rate",
      paragraphs: [
        "The coupon belongs to the bond’s contract. The yield used to reproduce a given price can change even when coupon and face value are unchanged. A higher discount rate applies a smaller weight to later payments, lowering their implied price.",
        "A derivative sensitivity answers another question. The expiration payoff of a call is flat below strike and rises one for one above strike. A one-unit forward difference reveals this contrast, while a pre-expiration valuation would also depend on time, volatility and other model inputs.",
      ],
    },
    {
      title: "A matching hedge quantity can leave a price difference",
      paragraphs: [
        "A future seller may gain on a short futures position when the futures price falls, offsetting exposure on the cash sale. If the settlement futures price differs from the actual spot price received, the final net price can still differ from the futures entry quote.",
        "Step through both prices in the ledger. The short contract payoff is entry minus exit for the stated units. Add it to the cash revenue rather than replacing cash revenue with futures price. A basis change can explain why two otherwise similar hedged outcomes differ.",
      ],
    },
    {
      title: "Sensitivity and working-capital timing can move separately",
      paragraphs: [
        "Operating leverage compares contribution with operating profit at a stated volume and cost structure. Near break-even the denominator is small, so a modest absolute change can correspond to a large percentage. Read the underlying profit alongside the ratio.",
        "The cash conversion cycle adds inventory and collection days and subtracts supplier credit days. Faster collection can shorten the interval without changing the price earned on the sale. Different businesses can also manage that interval with different costs, payment terms and physical inventory.",
      ],
    },
  ],
  deeper:
    "Holding assumptions fixed is what makes a sensitivity interpretable. Before comparing ratios across contracts or firms, declare the maturity, timing convention, costs and which input the quoted change is supposed to hold constant. A useful table puts each payment, price and financing assumption on its own line. Rate quotes can look incompatible when one is annual effective and another uses a different compounding frequency. Reconcile time conventions before attributing a price difference to risk or a contract feature.",
  reflection:
    "Which financial quantity would you examine if your main concern were payment timing rather than total profitability?",
  checks: [
    "Record annual payment dates alongside the candidate yield.",
    "Keep expiration payoff slope distinct from a live price sensitivity.",
    "Calculate and label the sign of settlement basis explicitly.",
    "Inspect absolute operating profit before reading its percentage sensitivity.",
  ],
  tasks: [
    "Compare the implied price at the coupon rate and a higher yield.",
    "Cross the strike and compare payoff and its forward slope.",
    "Keep the full hedge and vary the settlement basis.",
    "Compare profit sensitivity close to and farther from break-even.",
    "Change inventory time with collections and suppliers held fixed.",
  ],
});
