"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/optics";
export default function OpticsLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
