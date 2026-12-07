"use client";
import { LabBoard, type LabBoardProps } from "../LabBoard";
import { models } from "@/lib/simulations/lab-models/voting";
export default function VotingLab(props: LabBoardProps) {
  return <LabBoard models={models} {...props} />;
}
