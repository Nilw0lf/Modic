import type { ChallengeGroup } from "./types";
export const auction: ChallengeGroup = {
  category: "games",
  title: "Bid against a rival",
  related: "vickrey-auction",
  rounds: [
    {
      id: "first-price-auction-game",
      name: "First Price Auction Game",
      prompt:
        "Your value is 80. Beat a bid of 54 with whole numbers and keep the largest surplus.",
      answer: "Bid 55",
      alternative: "Bid 80",
      reason:
        "A first price winner pays their own bid. At 55 you keep 25, while bidding 80 leaves zero.",
      myth: "A low bid always wins.",
      question: "What if the rival bids 60?",
      reply: "To win you now need at least 61, leaving at most 19.",
      definition:
        "A first price auction awards the item to the highest bidder for their own offer.",
      hint: "Subtract the winning bid from your private value before celebrating a win.",
    },
    {
      id: "all-pay-auction-game",
      name: "All Pay Auction Game",
      prompt:
        "Both players pay their bids. A prize is worth 30 and the other player has bid 35. Ties lose. Which saves more?",
      answer: "Bid zero",
      alternative: "Bid 36",
      reason:
        "An all pay contest charges even the loser. Winning for 36 costs six more than the prize while quitting now costs zero.",
      myth: "A prize makes winning worthwhile.",
      question: "What if you already paid ten?",
      reply: "If ten is sunk, raising to 36 costs another 26 and wins 30.",
      definition:
        "An all pay auction collects every bid, including those from unsuccessful players.",
      hint: "Separate the cost of your next move from any points already spent.",
    },
    {
      id: "dutch-auction-clock-game",
      name: "Dutch Auction Clock Game",
      prompt:
        "The price falls by five each tick. Your rival will accept at 40 and acts first on ties. Your value is 60. Pick the best winning stop.",
      answer: "Stop at 45",
      alternative: "Stop at 40",
      reason:
        "A descending clock closes on the first acceptance. One tick above the rival secures the item with 15 left over.",
      myth: "Waiting always improves the outcome.",
      question: "Would a slower clock help?",
      reply:
        "Smaller price steps could let you stop closer to the rival’s limit.",
      definition:
        "A Dutch auction lowers its asking price until someone accepts.",
      hint: "Mark the last clock tick you control before the other player can act.",
    },
    {
      id: "reserve-price-auction-puzzle",
      name: "Reserve Price Auction Puzzle",
      prompt:
        "A seller has a minimum of 50. The two highest bids are 70 and 35. What does the winner pay under a second price rule with a reserve?",
      answer: "50",
      alternative: "35",
      reason:
        "A binding reserve sets a floor on the sale price. The runner up alone would put the payment below the seller’s minimum.",
      myth: "The runner up always sets the price.",
      question: "What if both bids fall below 50?",
      reply: "The seller retains the item because no bid clears the floor.",
      definition:
        "A reserve is the lowest price at which a seller agrees to trade.",
      hint: "Compare the runner up with the seller’s floor before calculating payment.",
    },
    {
      id: "proxy-bidding-simulator",
      name: "Proxy Bidding Simulator",
      prompt:
        "A rival sets a maximum of 42. You set 70. The system charges one above the rival up to your maximum. What appears on the receipt?",
      answer: "43",
      alternative: "70",
      reason:
        "A proxy bid authorizes a ceiling. The system spends just enough to clear the next bid by one increment.",
      myth: "A maximum is an immediate payment.",
      question: "Can the final price reach 70?",
      reply: "A rival maximum of 69 uses your entire authorized amount.",
      definition:
        "Proxy bidding lets a system compete automatically within a stated limit.",
      hint: "Check the bid step before deciding whether a one point lead is enough.",
    },
    {
      id: "uniform-price-auction-game",
      name: "Uniform Price Auction Game",
      prompt:
        "Three identical tickets go to the top three single bids of 90, 80, 70 and 40. Everyone pays the highest losing bid. Total revenue?",
      answer: "120",
      alternative: "240",
      reason:
        "A uniform clearing price charges each winner the same amount. Three purchases at 40 bring the seller 120.",
      myth: "Sum the winning bids.",
      question: "Can another clearing rule change revenue?",
      reply:
        "Charging the lowest accepted bid would collect three payments of 70.",
      definition:
        "Uniform pricing applies one clearing price to all accepted units.",
      hint: "Identify the first excluded bidder and count how many units actually sell.",
    },
    {
      id: "bundle-auction-game",
      name: "Bundle Auction Game",
      prompt:
        "Separate bids offer 24 for a desk and 18 for a chair. One buyer offers 45 for both. Maximize revenue without selling anything twice.",
      answer: "Accept the bundle",
      alternative: "Sell separately",
      reason:
        "A package bid covers several goods together. Its 45 beats the separate total of 42, and accepting it uses both items.",
      myth: "More buyers bring more revenue.",
      question: "When would separate sales win?",
      reply: "A chair offer above 21 would put the separate total ahead.",
      definition:
        "A combinatorial auction allows an offer for an entire package of items.",
      hint: "List the compatible sets of offers before adding up their values.",
    },
    {
      id: "auction-fee-calculator-challenge",
      name: "Auction Fee Calculator Challenge",
      prompt:
        "A hammer price of 80 carries a 25% buyer premium. Another seller asks 96 all in. Which costs less?",
      answer: "The 96 offer",
      alternative: "The 80 bid",
      reason:
        "A buyer premium adds a fraction of the winning price. The extra 20 brings the auction bill to 100.",
      myth: "The hammer price is the full bill.",
      question: "What bid matches the other offer?",
      reply: "Dividing 96 by 1.25 gives a maximum matching bid of 76.80.",
      definition:
        "An auction premium is a buyer charge calculated on top of the winning bid.",
      hint: "Work backward from your total budget before setting a maximum bid.",
    },
    {
      id: "reverse-auction-game",
      name: "Reverse Auction Game",
      prompt:
        "Two suppliers offer the same job. One quotes 90 plus 15 delivery. The other quotes 100 delivered. Pick the lower total.",
      answer: "100 delivered",
      alternative: "90 plus delivery",
      reason:
        "A reverse auction has suppliers compete to sell. Normalizing delivery terms makes the first offer cost 105.",
      myth: "The smallest headline quote wins.",
      question: "What if delivery is waived?",
      reply: "The first supplier would then be cheaper by ten.",
      definition:
        "A reverse auction invites competing sellers to bid for a buyer’s order.",
      hint: "Compare both quotes at the same delivery address and service level.",
    },
    {
      id: "bid-increment-puzzle",
      name: "Bid Increment Puzzle",
      prompt:
        "The current bid is 48. Legal bids advance in steps of five from there. You can spend at most 60. Find the highest legal bid.",
      answer: "58",
      alternative: "60",
      reason:
        "A bid increment creates a ladder of possible prices. Two steps reach 58 and a third would overshoot the budget.",
      myth: "Every amount under budget is valid.",
      question: "Would starting at 50 matter?",
      reply: "The same spacing would then land exactly on your limit.",
      definition:
        "Increment rules restrict how much the next accepted offer can change.",
      hint: "Write down the allowed steps before choosing the highest affordable offer.",
    },
  ],
};
