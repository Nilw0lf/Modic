"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/astronomy";
export default function AstronomyLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
