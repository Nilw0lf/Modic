import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/queues2";
export const sources = [
  {
    title: "MIT OpenCourseWare, Discrete Stochastic Processes",
    url: "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/",
  },
  {
    title: "Lean Enterprise Institute, Takt Time",
    url: "https://www.lean.org/lexicon-terms/takt-time/",
  },
];
export const context = {
  title: "Compare waiting systems",
  description: "Test utilization, pooled servers and constrained flow.",
  category: "operations",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "mm1-queue",
    "M/M/1 Queue Waiting Time",
    "An M/M/1 queue has Poisson arrivals, independent exponential service and one server.",
    "At arrival rate λ below service rate μ, average time in system is 1/(μ−λ) under the stationary model.",
    "See how spare capacity governs waiting even with a fixed average service time.",
    "Service rate is 10 jobs per hour. There is no queue limit, abandonment or scheduled staffing.",
    "The curve rises sharply near capacity. Subtract service time to obtain pure queue wait.",
    [
      "Raise load near one server’s capacity",
      "Begin at five arrivals per hour.",
      9,
      "Average time in system rises from 12 to 60 minutes while service still takes six minutes on average.",
    ],
    [
      "Ten jobs per hour of service means ten arrivals per hour is a stable workload.",
      "A stationary M/M/1 requires strict slack. At equality there is no finite stationary mean delay.",
    ],
    [
      "How does this differ from a deterministic appointment schedule?",
      "Random arrival and service times produce variability absent from a precisely spaced and timed schedule.",
    ],
    "Which workload statistics would justify an exponential assumption?",
    models["mm1-queue"],
    sources[0],
  ),
  lesson(
    "erlang-b-blocking",
    "Erlang B Blocking",
    "Erlang B gives the blocking probability in a loss system with a fixed number of servers and no waiting room.",
    "With offered traffic A, recursion starts at B₀=1 and updates Bₙ=A Bₙ₋₁/(n+A Bₙ₋₁).",
    "Compare the chance a fictional switchboard rejects a request when every channel is busy.",
    "Poisson offered requests, identical channels, and no retrials or waiting are assumed for the example.",
    "Blocking reflects what happens at arrival. The carried load discounts offered traffic by the blocking share.",
    [
      "Add channels to a four-erlang system",
      "Start with four channels at offered traffic four.",
      8,
      "Extra channels greatly reduce rejection while the offered traffic stays fixed.",
    ],
    [
      "A blocked call joins a queue in Erlang B.",
      "A call that finds every server occupied is lost immediately in this model.",
    ],
    [
      "Which companion model lets arrivals wait?",
      "Erlang C describes a particular multi-server waiting system with its own assumptions and stable workload.",
    ],
    "Would people retrying after a block violate your arrival assumption?",
    models["erlang-b-blocking"],
    sources[0],
  ),
  lesson(
    "erlang-c-delay",
    "Erlang C Probability of Waiting",
    "Erlang C computes the chance an arrival must wait in the stationary M/M/c queue.",
    "It adjusts the Erlang B recurrence for a system that retains arrivals, allowing congestion to persist until a server opens.",
    "Compare the chance and duration of delay with different staffing levels.",
    "Each server handles six jobs per hour on average, with fixed exponential service and Poisson arrivals. Inputs stay stable.",
    "A waiting probability answers a different question from unconditional mean wait. At a shared load, adding servers changes both.",
    [
      "Staff a pooled queue under steady demand",
      "Start with three servers and 12 arrivals per hour.",
      6,
      "Adding three servers reduces both waiting frequency and the typical workload left in front of arriving jobs.",
    ],
    [
      "Erlang C and Erlang B give the same probability if utilization matches.",
      "One permits an accumulating queue and the other discards arrivals, changing the state seen by future arrivals.",
    ],
    [
      "Why is the offered load below the number of servers here?",
      "Average workload must leave slack for the stationary waiting formula to apply.",
    ],
    "Which real behavior, such as abandonment, would change the waiting model?",
    models["erlang-c-delay"],
    sources[0],
  ),
  lesson(
    "waiting-time-utilization-deterministic",
    "M/D/1 Queue Waiting Time",
    "An M/D/1 queue combines random Poisson arrivals with a fixed service time at one server.",
    "At matched rates the Pollaczek–Khinchine mean queue wait is half the M/M/1 value because the second service moment is smaller.",
    "Distinguish variation in service from variation in arrival timing when evaluating congestion.",
    "Service rate is ten per hour and arrivals stay below capacity. Displayed means are stationary.",
    "Removing service variation lowers but does not eliminate waiting because arrivals are still random.",
    [
      "Compare deterministic and variable service near capacity",
      "Start at five arrivals per hour.",
      9,
      "Both waiting times grow while fixed service maintains half the exponential-service mean queue delay.",
    ],
    [
      "Constant service eliminates waiting.",
      "Several Poisson arrivals can cluster before a service completes even when every job takes the same time.",
    ],
    [
      "When might fixed service and fixed arrival gaps eliminate a queue?",
      "A deterministic no-overlap schedule with spacing at least the service time can avoid waiting under suitable initial conditions.",
    ],
    "Which source of variability could you reliably reduce in your process?",
    models["waiting-time-utilization-deterministic"],
    sources[0],
  ),
  lesson(
    "takt-time",
    "Takt Time and Demand Pace",
    "Takt time is planned available production time divided by customer demand in the same period.",
    "It sets the output pace required to meet demand. Compare actual cycle time with that pace to identify an ideal capacity gap.",
    "Translate a daily target into a per-unit cadence without confusing demand and capacity.",
    "A fixed net amount of time is available. Cycle time is constant at six minutes and no variability or rework is represented.",
    "Takt changes when demand changes even though the process cycle remains six minutes.",
    [
      "Raise daily order volume",
      "Begin with 50 units and 360 available minutes.",
      75,
      "The desired pace tightens below six minutes while the modeled process remains capable of only sixty units.",
    ],
    [
      "Takt time measures the time a worker actually needs.",
      "It expresses externally required cadence. Actual processing time must be measured separately.",
    ],
    [
      "What if demand changes from day to day?",
      "Choose a planning interval and examine whether inventory or staffing can absorb variation around the selected cadence.",
    ],
    "What downtime should count when deciding net available minutes?",
    models["takt-time"],
    sources[1],
  ),
];
