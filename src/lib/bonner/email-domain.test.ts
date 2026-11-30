import { describe, expect, it } from "vitest";
import { isSpelmanEmail } from "./email-domain";

describe("isSpelmanEmail", () => {
  it("accepts @spelman.edu", () => expect(isSpelmanEmail(" Amara@Spelman.edu ")).toBe(true));
  it("rejects other domains", () => {
    expect(isSpelmanEmail("a@gmail.com")).toBe(false);
    expect(isSpelmanEmail("a@spelman.edu.evil.com")).toBe(false);
    expect(isSpelmanEmail("a@notspelman.edu")).toBe(false);
  });
});
