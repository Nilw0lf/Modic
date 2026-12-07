"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/microeconomics";
export default function MicroeconomicsLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
