import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/finance";
export const sources = [
  {
    title: "OpenStax Principles of Finance",
    url: "https://openstax.org/details/books/principles-finance",
  },
  {
    title: "OpenStax Principles of Microeconomics 3e",
    url: "https://openstax.org/details/books/principles-microeconomics-3e",
  },
];
export const context = {
  category: "finance",
  title: "Read the mechanics of financial ratios",
  description:
    "Compare bond yields, option slopes, hedges, purchasing calendars and margins.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "bond-yield-to-maturity",
    "Bond Yield to Maturity",
    "Yield to maturity is the discount rate that matches the present value of a bond’s scheduled cash flows to its price.",
    "This board calculates the price implied by each candidate annual rate for three annual coupons and principal at year three.",
    "Check a quoted bond yield by comparing its implied price with a hypothetical observed price.",
    "Face value is 100 and promised payments are treated as fixed. Default, fees and realized reinvestment returns are omitted.",
    "A higher candidate yield discounts future payments more. At par the coupon rate equals the annual yield in this setup.",
    [
      "Move away from the par yield",
      "Start at coupon five and candidate yield 5%.",
      10,
      "The same promised payments now imply a price below par.",
    ],
    [
      "Yield to maturity always equals the coupon rate printed on the bond.",
      "They match at par under matching conventions. The discount rate changes with price while coupon remains contractual.",
    ],
    [
      "Why might realized returns differ from the quoted yield?",
      "Selling early, default, costs or reinvesting coupons at different rates can change the return an investor realizes.",
    ],
    "Which input would you check first if an implied price differed from a quote?",
    models["bond-yield-to-maturity"],
    sources[0],
  ),
  lesson(
    "option-delta-basic",
    "Option Delta",
    "Option delta is the local change in modeled option value per unit change in the underlying price, holding other model inputs fixed.",
    "At expiration a European call payoff is max(S−K,0). The board computes a one-unit forward payoff change to illustrate the slope on either side of strike.",
    "Relate a slope to exposure while distinguishing expiration payoff from a live option valuation.",
    "Expiration only, with one-unit finite differences. Implied volatility, future time and complete option pricing are omitted.",
    "Below strike the forward slope is zero unless the changed price crosses strike. Above strike it is one.",
    [
      "Move a call across its strike",
      "Begin with underlying price 90 and strike 100.",
      110,
      "The expiration payoff moves into its linear region. A further one-unit rise adds one to payoff.",
    ],
    [
      "Before expiration, every below-strike call must have delta zero.",
      "Time remaining lets the option end above strike. The expiration slope does not describe live pre-expiry delta.",
    ],
    [
      "Is there a unique ordinary derivative at exactly the expiration strike?",
      "No. Left and right slopes differ. The board states its convention by reporting a one-unit forward difference.",
    ],
    "When could a one-unit slope hide a large move across the payoff kink?",
    models["option-delta-basic"],
    sources[0],
  ),
  lesson(
    "futures-hedge-basis-risk",
    "Futures Hedge and Basis Risk",
    "Basis risk is the residual exposure when the spot price being hedged and the futures settlement price move differently.",
    "A future seller receives spot revenue and offsets it with the profit on a short futures position. At a full hedge the net equals initial futures price plus settlement basis.",
    "Trace why a price hedge can leave a difference even when contract size matches exposure.",
    "Per-unit short futures entered at 100, with final futures price fixed at 90. No margin timing, costs or quantity uncertainty.",
    "The difference between spot and final futures remains in net price at full hedge. A partial hedge also leaves outright exposure.",
    [
      "Compare a positive and negative settlement basis",
      "Begin at spot 95 and hedge fraction one.",
      85,
      "The full hedge adds ten to cash spot price in both cases, but the effective price moves from 105 to 95.",
    ],
    [
      "Matching the hedge quantity guarantees the initial futures price.",
      "It does so only when the relevant spot and futures settlement prices coincide under the simplified contract assumptions.",
    ],
    [
      "What happens if I hedge none of the cash quantity?",
      "Futures contribution is zero, so effective price simply equals spot and all cash-price variation remains.",
    ],
    "What product or timing mismatch could move the two prices differently?",
    models["futures-hedge-basis-risk"],
    sources[0],
  ),
  lesson(
    "operating-leverage",
    "Operating Leverage",
    "Operating leverage measures the sensitivity of operating profit to sales when fixed and variable costs behave differently.",
    "With price ten, unit variable cost six and fixed cost 200, profit is 4Q−200. Point operating leverage is contribution divided by positive profit.",
    "Inspect why businesses near break-even can have large percentage profit swings.",
    "Quantity is restricted above break-even; price, per-unit variable cost and fixed expense stay unchanged.",
    "A high ratio near break-even reflects the small profit denominator. It does not mean each extra unit has a larger contribution.",
    [
      "Move farther above break-even",
      "Start at 60 units, ten above break-even.",
      100,
      "Profit increases from 40 to 200 while point leverage falls from six to two.",
    ],
    [
      "More sales always make operating leverage larger.",
      "In this linear cost setup, operating leverage falls as profit moves farther above the fixed-cost threshold.",
    ],
    [
      "Why avoid percentages exactly at break-even?",
      "Profit is zero, so a percentage change relative to that base is undefined.",
    ],
    "Would a capacity threshold make the fixed cost step up before your chosen volume?",
    models["operating-leverage"],
    sources[0],
  ),
  lesson(
    "cash-conversion-cycle",
    "Cash Conversion Cycle",
    "The cash conversion cycle estimates the time between operational cash outlay and customer cash receipts using inventory, receivable and payable days.",
    "Inventory and receivables lengthen the interval. Paying suppliers later reduces the measured interval.",
    "Identify which timing assumption drives an illustrative working-capital gap.",
    "Stylized steady averages are used. Timing variation, seasonality and financing terms are omitted.",
    "The cycle can be negative if supplier payment is late relative to selling and collection. It is not a profit measure.",
    [
      "Compare slow and fast inventory turnover",
      "Begin with 50 inventory days, 30 receivable days and 45 payable days.",
      20,
      "Reducing inventory days by thirty reduces the modeled cycle from 35 to 5 days.",
    ],
    [
      "A shorter cycle always increases net income.",
      "Cash timing and profitability are different. Faster collections or smaller stocks can create costs and tradeoffs.",
    ],
    [
      "Why subtract accounts payable days?",
      "Supplier credit postpones cash outflow, shortening the interval during which the business has paid but not collected.",
    ],
    "Which payment timing would you observe directly before relying on this ratio?",
    models["cash-conversion-cycle"],
    sources[0],
  ),
];
