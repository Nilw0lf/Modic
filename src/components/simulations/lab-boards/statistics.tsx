"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/statistics";
export default function SubjectLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
