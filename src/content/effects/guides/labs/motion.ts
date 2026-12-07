import { field } from "../lab-definition";
import { models } from "@/lib/simulations/lab-models/motion";
export const sources = [
  {
    title: "OpenStax University Physics, Volume 1",
    url: "https://openstax.org/details/books/university-physics-volume-1",
  },
  {
    title: "OpenStax College Physics 2e",
    url: "https://openstax.org/details/books/college-physics-2e",
  },
];
export const context = {
  category: "physics",
  title: "Measure motion and stability",
  description:
    "Compare motion, elastic loads and rotating systems with explicit units.",
};
const lesson = field({ ...context, source: sources[0] });
export const labs = [
  lesson(
    "hookes-law",
    "Hooke’s Law",
    "Hooke’s law describes a linear restoring force proportional to displacement from equilibrium within an elastic regime.",
    "For a spring of stiffness k extended by x, external holding force has magnitude kx and stored energy is kx²/2. Energy accumulates as the spring gets harder to extend.",
    "Check how a spring scale converts displacement to a load and why its calibration has a valid range.",
    "An ideal, linear, massless spring is used. Yield, preload, hysteresis and damping are omitted.",
    "Follow the holding-force slope. Compare it with how much faster the energy output grows as extension increases.",
    [
      "Double a spring’s extension",
      "Start with the default 100 N/m spring extended by 0.1 m.",
      0.2,
      "The force doubles to 20 N while stored energy increases from 0.5 to 2 J.",
    ],
    [
      "Twice the extension means twice the stored energy.",
      "The force rises during stretching, so the work is the area of a triangle whose height and width both double.",
    ],
    [
      "How can I estimate spring stiffness from this chart?",
      "Divide a change in holding force by the corresponding extension change while the curve stays linear.",
    ],
    "Where would you stop using a linear calibration on a real spring?",
    models["hookes-law"],
    sources[0],
  ),
  lesson(
    "simple-pendulum",
    "Simple Pendulum Period",
    "The small-angle simple pendulum period is the time for a complete oscillation of a point mass on a light, rigid support.",
    "Gravity supplies the restoring torque. Linearising the sine of a small angle yields period 2π√(L/g), so changing length has a square-root effect.",
    "Choose an approximate pendulum length for a timing demonstration and test its sensitivity to gravity.",
    "The model uses small swings, a point mass, negligible pivot friction and constant gravitational acceleration.",
    "Read the period as a full back-and-forth cycle. Frequency is its reciprocal, so its percentage change runs in the opposite direction.",
    [
      "Make a pendulum tick at twice the period",
      "Start at one metre and Earth-like gravity of 9.8 m/s².",
      4,
      "Four times the length gives twice the period in the small-angle approximation.",
    ],
    [
      "A heavier bob always swings faster.",
      "In the model, mass multiplies both restoring torque and inertia and cancels from the period equation.",
    ],
    [
      "Will raising a pendulum’s release angle change its real period?",
      "Outside the small-angle regime the linear approximation fails and finite amplitude increases the period.",
    ],
    "Would you calibrate a clock by timing one swing or many cycles?",
    models["simple-pendulum"],
    sources[1],
  ),
  lesson(
    "centripetal-acceleration",
    "Centripetal Acceleration",
    "Centripetal acceleration is the inward acceleration that continuously changes the direction of motion along a circular path.",
    "At constant speed v and radius r, direction changes fast enough to give inward acceleration v²/r, even while the magnitude of velocity stays constant.",
    "Compare how cornering speed and turn radius affect the required inward acceleration.",
    "This is uniform circular motion at fixed radius. Grip, banking, aerodynamic effects and driver actions are omitted.",
    "At fixed radius, the curve steepens with speed. The acceleration is a requirement for following the selected path.",
    [
      "Compare two cornering speeds",
      "Start with a 20 m radius and speed of 10 m/s.",
      20,
      "The required acceleration rises from 5 to 20 m/s² because speed enters squared.",
    ],
    [
      "Constant speed means zero acceleration.",
      "Velocity includes direction. The direction changes continuously even though speed stays constant.",
    ],
    [
      "Does the curve give the maximum safe speed for a turn?",
      "A safety limit would also require available grip, banking and conditions. This board only calculates the acceleration demanded by the path.",
    ],
    "When could choosing a wider path lower the same required acceleration?",
    models["centripetal-acceleration"],
    sources[0],
  ),
  lesson(
    "angular-momentum-conservation",
    "Conservation of Angular Momentum",
    "Angular momentum stays constant for a system when its net external torque is zero.",
    "For a rotating body with angular momentum J and moment of inertia I, angular speed is J/I. Changing I can change kinetic energy through internal work.",
    "Explain why a skater turns faster when drawing their arms inward.",
    "The model treats rotation around one fixed axis and assumes zero external torque. Internal work is not separately modelled.",
    "Pin the wider posture and compare speed and rotational energy after reducing inertia. The specified angular momentum remains fixed.",
    [
      "Bring mass toward a rotating axis",
      "Start with moment of inertia 4 kg·m² and angular momentum 12 kg·m²/s.",
      2,
      "The angular speed doubles from 3 to 6 rad/s, while the body’s rotational kinetic energy also doubles.",
    ],
    [
      "Angular-momentum conservation implies rotational-energy conservation.",
      "Internal work can change rotational energy while total angular momentum stays fixed in the absence of external torque.",
    ],
    [
      "What changes the conserved quantity in a real experiment?",
      "A net external torque acting over time changes angular momentum, for instance friction at a bearing.",
    ],
    "Where might the extra rotational energy come from in a skating demonstration?",
    models["angular-momentum-conservation"],
    sources[0],
  ),
  lesson(
    "terminal-velocity",
    "Terminal Velocity",
    "Terminal velocity is a steady falling speed at which drag balances the net downward force.",
    "The toy object falls under weight mg and quadratic drag cv². Their balance implies v = √(mg/c), so terminal speed depends on mass and the chosen drag factor.",
    "Explain why equal-sized model objects of different mass can have different steady falling speeds.",
    "Constant quadratic drag is assumed, with no buoyancy, changing air density, shape changes or transient descent.",
    "Read terminal speed as a steady-state value. It does not show how long the object takes to approach that speed.",
    [
      "Change mass while holding drag fixed",
      "Use drag factor 0.1 kg/m and mass 1 kg for the first case.",
      4,
      "The fourfold mass raises the terminal speed by a factor of two because the balancing drag is quadratic.",
    ],
    [
      "A falling object at terminal speed has stopped experiencing gravity.",
      "Weight remains. Drag balances it so the net acceleration is zero under the model assumptions.",
    ],
    [
      "Can two objects of equal mass have different terminal speeds?",
      "Yes. Shape, area and flow regime influence drag, which changes the balance speed.",
    ],
    "What would you need to model before estimating the full time of a fall?",
    models["terminal-velocity"],
    sources[1],
  ),
];
