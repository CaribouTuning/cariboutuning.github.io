/* Search-engine titles, descriptions and structured data for every page. */
import { site } from "./config";
import { ARTICLES, ALL_ARTICLES, findArticle } from "./journal";
export { ARTICLES };

const BRAND = "Caribou Tuning";
const ORG = {
  "@type": "Organization", "@id": `${site.url}/#org`, name: BRAND, alternateName: ["Caribou", "CaribouTuning", "Caribou Tuning San Antonio"], url: `${site.url}/`,
  email: site.email, logo: `${site.url}/crest-512.png`, image: `${site.url}/crest-512.png`, description: "Built from the garage. Built for legacy. A garage-built Nissan VQ tuning, consulting and apparel brand from San Antonio, Texas, named after the C-7A Caribou.", slogan: "Built from the garage. Built for legacy.",
  areaServed: [{ "@type": "City", name: "San Antonio", containedInPlace: { "@type": "State", name: "Texas" } }, { "@type": "Country", name: "United States" }],
  sameAs: site.socials.filter((s) => s.url && s.url.startsWith("http")).map((s) => s.url),
  founder: { "@id": `${site.url}/#founder` },
  knowsAbout: ["Car tuning", "ECU tuning", "Engine management", "Nissan VQ35DE", "Nissan VQ37VHR", "Nissan 350Z", "Infiniti G37", "Drifting"],
};

/* The person behind the site and the Journal: one identity that every page and article points to. */
const FOUNDER = { "@type": "Person", "@id": `${site.url}/#founder`, name: "Matthew Pease", jobTitle: "Founder", url: `${site.url}/story/`,
  worksFor: { "@id": `${site.url}/#org` }, sameAs: site.socials.filter((s) => s.url && s.url.startsWith("http")).map((s) => s.url),
  knowsAbout: ["ECU tuning", "Engine management", "Nissan VQ engines", "Nissan 350Z", "Infiniti G37"] };

/* Google shows about 155-160 characters of a description; longer ones are cut at a word with "…". */
const clip = (d) => (d.length <= 158 ? d : d.slice(0, d.lastIndexOf(" ", 155)).replace(/[,;:.\s—-]+$/, "") + "…");

export function metaFor(path, videos = []) {
  const m = metaRaw(path, videos);
  return { ...m, description: clip(m.description) };
}

