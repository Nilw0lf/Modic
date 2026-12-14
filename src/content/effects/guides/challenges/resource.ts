import type { ChallengeGroup } from "./types";
export const resource: ChallengeGroup = {
  category: "complexity",
  title: "Test a feedback loop",
  related: "jevons-paradox",
  rounds: [
    {
      id: "rebound-effect-energy-game",
      name: "Rebound Effect Energy Game",
      prompt:
        "A lamp uses half as much power but stays on three times as long. How does total energy compare?",
      answer: "50% higher",
      alternative: "50% lower",
      reason:
        "A rebound can outweigh efficiency savings. Half the power times three times the hours gives one and a half times the energy.",
      myth: "Efficient devices always lower total use.",
      question: "Which operating time breaks even?",
      reply: "Twice the original hours exactly offsets the halved power.",
      definition:
        "An energy rebound occurs when increased usage offsets some of the savings from improved efficiency.",
      hint: "Compare total operating hours as well as power drawn in each hour.",
    },
    {
      id: "induced-demand-traffic-puzzle",
      name: "Induced Demand Traffic Puzzle",
      prompt:
        "A road carries 100 trips per hour at capacity. Capacity grows to 120 and trips grow to 132. Is demand now above capacity?",
      answer: "Yes",
      alternative: "No",
      reason:
        "Additional use can absorb expanded capacity. Here demand exceeds the new hourly limit by twelve trips.",
      myth: "More lanes always eliminate queues.",
      question: "Do the figures prove the expansion caused travel?",
      reply: "Other travel changes could also explain the higher demand.",
      definition:
        "Induced demand describes extra use encouraged by easier access or lower travel costs.",
      hint: "Record trip demand and maximum throughput in the same hourly units.",
    },
    {
      id: "cobweb-price-stability-game",
      name: "Cobweb Price Stability Game",
      prompt:
        "Each season a price gap flips sign and shrinks to half its size. Starting eight above balance, where is it two seasons later?",
      answer: "Two above",
      alternative: "Four below",
      reason:
        "A damped oscillation crosses the target while shrinking. Eight becomes negative four and then positive two.",
      myth: "Crossing balance means instability.",
      question: "What if the gap doubles on every flip?",
      reply: "The swings would grow in magnitude and move away from balance.",
      definition:
        "Cobweb stability describes whether delayed price responses approach a market balance over time.",
      hint: "Track the sign and the size of the gap in two separate columns.",
    },
    {
      id: "bullwhip-order-puzzle",
      name: "Bullwhip Order Puzzle",
      prompt:
        "A store sells ten more units and orders twenty extra. Its supplier adds thirty extra units to production. Which change is largest?",
      answer: "Factory output",
      alternative: "Store sales",
      reason:
        "Demand amplification occurs when upstream adjustments exceed the original retail change. Production rises by three times the initial increase.",
      myth: "Orders perfectly measure retail sales.",
      question: "What might explain larger orders?",
      reply:
        "Rebuilding safety stock alongside meeting sales can amplify a change.",
      definition:
        "The bullwhip effect is an increase in order variability farther up a supply chain.",
      hint: "Trace the same change from the checkout to the factory before estimating demand.",
    },
    {
      id: "inventory-feedback-game",
      name: "Inventory Feedback Game",
      prompt:
        "You want 100 boxes, hold 60 and have 30 already on the way. How many more should you order with no sales before arrival?",
      answer: "Ten",
      alternative: "Forty",
      reason:
        "Inventory position includes outstanding orders. Ninety boxes are accounted for before placing the next order.",
      myth: "Order the visible shelf gap.",
      question: "What if another twenty sell before delivery?",
      reply: "Expected depletion raises the required order to thirty boxes.",
      definition:
        "An order up to rule replenishes inventory toward a chosen target position.",
      hint: "Count confirmed arrivals alongside boxes already sitting on the shelf.",
    },
    {
      id: "queue-buildup-challenge",
      name: "Queue Buildup Challenge",
      prompt:
        "Eight people arrive each minute and six leave. Starting empty, how many are left after five complete minutes?",
      answer: "Ten",
      alternative: "Forty",
      reason:
        "A stock accumulates the difference between flows. Two more people stay each minute, leading to ten after five minutes.",
      myth: "Count arrivals alone.",
      question: "How long to clear if arrivals stop?",
      reply:
        "At six per minute the last person leaves during the second minute.",
      definition: "A queue grows when arrivals outpace completed service.",
      hint: "Use the difference between arrival and service rates for the same minute.",
    },
    {
      id: "tipping-point-adoption-game",
      name: "Tipping Point Adoption Game",
      prompt:
        "Six of ten neighbors have joined a group. Everyone else joins at seven existing members. How many early volunteers trigger the rest?",
      answer: "One",
      alternative: "Four",
      reason:
        "A shared adoption threshold can turn a single extra participant into a cascade. The seventh volunteer activates the remaining three.",
      myth: "Every holdout needs individual persuasion.",
      question: "What if each neighbor needs a different count?",
      reply:
        "A single volunteer may then activate only part of the remaining group.",
      definition:
        "An adoption cascade occurs when early choices trigger further participation through a threshold.",
      hint: "Mark the first neighbor whose decision can change what everyone else sees.",
    },
    {
      id: "compound-decay-puzzle",
      name: "Compound Decay Puzzle",
      prompt:
        "A rumor reaches half as many new people each day. It reaches 80 today. How many new people two days later?",
      answer: "Twenty",
      alternative: "Zero",
      reason:
        "Repeated proportional decline applies to the remaining reach. Eighty becomes forty and then twenty.",
      myth: "Subtract forty every day.",
      question: "When does daily reach reach ten?",
      reply: "One further halving takes twenty down to ten.",
      definition:
        "Compound decay repeatedly removes a fraction of the current quantity.",
      hint: "Apply the next reduction to the latest count you calculated.",
    },
    {
      id: "renewable-resource-balance",
      name: "Renewable Resource Balance",
      prompt:
        "A pond gains twelve units of water each day and loses fifteen. Starting with thirty, what remains after six days?",
      answer: "Twelve",
      alternative: "Eighteen",
      reason:
        "A resource budget adds replenishment and subtracts withdrawals. The eighteen unit loss leaves twelve in storage.",
      myth: "The deficit equals the remaining stock.",
      question: "What daily withdrawal keeps the level steady?",
      reply: "With no other flows twelve units exactly matches replenishment.",
      definition:
        "A replenishing resource changes with both incoming supply and outgoing use.",
      hint: "Write down the opening stock separately from the accumulated net loss.",
    },
    {
      id: "network-congestion-puzzle",
      name: "Network Congestion Puzzle",
      prompt:
        "A shared link carries 120 units per second. Six equal users become eight. How much capacity does each receive now?",
      answer: "Fifteen",
      alternative: "Twenty",
      reason:
        "Equal bandwidth sharing divides a fixed rate among active users. Eight simultaneous users receive fifteen units apiece.",
      myth: "Adding users keeps everyone’s speed fixed.",
      question: "What capacity would restore the old rate?",
      reply: "Eight users at twenty each require 160 units per second.",
      definition:
        "Shared link congestion can reduce the rate available to each simultaneous user.",
      hint: "Divide the available rate among active users before comparing individual speeds.",
    },
  ],
};
