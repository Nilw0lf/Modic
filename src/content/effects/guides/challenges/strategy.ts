import type { ChallengeGroup } from "./types";
export const strategy: ChallengeGroup = {
  category: "games",
  title: "Find a winning strategy",
  related: "stag-hunt",
  rounds: [
    {
      id: "takeaway-game-strategy",
      name: "Takeaway Game Strategy",
      prompt:
        "There are 14 stones. Take one, two or three per turn. Last stone wins. What should you leave?",
      answer: "12 stones",
      alternative: "13 stones",
      reason:
        "A subtraction game rewards control of the remainder. From twelve you can always reply so each pair of moves removes four.",
      myth: "Always take the maximum.",
      question: "Why does leaving four work?",
      reply:
        "Every legal reply leaves between one and three for you to finish.",
      definition:
        "A subtraction game lets players remove a limited number of pieces on each turn.",
      hint: "Find a reply to every possible move from the position you leave behind.",
    },
    {
      id: "misere-game-puzzle",
      name: "Misère Game Puzzle",
      prompt:
        "Take one or two from eight. Whoever takes the last loses. Leave the opponent which pile?",
      answer: "Seven",
      alternative: "Six",
      reason:
        "Reversing the last move rule makes one a losing position. Leaving seven lets you answer each turn to remove three together until one remains.",
      myth: "Use the normal last move strategy.",
      question: "What happens with four left?",
      reply: "Taking either one or two lets a careful opponent leave you one.",
      definition:
        "In misère play, taking the final piece can cost you the game.",
      hint: "Mark the smallest losing pile before working back to the opening move.",
    },
    {
      id: "race-to-21-game",
      name: "Race to 21 Game",
      prompt:
        "Starting at zero, add one to three on each turn. Reach 21 exactly to win. Choose your opening total.",
      answer: "One",
      alternative: "Three",
      reason:
        "Backward induction works from the target. Holding 17, 13, 9, 5 and finally the opening 1 lets you answer each move with its complement to four.",
      myth: "The biggest opening creates a safe lead.",
      question: "What if the target is 22?",
      reply: "The same four step rhythm now starts with a total of two.",
      definition:
        "A target number game rewards the player who lands on a specified total.",
      hint: "Work backwards from the finish in groups one larger than the biggest move.",
    },
    {
      id: "matching-pennies-strategy-test",
      name: "Matching Pennies Strategy Test",
      prompt:
        "Your rival independently picks heads with a 75% chance. You score for matching. Which fixed play scores more on average?",
      answer: "Heads",
      alternative: "Tails",
      reason:
        "Matching pennies rewards a match on this side of the game. A predictable bias lets heads win three quarters of rounds.",
      myth: "Randomizing always maximizes points.",
      question: "What if the rival adapts?",
      reply:
        "A predictable response can be exploited when the other player changes strategy.",
      definition:
        "Matching pennies gives opposing players different goals for matching two choices.",
      hint: "Estimate how often your opponent repeats a move before choosing a response.",
    },
    {
      id: "rock-paper-scissors-counter-game",
      name: "Rock Paper Scissors Counter Game",
      prompt:
        "A bot plays rock 60%, scissors 30% and paper 10%. Wins earn one and losses cost one. Which play has higher average points?",
      answer: "Paper",
      alternative: "Rock",
      reason:
        "A best response weighs wins against losses. Paper nets 60 minus 30 per hundred plays, while rock nets 30 minus 10.",
      myth: "Only the rarest move matters.",
      question: "Could scissors do better?",
      reply:
        "Scissors wins against ten percent and loses against sixty percent.",
      definition:
        "A counter strategy exploits patterns in an opponent’s choice frequencies.",
      hint: "Score losses alongside wins when evaluating each possible hand gesture.",
    },
    {
      id: "game-theory-maximin-puzzle",
      name: "Game Theory Maximin Puzzle",
      prompt:
        "Two routes pay 9 or 1 on the left and 5 or 4 on the right. A rival picks your worse outcome. Which guarantees more?",
      answer: "Right route",
      alternative: "Left route",
      reason:
        "Maximin compares the lowest payoff in each row. Four is the better guarantee even though the largest visible prize is nine.",
      myth: "Choose the biggest possible reward.",
      question: "Would equal odds change the choice?",
      reply:
        "With equal odds the left averages five and the right averages 4.5.",
      definition:
        "The maximin rule chooses the action with the strongest worst outcome.",
      hint: "Underline the smallest payoff in each route before comparing the routes.",
    },
    {
      id: "minimax-regret-game",
      name: "Minimax Regret Game",
      prompt:
        "Sun gives a picnic 10 and a cafe 6. Rain gives a picnic 1 and a cafe 7. Which minimizes the worst missed opportunity?",
      answer: "Cafe",
      alternative: "Picnic",
      reason:
        "Regret compares your result with the best action in the realized weather. A cafe can miss four in sun and a picnic can miss six in rain.",
      myth: "Regret is the lowest payoff.",
      question: "What if a sunny picnic pays 14?",
      reply: "The cafe could miss eight, making the picnic safer by this rule.",
      definition:
        "Minimax regret minimizes the largest gap from the best choice in hindsight.",
      hint: "Find the best activity in each weather condition before measuring regret.",
    },
    {
      id: "dominated-strategy-quiz",
      name: "Dominated Strategy Quiz",
      prompt:
        "Against left and right, red pays 4 and 8 while blue pays 3 and 7. Which action can you eliminate regardless of the opponent’s mix?",
      answer: "Blue",
      alternative: "Red",
      reason:
        "Strict dominance requires a better alternative in every matching column. Red beats blue by one in either state.",
      myth: "Compare the best cell with the worst.",
      question: "What if blue pays nine on right?",
      reply: "Each action would then win a column, removing strict dominance.",
      definition:
        "A strictly dominated action pays less than another action against every opposing move.",
      hint: "Cover one column at a time and compare the same two rows.",
    },
    {
      id: "coordination-game-puzzle",
      name: "Coordination Game Puzzle",
      prompt:
        "Two players choose a station. Matching downtown pays six and matching uptown pays four. A miss pays zero. Your friend picks uptown 80% of the time. Pick the higher average.",
      answer: "Uptown",
      alternative: "Downtown",
      reason:
        "Coordination depends on a shared choice. Uptown yields 3.2 on average and downtown only 1.2 despite the larger prize.",
      myth: "Target the highest matched reward.",
      question: "When are both options tied?",
      reply: "At sixty percent uptown both expected rewards equal 2.4.",
      definition:
        "A coordination game rewards players for aligning their choices.",
      hint: "Compare the probability of meeting with the reward for meeting there.",
    },
    {
      id: "volunteers-dilemma-game",
      name: "Volunteer’s Dilemma Game",
      prompt:
        "A shared benefit pays ten if anyone volunteers. Helping costs two. The other person helps with probability 70%. Which gives you more expected points?",
      answer: "Help",
      alternative: "Wait",
      reason:
        "One volunteer provides the benefit for both. Helping secures eight while waiting earns seven on average.",
      myth: "Waiting always saves two points.",
      question: "When is waiting better?",
      reply:
        "Above an eighty percent chance of help the expected benefit exceeds eight.",
      definition:
        "A volunteer’s dilemma arises when one person can pay to benefit everyone.",
      hint: "Write down what you receive if nobody else steps forward.",
    },
  ],
};
