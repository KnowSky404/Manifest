import test from "node:test";
import assert from "node:assert/strict";
import { catalog, css } from "./palettes.js";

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
for (const [id, p] of Object.entries(catalog.palettes)) {
  test(id, () => {
    assert.match(id, /^[a-z]+$/);
    assert.ok(catalog.references[p.family]?.url.startsWith("https://"));
    assert.equal(p.product, catalog.palettes[p.family].product);
    assert.equal(p.status, p.family === id ? "baseline" : "candidate");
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
