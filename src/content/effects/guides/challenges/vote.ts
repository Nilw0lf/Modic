import type { ChallengeGroup } from "./types";
export const vote: ChallengeGroup = {
  category: "collective",
  title: "Change an election rule",
  related: "median-voter",
  rounds: [
    {
      id: "plurality-vs-majority-election-game",
      name: "Plurality vs Majority Election Game",
      prompt:
        "Three candidates receive 42, 35 and 23 votes. Does the plurality winner also have a majority?",
      answer: "No",
      alternative: "Yes",
      reason:
        "Plurality requires more votes than any rival. A majority needs over half the hundred votes, so 42 falls short.",
      myth: "First place means majority support.",
      question: "How many more votes from rivals would suffice?",
      reply: "Nine switched votes take the leader to 51 with the same total.",
      definition:
        "A plurality is the largest vote count while a majority exceeds half of the votes.",
      hint: "Compare the leader with both the runner up and half the turnout.",
    },
    {
      id: "ranked-choice-voting-simulator-quiz",
      name: "Ranked Choice Voting Simulator Quiz",
      prompt:
        "First choices are A 40, B 35 and C 25. All C voters rank B second. Who wins after C leaves?",
      answer: "B",
      alternative: "A",
      reason:
        "Instant runoff transfers ballots from the eliminated candidate to the next active choice. B reaches sixty after transfers.",
      myth: "The first count fixes the result.",
      question: "What if the C ballots are exhausted?",
      reply:
        "With only 75 active votes A would hold a majority of those remaining.",
      definition:
        "Ranked choice voting can transfer a ballot to its next available preference after elimination.",
      hint: "Follow the next preferences of voters whose first choice was eliminated.",
    },
    {
      id: "condorcet-winner-puzzle",
      name: "Condorcet Winner Puzzle",
      prompt:
        "A defeats B and C head to head. B defeats C. Who wins under the rule requiring victory against every rival?",
      answer: "A",
      alternative: "B",
      reason:
        "A Condorcet winner defeats each alternative in a separate pairwise vote. A wins both necessary comparisons.",
      myth: "One head to head win is enough.",
      question: "Must such a winner always exist?",
      reply:
        "A cycle of pairwise victories can leave every candidate with a loss.",
      definition:
        "A Condorcet test compares each candidate directly against every other candidate.",
      hint: "Draw an arrow from the winner to the loser of each contest.",
    },
    {
      id: "voting-cycle-agenda-game",
      name: "Voting Cycle Agenda Game",
      prompt:
        "A beats B, B beats C and C beats A. The winner of the first pair meets the last candidate. Which candidate should go last to make A win?",
      answer: "A",
      alternative: "C",
      reason:
        "Agenda control exploits a cycle. B defeats C first and A then defeats B in the final vote.",
      myth: "The order cannot affect majority votes.",
      question: "How could C win instead?",
      reply: "Let A beat B first and then bring C into the final vote.",
      definition:
        "A voting cycle occurs when pairwise majorities form a loop with no unbeaten candidate.",
      hint: "Work backwards from the opponent your preferred finalist can defeat.",
    },
    {
      id: "swing-voter-puzzle",
      name: "Swing Voter Puzzle",
      prompt:
        "A leads B by four votes. How many A voters must switch directly to B for B to lead outright?",
      answer: "Three",
      alternative: "Five",
      reason:
        "A switched ballot subtracts one from A and adds one to B. Two switches tie the race and three reverse the lead.",
      myth: "One switch moves the margin by one.",
      question: "What if only new B voters join?",
      reply:
        "Five new votes would be needed because A keeps all original ballots.",
      definition:
        "A vote swing changes the gap between candidates as voters switch sides.",
      hint: "Update both candidate totals after moving each individual ballot.",
    },
    {
      id: "weighted-voting-power-game",
      name: "Weighted Voting Power Game",
      prompt:
        "Three partners hold six, three and one votes. A decision needs six votes. Which partner can decide every outcome alone?",
      answer: "Six vote partner",
      alternative: "No single partner",
      reason:
        "A decisive voter can meet the quota alone while all others together fall short. The other two total only four.",
      myth: "Voting weight always equals voting power.",
      question: "What if the quota becomes seven?",
      reply:
        "The largest partner now needs at least one ally to pass a decision.",
      definition:
        "Weighted voting power depends on which coalitions can reach a decision threshold.",
      hint: "Compare the largest voting block with the combined weight of the others.",
    },
    {
      id: "coalition-majority-puzzle",
      name: "Coalition Majority Puzzle",
      prompt:
        "A council has parties with 45, 35 and 20 seats. Can the two smaller parties form a majority together?",
      answer: "Yes",
      alternative: "No",
      reason:
        "A coalition combines seats under a shared agreement. The two smaller parties total 55 of the hundred seats.",
      myth: "The largest party must govern.",
      question: "What if the threshold were sixty?",
      reply: "The smaller pair would fall five seats below that requirement.",
      definition:
        "A majority coalition is a group of parties controlling more than half the seats.",
      hint: "Add the seats available to the potential partners before judging feasibility.",
    },
    {
      id: "electoral-college-toy-model",
      name: "Electoral College Toy Model",
      prompt:
        "Three equal districts each award one point. A wins two by 51 to 49 and loses one by 10 to 90. Who wins the district contest?",
      answer: "A",
      alternative: "B",
      reason:
        "Winner take all districts count local victories. A gets two points despite receiving only 112 of 300 individual votes.",
      myth: "More individual votes always decides the result.",
      question: "Who wins with one combined count?",
      reply: "B receives 188 votes and wins the pooled contest.",
      definition:
        "A district based election aggregates local wins using the assigned weight of each district.",
      hint: "Mark the winner in each district before counting the total number of votes.",
    },
    {
      id: "proportional-seats-rounding-game",
      name: "Proportional Seats Rounding Game",
      prompt:
        "Two lists receive 54% and 46% for ten seats under largest remainders. Who gets the last seat after assigning five and four?",
      answer: "The 46% list",
      alternative: "The 54% list",
      reason:
        "Largest remainders compares the unused fractions of exact quotas. The second list has 0.6 left against 0.4 for the first.",
      myth: "Always give extra seats to the leader.",
      question: "What if the split is 56 and 44?",
      reply:
        "The first list then holds the larger remainder and takes six seats.",
      definition:
        "Largest remainder allocation distributes leftover seats using the fractional parts of quotas.",
      hint: "Subtract the whole seats already assigned before comparing the fractions.",
    },
    {
      id: "turnout-threshold-puzzle",
      name: "Turnout Threshold Puzzle",
      prompt:
        "A referendum requires participation of at least half of 200 members. Of 98 voters, 90 support it. Does the turnout rule pass?",
      answer: "No",
      alternative: "Yes",
      reason:
        "A turnout threshold counts participation separately from support. Two more ballots are needed even with a large approving share.",
      myth: "Overwhelming support waives turnout.",
      question: "Would two additional opposing votes satisfy turnout?",
      reply: "Yes, one hundred ballots would meet the participation condition.",
      definition:
        "A turnout requirement sets the smallest participation needed for a vote to count.",
      hint: "Read the eligibility count before using the approving share of ballots.",
    },
  ],
};
