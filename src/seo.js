/* Search-engine titles, descriptions and structured data for every page. */
import { site } from "./config";
import { ARTICLES, ALL_ARTICLES, findArticle } from "./journal";
export { ARTICLES };

const BRAND = "Caribou Tuning";
const ORG = {
  "@type": "Organization", "@id": `${site.url}/#org`, name: BRAND, alternateName: ["Caribou", "CaribouTuning", "Caribou Tuning San Antonio"], url: `${site.url}/`,
  email: site.email, logo: `${site.url}/crest-512.png`, image: `${site.url}/crest-512.png`, description: "Built from the garage. Built for legacy. A one-person Nissan VQ tuning, consulting and apparel brand from San Antonio, Texas, named after the C-7A Caribou.", slogan: "Built from the garage. Built for legacy.",
  areaServed: { "@type": "City", name: "San Antonio, TX" },
  sameAs: site.socials.filter((s) => s.url && s.url.startsWith("http")).map((s) => s.url),
  founder: { "@id": `${site.url}/#founder` },
  knowsAbout: ["Car tuning", "ECU tuning", "Engine management", "Nissan VQ35DE", "Nissan VQ37VHR", "Nissan 350Z", "Infiniti G37", "Drifting"],
};

/* The person behind the site and the Journal: one identity that every page and article points to. */
const FOUNDER = { "@type": "Person", "@id": `${site.url}/#founder`, name: "Matthew Pease", jobTitle: "Founder", url: `${site.url}/story/`,
  worksFor: { "@id": `${site.url}/#org` }, sameAs: site.socials.filter((s) => s.url && s.url.startsWith("http")).map((s) => s.url),
  knowsAbout: ["ECU tuning", "Engine management", "Nissan VQ engines", "Nissan 350Z", "Infiniti G37"] };

