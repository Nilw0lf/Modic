import { playbookGuides } from "@/content/effects/guides/playbooks";
import { challengeGuides } from "@/content/effects/guides/challenges";
import { everydayGuides } from "@/content/effects/guides/everyday";
import { coreGuides } from "./core";
import { foundationGuides } from "./foundations";
import { strategyGuides } from "./strategy";
import { playGuides } from "./play";
import { atlasGuides } from "./atlas";
import { simpleGuides } from "./simple";
import { discoveryGuides } from "./discovery";
import { frontierGuides } from "./frontier";
import { financeGuides } from "./finance";
import { philosophyGuides } from "./philosophy";
import type { ReaderGuide } from "./types";
import { depthGuides } from "./depth";
import { horizonGuides } from "./horizons";
import { mosaicGuides } from "./mosaic";
import { prismGuides } from "./prism";
import { labGuides } from "@/data/atlas-labs";
import { wattsGuides } from "./watts";

export const readerGuides: Record<string, ReaderGuide> = {
  ...playbookGuides,
  ...challengeGuides,
  ...everydayGuides,
  ...labGuides,
  ...wattsGuides,
  ...prismGuides,
  ...mosaicGuides,
  ...horizonGuides,
  ...depthGuides,
  ...coreGuides,
  ...foundationGuides,
  ...strategyGuides,
  ...playGuides,
  ...atlasGuides,
  ...simpleGuides,
  ...discoveryGuides,
  ...frontierGuides,
  ...financeGuides,
  ...philosophyGuides,
};
