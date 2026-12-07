/* =========================================================================
   CARIBOU TUNING — SITE SETTINGS
   Everything you change day to day lives here: products, builds, meets,
   socials, photos and the build-fund meter. Edit, commit, and the site redeploys.
   ========================================================================= */
const P = (f) => `/photos/${f}`;

export const PHOTOS = {
  hero: P("z-sunset.jpg"),
  g37Wall: P("g37-wall.jpg"),
  ecuLab: P("ecu-lab.jpg"),
  ecuDyno: P("ecu-dyno.jpg"),
  zNight: P("z-night.jpg"),
  zDriver: P("z-driver.jpg"),
  zHelmet: P("z-helmet.jpg"),
  zWalk: P("z-walk.jpg"),
  g37Rock: P("g37-rock.jpg"),
  g37Shell: P("g37-shell.jpg"),
  g37Austin: P("g37-austin.jpg"),
  fleet: P("fleet.jpg"),
  zField: P("z-field.jpg"),
  hatFront: P("hat-front.jpg"),
  hatEngine: P("hat-engine.jpg"),
  hatSpoiler: P("hat-spoiler.jpg"),
  hatInterior: P("hat-interior.jpg"),
};

export const site = {
  /* ---- Brand foundation. Tagline, name story and values are from Matthew's brief and the
     original site copy. The mission statement is Matthew's own. ---- */
  brand: {
    est: "Est. in a parking lot · San Antonio, TX",
    tagline: ["Built from the garage.", "Built for legacy."],
    /* Matthew's mission statement, word for word. missionHead/missionTail split it for the home-page headline. */
    mission: "To bring real knowledge back to car culture instead of gatekeeping information for profits.",
    missionHead: "Bring real knowledge back to car culture",
    missionTail: "instead of gatekeeping information for profits.",
    intro: "Caribou Tuning is one person building Nissan VQ cars after work, with whatever's in the toolbox, and helping other people get more out of theirs. No shop. No sponsor. No excuses.",
    nameTitle: "Named after a pilot.",
    nameStory: [
      "My grandfather flew the C-7A Caribou in Vietnam, a rugged, unglamorous cargo plane built to land on dirt strips nobody else could use. It wasn't the fastest thing in the sky. It just got the job done where it counted.",
      "That's the whole idea. I'm not building show cars with a sponsor's money. I'm building real cars, the hard way, because it's the only way I've got.",
      "Caribou started with one beat-up Z and one guy who wouldn't shut up about it. It's still that. Now you can ride along.",
    ],
    nameBy: "Matthew Pease, founder",
    plane: [["Aircraft", "C-7A Caribou"], ["Built by", "de Havilland Canada (DHC-4)"], ["Role", "Short take-off and landing transport"], ["Known for", "Landing on short, rough strips"]],
    oneOfUs: "If you've ever bought a car you couldn't afford to fix, and fixed it anyway, you're already one of us.",
    values: [
      ["Built, not bought", "No sponsor money. Every hat sold funds the next part on the 350Z."],
      ["Out in the open", "The wins, the stripped bolts and the 2 a.m. parts runs all end up on camera. What I learn, you learn."],
      ["Ethical, moral, legal", "Every tune and every recommendation stays within the law, and I only say what I can back up."],
    ],
  },

  /* ---- Consulting. Caribou is a one-person operation; these are the services Matthew offers.
     No prices are listed because none have been set; enquiries go to the email below. ---- */
  services: [
    ["Tuning consultation", "Talk through your car, your goals and your tune before you spend money on it. What the tune should do, what it needs from the hardware, and what to watch for."],
    ["Performance consultation", "What to change, in what order, and what to skip. A plan for the power and reliability you're after, built around your budget."],
    ["Advice", "A second opinion on a part, a build plan, a log or a problem you're chasing."],
  ],

  email: "cariboutuning@gmail.com",
  location: "San Antonio, TX",
  url: "https://cariboutuning.github.io",

  socials: [
    { name: "YouTube", handle: "@cariboutuning", url: "https://www.youtube.com/@cariboutuning" },
    { name: "Instagram", handle: "@cariboutuning_", url: "https://www.instagram.com/cariboutuning_" },
    { name: "TikTok", handle: "@cariboutuning", url: "https://www.tiktok.com/@cariboutuning" },
    { name: "Discord", handle: "Join the server", url: "https://discord.gg/5QKmkx6N4" },
    { name: "Email", handle: "cariboutuning@gmail.com", url: "mailto:cariboutuning@gmail.com" },
  ],
  youtubeUrl: "https://www.youtube.com/@cariboutuning",
  discordUrl: "https://discord.gg/5QKmkx6N4",
  ecuLabUrl: "https://cariboutuning.github.io/ecu-lab-edits-by-Caribou-/",
  /** Email sign-ups are sent here (a small mail relay on Caribou's Floot app). */
  joinEndpoint: "https://cariboutuning.floot.app/_api/join",

  hatsSold: 0,
  hatsGoal: 25,
  fundFor: "Next part for the 350Z",

  products: [
    {
      id: "rope-hat",
      name: "Caribou Rope Hat",
      price: 35,
      status: "live",
      tag: "Drop 001",
      subtitle: "Richardson rope cap · White / Black",
      blurb: "Embroidered Caribou crest on a white Richardson rope cap. Made to order in San Antonio. Every hat funds the next part on the 350Z.",
      options: { Color: ["White / Black"] },
      images: [
        { src: PHOTOS.hatFront, label: "Front", contain: true },
        { src: PHOTOS.hatEngine, label: "On the VQ35" },
        { src: PHOTOS.hatSpoiler, label: "On the 350Z" },
        { src: PHOTOS.hatInterior, label: "Shotgun seat" },
      ],
      specs: [
        ["Cap", "Richardson rope cap, structured, mid-profile"],
        ["Front", "Cotton/poly twill, embroidered Caribou crest"],
        ["Back", "Mesh, adjustable snapback"],
        ["Rope", "Black"],
        ["Made by", "Stitch Monkeys, San Antonio TX (made to order)"],
        ["Ships", "About 7–10 business days"],
      ],
      /* checkout currently runs on the maker's order page */
      checkoutUrl: "https://caribou.deco-apparel.com/shop/view_product/25675061/Caribou-Tuning-Rope-Hat",
    },
  ],

  builds: [
    {
      id: "350z",
      name: "350Z",
      car: "2006 Nissan 350Z",
      role: "Project drift car",
      status: "In progress",
      img: PHOTOS.hero, pos: "38% 70%",
      summary: "The project. A 2006 350Z with a six-speed manual, being turned into a drift car one part at a time.",
      specs: [
        ["Chassis", "Nissan 350Z (Z33), 2006"],
        ["Engine", "VQ35DE 3.5L V6"],
        ["Transmission", "6-speed manual"],
        ["Role", "Project drift car"],
        ["Status", "In progress"],
      ],
      mods: [
        ["Suspension", "Coilovers"],
        ["Differential", "Welded diff"],
        ["Intake", "Cold air intake"],
        ["Exhaust", "Full exhaust"],
      ],
      gallery: [
        { src: PHOTOS.zNight, label: "Night" },
        
        { src: PHOTOS.zHelmet, label: "Strapped in" },
        { src: PHOTOS.zWalk, label: "Walkaround" },
        { src: PHOTOS.zDriver, label: "Dirt lot" },
        { src: PHOTOS.hatSpoiler, label: "Smoked tails" },
      ],
    },
    {
      id: "g37",
      name: "G37",
      car: "Infiniti G37 coupe",
      role: "Daily driver",
      status: "Daily",
      img: PHOTOS.g37Wall, pos: "50% 62%",
      summary: "The daily. A simple daily build on the VQ37 — wheels, lights, exhaust — and the car that gets driven to every meet.",
      specs: [
        ["Chassis", "Infiniti G37 coupe (V36)"],
        ["Engine", "VQ37VHR 3.7L V6"],
        ["Role", "Daily driver"],
        ["Status", "Simple daily build"],
      ],
      mods: [
        ["Wheels", "Aftermarket wheels"],
        ["Lighting", "Aftermarket headlights"],
        ["Exhaust", "Aftermarket exhaust"],
      ],
      gallery: [
        { src: PHOTOS.g37Rock, label: "With the Z" },
        { src: PHOTOS.g37Shell, label: "Fuel stop" },
        { src: PHOTOS.g37Austin, label: "Austin skyline" },
        { src: PHOTOS.fleet, label: "The lot", pos: "30% 50%" },
      ],
    },
  ],

  /* Meets & events — add one per line, e.g.
     { date: "2027-01-10", name: "Cars & Coffee", place: "San Antonio, TX", note: "Hats on hand", url: "https://..." } */
  meets: [],

};
