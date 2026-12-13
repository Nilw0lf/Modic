import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/macro2";
export const sources = [
  {
    title: "OpenStax Principles of Macroeconomics 3e",
    url: "https://openstax.org/details/books/principles-macroeconomics-3e",
  },
  {
    title: "OpenStax Principles of Microeconomics 3e",
    url: "https://openstax.org/details/books/principles-microeconomics-3e",
  },
];
export const context = {
  title: "Separate prices, output and financial flows",
  description:
    "Compare inflation, indexing, unemployment and money accounting.",
  category: "markets",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "consumer-price-index",
    "Consumer Price Index (Fixed Basket)",
    "A fixed-basket price index compares the cost of selected quantities at current prices against base-period cost.",
    "The initial basket assigns a chosen cost weight to one component. The other component rises 5%; the index combines both price relatives.",
    "Compute a group-level price index without claiming it matches every household’s spending.",
    "Two fixed base cost weights, unchanged qualities and one comparison period are assumed.",
    "The total inflation contribution depends on the spending share as well as the price change.",
    [
      "Assign more weight to a fast-rising component",
      "Begin with a 20% weight on the component rising by 20%.",
      60,
      "The overall price change increases from 8% to 14% because the more expensive category dominates the basket.",
    ],
    [
      "A 20% price increase on one item means overall inflation is 20%.",
      "Only its basket share contributes to the aggregate, together with changes in the remaining components.",
    ],
    [
      "When could a fixed basket cease to reflect household costs?",
      "Households may substitute, face regional prices or buy new products, altering how a basket represents spending.",
    ],
    "Which starting budget weight would you need for a fair comparison?",
    models["consumer-price-index"],
    sources[0],
  ),
  lesson(
    "gdp-deflator",
    "GDP Deflator",
    "The GDP deflator is the ratio of nominal to real gross domestic product expressed as an index.",
    "Here current output quantities are held fixed for the comparison, while current-price production value is compared with the base-price valuation.",
    "Separate changes in prices from changes in output in a synthetic economy.",
    "One teaching period and given price and quantity aggregates are used. No chain-linking or alternative indices.",
    "Under fixed current quantities, changing nominal value alone changes the implied price level.",
    [
      "Raise current-price value at fixed base-price output",
      "Begin at nominal value 120 billion and real value 100 billion.",
      140,
      "The price index rises to 140 without any change in stipulated real output.",
    ],
    [
      "The GDP deflator always gives the price change consumers experience.",
      "The GDP measure is tied to covered domestic production, while consumer baskets cover different items and weights.",
    ],
    [
      "How can nominal output rise while real output falls?",
      "Higher prices can increase nominal value enough to offset a decline in the underlying real quantities.",
    ],
    "Which base-price quantity valuation are you using?",
    models["gdp-deflator"],
    sources[0],
  ),
  lesson(
    "real-wage-index",
    "Real Wage Index",
    "A real wage index divides a nominal wage index by a price index to express purchasing power relative to a base.",
    "When both start at 100, the ratio of their growth factors gives the new quantity of the modeled basket affordable per wage.",
    "Compare whether a raise keeps pace with the prices facing a worker.",
    "One fixed reference basket and one nominal change are assumed. Taxes, work hours and household variation are omitted.",
    "A positive nominal raise leaves real wages lower whenever the price growth factor is larger.",
    [
      "Give a raise smaller than price growth",
      "Begin with a nominal increase of 8% and price increase of 5%.",
      2,
      "The sign of real wage change turns negative, despite a larger paycheck in nominal units.",
    ],
    [
      "Real growth always equals nominal growth minus inflation exactly.",
      "The subtraction is a small-change approximation. The exact percentage divides by the price growth factor.",
    ],
    [
      "When would the price index for one worker differ from a published one?",
      "Different spending shares, locations and housing costs can make the household’s basket change differently.",
    ],
    "Which price changes dominate your comparison’s basket?",
    models["real-wage-index"],
    sources[0],
  ),
  lesson(
    "unemployment-participation-rate",
    "Unemployment and Labor Force Participation",
    "The unemployment rate divides people without jobs who are in the labor force by that labor force, while participation divides the labor force by the population.",
    "Moving active job seekers out of the labor force lowers both numerator and denominator of unemployment without raising employment.",
    "Read three labor-market ratios when people stop actively searching for work.",
    "A hypothetical population of 1000 starts with employment 600 and unemployment 50. Only labor-force exit is varied.",
    "Compare unemployment with employment share. A falling rate can coexist with no additional jobs.",
    [
      "Let twenty unemployed people stop searching",
      "Begin with everyone in the original labor force counted.",
      20,
      "Unemployment falls from about 7.7% to about 4.8%, but the employment rate remains 60%.",
    ],
    [
      "A lower unemployment rate always means more people found jobs.",
      "Changes in labor-force participation can lower the measured rate while employment stays unchanged.",
    ],
    [
      "Does the model imply every nonparticipant is discouraged?",
      "No. Many reasons can lead to nonparticipation. The board isolates one stipulated change from unemployment.",
    ],
    "Which independent measure would help tell whether job-finding improved?",
    models["unemployment-participation-rate"],
    sources[0],
  ),
  lesson(
    "quantity-equation",
    "Quantity Equation of Money",
    "The quantity equation MV=PY is an accounting relation connecting money, velocity, price level and real output under consistent definitions.",
    "When nominal spending equals money times velocity, the implied price level divides it by real output.",
    "Distinguish an accounting identity from a causal claim about money and prices.",
    "Velocity and quantities are selected independently in a static teaching ledger. This is not a macroeconomic forecast.",
    "Changing money at fixed velocity and output mechanically changes price in the assumed scenario.",
    [
      "Increase money with velocity and output held fixed",
      "Begin with money 100, velocity two and real output 100.",
      150,
      "The implied price level rises from two to three under unchanged velocity and output.",
    ],
    [
      "The equation itself proves velocity and real output never respond to monetary changes.",
      "The identity can hold while its factors change together. A causal result requires behavioral assumptions.",
    ],
    [
      "What would offset a proportional nominal spending rise in the price level ratio?",
      "An equal proportional increase in real output leaves their ratio unchanged.",
    ],
    "Which assumption would you test before interpreting a real policy change?",
    models["quantity-equation"],
    sources[0],
  ),
];
