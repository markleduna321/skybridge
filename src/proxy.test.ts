import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "./proxy";

describe("legacy domain handling", () => {
  it("returns Gone for the retired domain and its www host", () => {
    for (const host of [
      "skybridgebposolutions.com",
      "www.skybridgebposolutions.com",
    ]) {
      const response = proxy(new NextRequest(`https://${host}/`));
      expect(response.status).toBe(410);
    }
  });
});
