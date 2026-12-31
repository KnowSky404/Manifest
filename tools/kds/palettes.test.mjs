import test from "node:test";
import assert from "node:assert/strict";
import { catalog, css, library } from "./palettes.js";

function luminance(hex) {
  return hex
    .slice(1)
    .match(/../g)
    .map((s) => parseInt(s, 16) / 255)
    .reduce(
      (sum, c, i) =>
        sum +
        [0.2126, 0.7152, 0.0722][i] *
          (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4),
      0,
    );
}
const roles =
  "canvas surface border ink muted primary onPrimary selected".split(" ");
for (const [id, p] of Object.entries({
  ...catalog.palettes,
  paper: library.palettes.paper,
})) {
  test(id, () => {
    assert.match(id, /^[a-z]+$/);
    if (id !== "paper") {
      assert.ok(catalog.references[p.family]?.url.startsWith("https://"));
      assert.equal(p.product, catalog.palettes[p.family].product);
      assert.equal(p.status, p.family === id ? "baseline" : "candidate");
    }
    const result = css(id, p);
    for (const theme of ["light", "dark"]) {
      const values = p[theme];
      assert.deepEqual(Object.keys(values), roles);
      for (const [name, color] of Object.entries(values)) {
        assert.match(color, /^#[0-9A-F]{6}$/);
        assert.ok(
          result.includes(
            "--kds-" +
              name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) +
              ": " +
              color +
              ";",
          ),
        );
      }
      for (const [a, b] of [
        ["ink", "surface"],
        ["muted", "canvas"],
        ["onPrimary", "primary"],
        ["primary", "selected"],
        ["muted", "surface"],
        ["ink", "canvas"],
      ]) {
        const x = luminance(values[a]),
          y = luminance(values[b]);
        assert.ok(
          (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) >= 4.5,
          theme + " " + a + " / " + b,
        );
      }
    }
  });
}

test("palette keys, ramps and product usage", () => {
  const items = Object.values(library.palettes);
  assert.equal(items.length, 10);
  assert.deepEqual(
    new Set(items.filter((p) => p.id !== "paper").map((p) => p.legacyKey)),
    new Set(Object.keys(catalog.palettes)),
  );
  assert.deepEqual(
    items.filter((p) => p.usage.length).map((p) => p.id),
    ["forest", "iris", "mist", "paper"],
  );
  for (const p of items) {
    const source = catalog.palettes[p.legacyKey];
    assert.equal(library.palettes[p.id], p);
    assert.equal(new Set(p.ramp).size, 5);
    for (const color of p.ramp) assert.match(color, /^#[0-9A-F]{6}$/);
    if (p.id === "paper") {
      assert.equal(p.usage[0].url, "https://ziteng.li/");
      assert.equal(p.example, "blog");
      continue;
    }
    assert.deepEqual(p.light, source.light);
    assert.deepEqual(p.dark, source.dark);
    assert.ok(css(p.id, p).includes('[data-kds="' + p.id + '"]'));
    assert.deepEqual(
      p.usage.map((u) => u.product),
      source.status === "baseline" ? [source.product] : [],
    );
  }
});

import { palettes as english, references } from "./english.js";
import { svg, ico } from "./favicon.js";

test("English copy covers each palette and linked product", () => {
  assert.deepEqual(
    Object.keys(english).sort(),
    Object.keys(library.palettes).sort(),
  );
  for (const p of Object.values(library.palettes)) {
    const copy = english[p.id];
    for (const key of [
      "caption",
      "guide",
      "mood",
      ...(p.usage.length ? ["scope", "note"] : []),
    ])
      assert.ok(copy[key]?.trim(), p.id + " " + key);
    assert.ok(references[p.example]?.trim(), p.example);
  }
});
test("favicon has a vector mark and a 32 px PNG in its ICO fallback", () => {
  assert.match(svg, /viewBox="0 0 32 32"/);
  const b = Buffer.from(ico, "base64");
  assert.deepEqual([...b.subarray(0, 8)], [0, 0, 1, 0, 1, 0, 32, 32]);
  const offset = b.readUInt32LE(18);
  assert.equal(b.readUInt32LE(14) + offset, b.length);
  assert.equal(b.readUInt32BE(offset), 0x89504e47);
  assert.equal(b.readUInt32BE(offset + 16), 32);
  assert.equal(b.readUInt32BE(offset + 20), 32);
});
