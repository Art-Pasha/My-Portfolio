import { describe, expect, it } from "vitest";
import { getUiStrings, UI_DICTIONARY } from "@/lib/i18n";

function flattenKeys(obj: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") {
      return flattenKeys(value as Record<string, unknown>, next);
    }
    return [next];
  });
}

describe("i18n dictionary completeness (EN & UA)", () => {
  it("has identical keys across EN and UA", () => {
    const enKeys = flattenKeys(UI_DICTIONARY.en as unknown as Record<string, unknown>).sort();
    const uaKeys = flattenKeys(UI_DICTIONARY.ua as unknown as Record<string, unknown>).sort();
    expect(uaKeys).toEqual(enKeys);
  });

  it("contains non-empty strings for all UI labels", () => {
    for (const locale of ["en", "ua"] as const) {
      const ui = getUiStrings(locale);
      const values = Object.values(ui).flatMap((group) =>
        Object.values(group as Record<string, string>)
      );
      for (const value of values) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
