import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/calculus";
export const sources = [
  {
    title: "OpenStax Calculus, Volume 1",
    url: "https://openstax.org/details/books/calculus-volume-1",
  },
  {
    title: "Driscoll and Braun, Fundamentals of Numerical Computation",
    url: "https://fncbook.com/",
  },
];
export const context = {
  title: "Approximate curves with calculus",
  description: "Build approximations and test how they fail.",
  category: "mathematics",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "difference-quotient",
    "Difference Quotient",
    "A difference quotient measures average change in a function per unit input change over a finite interval.",
    "For f(x)=x², the forward slope from x to x+h equals 2x+h. Shrinking h approaches the tangent slope 2x.",
    "Compare an estimate from two samples with the exact local slope.",
    "The function is known and smooth. Measurement noise and floating-point cancellation are omitted.",
    "Read the signed gap from the tangent as a finite-step error.",
    [
      "Bring two square-function samples together",
      "Start with x=2 and an interval of one.",
      0.1,
      "The estimated slope approaches four as the sampling interval shrinks.",
    ],
    [
      "A finite secant gives the exact derivative of every smooth function.",
      "A derivative is the limit of difference quotients, and curved functions can have nonzero finite-step error.",
    ],
    [
      "Can using a smaller step make real numerical estimates worse?",
      "Yes. Subtracting nearly equal noisy or rounded readings can amplify measurement or rounding error.",
    ],
    "Which error would dominate if your readings had only one decimal place?",
    models["difference-quotient"],
    sources[0],
  ),
  lesson(
    "riemann-sums",
    "Left and Right Riemann Sums",
    "A Riemann sum estimates accumulated area by adding rectangle heights times their widths.",
    "On [0,1] for x², the left rule uses each interval’s lower endpoint and the right rule its upper endpoint, so they bracket a rising curve.",
    "Bracket a total when only regularly spaced samples are available.",
    "Equal widths and a smooth monotone toy curve are used.",
    "Convergence appears as the left and right totals close in on one third.",
    [
      "Refine an area bracket",
      "Start by dividing the unit interval into four pieces.",
      16,
      "Narrower rectangles reduce the difference between the two estimates.",
    ],
    [
      "Right rectangles always overestimate any integral.",
      "That direction relies on a rising function. A falling curve reverses it, and a mixed curve can complicate it.",
    ],
    [
      "Why do the two sums differ by exactly 1/n here?",
      "Interior samples cancel in the difference. Only the two endpoint values times the width remain.",
    ],
    "When could a narrow spike escape both endpoint samples?",
    models["riemann-sums"],
    sources[0],
  ),
  lesson(
    "taylor-approximation-error",
    "Taylor Approximation Error",
    "A Taylor polynomial uses local derivative information to approximate a function near an expansion point.",
    "For eˣ at zero, the first-order polynomial is 1+x and the second adds x²/2. Their errors grow away from zero.",
    "Decide whether a quick local approximation is adequate over a specific interval.",
    "Only two fixed polynomial orders for eˣ around zero are compared.",
    "Compare each estimate to the exact value, including the sign of its error.",
    [
      "Move away from the expansion point",
      "Start at x=0.5 with both local approximations.",
      2,
      "The quadratic helps on the positive side but still misses much of the exponential rise far from zero.",
    ],
    [
      "A Taylor polynomial approximates a function equally well everywhere.",
      "Its error depends on the interval, derivatives and truncation order. Local information is strongest near the expansion point.",
    ],
    [
      "Does order two always guarantee a good estimate?",
      "No. The omitted terms can be large at the chosen input even if an additional term improves the comparison.",
    ],
    "How close to the expansion point would you stay for one-percent accuracy?",
    models["taylor-approximation-error"],
    sources[0],
  ),
  lesson(
    "newtons-method",
    "Newton’s Method",
    "Newton’s method updates a root estimate by finding where the current tangent crosses zero.",
    "For x²−9, one update from positive x gives (x+9/x)/2. The board computes two updates and their residuals.",
    "Check how a poor starting point affects a root-finding iteration.",
    "Positive starts avoid a zero derivative. Convergence for other functions is outside this example.",
    "Read residual separately from distance to the known root three.",
    [
      "Run two tangent updates",
      "Start the method at x=9.",
      1,
      "A start below the root can overshoot, yet the next step reduces the estimate again in this example.",
    ],
    [
      "Newton’s method always moves directly toward the nearest root.",
      "The tangent step uses local slope, so a poor start can overshoot, leave the domain or lead to a different root.",
    ],
    [
      "Why is starting at zero excluded?",
      "The derivative of x²−9 is zero there, so the Newton update would divide by zero.",
    ],
    "What would you do if successive residuals increased?",
    models["newtons-method"],
    sources[0],
  ),
  lesson(
    "euler-method-error",
    "Euler Method Error",
    "Forward Euler advances an ordinary differential equation by using the slope at the start of each step.",
    "For y′=−ky with y(0)=1, n equal steps to time one yield (1−k/n)ⁿ instead of e⁻ᵏ.",
    "Compare discretization and stability in an exponential decay model.",
    "Only a scalar linear equation is used, with fixed total time and no input noise.",
    "A coarse step can generate negative values even though exact decay stays positive.",
    [
      "Reduce the size of a decay step",
      "Start with two steps and k=3.",
      20,
      "A finer partition removes the coarse sign oscillation and gets closer to the true terminal value.",
    ],
    [
      "A numerical approximation always respects positivity automatically.",
      "Explicit Euler can multiply by a negative factor when the time step times k exceeds one.",
    ],
    [
      "Why can an apparently positive endpoint still mislead?",
      "An even number of sign reversals can end positive although intermediate states went negative.",
    ],
    "Which intermediate values would you check before trusting an endpoint?",
    models["euler-method-error"],
    sources[0],
  ),
];
