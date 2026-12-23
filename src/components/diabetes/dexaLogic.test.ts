import { describe, expect, it } from "vitest";
import {
  DIABETES_DXA_RISK_FACTORS,
  INITIAL_DEXA_INTAKE,
  evaluateDexa,
  type DexaIntake,
} from "./dexaLogic";

function intake(overrides: Partial<DexaIntake> = {}): DexaIntake {
  return { ...INITIAL_DEXA_INTAKE, ...overrides };
}

const RISK_CASES: Array<{
  name: string;
  patch: Partial<DexaIntake>;
  reason: string;
}> = [
  {
    name: "history of fracture in adulthood",
    patch: { adultFractureHistory: true },
    reason: "History of fracture in adulthood",
  },
  {
    name: "Substantial or rapid weight loss — New in 2027",
    patch: { substantialOrRapidWeightLoss: true },
    reason: "Substantial or rapid weight loss (New in 2027)",
  },
  {
    name: "frequent hypoglycemia",
    patch: { frequentHypoglycemia: true },
    reason: "Frequent hypoglycemia",
  },
  {
    name: "diabetes duration >10 years",
    patch: { diabetesDurationOver10Years: true },
    reason: "Diabetes duration >10 years",
  },
  {
    name: "insulin, thiazolidinediones, or sulfonylureas",
    patch: { insulinTzdOrSulfonylurea: true },
    reason: "Use of insulin, thiazolidinediones, or sulfonylureas",
  },
  { name: "A1C >8%", patch: { a1cOver8: true }, reason: "A1C >8%" },
  {
    name: "neuropathy, retinopathy, or nephropathy",
    patch: { neuropathyRetinopathyOrNephropathy: true },
    reason: "Peripheral or autonomic neuropathy, retinopathy, or nephropathy",
  },
  { name: "frequent falls", patch: { frequentFalls: true }, reason: "Frequent falls" },
  {
    name: "prednisone >2.5 mg/day for ≥3 months",
    patch: { prednisoneOver2_5mgFor3Months: true },
    reason: "Prednisone >2.5 mg/day for ≥3 months",
  },
];

describe("evaluateDexa diabetes indications", () => {
  it("indicates DXA for an adult with diabetes aged ≥65 years regardless of additional risk factors", () => {
    const woman = evaluateDexa(intake({ sex: "female", age: "65", hasDiabetes: true }));
    expect(woman?.indicated).toBe(true);
    expect(woman?.reasons).toContain(
      "Adult with diabetes aged ≥65 years, regardless of additional risk factors",
    );

    const man = evaluateDexa(intake({ sex: "male", age: "72", hasDiabetes: true }));
    expect(man?.indicated).toBe(true);
    expect(man?.reasons).toContain(
      "Adult with diabetes aged ≥65 years, regardless of additional risk factors",
    );
  });

  it("does not apply the diabetes ≥65 rule when diabetes is off", () => {
    const man = evaluateDexa(intake({ sex: "male", age: "66", hasDiabetes: false }));
    expect(man?.indicated).toBe(false);
    expect(man?.reasons).not.toContain(
      "Adult with diabetes aged ≥65 years, regardless of additional risk factors",
    );
  });

  it.each(RISK_CASES)(
    "indicates DXA for a postmenopausal woman with diabetes and $name",
    ({ patch, reason }) => {
      const result = evaluateDexa(
        intake({
          sex: "female",
          age: "58",
          postmenopausal: true,
          hasDiabetes: true,
          ...patch,
        }),
      );
      expect(result?.indicated).toBe(true);
      expect(result?.reasons).toContain(`Postmenopausal woman with diabetes: ${reason}`);
    },
  );

  it.each(RISK_CASES)(
    "indicates DXA for a man aged ≥50 with diabetes and $name",
    ({ patch, reason }) => {
      const result = evaluateDexa(
        intake({
          sex: "male",
          age: "50",
          hasDiabetes: true,
          ...patch,
        }),
      );
      expect(result?.indicated).toBe(true);
      expect(result?.reasons).toContain(`Man aged ≥50 years with diabetes: ${reason}`);
    },
  );

  it("indicates DXA for a postmenopausal woman under 50 with diabetes and a risk factor", () => {
    const result = evaluateDexa(
      intake({
        sex: "female",
        age: "46",
        postmenopausal: true,
        hasDiabetes: true,
        frequentHypoglycemia: true,
      }),
    );
    expect(result?.indicated).toBe(true);
    expect(result?.reasons).toContain("Postmenopausal woman with diabetes: Frequent hypoglycemia");
  });

  it("does not trigger the man ≥50 diabetes rule for a man younger than 50", () => {
    const result = evaluateDexa(
      intake({
        sex: "male",
        age: "49",
        hasDiabetes: true,
        substantialOrRapidWeightLoss: true,
        frequentHypoglycemia: true,
        diabetesDurationOver10Years: true,
        insulinTzdOrSulfonylurea: true,
        a1cOver8: true,
        neuropathyRetinopathyOrNephropathy: true,
        frequentFalls: true,
        prednisoneOver2_5mgFor3Months: true,
        adultFractureHistory: true,
      }),
    );
    expect(result?.indicated).toBe(false);
    expect(result?.reasons.join(" ")).not.toMatch(/Man aged ≥50 years with diabetes/);
  });

  it("does not apply diabetes risk-factor rules to a premenopausal woman under 65", () => {
    const result = evaluateDexa(
      intake({
        sex: "female",
        age: "55",
        postmenopausal: false,
        hasDiabetes: true,
        frequentFalls: true,
      }),
    );
    expect(result?.indicated).toBe(false);
  });

  it("does not apply diabetes risk factors when diabetes is off", () => {
    const result = evaluateDexa(
      intake({
        sex: "male",
        age: "55",
        hasDiabetes: false,
        frequentHypoglycemia: true,
      }),
    );
    expect(result?.indicated).toBe(false);
  });

  it("treats prior fragility fracture as history of fracture in adulthood for the diabetes pathway", () => {
    const result = evaluateDexa(
      intake({
        sex: "male",
        age: "54",
        hasDiabetes: true,
        priorFracture: true,
      }),
    );
    expect(result?.reasons).toContain(
      "Man aged ≥50 years with diabetes: History of fracture in adulthood",
    );
  });

  it("preserves existing ISCD indications", () => {
    expect(evaluateDexa(intake({ sex: "female", age: "65" }))?.reasons).toContain(
      "All women aged 65 years or older",
    );
    expect(evaluateDexa(intake({ sex: "male", age: "70" }))?.reasons).toContain(
      "All men aged 70 years or older",
    );
    expect(
      evaluateDexa(intake({ priorFracture: true, sex: "male", age: "40" }))?.reasons,
    ).toContain("Fragility fracture");
  });

  it("lists every diabetes-specific risk factor used by the checker", () => {
    expect(DIABETES_DXA_RISK_FACTORS.map((f) => f.label)).toEqual([
      "Substantial or rapid weight loss",
      "Frequent hypoglycemia",
      "Diabetes duration >10 years",
      "Use of insulin, thiazolidinediones, or sulfonylureas",
      "A1C >8%",
      "Peripheral or autonomic neuropathy, retinopathy, or nephropathy",
      "Frequent falls",
      "Prednisone >2.5 mg/day for ≥3 months",
    ]);
    expect(DIABETES_DXA_RISK_FACTORS[0]?.newIn2027).toBe(true);
  });
});
