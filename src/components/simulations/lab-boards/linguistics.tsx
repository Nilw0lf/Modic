"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/linguistics";
export default function LinguisticsLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
