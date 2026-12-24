/* =========================================================================
   CARIBOU TUNING — SITE SETTINGS
   Everything you change day to day lives here: products, builds, meets,
   socials, photos and the build-fund meter. Edit, commit, and the site redeploys.
   ========================================================================= */
const P = (f) => `/photos/${f}`;

export const PHOTOS = {
  hero: P("z-sunset.jpg"),
  g37Wall: P("g37-wall.jpg"),
  /* Yard shoot: the G37 with a Mustang alongside. Used in the G37 gallery, not as the cover. */
  g37Yard: P("g37-yard.jpg"),
  /* Screenshots of the live ECU Lab app (v1.13, stock VQ35DE preset), taken Dec 2026. */
  labVe: P("lab-ve.jpg"), labSpark: P("lab-spark.jpg"), labDyno: P("lab-dyno.jpg"),
  labLive: P("lab-live.jpg"), labBuild: P("lab-build.jpg"),
  zNight: P("z-night.jpg"),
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
    /* Matthew's mission statement, word for word (Dec 2026). missionHead/missionTail split it for the Story page headline. */
    mission: "Caribou's mission is to revolutionize the tuning industry by bringing verified information to the average car builder.",
    missionHead: "Caribou's mission is to revolutionize the tuning industry",
    missionTail: "by bringing verified information to the average car builder.",
    intro: "Caribou Tuning is a small crew working on Nissan VQ cars after hours with whatever's in the toolbox, and helping other owners get more out of theirs. No shop. No sponsor. No excuses.",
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

  /* ---- Consulting. Consulting is Matthew's own service; these are what he offers.
     Matthew's call (Dec 2026): every consultation is free. ---- */
  services: [
    ["Tuning consultation", "We go through your car, your goals and your current tune together: what the tune should do, what hardware it takes, and what to watch for in your logs."],
    ["Performance consultation", "A parts plan for the power and reliability you want, within your budget: what to change, in what order, and what to skip."],
    ["Second opinion", "On a part you're about to buy, a build plan, a datalog, or a problem you can't track down."],
  ],
  /* Consulting FAQ: shown on /consulting and given to Google as FAQ data. Only write answers that are true today. */
  consultFaq: [
    ["How does a consultation work?", "Fill in the request form on this page, or email me with your car, what's been done to it and what you want from it. I reply with whether I can help and what comes next."],
    ["How much does it cost?", "Nothing. All consultations are free. Just email matt@cariboutuning.com or use the form on this page."],
    ["Do you only work on Nissans?", "My own cars are a VQ35DE 350Z and a VQ37VHR G37, so Nissan VQ platforms (350Z, G35, G37, 370Z, Q60) are where I know the most. If you drive something else, ask anyway. I'll tell you straight if it's outside what I know."],
    ["Can you look at my datalog?", "Yes. A datalog review is part of the second-opinion service. Tell me the car, the tune it's running and what you're seeing, and I'll reply with where to send the log file."],
    ["What should I send you?", "Year, model and engine; the mods it has now; the tune it's on, if any; what you want from the car; and roughly what you want to spend. The more you tell me, the straighter the answer."],
    ["Will you tell me if a part isn't worth it?", "Yes. I'll tell you when a part isn't worth the money, even if that means you buy nothing."],
  ],

  email: "matt@cariboutuning.com",
  location: "San Antonio, TX",
  /* The site address. When the new domain is live, change this one line (e.g. "https://cariboutuning.com");
     canonical links, the sitemap, social previews, IndexNow and the CNAME file all follow it. */
  url: "https://cariboutuning.com",

  socials: [
    { name: "YouTube", handle: "@cariboutuning", url: "https://www.youtube.com/@cariboutuning" },
    { name: "Instagram", handle: "@cariboutuning_", url: "https://www.instagram.com/cariboutuning_" },
    { name: "TikTok", handle: "@cariboutuning", url: "https://www.tiktok.com/@cariboutuning" },
    { name: "Discord", handle: "Join the server", url: "/discord/" },
    { name: "Email", handle: "matt@cariboutuning.com", url: "mailto:matt@cariboutuning.com" },
  ],
  youtubeUrl: "https://www.youtube.com/@cariboutuning",
  /* Discord. Every link on the site points at /discord/, a small page on this site that
     forwards to discordInvite. When an invite expires, paste the new one here and nothing
     else changes, including links already shared on Instagram, TikTok or YouTube.
     Discord reports this invite expiring 7 Jan 2027; swap in a "Never" invite here when you make one. */
  discordUrl: "/discord/",
  discordInvite: "https://discord.gg/QYD3fCuka",
  /* The public, playable ECU Lab: DNiev/ecu-lab's own GitHub Pages build, which publishes each
     reviewed release tag. Never point this at CaribouTuning/ecu-lab-edits-by-Caribou-: that fork
     is Matthew's staging area for test work and pull requests, not the public app. */
  ecuLabUrl: "https://dniev.github.io/ecu-lab/",
  /* ECU Lab source code: the main repository, DNiev/ecu-lab (MIT licence). Caribou's edits are
     made in its fork, CaribouTuning/ecu-lab-edits-by-Caribou-, and sent upstream. Matthew's call
     (Dec 2026): public links point at the main repository. */
  ecuLabRepo: "https://github.com/DNiev/ecu-lab",
  /** Email sign-ups are sent here (a small mail relay on Caribou's Floot app). */
  joinEndpoint: "https://cariboutuning.floot.app/_api/join",
  /** Consultation requests are emailed through the same relay (Reply-To is the visitor). */
  consultEndpoint: "https://cariboutuning.floot.app/_api/consult",

  hatsSold: 0,
  hatsGoal: 25,
  fundFor: "next 350Z part",

  products: [
    {
      id: "rope-hat",
      name: "Caribou Rope Hat",
      price: 35,
      /* "live" = for sale, "soldout" = shown as sold out with a notify-me signup.
         Sold out from Dec 2026 while direct payment is set up. Set back to "live" with a checkout link when it returns. */
      status: "soldout",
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
      ],
      checkoutUrl: "",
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
      seoTitle: "Nissan 350Z Drift Car Build — Mods & Specs",
      summary: "Built one part at a time, with every install filmed for the Garage Log.",
      modsLine: "Coilovers, welded diff, cold air intake, full exhaust",
      specs: [
        ["Chassis", "Nissan 350Z (Z33), 2006"],
        ["Engine", "VQ35DE 3.5L V6, Rev-Up"],
        ["Transmission", "6-speed manual"],
        /* Factory figures, from Nissan's 2006 350Z specifications (manual cars got the Rev-Up
           engine). Ratings are SAE crank figures, not measured on this car. */
        ["Bore × stroke", "95.5 × 81.4 mm, 3,498 cc"],
        ["Compression", "10.3:1"],
        ["Factory rating", "300 hp @ 6,400 rpm, 260 lb-ft @ 4,800 rpm"],
        ["Redline", "7,000 rpm"],
      ],
      /* The same factory figures, split into number and unit for the big-number strip on the build page. */
      factory: { by: "Nissan", rows: [["300", "hp", "@ 6,400 rpm"], ["260", "lb-ft", "@ 4,800 rpm"], ["7,000", "rpm", "Redline"], ["10.3", ":1", "Compression"]] },
      mods: [
        ["Suspension", "Coilovers"],
        ["Differential", "Welded", "/journal/welded-diff-350z/"],
        ["Intake", "Cold air intake", "/journal/cold-air-intake-350z/"],
        ["Exhaust", "Full system"],
      ],
      gallery: [
        { src: PHOTOS.zNight, label: "Night", pos: "40% 35%" },
        { src: PHOTOS.hero, label: "Dusk", pos: "42% 64%" },
        { src: PHOTOS.hatSpoiler, label: "Smoked tails", pos: "50% 25%" },
      ],
    },
    {
      id: "g37",
      name: "G37",
      car: "Infiniti G37 coupe",
      role: "Daily driver",
      status: "On the road",
      img: PHOTOS.g37Austin, pos: "60% 48%",
      seoTitle: "Infiniti G37 Coupe Build — Mods & Specs",
      summary: "Light bolt-ons on a VQ37VHR coupe. It's the car that gets driven to meets.",
      modsLine: "Aftermarket wheels, headlights and exhaust",
      specs: [
        ["Chassis", "Infiniti G37 coupe (V36)"],
        ["Engine", "VQ37VHR 3.7L V6"],
        /* Factory figures, from Infiniti's G37 coupe specifications. Not measured on this car. */
        ["Bore × stroke", "95.5 × 86.0 mm, 3,696 cc"],
        ["Compression", "11.0:1"],
        ["Valvetrain", "VVEL variable intake lift and duration"],
        ["Factory rating", "330 hp @ 7,000 rpm, 270 lb-ft @ 5,200 rpm"],
        ["Redline", "7,500 rpm"],
      ],
      factory: { by: "Infiniti", rows: [["330", "hp", "@ 7,000 rpm"], ["270", "lb-ft", "@ 5,200 rpm"], ["7,500", "rpm", "Redline"], ["11.0", ":1", "Compression"]] },
      mods: [
        ["Wheels", "Aftermarket"],
        ["Headlights", "Aftermarket"],
        ["Exhaust", "Aftermarket"],
      ],
      gallery: [
        { src: PHOTOS.g37Rock, label: "With the Z" },
        { src: PHOTOS.g37Shell, label: "Fuel stop" },
        { src: PHOTOS.g37Yard, label: "Yard shoot", pos: "70% 50%" },
        { src: PHOTOS.fleet, label: "The lot", pos: "30% 50%" },
        { src: PHOTOS.g37Wall, label: "Parked" },
      ],
    },
  ],

  /* Meets & events — add one per line, e.g.
     { date: "2027-01-10", name: "Cars & Coffee", place: "San Antonio, TX", note: "Hats on hand", url: "https://..." } */
  meets: [
    /* From River City Drift's flyer and ticket page (Dec 2026). Times are local (San Antonio).
       Each meet also gets an .ics calendar file at /meets/<date>.ics, written by scripts/postbuild.mjs. */
    {
      date: "2027-01-09", start: "09:00", end: "20:00",
      host: "River City Drift", title: "Mall Rats 3.0", name: "River City Drift: Mall Rats 3.0",
      venue: "Rolling Oaks Mall", place: "Rolling Oaks Mall, 16919 Nacogdoches Rd, San Antonio, TX",
      what: "Drifting, ride-alongs, vendors, food trucks and raffles.",
      tickets: "Driver tickets $150 from River City Drift. Spectators pay at the gate.",
      url: "https://rivercitydrift.bigcartel.com/product/mall-rats-30-drivers-ticket",
    },
  ],

};
