import subclinicalHyperthyroidismImg from "@/assets/subclinical-hyperthyroidism.jpeg";
import { ImageViewerTrigger } from "@/components/ImageViewer";
import { Activity } from "lucide-react";
import { SectionCard } from "./shared";

export const SUBCLINICAL_HYPERTHYROIDISM_ID = "subclinical-hyperthyroidism";
export const SUBCLINICAL_HYPERTHYROIDISM_TITLE = "Subclinical hyperthyroidism";

export const SUBCLINICAL_HYPERTHYROIDISM_ALT =
  "Subclinical hyperthyroidism clinical overview and workup: TSH low (<0.4 mIU/L) with free T4 and free T3 normal, and pituitary–thyroid negative feedback. Differential diagnosis: endogenous Graves' disease, toxic multinodular goitre and toxic adenoma; exogenous levothyroxine over-replacement; transient or other causes including non-thyroidal illness, first trimester of pregnancy, and medications (steroids, dopamine, biotin assay interference). Severity grading: Grade 1 (mild) TSH 0.1–0.4 mIU/L, lower risk, monitor or evaluate; Grade 2 (severe) TSH <0.1 mIU/L, higher risk of atrial fibrillation and bone loss (osteoporosis). Workup: confirm persistence by repeating TSH, FT4 and FT3 in 4–6 weeks and holding biotin 48–72 h before the test; assess etiology with TRAb / TSI antibodies, thyroid ultrasound or RAIU scan; manage clinically by grade, age (>65) and comorbidities. Source: American Thyroid Association (ATA) Hyperthyroidism Management Guidelines (Ross et al., Thyroid 2016).";

/**
 * Uploaded ATA subclinical-hyperthyroidism overview chart.
 * Light card so the small printed text stays readable in dark mode.
 */
export default function SubclinicalHyperthyroidismFigure() {
  return (
    <SectionCard
      id={SUBCLINICAL_HYPERTHYROIDISM_ID}
      title={SUBCLINICAL_HYPERTHYROIDISM_TITLE}
      icon={<Activity className="h-5 w-5" />}
    >
      <figure
        className="overflow-hidden rounded-lg border border-border bg-white text-zinc-900 shadow-sm"
        data-teaching-figure="subclinical-hyperthyroidism"
      >
        <div className="mx-auto w-full max-w-md">
          <ImageViewerTrigger
            src={subclinicalHyperthyroidismImg}
            alt={SUBCLINICAL_HYPERTHYROIDISM_ALT}
            title={SUBCLINICAL_HYPERTHYROIDISM_TITLE}
          >
            <img
              src={subclinicalHyperthyroidismImg}
              alt={SUBCLINICAL_HYPERTHYROIDISM_ALT}
              title={SUBCLINICAL_HYPERTHYROIDISM_TITLE}
              data-title={SUBCLINICAL_HYPERTHYROIDISM_TITLE}
              width={461}
              height={600}
              loading="lazy"
              className="h-auto w-full bg-white"
            />
          </ImageViewerTrigger>
        </div>
        <figcaption className="border-t border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-800">
          American Thyroid Association (ATA) Hyperthyroidism Management Guidelines (Ross et al.,
          Thyroid 2016)
        </figcaption>
      </figure>
    </SectionCard>
  );
}
