import assert from "node:assert/strict";
import test from "node:test";

const endpoint = new URL(
  "/api/graphql",
  process.env.TEST_URL ?? "http://localhost:3000",
);
const query = `query GetProperties($input: PropertiesInquiry!) {
  getProperties(input: $input) {
    list { _id propertyTitle propertyPrice }
    metaCounter { total }
  }
}`;
async function fetchPage(page, search = {}) {
  const input = {
    page,
    limit: 3,
    sort: "propertyPrice",
    direction: "ASC",
    search,
  };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { input } }),
  });
  return response.json();
}

test("price order and total across pages", async () => {
  const first = (await fetchPage(1)).data.getProperties;
  const second = (await fetchPage(2)).data.getProperties;
  const all = [...first.list, ...second.list];
  assert.equal(first.metaCounter[0].total, 6);
  assert.equal(new Set(all.map((h) => h._id)).size, 6);
  const prices = all.map((h) => h.propertyPrice);
  assert.deepEqual(
    prices,
    [...prices].sort((a, b) => a - b),
  );
});

test("filters combine and an empty saved list stays empty", async () => {
  const result = await fetchPage(1, { city: "Seoul", beds: 4 });
  assert.deepEqual(
    result.data.getProperties.list.map((h) => h.propertyTitle),
    ["Seorae Garden House"],
  );
  assert.deepEqual(
    (await fetchPage(1, { ids: [] })).data.getProperties.list,
    [],
  );
  assert.ok((await fetchPage(0)).errors.length);
});
