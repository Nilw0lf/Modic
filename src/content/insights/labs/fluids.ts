import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/fluids";

export const fluidsInsight = defineLabInsight(labs, sources, {
  slug: "pressure-flow-reynolds-number-pipe-models",
  title: "Pressure vs Flow in Pipes: Choose the Right Fluid Model",
  topic: "Systems in practice",
  description:
    "Compare hydrostatic pressure, Hagen–Poiseuille flow, Reynolds number, hydraulic pistons and porous flow, with a worked pressure example.",
  intro:
    "Two taps can have the same static pressure and produce different flow rates. A resting tank answers one question about depth, while a long narrow tube answers another about resistance and pressure drop. Five small fluid models help distinguish what you measure at one location from what moves through a system in a given time.",
  takeaway:
    "Start with the flow regime and the boundary conditions. A depth reading, a pressure difference, a throughput and a piston load have different physical meanings.",
  setup:
    "Imagine lowering a pressure probe into water in an open tank. Hold density constant and explicitly label gauge and absolute pressure. This separates the added contribution of the liquid from the atmospheric reference.",
  sections: [
    {
      title: "Pressure at rest and pressure drop through flow",
      paragraphs: [
        "In a resting liquid, deeper layers support the weight above them. An absolute reading at the surface includes air pressure, while a gauge reading that takes the surface as zero begins from zero. It is easy to mistake a higher absolute baseline for a larger pressure change.",
        "The tube model needs a pressure drop between two ends and a viscous constitutive relationship. If you double radius while the pressure drop stays fixed, the flow changes much more than the area alone does. If the pump instead enforces flow, the changed result appears in its pressure requirement.",
      ],
    },
    {
      title: "Check similarity before applying a scaling law",
      paragraphs: [
        "Reynolds number compares inertial and viscous influences at a defined length scale. Changing radius in a constant-pressure experiment also changes mean speed. In a wide enough range, the flow regime can change and the original tube formula no longer applies.",
        "Normalize comparisons with consistent definitions of diameter, viscosity and representative velocity. A borrowed transition number cannot answer every geometry. A rough pipe, a sharp inlet and a short tube can have different transition behavior even when nominal Reynolds numbers match.",
      ],
    },
    {
      title: "Separate force, travel and volume",
      paragraphs: [
        "A hydraulic piston converts pressure into force by multiplying area. If another piston moves a larger area through the same fluid volume, its distance must be shorter. A load estimate becomes more informative when you report that travel constraint in the same ledger.",
        "In a porous medium the bulk cross section includes both solid and water-filled space. The flow per bulk area can be useful for a water balance while still differing from an average speed inside conducting pores. Effective porosity and preferential flow matter when asking how long a dissolved tracer takes to arrive.",
      ],
    },
  ],
  deeper:
    "Every equation here describes a particular quantity under a stipulated experiment. For a real system, draw pressure reference points and boundaries before choosing a numerical rule. A changing downstream reference can affect the pressure drop without a visible change to the upstream gauge. Try comparing pressures along a vertical pipe with pumps turned off. At rest the pressure difference can reflect height alone. Turn on the pump and the observation combines elevation effects and dissipation from flow. That distinction is a good reason to take measurements at known elevations before interpreting a pressure drop.",
  reflection:
    "Which pair of pressure measurements would let you isolate the loss through a specific part of a system?",
  checks: [
    "State whether the fluid is resting, moving through a tube or crossing porous material.",
    "Separate gauge reference from the pressure difference driving a flow.",
    "Keep pressure, flow and force measurements in separate columns.",
    "Inspect whether the regime and geometry support the selected formula.",
  ],
  tasks: [
    "Compare the pressure readings in gauge and absolute units.",
    "Widen a tube and test the fourth-power scaling.",
    "Match a previous Reynolds number with different speed and diameter.",
    "Verify force times distance stays fixed as area changes.",
    "Explore flux while holding soil conductivity fixed.",
  ],
});
