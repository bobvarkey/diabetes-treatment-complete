import comparison from "@/assets/hypogonadism-comparison.png.asset.json";
import { SectionCard, KeyRow, Callout } from "./shared";
import ClinicalReferenceFigure from "./ClinicalReferenceFigure";

export default function HypogonadismGuidance() {
  return (
    <div className="space-y-4">
      <SectionCard id="male-hypogonadism" title="Male hypogonadism" collapsible={false}>
        <KeyRow k="Organic hypogonadism" v="Irreversible hypothalamic–pituitary–testicular (HPT) pathology. Testosterone replacement is established treatment when the diagnosis is confirmed and treatment is appropriate." />
        <KeyRow k="Functional hypogonadism" v="Symptoms and low testosterone associated with obesity, type 2 diabetes or ageing, without identifiable HPT-axis pathology. Health optimisation remains the gold-standard management strategy." />
        <KeyRow k="Sexual function" v="Large trials and an individual patient data meta-analysis report modest, statistically significant improvements with testosterone in men with functional hypogonadism." />
        <KeyRow k="Cardiovascular and prostate safety" v="Trials have not shown increased short-term to medium-term cardiovascular or prostate cancer risks in the studied populations. This does not establish long-term safety or safety for every patient." />
        <KeyRow k="Bone and metabolic outcomes" v="Testosterone can improve bone mineral density and insulin sensitivity. Evidence is insufficient to establish safe and effective use for fracture prevention or type 2 diabetes prevention." />
        <Callout tone="warning" title="Before testosterone treatment">
          Confirm compatible symptoms and consistently low testosterone on repeat morning testing; assess LH/FSH and reversible causes. Review fertility goals, contraindications and monitoring with the treating clinician. Testosterone suppresses spermatogenesis; do not use it as fertility treatment or as a substitute for established fracture or diabetes prevention.
        </Callout>
      </SectionCard>
      <ClinicalReferenceFigure src={comparison.url} title="Organic versus functional hypogonadism" width={626} height={473}
        alt="Comparison of organic and functional or late-onset male hypogonadism. Organic features include reduced facial and pubic hair, unexplained anaemia, gynaecomastia, low bone mineral density, testes smaller than 15 mL each and low muscle mass, with markedly reduced total and free testosterone. Functional features include central adiposity, usually normal facial hair, testicular volume and pubic hair, sometimes pseudogynaecomastia, reduced SHBG and low testosterone. The illustration contrasts greater testosterone-treatment benefit in organic disease with greater lifestyle benefit in functional disease; these are teaching patterns, not diagnostic criteria." />
      <SectionCard id="hypogonadism-evidence" title="Evidence summary" collapsible={false}>
        <p className="text-sm leading-relaxed">Organic male hypogonadism due to irreversible hypothalamic–pituitary–testicular (HPT) pathology is easily diagnosed and treated with testosterone-replacement therapy. However, controversy surrounds the global practice of prescribing testosterone to symptomatic men with low testosterone and non-gonadal factors reducing health status, such as obesity, type 2 diabetes, and ageing (ie, functional hypogonadism), but without identifiable HPT axis pathology. Health optimisation remains the gold-standard management strategy. Nevertheless, in the last decade large clinical trials and an individual patient data meta-analysis of smaller clinical trials confirmed that testosterone therapy induces modest, yet statistically significant, improvements in sexual function without increasing short-term to medium-term cardiovascular or prostate cancer risks in men with functional hypogonadism. Although testosterone improves bone mineral density and insulin sensitivity in these men, trials from the last decade suggest insufficient evidence to determine the safety and effectiveness of use of this hormone for the prevention of fractures or type 2 diabetes.</p>
        <p className="mt-3 text-xs text-muted-foreground">User-supplied educational summary and comparison figure; publication citation was not provided. Individual assessment and local guidelines govern treatment.</p>
      </SectionCard>
    </div>
  );
}