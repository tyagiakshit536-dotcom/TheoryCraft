// Theory generation engine — pure functions, no side effects

const TEMPLATES = {
  controllers: [
    "the Illuminati", "Big Pharma", "the Vatican", "reptilian overlords",
    "the Deep State", "shadow government elites", "a secret cabal of billionaires",
    "the Freemasons", "ancient alien architects", "the Rothschild bloodline",
    "Silicon Valley technocrats", "rogue NASA scientists", "the Bilderberg Group",
    "the New World Order", "a sentient AI from 1987", "Big Cereal",
    "your local HOA (which is a front)", "the Bermuda Triangle Committee",
    "moon-based operatives", "time-traveling Habsburgs"
  ],
  methods: [
    "using 5G towers disguised as trees", "via subliminal messages in ASMR videos",
    "through fluoride in the water supply", "by controlling the weather with HAARP",
    "using chemtrails laced with compliance serum", "through cursed TikTok algorithms",
    "via nanobots in COVID vaccines", "by manipulating solar flare schedules",
    "through coded messages in fast food logos", "using vibrations from Taylor Swift concerts",
    "via microchips in Spotify Wrapped", "through the Mandela Effect as a distraction",
    "using quantum entanglement and bird drones", "via secret tunnels under Costco",
    "through strategically placed cat videos", "by hacking the simulation's source code",
    "via the Mercury retrograde scheduling committee", "using brainwave-altering elevator music",
    "through the backside of every IKEA instruction manual", "via the color beige"
  ],
  goals: [
    "to harvest human attention for alien fuel", "to suppress a cure for Mondays",
    "to keep avocado prices artificially high", "to prevent humanity from remembering dreams",
    "to delay the release of free energy technology", "to keep the flat earth concealed",
    "to maintain control over the global cheese supply", "to suppress the truth about pigeons",
    "to prevent people from achieving full enlightenment", "to keep us addicted to dopamine",
    "to harvest collective anxiety as dark matter fuel", "to prevent the rediscovery of ancient WiFi",
    "to keep the moon's true purpose classified", "to suppress the fact that sleep is a glitch",
    "to maintain the illusion that birds are real", "to control the planetary vibe frequency",
    "to hide the second sun behind the moon subscription service", "to prevent cats from revealing their mission",
    "to suppress the 432Hz harmonic truth", "to keep humanity in beta testing forever"
  ],
  evidence: [
    [
      "A declassified {org} memo from 1973 references '{topic}' exactly 47 times. The number 47 is no coincidence.",
      "Satellite imagery from {year} shows unusual patterns near {topic} facilities that match Masonic crop circle blueprints.",
      "Three whistleblowers independently confirmed that {topic} meetings happen every blood moon at undisclosed coordinates.",
      "The {topic} Wikipedia page was edited 1,337 times in a single week by accounts traced to Langley, Virginia IP addresses.",
      "A former {org} employee leaked a spreadsheet showing {topic} budget allocations coded as 'Project Monarch Phase 7'."
    ],
    [
      "Audio analysis of {topic} reveals a 17Hz frequency embedded beneath the audible range — identical to CIA stress induction tests.",
      "A Google Earth anomaly at {topic} coordinates shows a shadow that only appears during solstices, pointing directly at the Vatican.",
      "Internal documents show {topic} was stress-tested in underground simulations in 2019. The simulation results were immediately classified.",
      "The patent for {topic} was filed exactly 33 days before the assassination attempt on a senior WHO official. Coincidence?",
      "A marine biologist working near {topic} headquarters reported seeing identical black SUVs for 18 consecutive days before going silent."
    ],
    [
      "The CEO of {topic} has 66 letters in their full legal name — confirmed by three independent numerologists.",
      "Weather records show anomalous barometric pressure drops every time {topic} makes a major announcement.",
      "An encrypted Telegram channel with 2.4 million followers posted '{topic}' backwards as their pinned message for 7 days in 2022.",
      "FOIA requests about {topic} were denied 11 times — the same number of times JFK's files were reclassified.",
      "The {topic} logo, when reflected and overlaid on a Masonic compass, aligns perfectly with the Eye of Horus."
    ]
  ],
  whistleblowers: [
    "— Dr. A. Nonymous, former {org} analyst, currently in witness protection",
    "— Subject 7-Gamma, leaked documents to WikiLeaks before disappearing",
    "— The Moth, anonymous intelligence contractor, verified by 4 independent journalists",
    "— Colonel ████████, retired, spoke to us from an undisclosed location",
    "— Jane Doe (name redacted per Executive Order 13526), 22-year {org} veteran",
    "— Deep Throat II, confirmed by two Senate Intelligence Committee members",
    "— The Architect, identity protected under international whistleblower statute",
    "— Dr. F. Shadow, formerly of Project MKUltra research division",
    "— Source X-19, spoke on condition of anonymity from an IP in Switzerland",
    "— The Raven, ex-contractor who passed a polygraph administered by retired FBI agents"
  ],
  footerQuotes: [
    "\"The truth doesn't care if you believe it.\"",
    "\"They can silence me, but they can't silence the algorithm.\"",
    "\"Question everything. Trust nothing. Follow the money.\"",
    "\"If this document reaches you, I am already gone.\"",
    "\"The deeper you look, the less you sleep.\"",
    "\"They call it a conspiracy theory until it becomes a Senate hearing.\"",
    "\"You weren't supposed to find this. But now you have.\"",
    "\"Every rabbit hole goes deeper. This one goes to the core.\"",
    "\"The truth is always one FOIA request away from being buried.\"",
    "\"Share this before it gets taken down. You know they're watching.\""
  ],
  classificationLevels: [
    "TOP SECRET // SCI // ORCON // NOFORN",
    "TOP SECRET // COMPARTMENTED // EYES ONLY",
    "TS/SCI // CLASSIFIED // HUMINT DERIVED",
    "CLASSIFIED // SPECIAL ACCESS REQUIRED",
    "TOP SECRET // TALENT KEYHOLE // COMINT",
    "SECRET // NOFORN // REL TO FVEY"
  ],
  caseNumbers: () => {
    const letters = "ABCDEFGHJKLMNPQRSTVWXYZ";
    const l1 = letters[Math.floor(Math.random() * letters.length)];
    const l2 = letters[Math.floor(Math.random() * letters.length)];
    const num = Math.floor(Math.random() * 90000) + 10000;
    const year = 2019 + Math.floor(Math.random() * 5);
    return `CASE-${l1}${l2}-${num}-${year}`;
  },
  orgs: ["CIA", "NSA", "MI6", "DARPA", "DHS", "Interpol", "WEF", "WHO", "Pentagon"],
};

