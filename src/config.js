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
  crew: P("crew.jpg"),
  hatFront: P("hat-front.jpg"),
  hatEngine: P("hat-engine.jpg"),
  hatSpoiler: P("hat-spoiler.jpg"),
  hatInterior: P("hat-interior.jpg"),
};

export const site = {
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
      summary: "The daily. A simple daily build on the VQ37 — wheels, lights, exhaust — and the car that gets the crew to every meet.",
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

  crew: [
    ["Matthew Pease", "Founder"],
    ["Julian Cantu", "Head Engineer"],
    ["Hayden Nieto", "Head Mechanic"],
    ["Brennen \"Batman\" Noblett", "Marketing & Brand"],
  ],
};
