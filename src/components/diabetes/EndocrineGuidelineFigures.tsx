import ClinicalReferenceFigure from "./ClinicalReferenceFigure";
import { SectionCard } from "./shared";
import aldosteronism from "@/assets/primary-aldosteronism-screening.png.asset.json";
import steroidFailure from "@/assets/steroid-induced-adrenal-failure.png.asset.json";
import acromegaly from "@/assets/acromegaly-consensus.png.asset.json";

const charts = {
  aldosteronism: {
    asset: aldosteronism,
    title: "Primary aldosteronism screening — 2025",
    alt: "Primary aldosteronism 2025: the Endocrine Society conditionally suggests screening all patients with hypertension, depending on local resources and expertise. Measure aldosterone, renin and potassium; calculate the aldosterone-to-renin ratio. Sample in the morning, seated, without dietary sodium restriction. Minimal-withdrawal or no-withdrawal medication strategies exist. Low potassium can falsely lower aldosterone; correct potassium and repeat a negative screen when potassium was low. Uploaded Medico Notes reference chart.",
  },
  steroidFailure: {
    asset: steroidFailure,
    title: "Steroid-induced adrenal failure — 2024",
    alt: "Steroid-induced adrenal failure: ESE and Endocrine Society joint guideline 2024. Supraphysiologic glucocorticoids for 3–4 weeks or more, by oral, inhaled, topical or injected routes, can suppress the HPA axis. Taper slowly; do not stop abruptly. At physiologic doses, 8–9 am cortisol helps assess recovery. Physiologic cover is hydrocortisone 15–25 mg or prednisone 4–6 mg daily. Suspected adrenal crisis: hydrocortisone 100 mg IV or IM and saline immediately, then 200 mg over 24 hours; never delay treatment for cortisol results. Minor illness stress cover example: hydrocortisone 40 mg daily split 20/10/10, returning to baseline after recovery. Uploaded Medico Notes reference chart.",
  },
  acromegaly: {
    asset: acromegaly,
    title: "Acromegaly consensus — 2024",
    alt: "Acromegaly consensus 2024: with typical acromegaly features, IGF-1 above 1.3 times the age-adjusted upper limit of normal confirms diagnosis without further testing. Random GH is not required for diagnosis, although fasting random GH may inform prognosis. For equivocal results, repeat IGF-1 using the same validated assay, consider an oral glucose tolerance test and refer to a multidisciplinary pituitary centre. Assess biochemical remission in clinical context, including symptoms, imaging and comorbidities, rather than by one number alone. Uploaded Medico Notes reference chart.",
  },
};

export default function EndocrineGuidelineFigure({ chart }: { chart: keyof typeof charts }) {
  const { asset, title, alt } = charts[chart];
  return (
    <SectionCard title={title}>
      <div className="mx-auto w-full max-w-md">
        <ClinicalReferenceFigure src={asset.url} title={title} alt={alt} width={1080} height={1350} />
      </div>
    </SectionCard>
  );
}