// Simple seeded random
function seededRand(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickFrom(arr, rand) {
  return arr[Math.floor(rand() * arr.length)];
}

function fillTemplate(template, topic, org, rand) {
  const year = 2015 + Math.floor(rand() * 8);
  return template
    .replace(/{topic}/g, topic)
    .replace(/{org}/g, org)
    .replace(/{year}/g, year);
}

export function generateTheory(topic, seed = null) {
  const cleanTopic = topic.trim();
  const hashBase = seed || hashString(cleanTopic + new Date().toDateString());
  const rand = seededRand(hashBase);

  const org = pickFrom(TEMPLATES.orgs, rand);
  const controller = pickFrom(TEMPLATES.controllers, rand);
  const method = pickFrom(TEMPLATES.methods, rand);
  const goal = pickFrom(TEMPLATES.goals, rand);
  const evidenceSet = pickFrom(TEMPLATES.evidence, rand);
  const whistleblower = fillTemplate(pickFrom(TEMPLATES.whistleblowers, rand), cleanTopic, org, rand);
  const footerQuote = pickFrom(TEMPLATES.footerQuotes, rand);
  const classLevel = pickFrom(TEMPLATES.classificationLevels, rand);
  const caseNumber = TEMPLATES.caseNumbers();

  // Pick 5 evidence items from the set
  const shuffled = [...evidenceSet].sort(() => rand() - 0.5);
  const evidenceItems = shuffled.slice(0, 5).map(e => fillTemplate(e, cleanTopic, org, rand));

  const title = `CLASSIFIED INTELLIGENCE BRIEFING: THE ${cleanTopic.toUpperCase()} CONSPIRACY`;

  const summary = `Evidence compiled by ${org} intelligence operatives confirms that ${controller} have been weaponizing ${cleanTopic} ${method} ${goal}. This briefing contains Level 5 classified intelligence not authorized for public release.`;

  const theoryPoints = [
    `${cleanTopic.charAt(0).toUpperCase() + cleanTopic.slice(1)} was engineered by ${controller} as a long-term psychological operation designed to distract the global population from ${goal.replace('to ', '')}.`,
    `The proliferation of ${cleanTopic} was orchestrated ${method}, with rollout coordinates mapped to populations deemed "most susceptible" by {org} behavioral models.`.replace('{org}', org),
    `Internal ${org} documents (attached, EXHIBIT-A through EXHIBIT-F) confirm ${cleanTopic} activates dormant compliance sequences in 73.4% of exposed individuals within 90 days.`,
    `The ${cleanTopic} phenomenon is sustained by ${controller} who have embedded trigger phrases in mainstream media coverage — designed to suppress critical inquiry.`,
    `Multiple independent analysts who investigated the ${cleanTopic} connection have been discredited, relocated, or gone silent. The pattern is statistically impossible to explain as coincidence.`
  ];

  return {
    topic: cleanTopic,
    seed: hashBase,
    title,
    summary,
    theoryPoints,
    evidenceItems,
    whistleblower,
    footerQuote,
    classLevel,
    caseNumber,
    org,
    controller,
    method,
    goal,
    generatedAt: new Date().toISOString(),
  };
}

export function encodeTheoryToURL(topic, seed) {
  const payload = { t: topic, s: seed };
  return btoa(JSON.stringify(payload));
}

export function decodeTheoryFromURL(encoded) {
  try {
    const decoded = JSON.parse(atob(encoded));
    return { topic: decoded.t, seed: decoded.s };
  } catch {
    return null;
  }
}

export function saveToHistory(theory) {
  const MAX = 30;
  let history = [];
  try {
    history = JSON.parse(localStorage.getItem('tc_history') || '[]');
  } catch {}
  history.unshift({
    topic: theory.topic,
    seed: theory.seed,
    createdAt: theory.generatedAt,
    title: theory.title,
  });
  if (history.length > MAX) history = history.slice(0, MAX);
  localStorage.setItem('tc_history', JSON.stringify(history));
}

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('tc_history') || '[]');
  } catch {
    return [];
  }
}

