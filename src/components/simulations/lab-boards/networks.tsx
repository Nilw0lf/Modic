"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/networks";
export default function NetworksLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
