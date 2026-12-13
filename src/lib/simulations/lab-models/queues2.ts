import { labModel } from "../atlas-labs";

function blockingProbability(channels: number, traffic: number) {
  let blocked = 1;
  for (let channel = 1; channel <= channels; channel++) {
    blocked = (traffic * blocked) / (channel + traffic * blocked);
  }
  return blocked;
}

export const models = {
  "mm1-queue": labModel(
    [["Hourly arrival rate", 1, 9.5, 5, 0.5]],
    (a) => [
      ["Mean time in system", 60 / (10 - a), "min"],
      ["Mean wait before service", 60 / (10 - a) - 6, "min"],
      ["Utilization", 10 * a, "%"],
    ],
    0,
  ),
  "erlang-b-blocking": labModel(
    [
      ["Channels", 1, 14, 4],
      ["Offered traffic (erlangs)", 1, 12, 4],
    ],
    (channels, traffic) => [
      [
        "Blocking probability",
        100 * blockingProbability(channels, traffic),
        "%",
      ],
    ],
    0,
  ),
  "erlang-c-delay": labModel(
    [
      ["Servers", 3, 9, 3],
      ["Arrivals per hour", 3, 15, 12],
    ],
    (servers, arrivals) => {
      const servicePerServer = 6;
      const traffic = arrivals / servicePerServer;
      const utilization = traffic / servers;
      const blocked = blockingProbability(servers, traffic);
      const delayed = blocked / (1 - utilization + utilization * blocked);
      const spareRate = servers * servicePerServer - arrivals;
      return [
        ["Chance an arrival waits", 100 * delayed, "%"],
        ["Mean wait across all arrivals", (60 * delayed) / spareRate, "min"],
      ];
    },
    0,
  ),
  "waiting-time-utilization-deterministic": labModel(
    [["Arrivals per hour", 1, 9.5, 5, 0.5]],
    (a) => [
      ["Fixed-service queue wait", (30 * a) / (10 * (10 - a)), "min"],
      ["Exponential-service queue wait", (60 * a) / (10 * (10 - a)), "min"],
    ],
    0,
  ),
  "takt-time": labModel(
    [
      ["Demand per shift", 20, 100, 50, 5],
      ["Net available minutes", 240, 480, 360, 30],
    ],
    (a, b) => [
      ["Required takt", b / a, "min/unit"],
      ["Fixed cycle time", 6, "min/unit"],
      [
        "Daily demand beyond capacity",
        Math.max(0, a - Math.floor(b / 6)),
        "units",
      ],
    ],
    0,
  ),
};