export function metaFor(path, videos = []) {
  const p = path.replace(/\/+$/, "") || "/";
  const seg = p.split("/").filter(Boolean);
  const t = (s) => `${s} | ${BRAND}`;
  if (p === "/") return { title: `${BRAND} — Built from the garage. Built for legacy. | Nissan VQ Tuning, San Antonio TX`, description: "Caribou Tuning, San Antonio TX: bringing verified information back to car culture so you can build in your own garage without paying for gatekept information. Tuning and performance consultation, the free ECU Lab tuning simulator, Nissan 350Z and G37 builds, and the Garage Log." };
  if (p === "/shop") return { title: t("Shop — Car Culture Apparel"), description: "Caribou Tuning apparel, made to order in San Antonio, TX. Drop 001: the Caribou rope hat, $35. Every hat funds the next part on the 350Z." };
  if (seg[0] === "shop" && seg[1]) { const x = site.products.find((q) => q.id === seg[1]); if (x) return { title: t(`${x.name} — $${x.price}`), description: `${x.blurb} $${x.price}, made to order in San Antonio, TX.` }; }
  if (p === "/builds") return { title: t("Builds — Nissan 350Z Drift Project & Infiniti G37"), description: "The Caribou Tuning builds: a 2006 Nissan 350Z project drift car (VQ35DE) and an Infiniti G37 daily (VQ37VHR). Specs, mod lists and photos." };
  if (seg[0] === "builds" && seg[1]) { const b = site.builds.find((q) => q.id === seg[1]); if (b) return { title: t(b.seoTitle || `${b.car} — Mods & Specs`), description: `${b.car}, ${b.role.toLowerCase()}. ${b.summary} Mods: ${b.modsLine.charAt(0).toLowerCase() + b.modsLine.slice(1)}.` }; }
  if (p === "/garage-log") return { title: t("Garage Log — Car Tuning Videos"), description: "Every Caribou Tuning video: builds, tuning, the 350Z and G37, and the ECU Lab simulator. Newest first." };
  if (seg[0] === "garage-log" && seg[1]) { const v = videos.find((q) => q.id === seg[1]); const n = v && (v.short ? "Garage Log short" : v.title); return { title: t(n || "Garage Log episode"), description: v ? (v.short ? "A short from the Caribou Tuning Garage Log." : `Watch "${v.title}" from the Caribou Tuning Garage Log.`) : "A Caribou Tuning Garage Log video.", noindex: !!(v && v.short) }; }
  if (p === "/ecu-lab") return { title: t("ECU Lab — Free ECU Tuning Simulator"), description: "ECU Lab is a free ECU tuning simulator that runs in your browser. Tune fuel, spark and VE tables on the Nissan VQ35DE, VQ35HR, BMW N54 and B58 or VW EA888, make a dyno pull, read what went wrong, and run the quarter mile. Real physics, no horsepower sliders." };
  if (p === "/meets") return { title: t("Car Meets — San Antonio, TX"), description: "Where to find Caribou Tuning, the cars and the hats at car meets around San Antonio, TX. Dates go up here and on Instagram." };
  if (p === "/consulting") return { title: t("Tuning & Performance Consulting — San Antonio, TX"), description: "One-on-one car tuning consultation, performance consultation and advice from Caribou Tuning in San Antonio, TX. Nissan VQ focus: 350Z, G37 and more. Send a request or email to ask." };
  if (p === "/story") return { title: t("Our Story and Mission — Built from the garage. Built for legacy."), description: "Why it's called Caribou: named after the C-7A Caribou cargo plane the founder's grandfather flew in Vietnam. The mission, the values and the one-person operation behind the Nissan VQ builds in San Antonio, TX." };
  if (p === "/journal") return { title: t("Journal — Car Tuning Articles & Research"), description: "Articles from Caribou Tuning on ECU tuning, engine management, Nissan VQ engines and the 350Z and G37 builds. Plain explanations, no gatekeeping.", noindex: ARTICLES.length === 0 };
  if (seg[0] === "journal" && seg[1]) { const a = findArticle(seg[1]); if (a) return { title: t(a.title), description: a.description, noindex: a.draft, article: a }; }
  if (p === "/privacy") return { title: t("Privacy Policy"), description: "What the Caribou Tuning website collects, where it goes and how to have it removed. No ads, no analytics trackers, no cookies of our own." };
  if (p === "/thanks") return { title: t("Thanks for joining"), description: "You're on the Caribou Tuning list.", noindex: true };
  return { title: t("Page not found"), description: "That page doesn't exist.", noindex: true };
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
      offers: { "@type": "Offer", price: x.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/MadeToOrder", url, seller: { "@id": `${site.url}/#org` } } });
  }
  if (seg[0] === "garage-log" && seg[1]) {
    const v = videos.find((q) => q.id === seg[1]);
    if (v) out.push({ "@type": "VideoObject", name: v.short ? "Garage Log short" : v.title, description: v.short ? "A short from the Caribou Tuning Garage Log." : `"${v.title}" from the Caribou Tuning Garage Log.`, thumbnailUrl: v.thumb, uploadDate: v.published, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}`, publisher: { "@id": `${site.url}/#org` } });
  }
  if (seg[0] === "journal" && seg[1]) {
    const a = findArticle(seg[1]);
    if (a) out.push({ "@type": "BlogPosting", headline: a.title, description: a.description, datePublished: a.date, dateModified: a.updated || a.date, url, mainEntityOfPage: url, articleSection: a.category, image: a.image ? site.url + a.image : `${site.url}/crest-512.png`, author: { "@id": `${site.url}/#founder` }, publisher: { "@id": `${site.url}/#org` } });
  }
  if (p === "/consulting") out.push(...site.services.map(([n, d]) => ({ "@type": "Service", name: n, description: d, serviceType: n, provider: { "@id": `${site.url}/#org` }, areaServed: { "@type": "City", name: "San Antonio, TX" } })), {
    "@type": "FAQPage", mainEntity: site.consultFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  });
  if (p === "/ecu-lab") out.push({ "@type": "SoftwareApplication", name: "ECU Lab", applicationCategory: "SimulationApplication", operatingSystem: "Web browser", url: site.ecuLabUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${site.url}/#org` } });
  if (seg.length > 1) out.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` }, { "@type": "ListItem", position: 2, name: seg[0].replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()), item: `${site.url}/${seg[0]}/` }, { "@type": "ListItem", position: 3, name: metaFor(p, videos).title.split(" | ")[0], item: url }] });
  return { "@context": "https://schema.org", "@graph": out };
}

export function routesFor(videos = []) {
  return ["/", "/shop", ...site.products.map((x) => `/shop/${x.id}`), "/builds", ...site.builds.map((b) => `/builds/${b.id}`), "/garage-log", ...videos.map((v) => `/garage-log/${v.id}`), "/ecu-lab", "/journal", ...ALL_ARTICLES.map((a) => `/journal/${a.slug}`), "/meets", "/consulting", "/story", "/privacy", "/thanks"];
}
