// Content for the eight-page Classes codex (/universe/classes).
// Source: Notion "Shadawi — Eight Classes | Website Content Master".
//
// Page order follows that doc. `confirmed: false` marks affinities that are
// still proposals: the page shows them with a "Proposed" badge so they never
// read as established mechanics. Flip it to true once a value is approved.
//
// `banner` is a path under /public, or null while a class has no approved
// artwork yet (the page then shows a tinted emblem banner instead).

export const CLASS_CODEX = [
  {
    id: "divine",
    title: "Divine",
    banner: "/images/classes/divine.webp",
    lore:
      "Divine Specimens embody an otherworldly sense of majesty and authority. Their anatomy is not restricted to a single shape; symbolic features and commanding silhouettes distinguish them from other creatures.",
    affinity: {
      kind: "resistance",
      percent: 25,
      ability: "Alter",
      glyphs: ["shield", "sparkle"],
      confirmed: false,
      note: "Divine authority and order may suggest resistance to effects that alter its state.",
    },
  },
  {
    id: "gas",
    title: "Gas",
    banner: "/images/classes/gas.webp",
    lore:
      "Gas Specimens are composed of airborne matter such as vapor, fumes and clouds. Their forms can resemble living storms or shifting masses of gas rather than conventional flesh.",
    affinity: {
      kind: "resistance",
      percent: 25,
      ability: "Strike",
      glyphs: ["shield", "fist"],
      confirmed: true,
      note: "A dispersed body offers less solid material for a physical blow to impact.",
    },
  },
  {
    id: "humanoid",
    title: "Humanoid",
    banner: null,
    lore:
      "Humanoid Specimens share the general body plan of people, yet remain extraordinary creatures in their own right. Some can communicate, strategize or mimic human behavior, shaped by origins very different from our own.",
    affinity: {
      kind: "effectiveness",
      percent: 25,
      ability: "Barrier",
      glyphs: ["shieldCracked", "arrowUp"],
      confirmed: true,
      note: "Strategic intelligence may suggest an advantage when overcoming defenses.",
    },
  },
  {
    id: "beast",
    title: "Beast",
    banner: null,
    lore:
      "Beast Specimens possess monstrous, animal-like bodies. Their anatomy often reveals how they hunt, defend themselves and survive. Familiar animal traits combine into extraordinary creatures unlike anything found on Earth.",
    affinity: {
      kind: "effectiveness",
      percent: 25,
      ability: "Strike",
      glyphs: ["fist", "arrowUp"],
      confirmed: false,
      note: "Powerful animal-like anatomy may suggest strong direct physical attacks.",
    },
  },
  {
    id: "fairy",
    title: "Fairy",
    banner: null,
    lore:
      "Fairy Specimens are often living embodiments of emotion. Many appear small and delicate, but their forms can also be mischievous, eerie or menacing. Their appearance can reflect the feelings that define them.",
    affinity: {
      kind: "effectiveness",
      percent: 25,
      ability: "Alter",
      glyphs: ["sparkle", "arrowUp"],
      confirmed: false,
      note: "Emotion-based forms may suggest an affinity for abilities that alter conditions.",
    },
  },
  {
    id: "elemental",
    title: "Elemental",
    banner: null,
    lore:
      "Elemental Specimens are living manifestations of natural elements and unusual energies. Fire, water, stone, electricity and sand can form their bodies rather than simply surround them.",
    affinity: {
      kind: "effectiveness",
      percent: 25,
      ability: "Projectile",
      glyphs: ["comet", "arrowUp"],
      confirmed: false,
      note: "Elemental matter and energies may suggest an affinity for projected attacks.",
    },
  },
  {
    id: "undead",
    title: "Undead",
    banner: null,
    lore:
      "Undead Specimens continue to exist beyond death. They can take the form of skeletons, spirits, mummified beings or creatures of decay. Their appearance reflects an existence that defies ordinary mortality.",
    affinity: {
      kind: "resistance",
      percent: 25,
      ability: "Projectile",
      glyphs: ["shield", "comet"],
      confirmed: false,
      note: "Bodies sustained beyond death may tolerate ranged damage better than living flesh.",
    },
  },
  {
    id: "plant",
    title: "Plant",
    banner: null,
    lore:
      "Plant Specimens are living flora shaped into extraordinary bodies. Vines, roots, petals, bark, spores and wood can form creatures ranging from delicate blossoms to towering, armored beings.",
    affinity: {
      kind: "resistance",
      percent: 25,
      ability: "Barrier",
      glyphs: ["shield", "leaf"],
      confirmed: false,
      note: "Rooted, armored botanical bodies may suggest defensive resilience, proposed as increased barrier durability rather than resistance to incoming barriers.",
    },
  },
];
