import { describe, expect, it } from "vitest";
import { MENOPAUSE_HORMONE_THERAPY_ALT } from "./MenopauseApp";

describe("menopause hormone therapy figure", () => {
  it("alt text keeps the first-line rule and the age and time-since-menopause window", () => {
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/hormone therapy first-line for appropriate symptomatic patients/i);
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/younger than 60 or within 10 years of menopause/i);
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/nonhormonal medications first for hot flashes and night sweats/i);
  });

  it("alt text maps uterine status to the regimen", () => {
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/Uterus intact: estrogen plus progestogen/i);
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/No uterus: estrogen alone/i);
  });

  it("alt text names the 2026 ACP and FDA changes and the residual risk warning", () => {
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/2026 ACP guideline strongly recommends hormone therapy first-line/i);
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/boxed warnings of six hormone therapy products/i);
    expect(MENOPAUSE_HORMONE_THERAPY_ALT).toMatch(/does not mean hormone therapy is risk-free/i);
  });
});
