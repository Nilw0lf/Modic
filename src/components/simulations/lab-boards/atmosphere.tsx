"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/atmosphere";
export default function AtmosphereLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
