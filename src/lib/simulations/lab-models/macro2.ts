import { labModel } from "../atlas-labs";
export const models = {
  "consumer-price-index": labModel(
    [
      ["Weight of selected component (%)", 0, 100, 20, 5],
      ["Selected component price rise (%)", 0, 40, 20, 1],
    ],
    (a, b) => [
      ["Basket inflation", (a * b) / 100 + (1 - a / 100) * 5, "%"],
      ["Price index with base 100", 100 + (a * b) / 100 + (1 - a / 100) * 5],
    ],
    0,
  ),
  "gdp-deflator": labModel(
    [
      ["Nominal GDP (billions)", 50, 200, 120, 5],
      ["Real GDP (billions)", 50, 200, 100, 5],
    ],
    (a, b) => [
      ["Implied GDP deflator", (100 * a) / b],
      ["Nominal value above real", a - b, "billions"],
    ],
    0,
  ),
  "real-wage-index": labModel(
    [
      ["Nominal wage change (%)", -5, 20, 8],
      ["Basket price change (%)", 0, 20, 5],
    ],
    (a, b) => [
      ["Real wage change", 100 * ((100 + a) / (100 + b) - 1), "%"],
      ["Simple subtraction approximation", a - b, "percentage points"],
    ],
    0,
  ),
  "unemployment-participation-rate": labModel(
    [["Unemployed people leaving the labor force", 0, 50, 0, 5]],
    (a) => [
      ["Unemployment rate", (100 * (50 - a)) / (650 - a), "%"],
      ["Participation rate", (650 - a) / 10, "%"],
      ["Employment-to-population rate", 60, "%"],
    ],
    0,
  ),
  "quantity-equation": labModel(
    [
      ["Money stock", 40, 180, 100, 10],
      ["Velocity", 0.5, 4, 2, 0.5],
    ],
    (a, b) => [
      ["Implied price given output 100", (a * b) / 100],
      ["Nominal expenditure", a * b, "units"],
    ],
    0,
  ),
};
