export type Sex = "female" | "male" | "";

export interface DexaIntake {
  sex: Sex;
  age: string;
  postmenopausal: boolean;
  menopausalTransition: boolean;
  discontinuingEstrogen: boolean;
  lowBodyWeight: boolean;
  priorFracture: boolean;
  highRiskMedication: boolean;
  boneLossCondition: boolean;
  consideringTherapy: boolean;
  onTherapy: boolean;
  boneLossWouldChangeManagement: boolean;
  hasDiabetes: boolean;
  adultFractureHistory: boolean;
  substantialOrRapidWeightLoss: boolean;
  frequentHypoglycemia: boolean;
  diabetesDurationOver10Years: boolean;
  insulinTzdOrSulfonylurea: boolean;
  a1cOver8: boolean;
  neuropathyRetinopathyOrNephropathy: boolean;
  frequentFalls: boolean;
  prednisoneOver2_5mgFor3Months: boolean;
}

export const INITIAL_DEXA_INTAKE: DexaIntake = {
  sex: "",
  age: "",
  postmenopausal: false,
  menopausalTransition: false,
  discontinuingEstrogen: false,
  lowBodyWeight: false,
  priorFracture: false,
  highRiskMedication: false,
  boneLossCondition: false,
  consideringTherapy: false,
  onTherapy: false,
  boneLossWouldChangeManagement: false,
  hasDiabetes: false,
  adultFractureHistory: false,
  substantialOrRapidWeightLoss: false,
  frequentHypoglycemia: false,
  diabetesDurationOver10Years: false,
  insulinTzdOrSulfonylurea: false,
  a1cOver8: false,
  neuropathyRetinopathyOrNephropathy: false,
  frequentFalls: false,
  prednisoneOver2_5mgFor3Months: false,
};

export const DIABETES_DXA_RISK_FACTORS = [
  {
    key: "substantialOrRapidWeightLoss",
    label: "Substantial or rapid weight loss",
    newIn2027: true,
  },
  { key: "frequentHypoglycemia", label: "Frequent hypoglycemia", newIn2027: false },
  { key: "diabetesDurationOver10Years", label: "Diabetes duration >10 years", newIn2027: false },
  {
    key: "insulinTzdOrSulfonylurea",
    label: "Use of insulin, thiazolidinediones, or sulfonylureas",
    newIn2027: false,
  },
  { key: "a1cOver8", label: "A1C >8%", newIn2027: false },
  {
    key: "neuropathyRetinopathyOrNephropathy",
    label: "Peripheral or autonomic neuropathy, retinopathy, or nephropathy",
    newIn2027: false,
  },
  { key: "frequentFalls", label: "Frequent falls", newIn2027: false },
  {
    key: "prednisoneOver2_5mgFor3Months",
    label: "Prednisone >2.5 mg/day for ≥3 months",
    newIn2027: false,
  },
] as const satisfies ReadonlyArray<{
  key: keyof DexaIntake;
  label: string;
  newIn2027: boolean;
}>;

export type DexaResult = { indicated: boolean; reasons: string[] };

function diabetesRiskFactorLabels(intake: DexaIntake): string[] {
  const labels: string[] = [];
  if (intake.adultFractureHistory || intake.priorFracture) {
    labels.push("History of fracture in adulthood");
  }
  for (const factor of DIABETES_DXA_RISK_FACTORS) {
    if (intake[factor.key] === true) {
      labels.push(factor.newIn2027 ? `${factor.label} (New in 2027)` : factor.label);
    }
  }
  return labels;
}

function diabetesEligibleForRiskPathway(intake: DexaIntake, age: number, hasAge: boolean): boolean {
  // "Postmenopausal women and men aged ≥50 years": menopause qualifies women at any age;
  // men qualify from age 50.
  if (intake.sex === "female" && intake.postmenopausal) return true;
  if (intake.sex === "male" && hasAge && age >= 50) return true;
  return false;
}

function diabetesPathwayLead(intake: DexaIntake): string {
  if (intake.sex === "female" && intake.postmenopausal) {
    return "Postmenopausal woman with diabetes";
  }
  return "Man aged ≥50 years with diabetes";
}

export function evaluateDexa(intake: DexaIntake): DexaResult | null {
  const age = parseFloat(intake.age);
  const hasAge = !isNaN(age);
  if (!intake.sex && !hasAge) return null;

  const reasons: string[] = [];
  const hasRiskFactor =
    intake.lowBodyWeight ||
    intake.priorFracture ||
    intake.highRiskMedication ||
    intake.boneLossCondition;
  const hasClinicalRiskFactor =
    intake.lowBodyWeight || intake.priorFracture || intake.highRiskMedication;

  if (intake.sex === "female" && hasAge && age >= 65) {
    reasons.push("All women aged 65 years or older");
  }
  if (intake.sex === "male" && hasAge && age >= 70) {
    reasons.push("All men aged 70 years or older");
  }
  if (intake.sex === "female" && intake.postmenopausal && hasAge && age < 65 && hasRiskFactor) {
    reasons.push("Postmenopausal woman under 65 with risk factor for low bone mass");
  }
  if (intake.sex === "female" && intake.menopausalTransition && hasClinicalRiskFactor) {
    reasons.push("Woman during menopausal transition with clinical fracture risk factor");
  }
  if (intake.sex === "female" && intake.discontinuingEstrogen && hasRiskFactor) {
    reasons.push("Discontinuing estrogen with a standard indication for BMD testing");
  }
  if (intake.sex === "male" && hasAge && age < 70 && hasRiskFactor) {
    reasons.push("Man under 70 with risk factor for low bone mass");
  }
  if (intake.priorFracture) {
    reasons.push("Fragility fracture");
  }
  if (intake.boneLossCondition) {
    reasons.push("Disease or condition associated with low bone mass or bone loss");
  }
  if (intake.highRiskMedication) {
    reasons.push("Medication associated with low bone mass or bone loss");
  }
  if (intake.consideringTherapy) {
    reasons.push("Being considered for pharmacologic osteoporosis therapy");
  }
  if (intake.onTherapy) {
    reasons.push(
      "Currently receiving pharmacologic osteoporosis therapy (monitor treatment effect)",
    );
  }
  if (intake.boneLossWouldChangeManagement) {
    reasons.push("Demonstration of bone loss would alter management");
  }

  if (intake.hasDiabetes && hasAge && age >= 65) {
    reasons.push("Adult with diabetes aged ≥65 years, regardless of additional risk factors");
  }

  if (intake.hasDiabetes && diabetesEligibleForRiskPathway(intake, age, hasAge)) {
    const matched = diabetesRiskFactorLabels(intake);
    if (matched.length > 0) {
      const lead = diabetesPathwayLead(intake);
      for (const factor of matched) {
        reasons.push(`${lead}: ${factor}`);
      }
    }
  }

  return { indicated: reasons.length > 0, reasons };
}
