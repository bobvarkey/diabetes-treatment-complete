import { useState } from "react";
import { BookOpen, Calculator, FlaskConical, Stethoscope } from "lucide-react";
import { SectionCard, KeyRow, Pill, Callout, Stat } from "./shared";
import difficultDiabetesAsset from "@/assets/difficult-diabetes.png.asset.json";
import EndocrineGuidelineFigure from "./EndocrineGuidelineFigures";
import { useImageViewer } from "@/components/ImageViewer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  convertCortisolInput,
  convertUfcInput,
  cortisolToNmolPerL,
  formatCortisolCutoff,
  ufcToNmolPer24h,
  type CortisolUnit,
} from "./adrenalUnits";

/* ---------------- Overview ---------------- */

function Overview() {
  return (
    <SectionCard
      id="adrenal-overview"
      title="Adrenal Axis Evaluator"
      subtitle="Cushing syndrome & adrenal insufficiency — screening, dynamic testing, next steps"
      icon={<BookOpen className="h-5 w-5" />}
      tone="info"
    >
      <div className="space-y-3 text-sm leading-relaxed">
        <p>
          Cutoffs are guideline-based but <b>assay- and lab-specific</b>. Always override with local reference
          ranges. Designed for adult patients; pediatric adaptations differ.
        </p>
        <div className="grid gap-1">
          <KeyRow k="Serum / salivary cortisol" v="nmol/L or µg/dL" />
          <KeyRow k="Urinary free cortisol" v="nmol/24h or µg/24h" />
          <KeyRow k="ACTH" v="pg/mL" />
          <KeyRow k="Sodium / potassium / glucose" v="mmol/L" />
        </div>
        <Callout tone="warning" title="Safety">
          If adrenal crisis is suspected — hypotension, vomiting, hyponatremia, hyperkalemia, hypoglycemia in
          a patient with possible AI — <b>do not delay treatment</b> for testing. Give IV hydrocortisone
          100&nbsp;mg + fluids, then confirm biochemically once stable.
        </Callout>
      </div>
    </SectionCard>
  );
}

/* ---------------- First-line tests to order ---------------- */

function FirstLineTests() {
  return (
    <SectionCard
      id="adrenal-first-line"
      title="First-line tests — order these to rule in / rule out"
      subtitle="Complete the screening triad (Cushing) or morning cortisol ± ACTH stim (AI) before referral"
      icon={<FlaskConical className="h-5 w-5" />}
      tone="info"
    >
      <div className="space-y-4 text-sm">
        {/* Cushing */}
        <div>
          <h4 className="mb-2 font-semibold">Suspected Cushing syndrome — order ≥2 of 3 screens</h4>
          <Callout tone="warning" title="">
            <b>Random morning cortisol is not recommended</b> for screening of Cushing syndrome — it is too nonspecific (overlap with normal physiology, stress, and CBG changes).
          </Callout>
          <div className="grid gap-1">
            <KeyRow k="1. 1 mg overnight DST" v="1 mg dexamethasone at 23:00 → 08:00 cortisol. Suppression ≤50 nmol/L (≤1.81 µg/dL) rules out." />
            <KeyRow k="2. Late-night salivary cortisol (×2)" v="23:00–24:00 saliva on 2 separate nights. ≤2.25 nmol/L (≤0.08 µg/dL) rules out; ≥6.73 nmol/L (≥0.24 µg/dL) suggests." />
            <KeyRow k="3. 24 h urinary free cortilol (×2)" v="Two collections with creatinine. Normal on both rules out; > ULN on both suggests." />
            <KeyRow k="If ≥2 positive → confirmed" v="Then add 08:00 ACTH to classify ACTH-dependent vs -independent." />
            <KeyRow k="If all 3 negative → excluded" v="No further endocrine testing unless the picture changes." />
          </div>
          <Callout tone="warning" title="Pre-test pitfalls">
            <ul className="list-disc pl-5 space-y-1">
              <li>Avoid DST if on estrogens (↑CBG → false positive) — stop OCP/HRT 6 weeks prior.</li>
              <li>Enzyme inducers (phenytoin, rifampicin, carbamazepine) → false-positive DST (↑dex clearance).</li>
              <li>Shift workers, severe depression, alcohol excess, uncontrolled DM → false positives (pseudo-Cushing).</li>
              <li>Do not screen during acute illness, pregnancy (use UFC), or with exogenous steroid use.</li>
            </ul>
          </Callout>
        </div>

        {/* Addison */}
        <div>
          <h4 className="mb-2 font-semibold">Suspected adrenal insufficiency — stepwise</h4>
          <div className="grid gap-1">
            <KeyRow k="1. 08:00 serum cortisol" v="<100 nmol/L (<3.62 µg/dL) suggests · >415 nmol/L (>15.04 µg/dL) excludes · intermediate → proceed to stim." />
            <KeyRow k="2. Plasma ACTH (paired, 08:00)" v="Draw with the cortisol. Classifies primary (↑↑) vs central (↓/normal)." />
            <KeyRow k="3. 250 µg Synacthen (ACTH) stim" v="Baseline + 30/60 min cortisol. Peak ≥ assay cutoff (typically 400–500 nmol/L or 14.5–18.1 µg/dL) rules out." />
            <KeyRow k="4. Electrolytes, glucose, renin, aldosterone" v="Hyponatremia, hyperkalemia, ↑renin, ↓aldo → primary AI." />
            <KeyRow k="5. Etiology after confirmation" v="21-OH antibodies (autoimmune); if negative → adrenal CT, TB screen, VLCFA in men." />
          </div>
          <Callout tone="danger" title="If unstable — do not wait for tests">
            Draw a random cortisol + ACTH, then give IV hydrocortisone 100 mg and 0.9% saline immediately.
            Confirm biochemically after the patient is stable (hydrocortisone does not cross-react with modern
            cortisol assays; dexamethasone can be used pre-test if delay is unavoidable).
          </Callout>
          <Callout tone="info" title="Central AI caveat">
            The short Synacthen test can be falsely normal within 4–6 weeks of pituitary insult (chronic
            adrenal atrophy has not yet developed). Use insulin tolerance test or glucagon stim if recent
            pituitary surgery / apoplexy is suspected.
          </Callout>
        </div>
      </div>
    </SectionCard>
  );
}

