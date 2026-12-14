import type { ChallengeGroup } from "./types";
export const logic: ChallengeGroup = {
  category: "learning",
  title: "Break a familiar pattern",
  related: "einstellung-effect",
  rounds: [
    {
      id: "water-jug-challenge-with-two-jugs",
      name: "Water Jug Challenge with Two Jugs",
      prompt:
        "You have empty jugs holding nine and four litres. Fill one completely then pour until the other fills. Which jug should you fill first to leave five litres?",
      answer: "Nine litre jug",
      alternative: "Four litre jug",
      reason:
        "A difference puzzle uses the spare capacity of the smaller vessel. Pouring four from nine leaves exactly five in the larger jug.",
      myth: "Both jugs need filling separately.",
      question: "Could you leave six with the same two moves?",
      reply: "A single full transfer from nine to four leaves only five.",
      definition:
        "A jug puzzle asks you to measure a target amount with a limited set of containers.",
      hint: "Check the difference between the two capacities before trying a long sequence.",
    },
    {
      id: "bat-and-ball-puzzle-variation",
      name: "Bat and Ball Puzzle Variation",
      prompt:
        "A pen and notebook cost 34 together. The notebook costs 30 more than the pen. What does the pen cost?",
      answer: "2",
      alternative: "4",
      reason:
        "An additive comparison includes the smaller price twice. Removing the difference leaves four to split between two equal parts.",
      myth: "Subtract the difference and stop.",
      question: "How can you check the prices?",
      reply: "Two plus thirty two gives 34 and the difference is thirty.",
      definition:
        "A price difference puzzle splits a total into two values separated by a known gap.",
      hint: "Add your proposed prices and check the gap as a second condition.",
    },
    {
      id: "lily-pad-doubling-puzzle",
      name: "Lily Pad Doubling Puzzle",
      prompt:
        "A patch doubles each morning and covers the pond on day 24. When was it half full?",
      answer: "Day 23",
      alternative: "Day 12",
      reason:
        "Doubling reverses by halving one step at a time. The last morning alone takes the patch from half to full.",
      myth: "Half the area takes half the days.",
      question: "When was it one quarter full?",
      reply: "Stepping back one more doubling puts a quarter on day 22.",
      definition:
        "Exponential doubling means each step produces twice the previous amount.",
      hint: "Start with the final full pond and reverse a single morning of growth.",
    },
    {
      id: "machines-and-widgets-riddle",
      name: "Machines and Widgets Riddle",
      prompt:
        "Four identical printers working together make four posters in four minutes. At the same independent pace, how long do twenty printers need for twenty posters?",
      answer: "Four minutes",
      alternative: "Twenty minutes",
      reason:
        "Parallel work scales output with the number of identical printers. Each printer still produces one poster in four minutes.",
      myth: "More posters always require more time.",
      question: "What if only four printers are available?",
      reply: "Five waves of four posters would require twenty minutes.",
      definition:
        "A parallel production puzzle compares the work assigned to each independent machine.",
      hint: "Match each printer with its own poster before adding up the time.",
    },
    {
      id: "snail-climbing-puzzle",
      name: "Snail Climbing Puzzle",
      prompt:
        "A snail climbs three metres each day and slips two each night. The pole is ten metres tall. On which day does it reach the top?",
      answer: "Day eight",
      alternative: "Day ten",
      reason:
        "A stopping condition changes the final cycle. Seven complete days and nights leave seven metres, then the next climb reaches ten.",
      myth: "Subtract the nightly slip on the last day.",
      question: "What if the pole were only three metres?",
      reply: "The first climb reaches the top before any slip occurs.",
      definition:
        "A climb and slip puzzle combines repeated gains with a final stopping boundary.",
      hint: "Check for arrival at the top before applying the next nightly slip.",
    },
    {
      id: "handshake-puzzle",
      name: "Handshake Puzzle",
      prompt:
        "Six guests shake hands once with every other guest. How many handshakes occur?",
      answer: "15",
      alternative: "30",
      reason:
        "Unordered pairs count each handshake once. Six people report five handshakes each, but every event has two witnesses.",
      myth: "Each reported handshake is separate.",
      question: "What if everyone sends a personal message to everyone else?",
      reply: "Direction now matters so thirty distinct messages are possible.",
      definition:
        "A handshake problem counts distinct pairs in a group whose members all meet.",
      hint: "Ask each guest to count only people they have yet to greet.",
    },
    {
      id: "clock-chime-riddle",
      name: "Clock Chime Riddle",
      prompt:
        "A clock takes six seconds to strike four times at equal intervals. How long for seven strikes at that pace?",
      answer: "Twelve seconds",
      alternative: "Ten and a half seconds",
      reason:
        "Four strikes enclose three gaps. Each gap lasts two seconds and seven strikes enclose six gaps.",
      myth: "Time scales with strike count.",
      question: "When does the timer begin?",
      reply: "It starts at the first strike and ends at the last one.",
      definition:
        "An interval puzzle distinguishes events from the spaces between them.",
      hint: "Draw a dot for each sound and label the gaps with elapsed seconds.",
    },
    {
      id: "wason-selection-card-puzzle",
      name: "Wason Selection Card Puzzle",
      prompt:
        "Every vowel must have an even number behind it. Visible cards show A, B, 4 and 7. Which pair can expose a violation?",
      answer: "A and 7",
      alternative: "A and 4",
      reason:
        "Testing an implication requires looking for a vowel paired with an odd number. The seven can hide a vowel while four cannot violate the rule.",
      myth: "Confirming cases settle the rule.",
      question: "Why can B stay face up?",
      reply: "The stated condition puts no restriction on consonants.",
      definition:
        "A selection task asks which evidence could falsify a conditional rule.",
      hint: "Imagine the hidden side that would break the rule before turning a card.",
    },
    {
      id: "counterexample-logic-quiz",
      name: "Counterexample Logic Quiz",
      prompt:
        "Someone claims every multiple of four ends in four or eight. Which number disproves it?",
      answer: "12",
      alternative: "14",
      reason:
        "A counterexample must satisfy the premise and violate the conclusion. Twelve divides by four and ends in two.",
      myth: "Any other ending disproves it.",
      question: "Why does fourteen fail as a test?",
      reply: "Fourteen is outside the claimed set of multiples of four.",
      definition:
        "A counterexample is a single case that contradicts a universal claim.",
      hint: "Check the proposed example against both parts of the statement.",
    },
    {
      id: "pigeonhole-principle-puzzle",
      name: "Pigeonhole Principle Puzzle",
      prompt:
        "A drawer contains socks in three colors. How many blind draws guarantee two of one color if plenty remain?",
      answer: "Four",
      alternative: "Three",
      reason:
        "The pigeonhole principle forces a repeat when four objects occupy only three color groups. Three draws could all differ.",
      myth: "A likely pair is a guaranteed pair.",
      question: "What guarantees three of one color?",
      reply: "Six can split evenly as two each, so seven are sufficient.",
      definition:
        "The pigeonhole principle guarantees repetition when objects outnumber available categories.",
      hint: "Construct the longest possible sequence without a matching color.",
    },
  ],
};
