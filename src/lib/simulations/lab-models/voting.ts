import { labModel } from "../atlas-labs";
export const models = {
  "approval-voting": labModel(
    [["C voters also approving B", 0, 25, 0]],
    (a) => [
      ["B approvals", 35 + a],
      ["A approvals", 40],
      ["C approvals", 25],
    ],
    0,
  ),
  "borda-count": labModel(
    [["A-first voters", 25, 60, 40]],
    (a) => [
      ["A Borda score", 2 * a],
      ["B Borda score", 135],
      ["C Borda score", 165 - 2 * a],
    ],
    0,
  ),
  "score-voting": labModel(
    [["A supporters’ score for B", 0, 4, 0]],
    (a) => [
      ["B total score", 200 + 60 * a],
      ["A total score", 340],
    ],
    0,
  ),
  "malapportionment-vote-weight": labModel(
    [["District two population (thousands)", 50, 300, 100, 10]],
    (a) => [
      ["District one weight relative to district two", a / 100, "×"],
      ["District two seats per 100,000", 100 / a],
    ],
    0,
  ),
  "supermajority-threshold": labModel(
    [["Required yes share (%)", 55, 95, 60, 5]],
    (a) => [
      ["Yes votes required", Math.ceil((a * 30) / 100)],
      ["Smallest blocking no vote", 31 - Math.ceil((a * 30) / 100)],
    ],
    0,
  ),
};
