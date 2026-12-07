"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/inheritance";
export default function InheritanceLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
