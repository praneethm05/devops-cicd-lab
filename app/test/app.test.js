const test = require("node:test");
const assert = require("node:assert");
const { health, page } = require("../app");

test("health returns ok", () => {
  assert.strictEqual(health().status, "ok");
});

test("page shows the app title", () => {
  assert.match(page(), /CI\/CD Demo App/);
});
