import assert from "node:assert/strict";
import test from "node:test";
import { print } from "graphql";
import {
  GET_AGENTS,
  GET_PROPERTIES,
  GET_PROPERTY,
} from "../apollo/user/query.ts";

const proxy = new URL(
  "/graphql",
  process.env.TEST_URL ?? "http://127.0.0.1:3000",
);
const nest = new URL(
  "/graphql",
  process.env.NESTAR_API_URL ?? "http://127.0.0.1:3007",
);
async function request(url, document, variables) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: print(document), variables }),
  });
  assert.equal(response.status, 200);
  const { data, errors } = await response.json();
  assert.equal(errors, undefined);
  return data;
}
const input = {
  page: 1,
  limit: 5,
  sort: "createdAt",
  direction: "DESC",
  search: {},
};
test("Apollo listing query returns the same IDs and count as NestJS", async () => {
  const [direct, viaNext] = await Promise.all(
    [nest, proxy].map((url) => request(url, GET_PROPERTIES, { input })),
  );
  const { list, metaCounter } = viaNext.getProperties;
  assert.deepEqual(metaCounter, direct.getProperties.metaCounter);
  assert.deepEqual(
    list.map((h) => h.id),
    direct.getProperties.list.map((h) => h.id),
  );
  if (list.length) {
    const { getProperty } = await request(proxy, GET_PROPERTY, {
      id: list[0].id,
    });
    assert.equal(getProperty.id, list[0].id);
  }
});
test("NestJS accepts combined catalog filters", async () => {
  const search = {
    locationList: ["SEOUL"],
    typeList: ["APARTMENT"],
    bedsList: [2],
    roomsList: [3],
    pricesRange: { start: 0, end: 1000000 },
    squaresRange: { start: 0, end: 200 },
    periodsRange: {
      start: "2020-01-01T00:00:00.000Z",
      end: "9999-12-31T23:59:59.999Z",
    },
    options: ["propertyRent"],
  };
  const { getProperties } = await request(proxy, GET_PROPERTIES, {
    input: { ...input, search },
  });
  for (const home of getProperties.list) {
    assert.equal(home.city, "SEOUL");
    assert.equal(home.type, "APARTMENT");
    assert.equal(home.beds, 2);
    assert.ok(home.rent);
  }
});
test("Agents are served by NestJS", async () => {
  const { getAgents } = await request(proxy, GET_AGENTS, { page: 1, limit: 3 });
  assert.ok(Array.isArray(getAgents.list));
});
