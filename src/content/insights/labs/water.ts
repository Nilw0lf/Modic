import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/water";

export const waterInsight = defineLabInsight(labs, sources, {
  slug: "runoff-volume-peak-discharge-residence-time",
  title: "Runoff Volume vs Peak Discharge: Five Watershed Calculations",
  topic: "Systems & climate",
  description:
    "Compare rainfall volume, peak runoff, tributary mixing, discharge and residence time with worked units and clear catchment assumptions.",
  intro:
    "A watershed can produce the same runoff volume in two storms yet send very different peak flows downstream. A concentration sample can drop while more solute is carried away per second. Both puzzles become clearer once inventories, rates and ratios occupy separate lines in the calculation. These activities start with explicitly fictional inputs and show how to compare the resulting units.",
  takeaway:
    "Use event totals to discuss accumulated water, discharge to discuss rates, and concentration together with discharge to discuss transported mass.",
  setup:
    "Consider rainfall over one hectare and choose a fraction assigned to direct runoff. Calculate the total first and then decide what extra information a peak-rate calculation would require. The chosen fractions describe scenarios rather than measured land-cover coefficients.",
  sections: [
    {
      title: "A storm total and a peak rate describe different time features",
      paragraphs: [
        "Rain in millimetres is a depth averaged over an area. Multiplying by area gives the water volume arriving as rain. The runoff coefficient assigns part of that total to runoff in an event-scale abstraction.",
        "Peak rates depend on when water arrives and leaves. The rational method uses a rain intensity relevant to the whole catchment’s response time. Combining a short intense burst with an unjustified assumption that every location contributes simultaneously can overstate what that model supports.",
      ],
    },
    {
      title: "Mixing requires a flow-weighted ledger",
      paragraphs: [
        "At a confluence, write the mass contribution of each stream as its flow times its concentration. A small concentrated tributary can add a noticeable load yet have a modest effect on downstream concentration if the receiving flow is much larger.",
        "The downstream ratio treats the mixture as completely blended. A probe near one bank shortly after confluence may read closer to one input than to the model average. The sampling location matters as much as the arithmetic when checking an observed discrepancy.",
      ],
    },
    {
      title: "Snapshot and turnover require different measurements",
      paragraphs: [
        "To measure discharge at a cross-section, estimate submerged area and representative perpendicular average velocity. A surface observation can help but needs a calibrated relation to the average. In an irregular flow different subareas require separate measurements.",
        "Dividing reservoir volume by steady outflow gives a nominal turnover time. Comparing that ratio across two sites can be useful even when residence ages vary, but it cannot tell whether a parcel near an outlet spent the nominal time crossing the reservoir.",
      ],
    },
  ],
  deeper:
    "Concentration is mass per volume, so the natural companion is mass flow rather than just a reading in milligrams per litre. When a choice of intervention reduces concentration by dilution, check whether the actual quantity exported changes too. Start each comparison with a ledger at the same boundary. A rain gauge measures input over a sampling location, while runoff and concentration instruments measure outputs at a control section. If an event is still moving through storage, close the event window only after accounting for water that remains upstream or will leave later.",
  reflection:
    "Would your watershed decision change more with the timing of the peak or with the total volume delivered?",
  checks: [
    "Write every intermediate unit before multiplying flow and concentration.",
    "Separate the area receiving rain from the section where flow is measured.",
    "Check whether mixing and flow conditions are steady enough for the stated ratio.",
    "Describe the rain timing needed for the whole catchment to contribute.",
  ],
  tasks: [
    "Change runoff fraction while holding the storm fixed.",
    "Compare peak flow estimates at two storm intensities.",
    "Compare mixed concentration and total transported mass.",
    "Match one discharge with two different area–speed combinations.",
    "Compare turnover time and daily exchange fraction.",
  ],
});
