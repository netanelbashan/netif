import { describe, expect, it } from "vitest";
import { SITE } from "@/lib/site";

describe("Business identity", () => {
  it("uses the official Hebrew business name", () => {
    expect(SITE.name).toBe("בשן דיגיטל");
  });
  it("uses the official English business name", () => {
    expect(SITE.nameEn).toBe("Bashan Digital");
  });
});