/* ---------------- Cushing evaluator ---------------- */

const CUSHING_FEATURES = [
  "central_obesity", "moon_face", "buffalo_hump", "proximal_muscle_weakness",
  "easy_bruising", "striae_rubrae", "hypertension", "diabetes_or_glucose_intolerance",
  "osteoporosis_or_fractures", "hirsutism_acne", "menstrual_irregularity", "psychiatric_symptoms",
] as const;

function num(s: string): number | null {
  const v = parseFloat(s);
  return Number.isFinite(v) ? v : null;
}

function CortisolUnitToggle({ value, onChange, label }: { value: CortisolUnit; onChange: (unit: CortisolUnit) => void; label: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <Label className="text-xs uppercase tracking-wide text-muted-foreground">{label}</Label>
      <div className="inline-flex rounded-md border border-border p-0.5" role="group" aria-label={label}>
        {(["nmol/L", "µg/dL"] as const).map((unit) => (
          <Button
            key={unit}
            type="button"
            size="sm"
            variant={value === unit ? "default" : "ghost"}
            className="h-7 px-3"
            aria-pressed={value === unit}
            onClick={() => onChange(unit)}
          >
            {unit}
          </Button>
        ))}
      </div>
    </div>
  );
}

function CushingCalc() {
  const { open: openImage } = useImageViewer();
  const [features, setFeatures] = useState<Record<string, boolean>>({});
  const [dst, setDst] = useState("");            // post-DST 8am cortisol nmol/L
  const [lnsc, setLnsc] = useState("");          // late-night salivary cortisol nmol/L
  const [ufc, setUfc] = useState("");            // 24h UFC nmol/24h
  const [uln, setUln] = useState("");            // ULN for UFC
  const [acth, setActh] = useState("");          // 08h ACTH pg/mL
  const [k, setK] = useState("");                // potassium
  const [cortisolUnit, setCortisolUnit] = useState<CortisolUnit>("nmol/L");

  const featCount = Object.values(features).filter(Boolean).length;

  const dstV = cortisolToNmolPerL(num(dst), cortisolUnit);
  const lnscV = cortisolToNmolPerL(num(lnsc), cortisolUnit);
  const ufcV = ufcToNmolPer24h(num(ufc), cortisolUnit);
  const ulnV = ufcToNmolPer24h(num(uln), cortisolUnit);
  const acthV = num(acth), kV = num(k);

  const changeCortisolUnit = (next: CortisolUnit) => {
    if (next === cortisolUnit) return;
    setDst((value) => convertCortisolInput(value, cortisolUnit, next));
    setLnsc((value) => convertCortisolInput(value, cortisolUnit, next));
    setUfc((value) => convertUfcInput(value, cortisolUnit, next));
    setUln((value) => convertUfcInput(value, cortisolUnit, next));
    setCortisolUnit(next);
  };

  const dstPos = dstV !== null && dstV > 50;
  const lnscPos = lnscV !== null && lnscV >= 6.73;
  const lnscExcl = lnscV !== null && lnscV <= 2.25;
  const ufcPos = ufcV !== null && ulnV !== null && ufcV > ulnV;

  const positives = [dstPos, lnscPos, ufcPos].filter(Boolean).length;
  const screenPositive = positives >= 2;
  const hyperLikely = screenPositive && featCount >= 3;

  let etiology: "ACTH-dependent" | "ACTH-independent" | "Indeterminate" | "—" = "—";
  if (hyperLikely && acthV !== null) {
    if (acthV < 5) etiology = "ACTH-independent";
    else if (acthV > 15) etiology = "ACTH-dependent";
    else etiology = "Indeterminate";
  }

  // Probability score 0-10
  let score = 0;
  score += Math.min(3, featCount);
  if (dstPos) score += 2;
  if (lnscPos) score += 2;
  if (ufcPos) score += 2;
  if (kV !== null && kV < 3.5) score += 1;

  return (
    <SectionCard
      id="adrenal-cushing"
      title="Cushing syndrome evaluator"
      subtitle="Screening triad (DST, LNSC, UFC) + ACTH classification"
      icon={<Calculator className="h-5 w-5" />}
    >
      <div className="space-y-4 text-sm">
        {/* Clinical features */}
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Clinical features</Label>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {CUSHING_FEATURES.map((f) => (
              <label key={f} className="flex cursor-pointer items-center gap-2 rounded border border-border/60 px-2 py-1.5 hover:bg-accent/40">
                <Checkbox
                  checked={!!features[f]}
                  onCheckedChange={(v) => setFeatures((p) => ({ ...p, [f]: v === true }))}
                />
                <span className="text-[13px] capitalize">{f.replaceAll("_", " ")}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Screening inputs */}
        <CortisolUnitToggle value={cortisolUnit} onChange={changeCortisolUnit} label="Cortisol units" />
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label htmlFor="ac-dst">Post-1&nbsp;mg DST cortisol 08:00 ({cortisolUnit})</Label>
            <Input id="ac-dst" inputMode="decimal" value={dst} onChange={(e) => setDst(e.target.value)} placeholder={cortisolUnit === "nmol/L" ? "e.g. 40" : "e.g. 1.45"} />
            <p className="mt-1 text-xs text-muted-foreground">Normal suppression ≤{formatCortisolCutoff(50, cortisolUnit)}.</p>
          </div>
          <div>
            <Label htmlFor="ac-lnsc">Late-night salivary cortisol ({cortisolUnit})</Label>
            <Input id="ac-lnsc" inputMode="decimal" value={lnsc} onChange={(e) => setLnsc(e.target.value)} placeholder={cortisolUnit === "nmol/L" ? "e.g. 3.5" : "e.g. 0.13"} />
            <p className="mt-1 text-xs text-muted-foreground">≥{formatCortisolCutoff(6.73, cortisolUnit)} suggests Cushing · ≤{formatCortisolCutoff(2.25, cortisolUnit)} makes it unlikely.</p>
          </div>
          <div>
            <Label htmlFor="ac-ufc">24 h UFC ({cortisolUnit === "nmol/L" ? "nmol/24h" : "µg/24h"})</Label>
            <Input id="ac-ufc" inputMode="decimal" value={ufc} onChange={(e) => setUfc(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ac-uln">Lab ULN for UFC ({cortisolUnit === "nmol/L" ? "nmol/24h" : "µg/24h"})</Label>
            <Input id="ac-uln" inputMode="decimal" value={uln} onChange={(e) => setUln(e.target.value)} placeholder="lab-specific" />
          </div>
          <div>
            <Label htmlFor="ac-acth">08:00 ACTH (pg/mL)</Label>
            <Input id="ac-acth" inputMode="decimal" value={acth} onChange={(e) => setActh(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ac-k">Serum K⁺ (mmol/L)</Label>
            <Input id="ac-k" inputMode="decimal" value={k} onChange={(e) => setK(e.target.value)} placeholder="e.g. 3.6" />
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-2 sm:grid-cols-4">
          <Stat label="Features" value={featCount} hint="of 12 selected" />
          <Stat label="Screens positive" value={`${positives} / 3`} hint="DST · LNSC · UFC" />
          <Stat label="Probability score" value={`${score} / 10`} hint="decision support only" />
          <Stat label="Etiology" value={etiology} hint="ACTH-based" />
        </div>

        <div className="grid gap-1">
          <KeyRow k={`DST >${formatCortisolCutoff(50, cortisolUnit)}`} v={dstV === null ? "—" : <Pill tone={dstPos ? "warning" : "success"}>{dstPos ? "Positive" : "Suppressed"}</Pill>} />
          <KeyRow k={`LNSC ≥${formatCortisolCutoff(6.73, cortisolUnit)}`} v={lnscV === null ? "—" : <Pill tone={lnscPos ? "warning" : lnscExcl ? "success" : "default"}>{lnscPos ? "Suggestive" : lnscExcl ? "Excludes" : "Indeterminate"}</Pill>} />
          <KeyRow k="UFC > ULN" v={(ufcV === null || ulnV === null) ? "—" : <Pill tone={ufcPos ? "warning" : "success"}>{ufcPos ? "Elevated" : "Normal"}</Pill>} />
          <KeyRow k="Screen positive (≥2)" v={<Pill tone={screenPositive ? "danger" : "default"}>{screenPositive ? "Yes" : "No"}</Pill>} />
          <KeyRow k="Hypercortisolism likely" v={<Pill tone={hyperLikely ? "danger" : "default"}>{hyperLikely ? "Yes" : "No"}</Pill>} />
        </div>

        {hyperLikely && (
          <Callout tone="warning" title="Next steps — Cushing pathway">
            <ul className="list-disc pl-5 space-y-1">
              <li>Refer to endocrinology for confirmatory testing and etiology workup.</li>
              <li>Classify with 08:00 ACTH: &lt;5 pg/mL → ACTH-independent (adrenal); &gt;15–20 pg/mL → ACTH-dependent.</li>
              <li>If ACTH-dependent: pituitary MRI ± CRH/desmopressin test; consider IPSS if MRI equivocal.</li>
              <li>If ACTH-independent: adrenal CT/MRI (unilateral adenoma vs bilateral disease).</li>
              <li>If ACTH high and pituitary MRI negative → search for ectopic source (chest/abdomen/pelvis CT, ⁶⁸Ga-DOTATATE).</li>
            </ul>
          </Callout>
        )}
        {!screenPositive && positives === 0 && featCount < 2 && (
          <Callout tone="info" title="Low suspicion">
            Consider alternative causes for symptoms (obesity, depression, alcohol excess, poorly controlled
            diabetes). No further endocrine testing unless the clinical picture changes.
          </Callout>
        )}

        <div className="mt-6 border-t pt-6">
          <div 
            className="group relative cursor-zoom-in overflow-hidden rounded-lg border border-border/50 bg-muted/20 transition-all hover:border-primary/30"
            onClick={() => openImage(difficultDiabetesAsset.url, "Structured Hypercortisolism Screen for Refractory T2DM")}
          >
            <img 
              src={difficultDiabetesAsset.url} 
              alt="Structured Hypercortisolism Screen for Refractory T2DM"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/5">
              <div className="rounded-full bg-background/90 p-2 opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                <Calculator className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground italic">
            '''Do not make any visual modifications. The phrases I write are commands to understand what I want, not to be written down. Understand their content well, then execute what is required.'''
            <br />
            use this image for difficult diabetes
          </p>
        </div>
      </div>
    </SectionCard>
  );
}

/* ---------------- Adrenal insufficiency evaluator ---------------- */

const ADDISON_FEATURES = [
  "weight_loss", "fatigue", "anorexia", "nausea_vomiting", "abdominal_pain",
  "salt_craving", "postural_dizziness", "hyperpigmentation", "hypotension",
  "hyponatremia", "hyperkalemia", "hypoglycemia",
] as const;

type Assay = "generic" | "Abbott_60min" | "Abbott_30min" | "Roche_Elecsys_30min" | "Access_30min" | "LC_MSMS_30min";

const ASSAY_CUTOFF: Record<Assay, number> = {
  generic: 500,
  Abbott_60min: 405,
  Abbott_30min: 365,
  Roche_Elecsys_30min: 405,
  Access_30min: 408,
  LC_MSMS_30min: 400,
};

function AIcalc() {
  const [features, setFeatures] = useState<Record<string, boolean>>({});
  const [cort8, setCort8] = useState("");        // 08h cortisol
  const [acth, setActh] = useState("");
  const [na, setNa] = useState("");
  const [k, setK] = useState("");
  const [glu, setGlu] = useState("");
  const [sbp, setSbp] = useState("");
  const [stimDone, setStimDone] = useState(false);
  const [assay, setAssay] = useState<Assay>("generic");
  const [peak, setPeak] = useState("");
  const [cortisolUnit, setCortisolUnit] = useState<CortisolUnit>("nmol/L");

  const featCount = Object.values(features).filter(Boolean).length;
  const cortV = cortisolToNmolPerL(num(cort8), cortisolUnit);
  const peakV = cortisolToNmolPerL(num(peak), cortisolUnit);
  const acthV = num(acth), naV = num(na), kV = num(k), gluV = num(glu), sbpV = num(sbp);

  const cutoff = ASSAY_CUTOFF[assay];
  const stimBelow = stimDone && peakV !== null && peakV < cutoff;
  const cortLow = cortV !== null && cortV < 100;
  const cortHigh = cortV !== null && cortV > 415; // excludes AI
  const hypoNa = naV !== null && naV < 135;
  const hyperK = kV !== null && kV > 5.0;
  const hypoglu = gluV !== null && gluV < 3.9;
  const shock = sbpV !== null && sbpV < 90;

  const aiLikely = stimBelow || (cortLow && featCount >= 2);

  let primaryVsCentral: "Primary" | "Central" | "Indeterminate" | "—" = "—";
  if (aiLikely && acthV !== null) {
    if (acthV > 100 || hyperK) primaryVsCentral = "Primary";
    else if (acthV < 20 && !hyperK) primaryVsCentral = "Central";
    else primaryVsCentral = "Indeterminate";
  }

  const crisis = (shock || hypoNa || hyperK || hypoglu) && (aiLikely || featCount >= 3);

  const changeCortisolUnit = (next: CortisolUnit) => {
    if (next === cortisolUnit) return;
    setCort8((value) => convertCortisolInput(value, cortisolUnit, next));
    setPeak((value) => convertCortisolInput(value, cortisolUnit, next));
    setCortisolUnit(next);
  };

  // Probability score 0-10
  let score = 0;
  score += Math.min(3, featCount);
  if (cortLow) score += 2;
  if (stimBelow) score += 3;
  if (hypoNa || hyperK) score += 1;
  if (shock || hypoglu) score += 1;

  return (
    <SectionCard
      id="adrenal-ai"
      title="Adrenal insufficiency evaluator"
      subtitle="Morning cortisol · ACTH stimulation · primary vs central"
      icon={<Stethoscope className="h-5 w-5" />}
      tone={crisis ? "danger" : "default"}
    >
      <div className="space-y-4 text-sm">
        {crisis && (
          <Callout tone="danger" title="⚠ Possible adrenal crisis — treat empirically NOW">
            IV hydrocortisone 100&nbsp;mg bolus, then 50&nbsp;mg IV q6h (or 200&nbsp;mg/24h infusion). Give
            0.9% saline 1&nbsp;L rapidly, correct hypoglycemia with dextrose, identify and treat precipitant.
            Do not delay treatment for confirmatory testing.
          </Callout>
        )}

        {/* Features */}
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground">Clinical features</Label>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {ADDISON_FEATURES.map((f) => (
              <label key={f} className="flex cursor-pointer items-center gap-2 rounded border border-border/60 px-2 py-1.5 hover:bg-accent/40">
                <Checkbox
                  checked={!!features[f]}
                  onCheckedChange={(v) => setFeatures((p) => ({ ...p, [f]: v === true }))}
                />
                <span className="text-[13px] capitalize">{f.replaceAll("_", " ")}</span>
              </label>
            ))}
          </div>
        </div>

        <CortisolUnitToggle value={cortisolUnit} onChange={changeCortisolUnit} label="Cortisol units" />
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <Label htmlFor="ai-cort">08:00 cortisol ({cortisolUnit})</Label>
            <Input id="ai-cort" inputMode="decimal" value={cort8} onChange={(e) => setCort8(e.target.value)} />
            <p className="mt-1 text-xs text-muted-foreground">&lt;{formatCortisolCutoff(100, cortisolUnit)} suggests AI · &gt;{formatCortisolCutoff(415, cortisolUnit)} excludes.</p>
          </div>
          <div>
            <Label htmlFor="ai-acth">08:00 ACTH (pg/mL)</Label>
            <Input id="ai-acth" inputMode="decimal" value={acth} onChange={(e) => setActh(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ai-sbp">SBP (mmHg)</Label>
            <Input id="ai-sbp" inputMode="decimal" value={sbp} onChange={(e) => setSbp(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ai-na">Na⁺ (mmol/L)</Label>
            <Input id="ai-na" inputMode="decimal" value={na} onChange={(e) => setNa(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ai-k">K⁺ (mmol/L)</Label>
            <Input id="ai-k" inputMode="decimal" value={k} onChange={(e) => setK(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="ai-glu">Glucose (mmol/L)</Label>
            <Input id="ai-glu" inputMode="decimal" value={glu} onChange={(e) => setGlu(e.target.value)} />
          </div>
        </div>

        {/* Stim test */}
        <div className="rounded-md border border-border p-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2">
            <Checkbox checked={stimDone} onCheckedChange={(v) => setStimDone(v === true)} />
            <span className="font-medium">ACTH stimulation test performed</span>
          </label>

          <Callout tone="info" title="ACTH stimulation test protocol">
            <div className="space-y-2 text-sm">
              <p>
                <b>Preparation:</b> Prefer morning (08:00–09:00). Avoid oral estrogens and biotin around test
                time if possible. Stop short-acting glucocorticoids before testing when safe; continue
                hydrocortisone only if essential (note interference with cortisol assay).
              </p>
              <div>
                <p className="font-medium">Standard (high-dose) protocol</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Cosyntropin (synthetic ACTH 1-24) 250 µg IV or IM.</li>
                  <li>Draw serum cortisol at baseline (0 min), 30 min and 60 min.</li>
                  <li>
                    Interpret by the highest post-stimulation cortisol (peak). A peak below the assay-specific
                    cutoff supports adrenal insufficiency; an adequate peak usually excludes AI.
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-medium">Low-dose protocol (1 µg cosyntropin)</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Cosyntropin 1 µg IV.</li>
                  <li>Draw cortisol at 0, 30 and 60 min.</li>
                  <li>More sensitive for mild / recent secondary AI; ensure reliable dilution and delivery.</li>
                </ul>
              </div>
              <p>
                <b>Primary vs central AI:</b> If peak cortisol is inadequate, check baseline ACTH. Low/inappropriately
                normal ACTH points to central (hypothalamic-pituitary) disease; high ACTH points to primary adrenal
                failure. Reserve pituitary MRI for confirmed central AI or suggestive clinical context.
              </p>
            </div>
          </Callout>

          {stimDone && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <Label>Assay</Label>
                <Select value={assay} onValueChange={(v) => setAssay(v as Assay)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="generic">Generic (≥{formatCortisolCutoff(500, cortisolUnit)})</SelectItem>
                    <SelectItem value="Abbott_60min">Abbott — 60 min ({formatCortisolCutoff(405, cortisolUnit)})</SelectItem>
                    <SelectItem value="Abbott_30min">Abbott — 30 min ({formatCortisolCutoff(365, cortisolUnit)})</SelectItem>
                    <SelectItem value="Roche_Elecsys_30min">Roche Elecsys — 30 min ({formatCortisolCutoff(405, cortisolUnit)})</SelectItem>
                    <SelectItem value="Access_30min">Access — 30 min ({formatCortisolCutoff(408, cortisolUnit)})</SelectItem>
                    <SelectItem value="LC_MSMS_30min">LC-MS/MS — 30 min ({formatCortisolCutoff(400, cortisolUnit)})</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="ai-peak">Peak cortisol ({cortisolUnit})</Label>
                <Input id="ai-peak" inputMode="decimal" value={peak} onChange={(e) => setPeak(e.target.value)} />
                <p className="mt-1 text-xs text-muted-foreground">Cutoff: {formatCortisolCutoff(cutoff, cortisolUnit)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="grid gap-2 sm:grid-cols-4">
          <Stat label="Features" value={featCount} hint="of 12 selected" />
          <Stat label="Probability" value={`${score} / 10`} hint="decision support only" />
          <Stat label="AI likely" value={aiLikely ? "Yes" : "No"} />
          <Stat label="Primary vs central" value={primaryVsCentral} />
        </div>

        <div className="grid gap-1">
          <KeyRow k="Morning cortisol" v={cortV === null ? "—" : <Pill tone={cortLow ? "danger" : cortHigh ? "success" : "default"}>{cortLow ? "Very low" : cortHigh ? "Excludes AI" : "Indeterminate"}</Pill>} />
          {stimDone && (
            <KeyRow k={`ACTH-stim peak vs ${formatCortisolCutoff(cutoff, cortisolUnit)}`} v={peakV === null ? "—" : <Pill tone={stimBelow ? "danger" : "success"}>{stimBelow ? "Below cutoff → AI" : "Adequate"}</Pill>} />
          )}
          <KeyRow k="Na⁺ / K⁺ / Glucose" v={<>{hypoNa && <Pill tone="warning">Hypo-Na</Pill>} {hyperK && <Pill tone="warning">Hyper-K</Pill>} {hypoglu && <Pill tone="warning">Hypo-glu</Pill>} {!hypoNa && !hyperK && !hypoglu && "—"}</>} />
        </div>

        {aiLikely && (
          <Callout tone="warning" title="Next steps — Addison pathway">
            <ul className="list-disc pl-5 space-y-1">
              <li>If unstable → treat as crisis (hydrocortisone + fluids) before further tests.</li>
              <li>Confirm with 250 µg ACTH stimulation test if patient stable and diagnosis unclear.</li>
              <li>Measure ACTH, renin, aldosterone to classify primary vs central.</li>
              <li>Primary AI: 21-hydroxylase antibodies; if negative, screen for TB, adrenal metastases, adrenoleukodystrophy in men.</li>
              <li>Central AI: pituitary MRI + full anterior pituitary axis workup (TSH+fT4, IGF-1, LH/FSH, prolactin).</li>
              <li>Educate on sick-day rules and prescribe emergency hydrocortisone injection kit.</li>
            </ul>
          </Callout>
        )}
        {!aiLikely && featCount >= 3 && (
          <Callout tone="info" title="Symptoms suggestive but tests inconclusive">
            Repeat 08:00 cortisol; if intermediate (100–415 nmol/L or 3.62–15.04 µg/dL), proceed to ACTH stimulation. Consider
            central AI if pituitary disease, prior surgery/radiation, or long-term exogenous glucocorticoids.
          </Callout>
        )}
      </div>
    </SectionCard>
  );
}

/* ---------------- Adrenal incidentaloma / MACS workup ---------------- */

function MACSWorkup() {
  return (
    <SectionCard
      id="adrenal-macs"
      title="Adrenal Incidentaloma Workup"
      subtitle="Assess malignancy risk + biochemical activity for every adrenal incidentaloma"
      icon={<FlaskConical className="h-5 w-5" />}
      tone="info"
    >
      <div className="space-y-4 text-sm">
        {/* Malignancy assessment */}
        <div>
          <h4 className="mb-2 font-semibold">Malignancy risk assessment</h4>
          <div className="grid gap-1">
            <KeyRow k="Size > 4 cm" v="High-risk feature" />
            <KeyRow k="Unenhanced CT attenuation ≥ 10 HU" v="High-risk feature" />
            <KeyRow k="Recommendation" v="Consider surgical referral if size > 4 cm and/or HU ≥ 10" />
          </div>
        </div>

        {/* Biochemical evaluation */}
        <div>
          <h4 className="mb-2 font-semibold">Biochemical evaluation</h4>
          <div className="grid gap-1">
            <KeyRow k="All adrenal incidentalomas" v="1-mg overnight dexamethasone suppression test (DST)" />
            <KeyRow k="Protocol" v="1 mg dexamethasone at 23:00 → serum cortisol at 08:00–09:00" />
            <KeyRow k="Normal" v="Cortisol ≤ 1.8 µg/dL (≤ 50 nmol/L)" />
            <KeyRow k="MACS" v="Cortisol > 1.8 µg/dL (> 50 nmol/L) without overt Cushing syndrome" />
            <KeyRow k="HU ≥ 10 or high malignancy concern" v="Plasma free metanephrines (or 24-h urinary fractionated metanephrines) — rule out pheochromocytoma" />
            <KeyRow k="Hypertension and/or hypokalemia + lipid-rich lesion" v="Plasma aldosterone-renin ratio (ARR) — screen for primary aldosteronism" />
          </div>
          <Callout tone="warning" title="Not preferred for MACS">
            <ul className="list-disc pl-5 space-y-1">
              <li>24-h urinary free cortisol</li>
              <li>Late-night salivary cortisol</li>
            </ul>
          </Callout>
        </div>

        {/* MACS definition */}
        <div>
          <h4 className="mb-2 font-semibold">MACS — Mild Autonomous Cortisol Secretion</h4>
          <p className="mb-2">
            Low-grade, ACTH-independent cortisol excess from an adrenal adenoma without classic stigmata of
            overt Cushing syndrome.
          </p>
          <div className="grid gap-1">
            <KeyRow k="Diagnostic criterion (2023 ESE/ENSAT)" v="Post 1-mg DST serum cortisol > 1.8 µg/dL (> 50 nmol/L) in a patient with adrenal incidentaloma and no overt Cushing features" />
          </div>
          <div className="mt-2">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Associated comorbidities</Label>
            <ul className="mt-1 list-disc pl-5 space-y-1">
              <li>Hypertension</li>
              <li>Type 2 diabetes</li>
              <li>Obesity</li>
              <li>Vertebral fractures</li>
            </ul>
          </div>
          <Callout tone="info" title="Notes">
            <ul className="list-disc pl-5 space-y-1">
              <li>Confirm ACTH independence (suppressed/low morning ACTH).</li>
              <li>Repeat DST if results will influence management decisions (e.g., adrenalectomy).</li>
              <li>Account for confounders (estrogen, CYP3A4 inducers/inhibitors, severe illness, etc.).</li>
            </ul>
          </Callout>
        </div>

        {/* Follow-up */}
        <div>
          <h4 className="mb-2 font-semibold">Follow-up</h4>
          <div className="grid gap-1">
            <KeyRow k="Non-resected lesions" v="Annual biochemical reassessment for up to 5 years" />
            <KeyRow k="1-mg DST" v="Cortisol autonomy" />
            <KeyRow k="ARR" v="If hypertensive/hypokalemic" />
            <KeyRow k="Metanephrines" v="Plasma or urinary" />
          </div>
        </div>

        {/* Glossary */}
        <div>
          <h4 className="mb-2 font-semibold">Glossary</h4>
          <div className="grid gap-1">
            <KeyRow k="MACS" v="Mild Autonomous Cortisol Secretion · subclinical Cushing · subclinical hypercortisolism — low-grade ACTH-independent cortisol excess without overt Cushing syndrome, diagnosed by 1-mg DST cortisol > 1.8 µg/dL" />
            <KeyRow k="DST" v="Dexamethasone Suppression Test · 1-mg overnight DST — 1 mg dexamethasone at 23:00, serum cortisol measured next morning at 08:00–09:00" />
            <KeyRow k="HU" v="Hounsfield Units — CT attenuation measurement; ≥ 10 HU increases malignancy concern and prompts pheochromocytoma evaluation" />
            <KeyRow k="ARR" v="Aldosterone-Renin Ratio — screening test for primary aldosteronism" />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

/* ---------------- Reference tables ---------------- */

function References() {
  return (
    <SectionCard
      id="adrenal-refs"
      title="Cutoff quick reference"
      subtitle="Guideline-based; verify with local assay"
      icon={<FlaskConical className="h-5 w-5" />}
    >
      <div className="space-y-3 text-sm">
        <div>
          <h4 className="mb-1 font-semibold">Cushing screening</h4>
          <div className="grid gap-1">
            <KeyRow k="1 mg overnight DST — normal suppression" v="Cortisol ≤50 nmol/L (≈1.8 µg/dL)" />
            <KeyRow k="Late-night salivary cortisol" v="≥6.73 nmol/L (≥0.24 µg/dL) suggests · ≤2.25 nmol/L (≤0.08 µg/dL) excludes" />
            <KeyRow k="24 h UFC" v="> lab ULN on ≥2 collections" />
            <KeyRow k="ACTH classification" v="<5 pg/mL independent · >15–20 pg/mL dependent" />
          </div>
        </div>
        <div>
          <h4 className="mb-1 font-semibold">Adrenal insufficiency</h4>
          <div className="grid gap-1">
            <KeyRow k="08:00 cortisol" v="<100 nmol/L (<3.62 µg/dL) suggests · >415 nmol/L (>15.04 µg/dL) excludes" />
            <KeyRow k="ACTH stim peak — generic" v="≥500 nmol/L (≥18.12 µg/dL) excludes AI" />
            <KeyRow k="Abbott / Roche / LC-MS/MS" v="~350–410 nmol/L (~12.69–14.86 µg/dL), assay-specific" />
            <KeyRow k="Primary AI" v="↑ ACTH · ↓Na · ↑K · ↑renin · ↓aldo" />
            <KeyRow k="Central AI" v="↓/normal ACTH · normal K · normal renin/aldo" />
          </div>
        </div>
        <Callout tone="info" title="Sources">
          Endocrine Society CPGs (Cushing 2008/2015; Primary AI 2016), ESE 2020, and manufacturer assay
          inserts. Values shown are typical adult cutoffs and must be reconciled with the reporting
          laboratory before clinical decisions.
        </Callout>
      </div>
    </SectionCard>
  );
}

/* ---------------- Root ---------------- */

export default function AdrenalApp() {
  return (
    <div className="space-y-4">
      <Overview />
      <CushingCalc />
      <AIcalc />
      <EndocrineGuidelineFigure chart="aldosteronism" />
      <MACSWorkup />
      <FirstLineTests />
      <References />
    </div>
  );
}
