import { describe, expect, it } from "vitest";
import { formatMoney } from "../src/format.js";

function fetchRate(currency: string): Promise<number> {
  const latency = 20 + Math.random() * 60;
  return new Promise((resolve) => setTimeout(() => resolve(currency === "EUR" ? 1.17 : 1), latency));
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`timed out after ${ms}ms`)), ms)),
  ]);
}

describe("rates", () => {
  it("converts a price using the live rate", async () => {
    const rate = await withTimeout(fetchRate("EUR"), 50);
    expect(formatMoney(10 * rate, "EUR")).toBe("€11.70");
  });
});
