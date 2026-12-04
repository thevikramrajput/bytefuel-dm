import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("example campaigns", () => {
  const files = readdirSync("examples").filter((f) => f.endsWith(".json"));
  const base = JSON.parse(readFileSync("examples/create-campaign.json", "utf8"));

  it.each(files)("%s has the same fields as the base example and ships disabled", (file) => {
    const doc = JSON.parse(readFileSync(`examples/${file}`, "utf8"));
    expect(Object.keys(doc).sort()).toEqual(Object.keys(base).sort());
    expect(doc.enabled).toBe(false);
    expect(doc.buttonPayload.startsWith(`${doc.id}:`)).toBe(true);
  });

  it("keeps real tokens out of examples", () => {
    for (const file of files) {
      expect(readFileSync(`examples/${file}`, "utf8")).not.toMatch(/IG[A-Za-z0-9]{40,}|EAA[A-Za-z0-9]{30,}/);
    }
  });
});
