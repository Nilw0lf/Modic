import { defineLabInsight } from "./define-lab-insight";
import { labs, sources } from "@/content/effects/guides/labs/optics";

export const opticsInsight = defineLabInsight(labs, sources, {
  slug: "lens-equation-diffraction-polarization-resolution",
  title: "Thin Lenses, Diffraction and Polarization: Which Rule Fits?",
  topic: "Systems in practice",
  description:
    "Predict image position, aperture blur and polarized transmission, then compare angular resolution and thermal spectral peaks.",
  intro:
    "A sharp projected image, a broad diffraction stripe and dimming through sunglasses describe different changes in light. A lens can form an image even while an aperture limits the detail that reaches a sensor. Polarization and spectral shape add two more independent questions. The goal of this tour is to identify which measurement each equation answers before using it.",
  takeaway:
    "Separate image geometry, diffraction angle, transmitted intensity and spectral peak. Each model represents a different observable you can measure.",
  setup:
    "Think of a screen that you can slide behind a thin converging lens. Use a hypothetical object distance beyond focus and the same ten-centimetre focal length for each measurement. Keep the position and size of the image in different columns.",
  sections: [
    {
      title: "Image position comes from ray geometry",
      paragraphs: [
        "A converging lens moves the image plane when object distance changes. Near the focal distance, a small object displacement can make the image distance change rapidly. If the screen is fixed, the clearest position can leave the screen even though the lens itself has not changed.",
        "Diffraction starts with wave interference across a bounded opening. The central bright region of a narrow slit broadens as the aperture shrinks. That relationship can feel surprising when a ray sketch suggests a narrow beam. The ray picture and the diffraction model answer complementary questions.",
      ],
    },
    {
      title: "What an angle means depends on the board",
      paragraphs: [
        "In the polarizer model the angle compares transmission axes and controls a field projection. In the slit model the angle runs from the central direction to an intensity minimum. In the telescope example it measures separation between two point sources. A number in degrees is incomplete without a reference direction.",
        "Transmission is also distinct from amplitude. Rotating from zero to forty-five degrees leaves a field component of about 0.707 of the original, while intensity falls to one half. That difference arises because the measured energy rate is proportional to squared field amplitude.",
      ],
    },
    {
      title: "Read angular details before converting to a screen size",
      paragraphs: [
        "The same angular separation projects to a larger physical distance farther from a slit. Translate only after you have established the screen distance and whether you need one-sided separation or a full width across the center.",
        "For a telescope there are additional limits. A smaller ideal diffraction threshold can leave actual detail unchanged if atmosphere or sensor noise is the primary constraint. The appropriate model result can still be useful as a reference for locating the real bottleneck.",
      ],
    },
  ],
  deeper:
    "A spectrum peak is located by inspecting a convention for spectral density. A wavelength peak can shift as temperature changes without a corresponding statement about how much light fits inside a specific detector band. Explain its effect together with the bandwidth and sensitivity of the instrument. A useful bench comparison keeps wavelength fixed and changes only aperture width. Mark both dark minima, then halve the distance between the marks to estimate the one-sided offset. Repeat with a different screen distance. If the angular estimates disagree systematically, check alignment and whether your setup reaches the far-field regime assumed by the board.",
  reflection:
    "If two images look equally blurry, what observations could separate poor focus from diffraction?",
  checks: [
    "Label the axis or reference direction for every angle.",
    "Distinguish a one-sided minimum from the full bright-region width.",
    "Keep the optical wavelength and aperture width in comparable units.",
    "Check which assumptions describe the instrument you actually have.",
  ],
  tasks: [
    "Move the object to twice focal length and check its image size.",
    "Record how aperture size changes the central bright width.",
    "Rotate from aligned to diagonal and inspect transmission.",
    "Compare the diffraction limit at two apertures.",
    "Compare the peak shift with the change in total radiation.",
  ],
});
