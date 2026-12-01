export type KindId = "audio" | "keyboards" | "mice" | "controllers" | "desk";
export type Tone = "sky" | "coral" | "lagoon" | "bloom" | "butter";

export type Product = {
  id: string;
  name: string;
  type: string;
  kind: KindId;
  img: string;
  desc: string;
  feats: [string, string][];
  /** Room products only */
  tone?: Tone;
  room?: string;
  featured?: number;
};

export const KINDS: { id: KindId; name: string; door: string }[] = [
  { id: "audio", name: "Audio", door: "kumo" },
  { id: "keyboards", name: "Keyboards", door: "ame" },
  { id: "mice", name: "Mice", door: "kaze" },
  { id: "controllers", name: "Controllers", door: "hanabi" },
  { id: "desk", name: "Desk & setup", door: "ki" },
];

export const PRODUCTS: Product[] = [
  { id: "sora", name: "Sora", type: "Wireless gaming headphones", kind: "audio", tone: "sky", img: "sora", room: "#sora", featured: 1,
    desc: "Over-ear wireless headphones with sky-blue knit cushions, brushed aluminum sliders and a boom mic you can take off.",
    feats: [["Connection", "Wireless, USB-C charging"], ["Microphone", "Detachable boom"], ["Controls", "Mute switch, volume wheel"]] },
  { id: "akane", name: "Akane 75", type: "Wireless mechanical keyboard", kind: "keyboards", tone: "coral", img: "akane", room: "#akane", featured: 2,
    desc: "A 75% mechanical keyboard in a pearl-white aluminum case, with coral modifiers and a knurled volume knob.",
    feats: [["Keycaps", "Double-shot PBT"], ["Case", "Bead-blasted aluminum"], ["Extras", "Knurled volume knob"]] },
  { id: "umi", name: "Umi", type: "Ultralight wireless mouse", kind: "mice", tone: "lagoon", img: "umi", room: "#umi", featured: 3,
    desc: "An ultralight wireless mouse shaped like a river stone, with textured cyan grips on both sides.",
    feats: [["Shape", "Symmetrical"], ["Grips", "Textured side panels"], ["Buttons", "Two side buttons"]] },
  { id: "momo", name: "Momo", type: "Wireless controller", kind: "controllers", tone: "bloom", img: "momo", room: "#momo", featured: 4,
    desc: "A wireless controller with rose-pink sticks, D-pad and translucent face buttons on a soft white shell.",
    feats: [["Sticks", "Offset, textured tops"], ["Buttons", "Translucent face buttons"], ["Charging", "USB-C"]] },
  { id: "yuzu", name: "Yuzu", type: "True wireless earbuds", kind: "audio", tone: "butter", img: "yuzu-card", room: "#yuzu", featured: 5,
    desc: "True wireless earbuds in a lemon-yellow pebble case that fits in a coin pocket.",
    feats: [["Case", "Pocket-size pebble"], ["Tips", "Soft silicone"], ["Finish", "Pearl white with lemon caps"]] },
  { id: "kumo", name: "Kumo", type: "Open-back studio headphones", kind: "audio", img: "kumo",
    desc: "Open-back wired headphones for long sessions, with cloud-white velour pads and a suspension headband.",
    feats: [["Design", "Open-back aluminum grilles"], ["Pads", "Velour"], ["Headband", "Suspension"]] },
  { id: "koe", name: "Koe", type: "USB streaming microphone", kind: "audio", img: "koe",
    desc: "A USB condenser microphone on a weighted stand, with a coral tap-to-mute button on top.",
    feats: [["Mute", "Tap button on top"], ["Gain", "Knob on the body"], ["Stand", "Weighted desk stand"]] },
  { id: "nami", name: "Nami", type: "Desk speakers, pair", kind: "audio", img: "nami",
    desc: "Two compact desk speakers with sky-blue fabric grilles, angled toward you.",
    feats: [["Set", "Pair of two"], ["Grilles", "Fabric"], ["Cabinets", "Rounded"]] },
  { id: "suzu", name: "Suzu", type: "Low-latency gaming earbuds", kind: "audio", img: "suzu",
    desc: "Gaming earbuds in graphite with cyan accents and a tiny USB-C wireless dongle.",
    feats: [["Connection", "USB-C wireless dongle"], ["Case", "Pocket charging case"], ["Finish", "Graphite and cyan"]] },
  { id: "kuro", name: "Kuro", type: "Full-size low-profile keyboard", kind: "keyboards", img: "kuro",
    desc: "A full-size low-profile keyboard in graphite aluminum, with a cyan escape key.",
    feats: [["Layout", "Full size with number pad"], ["Keys", "Low profile"], ["Case", "Graphite aluminum"]] },
  { id: "ame", name: "Ame 60", type: "Compact frosted keyboard", kind: "keyboards", img: "ame",
    desc: "A compact 60% keyboard in a frosted, see-through ice-blue case.",
    feats: [["Layout", "60%"], ["Case", "Frosted polycarbonate"], ["Keycaps", "White with blue legends"]] },
  { id: "sakura", name: "Sakura", type: "Keycap set", kind: "keyboards", img: "sakura",
    desc: "A keycap set in blossom pink and white to restyle the keyboard you already have.",
    feats: [["Colors", "Pink and white"], ["Storage", "Comes in a tray"], ["Tops", "Blank"]] },
  { id: "mochi", name: "Mochi", type: "Keyboard wrist rest", kind: "keyboards", img: "mochi",
    desc: "A soft wrist rest with a cream knit top on a solid walnut base.",
    feats: [["Top", "Knit fabric"], ["Base", "Walnut"], ["Length", "Full keyboard"]] },
  { id: "tsuru", name: "Tsuru", type: "Coiled USB-C cable", kind: "keyboards", img: "tsuru",
    desc: "A coiled USB-C keyboard cable in coral braid, with a metal aviator connector.",
    feats: [["Connector", "USB-C"], ["Sleeve", "Braided"], ["Coupler", "Aviator"]] },
  { id: "kaze", name: "Kaze", type: "Ergonomic wireless mouse", kind: "mice", img: "kaze",
    desc: "An ergonomic wireless mouse in graphite, shaped for your right hand, with a coral scroll wheel.",
    feats: [["Shape", "Right-handed, thumb rest"], ["Buttons", "Two side buttons"], ["Finish", "Graphite"]] },
  { id: "hoshi", name: "Hoshi", type: "Mouse charging puck", kind: "mice", img: "hoshi",
    desc: "A charging puck for your mouse, with a thin cyan ring of light.",
    feats: [["Charging", "Wireless"], ["Light", "Cyan ring"], ["Size", "Small footprint"]] },
  { id: "yoru", name: "Yoru Pro", type: "Pro wireless controller", kind: "controllers", img: "yoru",
    desc: "A pro wireless controller in matte black with two back paddles and cyan stick rings.",
    feats: [["Paddles", "Two on the back"], ["Sticks", "Offset"], ["Finish", "Matte black"]] },
  { id: "hanabi", name: "Hanabi", type: "Arcade fight stick", kind: "controllers", img: "hanabi",
    desc: "An arcade fight stick with a ball-top lever and eight colorful buttons.",
    feats: [["Lever", "Ball-top"], ["Buttons", "Eight arcade buttons"], ["Case", "Pearl white"]] },
  { id: "su", name: "Su", type: "Dual controller dock", kind: "controllers", img: "su",
    desc: "A charging dock that holds two controllers, with a soft status light.",
    feats: [["Capacity", "Two controllers"], ["Light", "Status indicator"], ["Base", "Rounded white"]] },
  { id: "kaban", name: "Kaban", type: "Controller travel case", kind: "controllers", img: "kaban",
    desc: "A hard-shell zip case that keeps a controller safe in your bag.",
    feats: [["Shell", "Hard"], ["Cover", "Textured fabric"], ["Zip", "Rose-pink pull"]] },
  { id: "kiri", name: "Kiri", type: "Cloth desk mat", kind: "desk", img: "kiri",
    desc: "A large cloth desk mat printed with a sky-to-peach gradient.",
    feats: [["Surface", "Cloth"], ["Edges", "Stitched"], ["Travel", "Rolls up"]] },
  { id: "ki", name: "Ki", type: "Headphone stand", kind: "desk", img: "ki",
    desc: "A headphone stand with a curved aluminum arm on a solid walnut base.",
    feats: [["Arm", "Brushed aluminum"], ["Base", "Walnut"], ["Holds", "Over-ear headphones"]] },
  { id: "akari", name: "Akari", type: "Monitor light bar", kind: "desk", img: "akari",
    desc: "A slim light bar that clips onto your monitor to light up your desk.",
    feats: [["Mount", "Monitor clip"], ["Control", "Dial"], ["Body", "Graphite aluminum"]] },
  { id: "hitomi", name: "Hitomi", type: "Streaming webcam", kind: "desk", img: "hitomi",
    desc: "A compact webcam with a glass lens and a privacy shutter you slide shut.",
    feats: [["Lens", "Glass"], ["Privacy", "Sliding shutter"], ["Mount", "Clip"]] },
  { id: "michi", name: "Michi", type: "USB-C hub", kind: "desk", img: "michi",
    desc: "A small aluminum USB-C hub that adds ports to your desk.",
    feats: [["Body", "Brushed aluminum"], ["Ports", "Several"], ["Connector", "USB-C"]] },
];

export const byId: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
export const imgSrc = (p: Product) => `/assets/${p.img}.webp`;
export const kindName = (id: KindId) => KINDS.find((k) => k.id === id)?.name ?? id;
export const countByKind: Record<KindId, number> = KINDS.reduce(
  (acc, k) => ({ ...acc, [k.id]: PRODUCTS.filter((p) => p.kind === k.id).length }),
  {} as Record<KindId, number>,
);
export const toneVar = (t: Tone) => `var(--color-${t})`;
