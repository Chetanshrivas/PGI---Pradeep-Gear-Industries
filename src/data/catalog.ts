export type CatalogItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  applications: string[];
  operations: string[];
  image: string;
};
const productRows = [
  [
    "spur-gears",
    "Spur Gears",
    "Gear Products",
    "Straight-cut teeth for dependable power transmission between parallel shafts.",
    "Gearboxes,Industrial machinery,Mechanical drives",
  ],
  [
    "helical-gears",
    "Helical Gears",
    "Gear Products",
    "Angled teeth designed for smooth engagement in power transmission assemblies.",
    "Transmission systems,Industrial gearboxes,Mechanical drives",
  ],
  [
    "bevel-gears",
    "Bevel Gears",
    "Gear Products",
    "Conical gears that transfer rotary motion between intersecting shafts.",
    "Right-angle drives,Mechanical equipment,Transmission assemblies",
  ],
  [
    "spiral-bevel-gears",
    "Spiral Bevel Gears",
    "Gear Products",
    "Curved-tooth bevel gears for progressive engagement in angular drive systems.",
    "Angular transmissions,Industrial drives,Mechanical assemblies",
  ],
  [
    "worm-gears",
    "Worm Gears",
    "Gear Products",
    "Screw-form gears used with mating worm wheels in reduction drive assemblies.",
    "Reduction gearboxes,Positioning equipment,Industrial machinery",
  ],
  [
    "worm-wheels",
    "Worm Wheels",
    "Gear Products",
    "Mating wheels manufactured for worm-drive power transmission systems.",
    "Worm drives,Reduction assemblies,Mechanical equipment",
  ],
  [
    "ground-gears",
    "Ground Gears",
    "Gear Products",
    "Gear teeth finished by grinding to meet agreed customer specifications.",
    "Precision transmissions,Industrial gearboxes,Machine assemblies",
  ],
  [
    "clutch-gears",
    "Clutch Gears",
    "Gear Products",
    "Toothed components used for engaging and transmitting motion in clutch assemblies.",
    "Clutch assemblies,Transmission systems,Industrial equipment",
  ],
  [
    "timing-pulleys",
    "Timing Pulleys",
    "Transmission Components",
    "Profiled pulleys for synchronized motion in toothed-belt drive systems.",
    "Belt drives,Automation equipment,Mechanical systems",
  ],
  [
    "chain-sprockets",
    "Chain Sprockets",
    "Transmission Components",
    "Toothed wheels that engage roller chains to transfer motion and power.",
    "Chain drives,Conveyors,Agricultural equipment",
  ],
  [
    "gear-racks",
    "Gear Racks",
    "Transmission Components",
    "Straight toothed components for converting rotary motion into linear movement.",
    "Linear drives,Positioning systems,Machine tools",
  ],
  [
    "internal-splines",
    "Internal Splines",
    "Precision Components",
    "Internal tooth profiles for mating shafts and transferring torque.",
    "Couplings,Transmission hubs,Mechanical assemblies",
  ],
  [
    "external-splines",
    "External Splines",
    "Precision Components",
    "External shaft profiles for positive engagement with matching splined components.",
    "Drive shafts,Transmission systems,Industrial couplings",
  ],
  [
    "customized-components",
    "Customized Industrial Components",
    "Precision Components",
    "Custom-machined industrial components developed around customer drawings and requirements.",
    "Custom machinery,Industrial assemblies,Engineering projects",
  ],
  [
    "machinery-parts",
    "Machinery Parts",
    "Precision Components",
    "Machined parts for industrial equipment, manufactured to agreed specifications.",
    "Industrial equipment,Machine assemblies,Replacement components",
  ],
];
export const products: CatalogItem[] = productRows.map((r) => ({
  slug: r[0]!,
  name: r[1]!,
  category: r[2]!,
  description: r[3]!,
  applications: r[4]!.split(","),
  operations: [
    "Drawing and requirement assessment",
    "Manufacturing to agreed specifications",
    "Component inspection",
  ],
  image: r[0]!,
}));
const machineRows = [
  [
    "surface-grinder",
    "Surface Grinder Machine",
    "Surface Grinding",
    "Produces flat, finished surfaces using a rotating abrasive wheel.",
    "Flat component faces,Tooling surfaces,Machine parts",
    "Surface finishing,Flat grinding",
  ],
  [
    "slotter-machine",
    "Slotter Machine",
    "Slotting",
    "Uses a reciprocating cutting tool for internal profiles and slots.",
    "Internal keyways,Internal profiles,Component slots",
    "Keyway cutting,Internal slotting",
  ],
  [
    "vertical-milling",
    "Vertical Milling Machine",
    "Precision Milling",
    "A vertical spindle and controlled work table support versatile component machining.",
    "Component faces,Slots and pockets,Custom machine parts",
    "Face milling,Slot milling,Profile machining",
  ],
  [
    "gear-hobbing",
    "Gear Hobbing Machine",
    "Gear Hobbing",
    "Generates gear teeth through coordinated rotation of a hob and gear blank.",
    "Spur gears,Helical gears,Transmission components",
    "Gear tooth generation,Gear cutting",
  ],
  [
    "gear-grinder",
    "Gear Grinder Machine",
    "Gear Grinding",
    "Finishes gear tooth surfaces through controlled abrasive machining.",
    "Ground gears,Transmission gears,Precision gear assemblies",
    "Tooth finishing,Gear grinding",
  ],
  [
    "tapping-machine",
    "Tapping Machine",
    "Tapping Operations",
    "Creates internal threads for fastening and assembly applications.",
    "Threaded component holes,Industrial assemblies,Custom components",
    "Internal thread cutting,Tapping",
  ],
  [
    "drill-machine",
    "Drill Machine",
    "Drilling Operations",
    "Produces holes for industrial component machining and subsequent operations.",
    "Mounting holes,Component preparation,Machine parts",
    "Hole drilling,Hole preparation",
  ],
];
export const machinery: CatalogItem[] = machineRows.map((r) => ({
  slug: r[0]!,
  name: r[1]!,
  category: r[2]!,
  description: r[3]!,
  applications: r[4]!.split(","),
  operations: r[5]!.split(","),
  image: r[0]!,
}));
export const capabilities = [
  [
    "Gear Cutting",
    "Creating tooth profiles that turn engineering requirements into dependable components.",
    "gear-hobbing",
  ],
  [
    "Gear Hobbing",
    "Coordinated cutting of gear blanks for parallel-shaft transmission applications.",
    "gear-hobbing",
  ],
  [
    "Gear Grinding",
    "Finishing gear teeth to the specifications agreed for your application.",
    "gear-grinder",
  ],
  [
    "Precision Milling",
    "Machining faces, profiles, slots and pockets in industrial components.",
    "vertical-milling",
  ],
  [
    "Surface Grinding",
    "Controlled abrasive finishing of flat component surfaces.",
    "surface-grinder",
  ],
  [
    "Drilling Operations",
    "Preparing holes for mounting, machining and component assembly.",
    "drill-machine",
  ],
  [
    "Tapping Operations",
    "Cutting internal threads for reliable fastening and assembly.",
    "tapping-machine",
  ],
  ["Slotting Operations", "Machining internal slots, keyways and profiles.", "slotter-machine"],
  [
    "Customized Component Manufacturing",
    "Manufacturing components around your drawings and agreed requirements.",
    "customized-components",
  ],
];
export const industries = [
  "Automotive",
  "Industrial Machinery",
  "Power Transmission",
  "Agricultural Equipment",
  "Mechanical Engineering",
  "General Industrial Applications",
];
export const workflow = [
  ["Requirement Discussion", "We start with your application, drawings and specifications."],
  ["Planning & Assessment", "We assess the component and plan the relevant operations."],
  ["Manufacturing", "Your components take shape through the appropriate machining processes."],
  ["Quality Inspection", "Finished components are checked against agreed specifications."],
  ["Delivery", "We coordinate delivery of your completed order."],
];
export function filterProducts(query: string, category: string) {
  return products.filter(
    (p) =>
      (category === "All Products" || p.category === category) &&
      `${p.name} ${p.description}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
}
