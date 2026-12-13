import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { labEntries, labRoutes } from "@/data/atlas-labs";
const boards = {
  calculus: dynamic(() => import("./lab-boards/calculus")),
  signals: dynamic(() => import("./lab-boards/signals")),
  structures: dynamic(() => import("./lab-boards/structures")),
  thermal: dynamic(() => import("./lab-boards/thermal")),
  geology: dynamic(() => import("./lab-boards/geology")),
  oceans: dynamic(() => import("./lab-boards/oceans")),
  orbital: dynamic(() => import("./lab-boards/orbital")),
  chemstates: dynamic(() => import("./lab-boards/chemstates")),
  statistics: dynamic(() => import("./lab-boards/statistics")),
  "model-evaluation": dynamic(() => import("./lab-boards/model-evaluation")),
  algorithms2: dynamic(() => import("./lab-boards/algorithms2")),
  macro2: dynamic(() => import("./lab-boards/macro2")),
  bonds2: dynamic(() => import("./lab-boards/bonds2")),
  grid: dynamic(() => import("./lab-boards/grid")),
  demography: dynamic(() => import("./lab-boards/demography")),
  music: dynamic(() => import("./lab-boards/music")),
  geometry: dynamic(() => import("./lab-boards/geometry")),
  queues2: dynamic(() => import("./lab-boards/queues2")),
  trade2: dynamic(() => import("./lab-boards/trade2")),
  storage: dynamic(() => import("./lab-boards/storage")),
  motion: dynamic(() => import("./lab-boards/motion")),
  electricity: dynamic(() => import("./lab-boards/electricity")),
  fluids: dynamic(() => import("./lab-boards/fluids")),
  optics: dynamic(() => import("./lab-boards/optics")),
  chemistry: dynamic(() => import("./lab-boards/chemistry")),
  astronomy: dynamic(() => import("./lab-boards/astronomy")),
  water: dynamic(() => import("./lab-boards/water")),
  atmosphere: dynamic(() => import("./lab-boards/atmosphere")),
  inheritance: dynamic(() => import("./lab-boards/inheritance")),
  ecosystems: dynamic(() => import("./lab-boards/ecosystems")),
  distributions: dynamic(() => import("./lab-boards/distributions")),
  measurement: dynamic(() => import("./lab-boards/measurement")),
  computing: dynamic(() => import("./lab-boards/computing")),
  retrieval: dynamic(() => import("./lab-boards/retrieval")),
  networks: dynamic(() => import("./lab-boards/networks")),
  linguistics: dynamic(() => import("./lab-boards/linguistics")),
  microeconomics: dynamic(() => import("./lab-boards/microeconomics")),
  finance: dynamic(() => import("./lab-boards/finance")),
  operations: dynamic(() => import("./lab-boards/operations")),
  voting: dynamic(() => import("./lab-boards/voting")),
};
export const atlasLabSimulations: Record<string, ComponentType> =
  Object.fromEntries(
    labRoutes.map(({ id, key, interpretation }, i) => {
      const Board = boards[key as keyof typeof boards];
      const { name, question, limitation } = labEntries[i];
      return [
        id,
        function LabExperiment() {
          return (
            <Board
              id={id}
              name={name}
              question={question}
              interpretation={interpretation}
              limitation={limitation}
            />
          );
        },
      ];
    }),
  );
