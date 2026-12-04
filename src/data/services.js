import { Bath, Droplets, Heater, Pipette, Toilet, Wrench } from "lucide-react";

export const services = [
  {
    title: "Plumbing Repairs",
    category: "General Plumbing",
    icon: Wrench,
    description:
      "Get help with plumbing repairs for leaking sink connections, worn fittings, and fixture problems.",
    image: "/images/plumbing-repairs.png",
    alt: "Plumber repairing a sink connection",
  },
  {
    title: "Drain Cleaning",
    category: "Drainage",
    icon: Droplets,
    description:
      "Discuss drain cleaning for slow drains, clogs, and recurring blockages in your home or business.",
    image: "/images/drain-cleaningimg.png",
    alt: "Technician using a drain cleaning machine",
  },
  {
    title: "Water Heater Service",
    category: "Hot Water",
    icon: Heater,
    description:
      "Ask about water heater repair, troubleshooting, and replacement when you are running out of hot water.",
    image: "/images/water-heater.png",
    alt: "Plumber servicing a water heater",
  },
  {
    title: "Pipe Repair",
    category: "Pipework",
    icon: Pipette,
    description:
      "Ask about pipe repair for leaking connections, damaged pipes, and aging plumbing.",
    image: "/images/pipe-repair.png",
    alt: "Plumber inspecting and repairing pipes",
  },
  {
    title: "Toilet Repair & Installation",
    category: "Bathroom",
    icon: Toilet,
    description:
      "Ask about toilet repair for leaks and flushing issues, or discuss toilet replacement and installation.",
    image: "/images/toilet-installation.png",
    alt: "Technician working on a toilet installation",
  },
  {
    title: "Fixture Installation",
    category: "Fixtures",
    icon: Bath,
    description:
      "Discuss faucet installation, sink replacement, and other plumbing fixture upgrades.",
    image: "/images/fixture-installation.png",
    alt: "Plumber installing a sink fixture",
  },
];
