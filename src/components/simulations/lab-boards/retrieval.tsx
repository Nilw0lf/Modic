"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/retrieval";
export default function RetrievalLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
