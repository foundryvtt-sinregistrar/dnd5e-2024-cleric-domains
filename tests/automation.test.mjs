import assert from "node:assert/strict";
import test from "node:test";
import { CONTENT_ITEMS } from "../data/index.mjs";
import { FEATURES } from "../scripts/automation/constants.mjs";
import { featureIs } from "../scripts/automation/utils.mjs";
test("automation identifies features by stable identifier", () => {
  assert.equal(featureIs({ item: { system: { identifier: FEATURES.wrath } } }, FEATURES.wrath), true);
  assert.equal(featureIs({ item: { system: { identifier: "other" } } }, FEATURES.wrath), false);
});

test("Wrath of the Storm offers either damage type with half damage on a successful save", () => {
  const wrath = CONTENT_ITEMS.find(item => item.system.identifier === FEATURES.wrath);
  const [activity] = Object.values(wrath.system.activities);
  assert.equal(activity.save.ability, "dex");
  assert.deepEqual(activity.damage, {
    onSave: "half",
    parts: [{ number: 2, denomination: 8, types: ["lightning", "thunder"] }]
  });
  assert.equal(activity.consumption.targets[0].type, "itemUses");
});

test("Stormborn exposes a cost-free reminder activity", () => {
  const stormborn = CONTENT_ITEMS.find(item => item.system.identifier === FEATURES.stormborn);
  const [activity] = Object.values(stormborn.system.activities);
  assert.equal(activity.type, "utility");
  assert.equal(activity.activation.type, "special");
  assert.deepEqual(activity.consumption.targets, []);
  assert.deepEqual(stormborn.effects, []);
});
