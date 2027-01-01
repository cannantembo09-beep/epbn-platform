import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

const app = createApp();

before(async () => {
  await new Promise<void>((resolve) => app.listen(0, "127.0.0.1", resolve));
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    app.close((error) => (error ? reject(error) : resolve()));
  });
});

function getAddress(): string {
  const address = app.address();
  assert.ok(address && typeof address !== "string");
  return `http://127.0.0.1:${address.port}`;
}

test("GET /health reports the service as healthy", async () => {
  const response = await fetch(`${getAddress()}/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("unknown paths return 404", async () => {
  const response = await fetch(`${getAddress()}/missing`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not found" });
});

test("non-GET requests return 405 and advertise the allowed method", async () => {
  const response = await fetch(`${getAddress()}/health`, { method: "POST" });

  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
});
