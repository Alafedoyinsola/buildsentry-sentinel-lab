import { describe, expect, it } from "vitest";
import { add } from "../src/logic/math.js";

describe("add", () => {
  it("returns the sum of two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("supports negative values", () => {
    expect(add(-2, 5)).toBe(3);
  });
});
