import { describe, expect, it } from "vitest";
import { displayName, findUser, isValidEmail, shippingLabel, type User } from "../src/users.js";

const ada: User = {
  id: "u1",
  name: "Ada",
  email: "ada@example.com",
  address: { line1: "1 High St", city: "Leeds", postcode: "ls1 1aa" },
};
const noAddress: User = { id: "u2", name: " ", email: "guest@example.com" };

describe("users", () => {
  it("finds users by id", () => {
    expect(findUser([ada, noAddress], "u2")).toBe(noAddress);
    expect(findUser([ada], "nope")).toBeUndefined();
  });

  it("falls back to email for blank names", () => {
    expect(displayName(ada)).toBe("Ada");
    expect(displayName(noAddress)).toBe("guest@example.com");
  });

  it("builds shipping labels", () => {
    expect(shippingLabel(ada)).toBe("Ada\n1 High St\nLeeds LS1 1AA");
    expect(shippingLabel(noAddress)).toBe("guest@example.com\n(no address on file)");
  });

  it("validates emails", () => {
    expect(isValidEmail("ada@example.com")).toBe(true);
    expect(isValidEmail("not an email")).toBe(false);
  });
});
