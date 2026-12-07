"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/fluids";
export default function FluidsLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
