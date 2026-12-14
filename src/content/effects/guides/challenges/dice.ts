import type { ChallengeGroup } from "./types";
export const dice: ChallengeGroup = {
  category: "probability",
  title: "Beat the odds",
  related: "nontransitive-dice",
  rounds: [
    {
      id: "two-dice-probability-quiz",
      name: "Two Dice Probability Quiz",
      prompt:
        "Roll two fair dice. Which is more likely, a total of eight or a total of nine?",
      answer: "Eight",
      alternative: "Nine",
      reason:
        "Counting ordered pairs gives five ways to make eight and four ways to make nine. Each pair has the same chance.",
      myth: "Every total has one chance.",
      question: "Why count reversed pairs?",
      reply:
        "The first die and second die can exchange values in distinct equally likely rolls.",
      definition:
        "A dice sum distribution counts the ways two rolled faces can reach each total.",
      hint: "Write the first face in one column and its required partner alongside it.",
    },
    {
      id: "dice-reroll-strategy",
      name: "Dice Reroll Strategy",
      prompt:
        "You rolled four on a fair six-sided die. You can keep four or replace it with one fresh roll. Maximize average points.",
      answer: "Keep four",
      alternative: "Roll again",
      reason:
        "A forced replacement is worth the mean of the six faces, 3.5. Keeping four earns half a point more on average.",
      myth: "A possible six makes rerolling better.",
      question: "What if you rolled three?",
      reply:
        "Replacing three has a higher average even though a lower roll remains possible.",
      definition:
        "A reroll decision trades a known score for a new uncertain result.",
      hint: "Check whether the rules require accepting the second result.",
    },
    {
      id: "highest-of-two-dice-game",
      name: "Highest of Two Dice Game",
      prompt:
        "Roll a fair six-sided die twice and keep the larger number. Is the chance of keeping at least five above half?",
      answer: "Yes",
      alternative: "No",
      reason:
        "The maximum misses five when both rolls are four or lower. Sixteen of 36 pairs miss, so twenty succeed.",
      myth: "Just two faces means one third.",
      question: "What if you keep the smaller die?",
      reply:
        "Both dice must then reach five, leaving just four successful pairs.",
      definition:
        "The maximum of two rolls is the larger result, including either copy of a tie.",
      hint: "Count the pairs that miss the target on both rolls first.",
    },
    {
      id: "doubles-or-seven-dice-bet",
      name: "Doubles or Seven Dice Bet",
      prompt:
        "Two fair dice pay the same prize for doubles or a seven. Which event occurs more often in the long run?",
      answer: "Equal chances",
      alternative: "Seven wins more often",
      reason:
        "Doubles occupy six ordered pairs and seven occupies six others. A single popular sum can match a whole class of outcomes.",
      myth: "Doubles must be rarer.",
      question: "Can a roll count for both?",
      reply: "Every double has an even sum so the two events cannot overlap.",
      definition:
        "A fair comparison of dice events counts equally likely ordered outcomes.",
      hint: "Mark doubles and sevens in different colors on a six by six grid.",
    },
    {
      id: "dice-race-to-six",
      name: "Dice Race to Six",
      prompt:
        "With a fair six-sided die, choose four independent rolls for one or more sixes or one roll for an even number. Which has the better chance?",
      answer: "Four rolls",
      alternative: "Even number",
      reason:
        "The chance of missing a six four times is five sixths raised to the fourth power. The remaining chance is about 52 percent.",
      myth: "Four tries make success certain.",
      question: "Would three tries be enough to beat half?",
      reply:
        "Three rolls succeed about 42 percent of the time, below an even chance.",
      definition:
        "Repeated independent trials give several opportunities for the same event.",
      hint: "Compute the chance of a complete miss before comparing the two bets.",
    },
    {
      id: "fair-coin-streak-puzzle",
      name: "Fair Coin Streak Puzzle",
      prompt:
        "A fair coin just landed heads five times. What is the chance the next independent flip lands tails?",
      answer: "One half",
      alternative: "More than half",
      reason:
        "Independence leaves the next flip unchanged. The unusual sequence already observed imposes no requirement on the next result.",
      myth: "A balancing tail is overdue.",
      question: "What if the coin is unfamiliar?",
      reply: "Past results may inform your estimate of an unknown bias.",
      definition:
        "An independent coin flip retains the same odds after any recorded streak.",
      hint: "Separate the probability of the whole streak from that of the next flip.",
    },
    {
      id: "coin-pattern-race",
      name: "Coin Pattern Race",
      prompt:
        "Flip a fair coin until HH or TH appears. Which sequence is more likely to win?",
      answer: "TH",
      alternative: "HH",
      reason:
        "Two opening heads win for HH. Once a tail comes first or second, the next head completes TH. That gives TH three quarters of races.",
      myth: "Equal length means equal race odds.",
      question: "Are the patterns equally likely in two fixed flips?",
      reply: "Yes, each has probability one quarter in a single fixed pair.",
      definition:
        "A pattern race stops as soon as one of two target sequences appears.",
      hint: "Trace what happens after the very first tail in the sequence.",
    },
    {
      id: "odd-one-out-coin-game",
      name: "Odd One Out Coin Game",
      prompt:
        "Three people toss fair coins independently. If exactly one person differs they win. What is the chance somebody wins?",
      answer: "Three quarters",
      alternative: "One half",
      reason:
        "The only draws are three heads and three tails. Six of eight equally likely patterns produce an odd person.",
      myth: "Two possible sides mean half.",
      question: "How often does a named player win?",
      reply: "Two of eight patterns make that player the only different one.",
      definition:
        "An odd one out round ends when a single player differs from the other two.",
      hint: "List the outcomes where all three agree before counting individual winners.",
    },
    {
      id: "red-or-black-card-puzzle",
      name: "Red or Black Card Puzzle",
      prompt:
        "A standard deck loses three red cards. A fresh card is drawn uniformly from the rest. Which color is more likely?",
      answer: "Black",
      alternative: "Equal",
      reason:
        "Sampling without replacement leaves 26 black and 23 red cards. The next draw reflects the remaining composition.",
      myth: "The original color split stays fixed.",
      question: "How can the original odds return?",
      reply:
        "Replace the missing reds or remove three black cards to restore equal counts.",
      definition:
        "Conditional card odds reflect which cards are known to have left the deck.",
      hint: "Count the remaining cards of each color before comparing your choices.",
    },
    {
      id: "lottery-ticket-overlap-puzzle",
      name: "Lottery Ticket Overlap Puzzle",
      prompt:
        "A draw picks one number from ten. You hold two tickets. To maximize the chance of any match, choose two different numbers or repeat one?",
      answer: "Different numbers",
      alternative: "Repeat one",
      reason:
        "Distinct tickets cover two outcomes while duplicate tickets cover one. The goal is at least one match in this simple draw.",
      myth: "Two tickets always double the chance.",
      question: "Can duplicates affect the payout?",
      reply:
        "If each correct ticket pays separately, duplicates increase the prize conditional on that number winning.",
      definition:
        "Coverage counts how many distinct draw outcomes your tickets can match.",
      hint: "List each possible winning number once even if it appears on both tickets.",
    },
  ],
};
