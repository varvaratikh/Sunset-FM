import { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    id: "solar-drift",
    slug: "solar-drift",
    title: "Solar Drift",
    kind: "Live Set",
    tagline: "A golden-hour house set that starts soft and finishes with a grin.",
    zone: "Roof Loop",
    start: "18:10",
    duration: 55,
    energy: 4.5,
    crowd: 4.1,
    surprise: 3.8,
    description:
      "Solar Drift is the warm entry point into the night: live percussion, soft synth textures, and a pacing curve that feels engineered for people who like dancing before the crowd gets loud.",
    idealFor: "People who want one confident kickoff moment without jumping straight into chaos.",
    tags: ["sunset", "groove", "warm-up"],
    highlights: ["Live percussion flourishes", "Rooftop skyline sightlines", "Perfect first-slot energy"],
    takeaways: ["Start your lineup with a pulse", "Easy transition into more visual experiences"],
    accent: {
      from: "from-[#ff8c42]",
      to: "to-[#ffd166]",
      glow: "shadow-[0_20px_60px_rgba(255,140,66,0.28)]"
    }
  },
  {
    id: "echo-bloom",
    slug: "echo-bloom",
    title: "Echo Bloom",
    kind: "Installation",
    tagline: "Reactive flowers of light that answer to movement and proximity.",
    zone: "Atrium Canopy",
    start: "19:05",
    duration: 35,
    energy: 2.3,
    crowd: 3.1,
    surprise: 4.9,
    description:
      "Echo Bloom turns a calm corridor into an ambient playground. Walk slowly, wave a hand, or pass by in a group and the canopy replies with gradients, ripples, and tiny bursts of sound.",
    idealFor: "Anyone needing a reset between louder moments without losing the sense of wonder.",
    tags: ["immersive", "light", "calm"],
    highlights: ["Motion-reactive visuals", "Short but memorable detour", "Strong camera-friendly textures"],
    takeaways: ["Balances a high-energy lineup", "Adds a tactile, slower rhythm to the evening"],
    accent: {
      from: "from-[#65d6ce]",
      to: "to-[#b8f2e6]",
      glow: "shadow-[0_20px_60px_rgba(87,217,213,0.28)]"
    }
  },
  {
    id: "paperwave-lab",
    slug: "paperwave-lab",
    title: "Paperwave Lab",
    kind: "Workshop",
    tagline: "A fast poster lab for making one loud graphic keepsake.",
    zone: "Print Garage",
    start: "17:20",
    duration: 45,
    energy: 3.4,
    crowd: 2.7,
    surprise: 4.1,
    description:
      "Paperwave Lab borrows the speed of editorial design and the looseness of zine culture. You walk in with a blank sheet and leave with a screen-print inspired poster in your own palette.",
    idealFor: "People who like making something tangible instead of just consuming the lineup.",
    tags: ["design", "hands-on", "print"],
    highlights: ["Rapid composition prompts", "Bold color pairings", "A takeaway you actually keep"],
    takeaways: ["Creates a tactile checkpoint in the schedule", "Great anchor before music starts"],
    accent: {
      from: "from-[#ff6b6b]",
      to: "to-[#ffd166]",
      glow: "shadow-[0_20px_60px_rgba(255,107,107,0.24)]"
    }
  },
  {
    id: "soft-signal-choir",
    slug: "soft-signal-choir",
    title: "Soft Signal Choir",
    kind: "Live Set",
    tagline: "Layered voices, tape hiss, and a strange amount of emotional clarity.",
    zone: "Mirror Hall",
    start: "20:10",
    duration: 40,
    energy: 3.2,
    crowd: 3.8,
    surprise: 4.3,
    description:
      "Soft Signal Choir is a vocal set built around loops, harmonies, and texture rather than volume. It turns the room inward for a minute and gives the lineup a memorable emotional peak.",
    idealFor: "Visitors who prefer goosebumps to max-volume drops.",
    tags: ["vocals", "ambient", "cinematic"],
    highlights: ["Layered choir loops", "Mirror-reflection staging", "A softer centerpiece set"],
    takeaways: ["Adds contrast to dance-heavy picks", "Works beautifully near the end of the route"],
    accent: {
      from: "from-[#355c7d]",
      to: "to-[#6c5b7b]",
      glow: "shadow-[0_20px_60px_rgba(53,92,125,0.24)]"
    }
  },
  {
    id: "citrus-static",
    slug: "citrus-static",
    title: "Citrus Static",
    kind: "Night Bite",
    tagline: "A bright late snack stop with tiny plates and louder colors than necessary.",
    zone: "Courtyard Cart",
    start: "20:55",
    duration: 25,
    energy: 2.1,
    crowd: 4.5,
    surprise: 3.5,
    description:
      "Citrus Static keeps the route from becoming all output and no fuel. Think sparkling yuzu sodas, charred peaches, and fast-moving bites that feel like a designed part of the evening instead of an afterthought.",
    idealFor: "Groups that want a social checkpoint and a reason to pause without losing momentum.",
    tags: ["food", "social", "bright"],
    highlights: ["Fast queue rhythm", "Strong social energy", "Palette-cleanser between acts"],
    takeaways: ["Makes long lineups more realistic", "Good hinge between emotional and louder picks"],
    accent: {
      from: "from-[#f77f00]",
      to: "to-[#fcbf49]",
      glow: "shadow-[0_20px_60px_rgba(247,127,0,0.24)]"
    }
  },
  {
    id: "tidal-confetti",
    slug: "tidal-confetti",
    title: "Tidal Confetti",
    kind: "Installation",
    tagline: "Projected waves, floating cut-paper, and a room that feels lightly impossible.",
    zone: "Blue Corridor",
    start: "18:40",
    duration: 30,
    energy: 2.7,
    crowd: 2.9,
    surprise: 4.6,
    description:
      "Tidal Confetti uses fans, projection, and reflective fragments to create a moving weather system indoors. It is the kind of piece people enter for ten minutes and stay inside for twice as long.",
    idealFor: "Anyone building a lineup with texture, breathing room, and visual payoff.",
    tags: ["visual", "dreamy", "texture"],
    highlights: ["Moving projection layers", "Minimal waiting time", "A high-surprise low-effort stop"],
    takeaways: ["Easy to pair with intense picks", "Gives the lineup an atmospheric left turn"],
    accent: {
      from: "from-[#2ec4b6]",
      to: "to-[#cbf3f0]",
      glow: "shadow-[0_20px_60px_rgba(46,196,182,0.24)]"
    }
  },
  {
    id: "velvet-loop",
    slug: "velvet-loop",
    title: "Velvet Loop",
    kind: "Live Set",
    tagline: "A late-night disco pulse with enough restraint to still feel elegant.",
    zone: "Main Floor",
    start: "21:30",
    duration: 60,
    energy: 4.8,
    crowd: 4.7,
    surprise: 4.0,
    description:
      "Velvet Loop is the biggest room in the lineup and earns it. The set leans into drum machines, glossy basslines, and a visual system of moving light bands that stretch the room horizontally.",
    idealFor: "People who want at least one obvious dance climax in the schedule.",
    tags: ["dance", "peak", "disco"],
    highlights: ["Strong finale energy", "Immersive light bands", "High crowd momentum"],
    takeaways: ["Best as a final anchor", "Turns a quiet lineup into a memorable night"],
    accent: {
      from: "from-[#ff4d6d]",
      to: "to-[#ff8fa3]",
      glow: "shadow-[0_20px_60px_rgba(255,77,109,0.24)]"
    }
  },
  {
    id: "mirage-market",
    slug: "mirage-market",
    title: "Mirage Market",
    kind: "Night Bite",
    tagline: "A snack alley disguised as a color study in motion.",
    zone: "Lantern Walk",
    start: "19:50",
    duration: 35,
    energy: 2.6,
    crowd: 3.9,
    surprise: 3.9,
    description:
      "Mirage Market is less about one signature dish and more about the feeling of browsing under a runway of lanterns. The stalls rotate small menus all evening, so it keeps rewarding a slower pace.",
    idealFor: "Visitors who want a lingering social chapter instead of a utility-only food stop.",
    tags: ["browse", "food", "lanterns"],
    highlights: ["Rotating small menus", "Lantern-lit atmosphere", "Works as a soft midpoint"],
    takeaways: ["Excellent with friends", "Adds shape to otherwise back-to-back sets"],
    accent: {
      from: "from-[#f4a261]",
      to: "to-[#e9c46a]",
      glow: "shadow-[0_20px_60px_rgba(244,162,97,0.24)]"
    }
  }
];

export const experienceKinds = [
  "All",
  ...Array.from(new Set(experiences.map((item) => item.kind)))
] as const;

export function getExperienceBySlug(slug: string) {
  return experiences.find((experience) => experience.slug === slug);
}

export function getRecommendedExperiences(currentId: string) {
  return experiences.filter((experience) => experience.id !== currentId).slice(0, 2);
}
