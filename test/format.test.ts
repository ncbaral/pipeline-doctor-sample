import { describe, expect, it } from "vitest";
import { formatMoney, pluralize, truncate } from "../src/format.js";

describe("format", () => {
  it("formats money", () => {
    expect(formatMoney(1234.5)).toBe("£1,234.50");
  });

  it("pluralizes", () => {
    expect(pluralize(1, "item")).toBe("1 item");
    expect(pluralize(3, "item")).toBe("3 items");
    expect(pluralize(2, "box", "boxes")).toBe("2 boxes");
  });

  it("truncates long text", () => {
    expect(truncate("short", 10)).toBe("short");
    expect(truncate("a longer sentence", 8)).toBe("a longe…");
  });
});
