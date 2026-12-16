import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn class merging utility", () => {
  it("merges conditional classes and resolves conflicting Tailwind tokens", () => {
    expect(cn("px-2 py-1", false && "hidden", "px-4")).toBe("py-1 px-4");
  });
});
