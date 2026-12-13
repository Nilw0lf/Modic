import { labModel } from "../atlas-labs";
export const models = {
  "demographic-balancing-equation": labModel(
    [["Net migration", -40, 40, 0, 5]],
    (a) => [
      ["End population", 1015 + a, "people"],
      ["Natural increase", 15, "people"],
      ["Total population change", 15 + a, "people"],
    ],
    0,
  ),
  "age-dependency-ratio": labModel(
    [["Older age group (%)", 5, 45, 15, 5]],
    (a) => [
      ["Total per 100 working-age people", (100 * (20 + a)) / (80 - a)],
      ["Older per 100 working-age people", (100 * a) / (80 - a)],
    ],
    0,
  ),
  "direct-age-standardization": labModel(
    [["Observed older share (%)", 0, 70, 25, 5]],
    (a) => [
      ["Crude rate", 2 + 0.08 * a, "per 1,000"],
      ["Age-standardized rate", 4, "per 1,000"],
    ],
    0,
  ),
  "cohort-projection": labModel(
    [
      ["Initial cohort size", 50, 600, 200, 50],
      ["Survival over interval (%)", 60, 100, 90, 5],
    ],
    (a, b) => [
      ["Expected survivors", (a * b) / 100, "people"],
      ["Expected losses", a * (1 - b / 100), "people"],
    ],
    0,
  ),
  "cohort-size-echo": labModel(
    [["Opening young share (%)", 20, 80, 25, 5]],
    (a) => [
      ["Next-period births", 1000 - 10 * a, "people"],
      ["Next-period older stage", 10 * a, "people"],
      ["Next-period total", 1000, "people"],
    ],
    0,
  ),
};
