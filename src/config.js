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
    /* Matthew's mission statement, word for word. missionHead/missionTail split it for the Story page headline. */
    mission: "The mission is to bring verified information back to car culture so the average car guy can go back to building in his own garage and not have to pay for gatekept information!",
    missionHead: "The mission is to bring verified information back to car culture",
    missionTail: "so the average car guy can go back to building in his own garage and not have to pay for gatekept information!",
    intro: "Caribou Tuning is one builder working on Nissan VQ cars after hours with whatever's in the toolbox, and helping other owners get more out of theirs. No shop. No sponsor. No excuses.",
    nameTitle: "Named after a workhorse.",
    nameStory: [
      "My grandfather flew the C-7A Caribou in Vietnam, a rugged, unglamorous cargo plane built to land on dirt strips nobody else could use. It wasn't the fastest thing in the sky. It just got the job done where it counted.",
      "That's the whole idea. I'm not building show cars with a sponsor's money. I'm building real cars, the hard way, because it's the only way I've got.",
      "Caribou started with one beat-up Z and one guy who wouldn't shut up about it. It's still that. Now you can ride along.",
    ],
    nameBy: "Matthew Pease, founder",
    plane: [["Aircraft", "C-7A Caribou"], ["Manufacturer", "de Havilland Canada"], ["First flight", "1958"], ["Engines", "Two Pratt & Whitney R-2000 radials"]],
    oneOfUs: "If you've ever bought a car you couldn't afford to fix, and fixed it anyway, you're already one of us.",
    values: [
      ["Built, not bought", "Every part on these cars is paid for out of pocket or by apparel sales."],
      ["Out in the open", "The wins, the stripped bolts and the 2 a.m. parts runs all end up on camera. What I learn, you learn."],
      ["Straight answers", "I only claim what I can back up, and I'll tell you when a part isn't worth the money."],
    ],
  },

  /* ---- Consulting. Caribou is a one-person operation; these are the services Matthew offers.
     No prices are listed because none have been set; enquiries go to the email below. ---- */
  services: [
    ["Tuning consultation", "We go through your car, your goals and your current tune together: what the tune should do, what hardware it takes, and what to watch for in your logs."],
    ["Performance consultation", "A parts plan for the power and reliability you want, within your budget: what to change, in what order, and what to skip."],
    ["Second opinion", "On a part you're about to buy, a build plan, a datalog, or a problem you can't track down."],
  ],

  email: "cariboutuning@gmail.com",
  location: "San Antonio, TX",
  /* The site address. When the new domain is live, change this one line (e.g. "https://cariboutuning.com");
     canonical links, the sitemap, social previews, IndexNow and the CNAME file all follow it. */
  url: "https://cariboutuning.github.io",

  socials: [
    { name: "YouTube", handle: "@cariboutuning", url: "https://www.youtube.com/@cariboutuning" },
    { name: "Instagram", handle: "@cariboutuning_", url: "https://www.instagram.com/cariboutuning_" },
    { name: "TikTok", handle: "@cariboutuning", url: "https://www.tiktok.com/@cariboutuning" },
    /* Discord: the old invite (5QKmkx6N4) expired. Put a never-expiring invite link here and every Discord link comes back. */
    { name: "Discord", handle: "Join the server", url: "" },
    { name: "Email", handle: "cariboutuning@gmail.com", url: "mailto:cariboutuning@gmail.com" },
  ],
  youtubeUrl: "https://www.youtube.com/@cariboutuning",
  discordUrl: "",
  ecuLabUrl: "https://cariboutuning.github.io/ecu-lab-edits-by-Caribou-/",
  /** Email sign-ups are sent here (a small mail relay on Caribou's Floot app). */
  joinEndpoint: "https://cariboutuning.floot.app/_api/join",

  hatsSold: 0,
  hatsGoal: 25,
  fundFor: "next 350Z part",

  products: [
    {
      id: "rope-hat",
      name: "Caribou Rope Hat",
      price: 35,
      status: "live",
      tag: "Drop 001",
      subtitle: "Richardson rope cap · White / Black",
      blurb: "Embroidered Caribou crest on a white Richardson rope cap. Every hat sold funds the next part on the 350Z.",
      options: { Color: ["White / Black"] },
      images: [
        { src: PHOTOS.hatFront, label: "Front", contain: true },
        { src: PHOTOS.hatEngine, label: "On the VQ35" },
        { src: PHOTOS.hatSpoiler, label: "On the 350Z" },
        { src: PHOTOS.hatInterior, label: "Shotgun seat" },
      ],
      specs: [
        ["Cap", "Richardson rope cap, structured, mid-profile"],
        ["Front", "Cotton/poly twill"],
        ["Back", "Mesh, adjustable snapback"],
        ["Rope", "Black"],
        ["Made by", "Stitch Monkeys, San Antonio, TX"],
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
      seoTitle: "2006 Nissan 350Z Drift Project — Mods & Specs",
      summary: "Built one part at a time, with every install filmed for the Garage Log.",
      modsLine: "Coilovers, welded diff, cold air intake, full exhaust",
      specs: [
        ["Chassis", "Nissan 350Z (Z33), 2006"],
        ["Engine", "VQ35DE 3.5L V6"],
        ["Transmission", "6-speed manual"],
      ],
      mods: [
        ["Suspension", "Coilovers"],
        ["Differential", "Welded"],
        ["Intake", "Cold air intake"],
        ["Exhaust", "Full system"],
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
      status: "On the road",
      img: PHOTOS.g37Wall, pos: "50% 62%",
      seoTitle: "Infiniti G37 Coupe Daily Driver — Mods & Specs",
      summary: "Light bolt-ons on a VQ37VHR coupe. It's the car that gets driven to meets.",
      modsLine: "Aftermarket wheels, headlights and exhaust",
      specs: [
        ["Chassis", "Infiniti G37 coupe (V36)"],
        ["Engine", "VQ37VHR 3.7L V6"],
      ],
      mods: [
        ["Wheels", "Aftermarket"],
        ["Headlights", "Aftermarket"],
        ["Exhaust", "Aftermarket"],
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
