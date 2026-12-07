"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/water";
export default function WaterLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
