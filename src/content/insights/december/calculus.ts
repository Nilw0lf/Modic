import { releaseInsight } from "./release-insight";
import { labs, sources } from "@/content/effects/guides/labs/calculus";
export const insight = releaseInsight(labs, sources, {
  slug: "difference-quotient-riemann-sums-taylor-newton-euler",
  title: "Five Ways Calculus Approximates a Curve",
  topic: "Systems in practice",
  description:
    "Compare finite-difference slopes, rectangle areas, Taylor polynomials, Newton root updates and Euler time steps.",
  intro:
    "Calculus connects local change with accumulated quantities. Computation often takes one more step: replace a limiting expression with a finite operation you can evaluate. That creates a practical question about error. These examples show how to choose an approximation, diagnose its failure and compare it with a known reference.",
  takeaway:
    "Write down the exact quantity you want before choosing a step size, a rectangle partition or a polynomial order.",
  setup:
    "Compare two slopes for the square function at x=2. The tangent slope is known, so the example separates approximation error from error caused by uncertain measurements.",
  analysis: [
    {
      title: "The same finite step answers different questions",
      paragraphs: [
        "A secant uses two function readings. It estimates a slope, so the output has units of change in y per change in x. A rectangle uses one reading per interval but estimates area, with units of y times x. Reducing sampling width can improve both examples for reasons tied to the geometry.",
        "On a rising curve, left and right rectangles provide a useful bracket. A narrowing bracket is evidence about this particular integral, while sampling around an unobserved spike would require assumptions about what happens between points.",
      ],
    },
    {
      title: "Local information sets a useful range",
      paragraphs: [
        "The Taylor example asks how well derivatives at zero represent an exponential elsewhere. The expansion point matters because a quadratic can remove a leading near-zero error yet still depart visibly at a larger positive argument.",
        "One practical test is to set a tolerance before exploring inputs. Find the interval on which the approximation meets it, then try a different order while keeping the same tolerance. Report both the interval and order with the resulting estimate.",
      ],
    },
    {
      title: "Iterations can fail for a reason invisible at the final step",
      paragraphs: [
        "Newton’s method uses a tangent to update an unknown input. Its residual measures whether the proposed value nearly satisfies the equation. It should be compared with the change in the estimate, especially when a small derivative weakens the relationship between residual and input error.",
        "Euler integrates a changing state. A negative multiplier in a decay equation can make the approximate trajectory cross zero. Count those intermediate sign changes even if the endpoint happens to appear plausible.",
      ],
    },
  ],
  checks: [
    "State whether you are estimating a slope or an accumulation.",
    "Compare finite results with a known benchmark when possible.",
    "Inspect either side of the expansion point.",
    "Read intermediate states before trusting the final value.",
  ],
  deep: "Smaller steps cost more readings and can interact with finite precision. An exact toy function makes the truncation trend easy to see. With noisy observations, a finite difference divides measurement noise by the same step that shrinks the curvature error, so the useful step may be bounded away from zero.",
  reflection:
    "Which measured or computed output would give you the best early warning that an approximation failed?",
  tasks: [
    "Bring the two samples closer and check what remains.",
    "Increase resolution and compare both area estimates.",
    "Compare linear and quadratic errors away from zero.",
    "Compare two starts and inspect the first residual.",
    "Refine a time step and inspect both the multiplier and endpoint.",
  ],
});
