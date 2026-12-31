import directoryShot from "./cases/directory.webp";
import forestShot from "./cases/forest.webp";
import indigoShot from "./cases/indigo.webp";
import irisShot from "./cases/iris.webp";
import jadeShot from "./cases/jade.webp";
import ledgerShot from "./cases/ledger.webp";
import mistShot from "./cases/mist.webp";
import paperShot from "./cases/paper.webp";
import englishGuide from "../../docs/DESIGN_SYSTEM.md";
import englishWeb from "../../docs/WEB_DESIGN.md";
import { palettes, references } from "./english.js";
import { svg, ico } from "./favicon.js";
import design from "./design.html";
import guide from "../../docs/DESIGN_SYSTEM.zh-CN.md";
import webGuide from "../../docs/WEB_DESIGN.zh-CN.md";
import { catalog, css, library } from "./palettes.js";
import page from "./index.html";
import second from "./round-2.html";
import seventh from "./round-7.html";
import sixth from "./round-6.html";
import fifth from "./round-5.html";
import fourth from "./round-4.html";
import third from "./round-3.html";

const shots = new Map([
  ["/cases/directory.webp", directoryShot],
  ["/cases/forest.webp", forestShot],
  ["/cases/indigo.webp", indigoShot],
  ["/cases/iris.webp", irisShot],
  ["/cases/jade.webp", jadeShot],
  ["/cases/ledger.webp", ledgerShot],
  ["/cases/mist.webp", mistShot],
  ["/cases/paper.webp", paperShot],
]);
const styles = Object.fromEntries(
  Object.entries(library.palettes).map(([id, p]) => [id, css(id, p)]),
);
const sections = (guide) =>
  guide
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const [name, ...lines] = section.trim().split("\n");
      return [
        name,
        lines
          .filter(
            (l) =>
              l &&
              !l.startsWith("| ---") &&
              !l.startsWith("| 场景") &&
              !l.startsWith("| Scenario"),
          )
          .map((l) =>
            l.startsWith("| ")
              ? l
                  .split("|")
                  .filter(Boolean)
                  .map((c) => c.trim())
                  .join(" · ")
              : l.replace(/^- /, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          )
          .join("\n\n"),
      ];
    });
const home = design.replace("__KDS_DATA__", () =>
  JSON.stringify({
    ...library,
    english: {
      rules: sections(englishGuide),
      web: sections(englishWeb),
      palettes,
      references,
    },
    baseline:
      guide.match(/共享基线 · ([0-9.]+)/)?.[1]?.replace(/\.$/, "") ?? "",
    styles,
    rules: sections(guide),
    web: sections(webGuide),
  }).replaceAll("<", "\\u003c"),
);
// These positions define the persisted A–I answers independently of gallery sorting.
const surveyKeys = [
  "forest",
  "iris",
  "mist",
  "ochre",
  "lagoon",
  "coral",
  "graphite",
  "linen",
  "ink",
];
const controls = sixth.replace("__KDS_CONTROLS__", () =>
  JSON.stringify(
    surveyKeys.map((id) => {
      const { title, ramp, light } = library.palettes[id];
      return { id, title, ramp, light: { primary: light.primary } };
    }),
  ).replaceAll("<", "\\u003c"),
);
const colorSurvey = fifth.replace("__KDS_FAMILIES__", () =>
  JSON.stringify(
    surveyKeys
      .map((id) => library.palettes[id])
      .map(({ title, ramp, light, dark }) => ({
        title,
        ramp,
        light,
        dark,
      })),
  ).replaceAll("<", "\\u003c"),
);
const pages = new Map([
  ["/", home],
  ["/round-1", page],
  ["/round-2", second],
  ["/round-3", third],
  ["/round-4", fourth],
  ["/round-5", colorSurvey],
  ["/round-6", controls],
  ["/round-7", seventh],
]);
for (const [path, html] of pages) {
  pages.set(
    path,
    html.replace(
      "<title>",
      '<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg"><title>',
    ),
  );
}
export default {
  fetch(request) {
    if (!["GET", "HEAD"].includes(request.method))
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    const path = new URL(request.url).pathname.replace(/\/$/, "") || "/";
    if (shots.has(path))
      return new Response(request.method === "HEAD" ? null : shots.get(path), {
        headers: {
          "Content-Type": "image/webp",
          "Cache-Control": "public, max-age=3600",
          "X-Content-Type-Options": "nosniff",
        },
      });
    if (path === "/favicon.svg" || path === "/favicon.ico") {
      const vector = path.endsWith(".svg");
      return new Response(
        request.method === "HEAD"
          ? null
          : vector
            ? svg
            : Uint8Array.from(atob(ico), (c) => c.charCodeAt(0)),
        {
          headers: {
            "Content-Type": vector ? "image/svg+xml" : "image/x-icon",
            "Cache-Control": "public, max-age=86400",
            "X-Content-Type-Options": "nosniff",
            "Content-Security-Policy": "default-src 'none'",
          },
        },
      );
    }
    let body = pages.get(path),
      type = "text/html";
    if (path === "/palettes.json") {
      body = JSON.stringify(catalog, null, 2);
      type = "application/json";
    }
    if (path === "/library.json") {
      body = JSON.stringify(library, null, 2);
      type = "application/json";
    }
    const item = path.match(/^\/library\/([a-z]+)\.(json|css)$/);
    if (item && Object.hasOwn(library.palettes, item[1])) {
      const [, slug, ext] = item;
      type = ext === "css" ? "text/css" : "application/json";
      body =
        ext === "css"
          ? styles[slug]
          : JSON.stringify(
              { version: library.version, ...library.palettes[slug] },
              null,
              2,
            );
    }
    const match = path.match(/^\/palettes\/([a-z]+)\.(json|css)$/);
    if (match && Object.hasOwn(catalog.palettes, match[1])) {
      const [, id, ext] = match;
      type = ext === "css" ? "text/css" : "application/json";
      body =
        ext === "css"
          ? css(id, catalog.palettes[id])
          : JSON.stringify(
              { version: catalog.version, id, ...catalog.palettes[id] },
              null,
              2,
            );
    }
    if (!body) return new Response(null, { status: 404 });
    return new Response(request.method === "HEAD" ? null : body, {
      headers: {
        "Content-Type": type + "; charset=utf-8",
        "Cache-Control": "no-store",
        "Content-Security-Policy":
          "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  },
};
