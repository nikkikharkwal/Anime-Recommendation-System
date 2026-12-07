import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { rank } from "./engine.ts";
import shows from "./catalog.json" with { type: "json" };
import pairs from "./pairs.json" with { type: "json" };
test("unique IDs and poster coverage", () => {
  assert.equal(new Set(shows.map((a) => a.id)).size, shows.length);
  for (const a of shows) assert.ok(existsSync("public/art/" + a.id + ".webp"));
});
test("stable ranking independent of input order", () =>
  assert.deepEqual(
    rank(shows, { 20: 9 }, pairs),
    rank([...shows].reverse(), { 20: 9 }, pairs),
  ));
test("rated titles excluded", () =>
  assert.ok(
    rank(shows, { 20: 10, 1: 1 }, pairs).every((a) => ![1, 20].includes(a.id)),
  ));
test("new title gets explained genre matches", () =>
  assert.match(rank(shows, { 52991: 10 }, pairs)[0].why, /Frieren/));
test("low ratings penalise similar titles", () =>
  assert.ok(rank(shows, { 52991: 1 }, pairs).at(-1).value < 0));
test("pair strength changes order in either direction", () => {
  const a = shows
    .slice(0, 3)
    .map((x, i) => ({ ...x, id: i + 1, tags: ["Drama"] }));
  assert.equal(rank(a, { 2: 10 }, { "1-2": 0.1, "2-3": 0.9 })[0].id, 3);
});
test("cold start sorts by catalogue score", () =>
  assert.equal(
    rank(shows, {}, pairs)[0].score,
    Math.max(...shows.map((a) => a.score)),
  ));