function metaRaw(path, videos = []) {
  const p = path.replace(/\/+$/, "") || "/";
  const seg = p.split("/").filter(Boolean);
  const t = (s) => (s.length + BRAND.length + 3 > 60 ? s : `${s} | ${BRAND}`); // keep titles inside what Google shows (about 60 characters)
  if (p === "/") return { title: `${BRAND} | Nissan VQ Tuning & Consulting, San Antonio`, description: "Nissan VQ tuning and performance consulting from San Antonio, TX. Verified information, the free ECU Lab tuning simulator, and the 350Z and G37 builds." };
  if (p === "/shop") return { title: t("Shop — Car Culture Apparel"), description: "Caribou Tuning gear from San Antonio, TX. Drop 001, the Caribou rope hat, is sold out. Stickers and new drops are on the way." };
  if (seg[0] === "shop" && seg[1]) { const x = site.products.find((q) => q.id === seg[1]); if (x) return x.status === "live" ? { title: t(`${x.name} — $${x.price}`), description: `${x.blurb} $${x.price}, made to order in San Antonio, TX.` } : { title: t(`${x.name} — Sold Out`), description: `${x.blurb} Sold out; get notified when the next run drops.` }; }
  if (p === "/builds") return { title: t("Builds — Nissan 350Z Drift Project & Infiniti G37"), description: "The Caribou Tuning builds: a 2006 Nissan 350Z project drift car (VQ35DE) and an Infiniti G37 daily (VQ37VHR). Specs, mod lists and photos." };
  if (seg[0] === "builds" && seg[1]) { const b = site.builds.find((q) => q.id === seg[1]); if (b) return { title: t(b.seoTitle || `${b.car} — Mods & Specs`), description: `${b.car}, ${b.role.toLowerCase()}. ${b.summary} Mods: ${b.modsLine.charAt(0).toLowerCase() + b.modsLine.slice(1)}.` }; }
  if (p === "/garage-log") return { title: t("Garage Log — Car Tuning Videos"), description: "Every Caribou Tuning video: builds, tuning, the 350Z and G37, and the ECU Lab simulator. Newest first." };
  if (seg[0] === "garage-log" && seg[1]) { const v = videos.find((q) => q.id === seg[1]); const day = v && new Date(v.published).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Chicago" }); return { title: t(v ? (v.short ? `Short: ${v.title}` : v.title) : "Garage Log episode"), description: v ? `${v.short ? "A short" : "An episode"} from the Caribou Tuning Garage Log, posted ${day}: "${v.title}". Nissan VQ builds, tuning and drifting from San Antonio, TX.` : "A Caribou Tuning Garage Log video.", noindex: !!(v && v.short) }; }
  if (p === "/ecu-lab") return { title: t("ECU Lab — Free Engine Physics & ECU Tuning Simulator"), description: "A free engine-physics simulator and ECU emulator in your browser. Tune fuel, spark and VE tables on 13 real engines and see why a dyno pull made what it made." };
  if (p === "/meets") return { title: t("Car Meets — San Antonio, TX"), description: "Where to find Caribou Tuning and the cars at car meets around San Antonio, TX. Dates go up here and on Instagram." };
  if (p === "/consulting") return { title: t("Tuning & Performance Consulting — San Antonio, TX"), description: "Free one-on-one tuning and performance consulting from Caribou Tuning in San Antonio, TX. Nissan VQ focus (350Z, G35, G37), and other cars are welcome to ask." };
  if (p === "/story") return { title: t("Our Story — Built from the garage. Built for legacy."), description: "Named after the C-7A Caribou cargo plane the founder's grandfather flew in Vietnam. The mission and values behind Caribou Tuning in San Antonio, TX." };
  if (p === "/journal") return { title: t("Journal — Car Tuning Articles & Research"), description: "Articles from Caribou Tuning on ECU tuning, engine management, Nissan VQ engines and the 350Z and G37 builds. Plain explanations, no gatekeeping.", noindex: ARTICLES.length === 0 };
  if (seg[0] === "journal" && seg[1]) { const a = findArticle(seg[1]); if (a) return { title: t(a.title), description: a.description, noindex: a.draft, article: a }; }
  if (p === "/how-we-verify") return { title: t("How We Verify — Sources, Dyno Sheets and Simulations"), description: "What verified means at Caribou Tuning: every number labelled factory, measured or simulated, sources on every article, and full dyno sheets." };
  if (p === "/privacy") return { title: t("Privacy Policy"), description: "What the Caribou Tuning website collects, where it goes and how to have it removed. No ads, no analytics trackers, no cookies of our own." };
  if (p === "/thanks") return { title: t("Thanks for joining"), description: "You're on the Caribou Tuning list: new drops, build updates and meet dates from San Antonio, TX.", noindex: true };
  return { title: t("Page not found"), description: "That page doesn't exist. Head back to Caribou Tuning for the builds, the Journal, ECU Lab and free tuning consulting.", noindex: true };
}

export function schemaFor(path, videos = []) {
  const p = path.replace(/\/+$/, "") || "/";
  const seg = p.split("/").filter(Boolean);
  const url = `${site.url}${p === "/" ? "/" : p + "/"}`;
  const out = [ORG, FOUNDER];
  if (p === "/") out.push({ "@type": "WebSite", "@id": `${site.url}/#site`, name: BRAND, url: `${site.url}/`, publisher: { "@id": `${site.url}/#org` } });
  if (seg[0] === "shop" && seg[1]) {
    const x = site.products.find((q) => q.id === seg[1]);
    if (x) out.push({ "@type": "Product", name: x.name, description: x.blurb, image: x.images.map((i) => site.url + i.src), brand: { "@type": "Brand", name: BRAND },
      offers: { "@type": "Offer", price: x.price.toFixed(2), priceCurrency: "USD", availability: x.status === "live" ? "https://schema.org/MadeToOrder" : "https://schema.org/OutOfStock", url, seller: { "@id": `${site.url}/#org` } } });
  }
  if (seg[0] === "garage-log" && seg[1]) {
    const v = videos.find((q) => q.id === seg[1]);
    if (v) out.push({ "@type": "VideoObject", name: v.title, description: `${v.short ? "A short" : "An episode"} from the Caribou Tuning Garage Log: "${v.title}".`, thumbnailUrl: v.thumb, uploadDate: v.published, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, publisher: { "@id": `${site.url}/#org` } });
  }
  if (seg[0] === "journal" && seg[1]) {
    const a = findArticle(seg[1]);
    if (a) out.push({ "@type": "BlogPosting", headline: a.title, description: a.description, datePublished: a.date, dateModified: a.updated || a.date, url, mainEntityOfPage: url, articleSection: a.category, /* the 1200px-wide share card first: Google Discover wants a large, wide image */ image: [`${site.url}/og/journal-${a.slug}.jpg`, ...(a.image ? [site.url + a.image] : [])], author: { "@id": `${site.url}/#founder` }, publisher: { "@id": `${site.url}/#org` } });
  }
  if (p === "/consulting") out.push(...site.services.map(([n, d]) => ({ "@type": "Service", name: n, description: d, serviceType: n, provider: { "@id": `${site.url}/#org` }, areaServed: [{ "@type": "City", name: "San Antonio", containedInPlace: { "@type": "State", name: "Texas" } }, { "@type": "Country", name: "United States" }] })), {
    "@type": "FAQPage", mainEntity: site.consultFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  if (p === "/ecu-lab") out.push({ "@type": "SoftwareApplication", name: "ECU Lab", applicationCategory: "SimulationApplication", operatingSystem: "Web browser", url: site.ecuLabUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${site.url}/#org` } });
  if (seg.length > 1) out.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name: seg[0].replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()), item: `${site.url}/${seg[0]}/` }, { "@type": "ListItem", position: 3, name: metaFor(p, videos).title.split(" | ")[0], item: url }] });
  return { "@context": "https://schema.org", "@graph": out };
}

export function routesFor(videos = []) {
  return ["/", "/shop", ...site.products.map((x) => `/shop/${x.id}`), "/builds", ...site.builds.map((b) => `/builds/${b.id}`), "/garage-log", ...videos.map((v) => `/garage-log/${v.id}`), "/ecu-lab", "/journal", ...ALL_ARTICLES.map((a) => `/journal/${a.slug}`), "/meets", "/consulting", "/story", "/how-we-verify", "/privacy", "/thanks"];
}
