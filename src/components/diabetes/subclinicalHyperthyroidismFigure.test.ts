import { describe, expect, it } from "vitest";
import {
  SUBCLINICAL_HYPERTHYROIDISM_ALT,
  SUBCLINICAL_HYPERTHYROIDISM_ID,
  SUBCLINICAL_HYPERTHYROIDISM_TITLE,
} from "./SubclinicalHyperthyroidismFigure";

describe("subclinical hyperthyroidism figure", () => {
  it("uses the stable anchor and heading", () => {
    expect(SUBCLINICAL_HYPERTHYROIDISM_ID).toBe("subclinical-hyperthyroidism");
    expect(SUBCLINICAL_HYPERTHYROIDISM_TITLE).toBe("Subclinical hyperthyroidism");
  });

  it("alt text covers labs, differentials, grades, workup and the ATA source", () => {
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/TSH low \(<0\.4 mIU\/L\)/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/free T4 and free T3 normal/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/Graves' disease/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/toxic multinodular goitre/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/toxic adenoma/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/levothyroxine over-replacement/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/non-thyroidal illness/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/first trimester/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/biotin assay interference/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/Grade 1 \(mild\) TSH 0\.1–0\.4 mIU\/L/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/Grade 2 \(severe\) TSH <0\.1 mIU\/L/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/atrial fibrillation/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/bone loss/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/4–6 weeks/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/holding biotin 48–72 h/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/TRAb \/ TSI/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/thyroid ultrasound or RAIU/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/age \(>65\)/i);
    expect(SUBCLINICAL_HYPERTHYROIDISM_ALT).toMatch(/Ross et al\., Thyroid 2016/i);
  });
});