export function getCounter() {
  // Fake viral counter — starts at a big number and adds random increments
  const base = 12_847_392;
  const stored = parseInt(localStorage.getItem('tc_counter') || '0');
  const sessionAdd = Math.floor(Math.random() * 50) + 1;
  const newCount = stored + sessionAdd;
  localStorage.setItem('tc_counter', newCount);
  return base + newCount;
}

export const TRENDING_THEORIES = [
  { topic: "Taylor Swift", label: "Taylor Swift controls the weather" },
  { topic: "pineapple on pizza", label: "Pineapple pizza is a CIA psyop" },
  { topic: "birds aren't real", label: "Birds are government drones" },
  { topic: "the moon", label: "The moon is a hollow satellite" },
  { topic: "5G towers", label: "5G towers are mind control antennas" },
  { topic: "Elon Musk", label: "Elon Musk is from the future" },
  { topic: "cats staring at walls", label: "Cats communicate with the void" },
  { topic: "cereal mascots", label: "Cereal mascots brainwash children" },
  { topic: "IKEA furniture", label: "IKEA manuals contain secret codes" },
  { topic: "Stanley cups", label: "Stanley cups emit tracking signals" },
  { topic: "Netflix autoplay", label: "Netflix autoplay hijacks free will" },
  { topic: "avocado toast", label: "Avocado shortage is manufactured" },
  { topic: "Mercury retrograde", label: "Mercury retrograde is scheduled" },
  { topic: "Spotify Wrapped", label: "Spotify Wrapped predicts the future" },
  { topic: "elevator music", label: "Elevator music controls your mood" },
];