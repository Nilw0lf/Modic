"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/measurement";
export default function MeasurementLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
