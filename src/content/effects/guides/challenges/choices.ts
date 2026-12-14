import type { ChallengeGroup } from "./types";
export const choices: ChallengeGroup = {
  category: "behavior",
  title: "Spot a costly choice",
  related: "endowment-effect",
  rounds: [
    {
      id: "free-trial-break-even-quiz",
      name: "Free Trial Break Even Quiz",
      prompt:
        "A free trial becomes a $12 monthly plan. Canceling now costs nothing. A one-time alternative costs $30. Which is cheaper for four paid months?",
      answer: "One time option",
      alternative: "Trial plan",
      reason:
        "A free starting period can obscure later recurring charges. Four billed months total 48 against a single 30 payment.",
      myth: "A free start ensures lower total cost.",
      question: "Where does the comparison reverse?",
      reply:
        "The recurring total first exceeds thirty on the third paid month.",
      definition:
        "Trial conversion changes a free introductory period into a recurring commitment.",
      hint: "Mark the first paid month and count actual charges before comparing totals.",
    },
    {
      id: "ownership-bias-test",
      name: "Ownership Bias Test",
      prompt:
        "You own a ticket you value at 40. You can sell for 55 with no fee. Which choice leaves more value under those preferences?",
      answer: "Sell",
      alternative: "Keep",
      reason:
        "The opportunity cost of keeping an item includes the offer you give up. Selling adds fifteen beyond your stated use value.",
      myth: "Keeping your own ticket is free.",
      question: "What if the ticket has sentimental value?",
      reply: "Include that value in the amount you would give up by selling.",
      definition:
        "An ownership premium is the extra value a person assigns to keeping something already held.",
      hint: "Compare the experience of attending with what you could receive for giving it up.",
    },
    {
      id: "sunk-cost-ticket-puzzle",
      name: "Sunk Cost Ticket Puzzle",
      prompt:
        "A concert ticket cost 60 and has no resale value. Going now brings 15 of enjoyment and costs 20 in travel. Which choice improves your position from now on?",
      answer: "Stay home",
      alternative: "Go",
      reason:
        "A sunk payment is the same under both choices. The remaining enjoyment falls five short of the travel expense.",
      myth: "Attendance recovers the ticket cost.",
      question: "What if travel is prepaid too?",
      reply:
        "If travel is also unrecoverable the remaining enjoyment favors attending.",
      definition:
        "Sunk costs are past payments that cannot be recovered through the present decision.",
      hint: "Cross out payments that are identical whichever action you take now.",
    },
    {
      id: "cashback-spending-trap",
      name: "Cashback Spending Trap",
      prompt:
        "A shop offers 10 back on a basket of 80. Your list costs 65. Adding 15 of unwanted goods triggers the offer. Which leaves more cash?",
      answer: "Buy only the list",
      alternative: "Unlock cashback",
      reason:
        "An incentive can increase net spending. The larger basket costs seventy after cashback compared with sixty five for the list.",
      myth: "Cashback is always a saving.",
      question: "Could the extra purchase make sense?",
      reply:
        "If it replaces a planned purchase worth more than five the comparison can change.",
      definition:
        "A cashback threshold rewards crossing a spending target with a rebate.",
      hint: "Compare the final cash balance against buying just the planned items.",
    },
    {
      id: "gift-card-leftover-puzzle",
      name: "Gift Card Leftover Puzzle",
      prompt:
        "You have an expiring 20 gift card. A useful item costs 18. Another identical item bundled with unwanted extras costs 26. Which uses less new cash?",
      answer: "The 18 item",
      alternative: "The 26 bundle",
      reason:
        "Mental accounting can make an unused balance feel costly. Spending six in cash to use the last two buys nothing you value here.",
      myth: "Always spend the entire balance.",
      question: "Would a refundable card matter?",
      reply: "A refund gives the leftover balance value in the first option.",
      definition:
        "A restricted gift balance can encourage extra spending to avoid leaving credit unused.",
      hint: "Separate the unused store balance from the money leaving your wallet.",
    },
    {
      id: "subscription-inertia-challenge",
      name: "Subscription Inertia Challenge",
      prompt:
        "A paused hobby costs 9 a month in automatic fees. Rejoining later costs 25. Which is cheaper for a four month break?",
      answer: "Cancel and rejoin",
      alternative: "Keep paying",
      reason:
        "Default renewal accumulates charges during inactivity. Four payments cost 36 compared with a one time return fee of 25.",
      myth: "Avoiding a rejoin fee always saves money.",
      question: "How short must the break be to keep paying?",
      reply: "At one or two months renewal costs less than the return fee.",
      definition:
        "Subscription inertia keeps regular payments running when active use has stopped.",
      hint: "Count the months of inactivity before comparing the cost of returning.",
    },
    {
      id: "flat-rate-bias-quiz",
      name: "Flat Rate Bias Quiz",
      prompt:
        "A pass costs 40. Individual trips cost 3. You take twelve trips. Which costs less?",
      answer: "Single fares",
      alternative: "Pass",
      reason:
        "A flat rate trades a known bill for uncertain use. Twelve trips cost 36 so the pass costs four extra.",
      myth: "Unlimited trips guarantee value.",
      question: "How many trips make the pass cheaper?",
      reply: "Fourteen trips cost 42 individually and cross the threshold.",
      definition:
        "Flat rate bias is a preference for a fixed plan even when paying by use may cost less.",
      hint: "Use actual trips from a recent month before estimating future use.",
    },
    {
      id: "decoy-pricing-puzzle",
      name: "Decoy Pricing Puzzle",
      prompt:
        "Small costs 4 for 200 ml. Medium costs 7 for 300 ml. Large costs 7 for 400 ml. Which option is dominated on price and volume?",
      answer: "Medium",
      alternative: "Small",
      reason:
        "An asymmetric decoy loses to a nearby alternative on the relevant attributes. Large gives more for the same price while small still costs less.",
      myth: "Removing the medium proves large is best.",
      question: "What if you only want 200 ml?",
      reply: "The small size still meets that need at the lowest total cost.",
      definition:
        "A decoy is a comparison option that makes a nearby alternative look more attractive.",
      hint: "Compare each size on both price and quantity before dropping any option.",
    },
    {
      id: "money-illusion-test",
      name: "Money Illusion Test",
      prompt:
        "A fictional allowance rises 10% while identical snacks rise 20%. Can you buy more or fewer snacks with the entire allowance?",
      answer: "Fewer",
      alternative: "More",
      reason:
        "Money illusion overlooks the unit price. Dividing 1.10 by 1.20 leaves about 92 percent of the previous buying power.",
      myth: "Any cash increase buys more.",
      question: "What if both rise equally?",
      reply:
        "The same proportional change cancels in the purchasing power ratio.",
      definition:
        "Money illusion is a tendency to judge purchasing power by nominal amounts alone.",
      hint: "Price the same basket in both periods before comparing the allowance.",
    },
    {
      id: "zero-price-effect-puzzle",
      name: "Zero Price Effect Puzzle",
      prompt:
        "A free notebook requires a separate trip costing 4. The same notebook at your usual stop costs 3. Which is cheaper overall?",
      answer: "Usual stop",
      alternative: "Free notebook",
      reason:
        "A zero sticker price can draw attention away from related costs. The extra trip costs one more than buying locally.",
      myth: "Free means no cost at all.",
      question: "What if the trip was already planned?",
      reply: "With no extra travel expense the free notebook becomes cheaper.",
      definition:
        "The zero price effect describes the special appeal an item can gain when its stated price falls to zero.",
      hint: "List any extra journeys or commitments needed to claim a free offer.",
    },
  ],
};
