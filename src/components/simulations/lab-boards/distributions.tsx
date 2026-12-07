"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/distributions";
export default function DistributionsLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
