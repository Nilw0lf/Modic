import type { ChallengeGroup } from "./types";
export const prices: ChallengeGroup = {
  category: "markets",
  title: "Run a market stall",
  related: "stackelberg-competition",
  rounds: [
    {
      id: "bertrand-price-game",
      name: "Bertrand Price Game",
      prompt:
        "Identical shops have unlimited stock and cost 6 per item. Your rival charges 10. All ten buyers choose the cheaper shop and split on ties. Pick the better profit.",
      answer: "Charge 9",
      alternative: "Charge 10",
      reason:
        "Price competition trades margin for customers. Selling ten at a margin of three beats selling five at a margin of four.",
      myth: "Matching keeps all customers.",
      question: "What if you stock only five?",
      reply: "Both prices now sell five, so matching earns the larger margin.",
      definition:
        "Bertrand competition models firms competing through their posted prices.",
      hint: "Calculate the margin on each sale and the buyers you can actually serve.",
    },
    {
      id: "market-entry-game",
      name: "Market Entry Game",
      prompt:
        "A new stall expects to earn 60 before a fixed setup fee of 65. Staying out earns zero. Which action earns more this week?",
      answer: "Stay out",
      alternative: "Open",
      reason:
        "An entry cost must be covered before participation pays. The stall loses five after setup despite positive trading earnings.",
      myth: "Trading earnings settle entry decisions.",
      question: "What if setup was already paid?",
      reply:
        "A nonrefundable sunk fee drops out of the decision to trade today.",
      definition:
        "Market entry means committing resources to compete in a new market.",
      hint: "Decide which startup expenses can still be avoided today.",
    },
    {
      id: "predatory-pricing-puzzle",
      name: "Predatory Pricing Puzzle",
      prompt:
        "A shop sells 100 items at 2 below cost today. Later it earns 150 extra from reduced rivalry. Ignore discounting. Does the strategy recover its loss?",
      answer: "No",
      alternative: "Yes",
      reason:
        "Recoupment requires future extra earnings to cover the initial sacrifice. Here the two hundred loss exceeds the later gain by fifty.",
      myth: "A later gain covers any sacrifice.",
      question: "Does a low price prove intent?",
      reply:
        "Price alone cannot establish a firm’s purpose or future market power.",
      definition:
        "Predatory pricing describes sacrificing current profits to weaken rivals and recover losses later.",
      hint: "Compare the total initial sacrifice with the extra profit available later.",
    },
    {
      id: "market-concentration-calculator-game",
      name: "Market Concentration Calculator Game",
      prompt:
        "Two of four equal firms merge. Market shares become 50, 25 and 25 percent. What happens to the sum of squared shares?",
      answer: "Rises to 3750",
      alternative: "Stays at 2500",
      reason:
        "The Herfindahl index weights bigger shares more heavily. Squaring fifty adds more than squaring two separate shares of twenty five.",
      myth: "Total share determines concentration.",
      question: "Why use squared shares?",
      reply:
        "Larger shares receive greater weight while the ordinary shares always total one hundred.",
      definition:
        "Market concentration describes how strongly sales are dominated by large firms.",
      hint: "Square each market share separately both before and after combining firms.",
    },
    {
      id: "price-ceiling-shortage-puzzle",
      name: "Price Ceiling Shortage Puzzle",
      prompt:
        "At a capped price customers want 90 units and sellers bring 55. How many requests go unfilled if all available units sell?",
      answer: "35",
      alternative: "55",
      reason:
        "A binding ceiling can leave demand above supply. Subtract the fifty five units actually available from the ninety requested.",
      myth: "Demand equals sales.",
      question: "Who receives the available units?",
      reply:
        "A queue or allocation rule is needed to determine which buyers receive them.",
      definition: "A price ceiling limits the legal selling price in a market.",
      hint: "Count unfilled requests separately from the number of completed purchases.",
    },
    {
      id: "price-floor-surplus-puzzle",
      name: "Price Floor Surplus Puzzle",
      prompt:
        "At a minimum price farms offer 80 crates and shoppers want 50. No public buyer steps in. How many crates remain?",
      answer: "30",
      alternative: "50",
      reason:
        "Excess supply measures offers beyond purchases. Fifty sales leave thirty crates without buyers at the stated price.",
      myth: "All offered goods sell at the floor.",
      question: "Would a public purchase change this?",
      reply:
        "Buying the remaining thirty would clear the stock at an added public cost.",
      definition:
        "A price floor sets a minimum selling price for covered transactions.",
      hint: "Look for a buyer for each remaining crate before counting it as sold.",
    },
    {
      id: "tax-incidence-game",
      name: "Tax Incidence Game",
      prompt:
        "A price starts at 10. After a tax of 3 the shopper pays 12 and the seller keeps 9. Who bears more of the change?",
      answer: "Shopper",
      alternative: "Seller",
      reason:
        "Economic incidence compares each side with the original price. Buyers lose two per unit and sellers lose one.",
      myth: "The side sending the tax bears it all.",
      question: "Why compare with the original price?",
      reply:
        "Both the buyer payment and seller receipt move relative to that benchmark.",
      definition:
        "Tax incidence measures how a tax changes the prices buyers pay and sellers keep.",
      hint: "Trace how much of the original price each side gains or loses.",
    },
    {
      id: "two-part-tariff-puzzle",
      name: "Two Part Tariff Puzzle",
      prompt:
        "A club charges 12 to enter and 2 per visit. Another charges 5 per visit. Which is cheaper for six visits?",
      answer: "Club with entry fee",
      alternative: "Pay per visit",
      reason:
        "A two part price combines membership and usage. Six visits cost 24 with membership and 30 without.",
      myth: "Choose the lowest entry charge.",
      question: "Where do costs meet?",
      reply: "Four visits cost twenty under either pricing plan.",
      definition:
        "A two part tariff combines a fixed access charge with a price per use.",
      hint: "Try one visit below and one above the point where the plans cost the same.",
    },
    {
      id: "peak-demand-scheduling-game",
      name: "Peak Demand Scheduling Game",
      prompt:
        "A shop has ten morning slots and ten afternoon slots. Twelve people want mornings and six want afternoons. Two can switch. How many more bookings fit after they move?",
      answer: "Two",
      alternative: "Zero",
      reason:
        "Peak load management shifts flexible use into spare capacity. Morning demand falls to ten while afternoon demand rises to eight.",
      myth: "Total capacity alone ensures access.",
      question: "Would a third switch add a booking?",
      reply:
        "After the first two switches all eighteen customers already have slots.",
      definition:
        "Peak pricing encourages some flexible customers to shift away from busy periods.",
      hint: "Check for both spare slots and customers willing to use them.",
    },
    {
      id: "perishable-inventory-game",
      name: "Perishable Inventory Game",
      prompt:
        "A bakery has six buns left at closing. Sell all for 2 each now or sell two for 5 each and discard the rest. Which brings more cash?",
      answer: "Sell all six",
      alternative: "Sell two",
      reason:
        "Clearance pricing compares remaining realizable revenue. Twelve beats ten when production costs are already sunk and leftovers expire.",
      myth: "A higher unit price earns more.",
      question: "What if leftovers sell tomorrow?",
      reply:
        "A positive future sale value belongs in the comparison before discounting today.",
      definition:
        "Perishable inventory loses its selling opportunity after a deadline.",
      hint: "Compare closing offers using the value of anything left at the deadline.",
    },
  ],
};
