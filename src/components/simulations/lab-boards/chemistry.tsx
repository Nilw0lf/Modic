"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/chemistry";
export default function ChemistryLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
