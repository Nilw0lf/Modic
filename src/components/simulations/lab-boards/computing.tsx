"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/computing";
export default function ComputingLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
