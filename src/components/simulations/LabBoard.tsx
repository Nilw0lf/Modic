"use client";
import AtlasLab from "./AtlasLab";
import type { LabModel } from "@/lib/simulations/atlas-labs";

export type LabBoardProps = Omit<
  React.ComponentProps<typeof AtlasLab>,
  "model"
> & { id: string };

export function LabBoard({
  models,
  id,
  ...props
}: LabBoardProps & { models: Record<string, LabModel> }) {
  return <AtlasLab key={id} model={models[id]} {...props} />;
}
