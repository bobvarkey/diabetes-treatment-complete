import formulations from "@/assets/menopause-vaginal-estrogen-formulations.png.asset.json";
import { Callout, KeyRow, SectionCard } from "./shared";
import ClinicalReferenceFigure from "./ClinicalReferenceFigure";

export default function MenopauseApp() {
  return (
    <div className="space-y-4">
      <SectionCard id="menopause-gsm" title="Genitourinary syndrome of menopause (GSM)" collapsible={false}>
        <KeyRow k="Symptoms" v="Vaginal dryness, vulvar symptoms, urinary frequency and incontinence, dyspareunia, and recurrent urinary tract infections (UTIs)." />
        <KeyRow k="Prevalence" v="More than 50% of perimenopausal and postmenopausal women experience GSM, related to declining systemic estrogen levels." />
        <KeyRow k="Primary care" v="Screen for vaginal, vulvar, urinary and sexual symptoms; primary care clinicians are often the first point of contact for diagnosis and management." />
      </SectionCard>

      <SectionCard id="menopause-vaginal-estrogen" title="Vaginal estrogen" collapsible={false}>
        <KeyRow k="Symptom improvement" v="60%–80% subjective improvement reported by users.¹" />
        <KeyRow k="Recurrent UTIs" v="58% decrease in a meta-analysis of randomized clinical trials: relative risk 0.42 (95% CI, 0.30–0.59).²" />
        <KeyRow k="Preparation choice" v="All vaginal estrogen preparations are similarly effective; patient preference and cost should guide choice.⁵" />
        <KeyRow k="Assess benefit" v="A 2- to 3-month trial for all formulations to assess maximum benefit." />
        <KeyRow k="Duration" v="The supplied guidance supports indefinite continuation when appropriate, with individualized clinical assessment and ongoing review." />
        <Callout tone="warning" title="Individual treatment review">
          This guidance is not a guarantee of safety for every patient. Assess unexplained vaginal bleeding before treatment, and individualize decisions for patients with a history of estrogen-dependent cancer. Verify doses and suitability against the local formulary.
        </Callout>
      </SectionCard>

      <ClinicalReferenceFigure
        src={formulations.url}
        title="Vaginal estrogen formulations"
        width={1963}
        height={692}
        alt="Vaginal estrogen formulations table comparing brand names, doses, dosing schedules, estimated monthly costs and patient considerations. Estradiol cream: Estrace 100 mcg per g, 0.5 g daily for 2 weeks then twice weekly, $6. Conjugated estrogen cream: Premarin 0.625 mg per g, 0.5 g daily for 2 weeks then twice weekly, $68. Estradiol tablets: Vagifem or Yuvafem 10 mcg, one tablet daily for 2 weeks then twice weekly, $170 or $60 respectively, placed with an applicator. Estradiol inserts: Imvexxy 4 or 10 mcg, one insert daily for 2 weeks then twice weekly, $85, placed with a finger. Estradiol ring: Estring 7.5 mcg per day, one ring for 90 days, $83; can be placed by a clinician or caregiver for limited dexterity. Cream can be applied to the urethra and vulva for moisturizing comfort. The table estimates costs using Lexicomp and GoodRx; costs vary by insurance and location."
      />
      <p className="text-xs text-muted-foreground">The uploaded table’s costs are source estimates, not current local prices; insurance and location affect cost.</p>

      <SectionCard id="menopause-evidence" title="Evidence summary" collapsible={false}>
        <div className="space-y-3 text-sm leading-relaxed">
          <p>Genitourinary syndrome of menopause (GSM) is a group of vaginal, vulvar, urinary, and sexual symptoms related to the decline in systemic estrogen levels naturally occurring during menopause. More than 50% of perimenopausal and postmenopausal women experience GSM, which includes vaginal dryness, urinary frequency and incontinence, dyspareunia, and recurrent urinary tract infections (UTIs). Primary care clinicians are often the first point of contact to screen for and manage GSM.</p>
          <p>Vaginal estrogen is an effective treatment for GSM, with users reporting a 60% to 80% subjective improvement in symptoms¹ and a meta-analysis of randomized clinical trials demonstrating a 58% decrease in recurrent UTIs (relative risk, 0.42; 95% CI, 0.30–0.59).²</p>
          <p>GSM is a highly prevalent condition that internists are ideally positioned to diagnose and treat. Vaginal estrogen is a safe and effective therapy that can be continued indefinitely. All vaginal estrogen preparations are similarly effective; patient preference and cost should guide choice.⁵ For all formulations, we recommend a 2- to 3-month trial to assess maximum benefit.</p>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">User-supplied educational passage and reference table. Publication details for references 1, 2 and 5 were not supplied. Individual assessment and local guidelines govern treatment.</p>
      </SectionCard>
    </div>
  );
}