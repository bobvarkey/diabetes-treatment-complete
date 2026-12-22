import diagnosis from "@/assets/dka-diagnosis.jpeg.asset.json";
import resolution from "@/assets/dka-resolution.jpeg.asset.json";
import insulin from "@/assets/dka-insulin.jpeg.asset.json";
import fluids from "@/assets/dka-potassium-fluids.jpeg.asset.json";
import sglt2 from "@/assets/dka-sglt2-safety.jpeg.asset.json";
import essentials from "@/assets/dka-clinical-essentials.png.asset.json";
import ClinicalReferenceFigure from "./ClinicalReferenceFigure";
import { Callout } from "./shared";

const charts = [
  { asset: essentials, title: "DKA: the clinical essentials", width: 1024, height: 1536, alt: "Adult DKA clinical essentials: all three diagnostic criteria are diabetes or glucose at least 200 mg/dL, beta-hydroxybutyrate at least 3 mmol/L or urine ketones at least 2+, and pH below 7.3 or bicarbonate below 18 mmol/L. Assess fluids and potassium before insulin; smaller 250 mL boluses with reassessment in heart or kidney failure. Delay insulin for potassium below 3.5 mmol/L until above 3.5. Monitored subcutaneous rapid-acting insulin may be used for mild uncomplicated DKA; otherwise IV insulin. Basal insulin overlap 2–4 hours. Venous blood gas is sufficient for pH. Glucose every 1–2 hours; BHB, venous pH, electrolytes and creatinine every 4 hours. Resolution requires BHB below 0.6 mmol/L and pH at least 7.3 or bicarbonate at least 18. Hold SGLT2 inhibitors during acute illness, dehydration, fasting or suspected DKA, and before elective surgery. Cites adult hyperglycemic crises consensus report, 2024." },
  { asset: diagnosis, title: "Diagnosing DKA with near-normal glucose", width: 1206, height: 1499, alt: "DKA diagnosis teaching chart: a patient taking Jardiance with abdominal pain, vomiting, glucose 168 mg/dL, BHB 4.2 mmol/L and pH 7.28 meets DKA criteria. All three are required: known diabetes or glucose at least 200 mg/dL; blood BHB at least 3 mmol/L or urine ketones at least 2+; pH below 7.3 or bicarbonate below 18 mmol/L. Check blood ketones and a venous blood gas even with near-normal glucose, especially with SGLT2 inhibitors." },
  { asset: resolution, title: "DKA monitoring and resolution", width: 1206, height: 1503, alt: "DKA monitoring and resolution chart: bedside glucose every 1–2 hours; BHB, venous pH, electrolytes, phosphate and creatinine every 4 hours. Potassium 2 hours after starting insulin, then every 4 hours. Resolution: BHB below 0.6 mmol/L AND either venous pH at least 7.3 or bicarbonate at least 18 mmol/L. Follow blood ketones and acid–base status rather than anion-gap closure alone; lactate and saline-associated acidosis can confound the gap and bicarbonate." },
  { asset: insulin, title: "DKA insulin and transition", width: 1206, height: 1491, alt: "Insulin for DKA: selected alert, stable patients with mild uncomplicated DKA can receive monitored subcutaneous rapid-acting insulin every 1–2 hours with frequent glucose checks, fluids and close nursing care. Basal insulin may be given during IV insulin to reduce rebound hyperglycemia. Check the last basal dose before transition; if due, administer it 2 hours before stopping the infusion to avoid a coverage gap." },
  { asset: fluids, title: "DKA potassium and IV fluids", width: 1206, height: 1532, alt: "DKA potassium and fluids chart: potassium 3.4 mmol/L requires replacement before insulin. Below 3.5, replace potassium and delay insulin until potassium is above 3.5 mmol/L. Between 3.5 and 5.0, supplement as needed if kidney function allows, aiming for 4–5 mmol/L. Above 5.0, hold potassium replacement and recheck. Assess volume status in dialysis and heart failure; if needed consider 250 mL isotonic crystalloid boluses and reassess blood pressure and congestion after each." },
  { asset: sglt2, title: "SGLT2 inhibitor hospital safety", width: 1206, height: 1483, alt: "SGLT2 inhibitors in hospital: for eligible stable patients recovering from heart failure, consider initiation or continuation after acute illness resolves and after checking kidney function, volume status and oral intake. Hold in severe illness, dehydration, prolonged fasting or elevated ketones; stop if DKA suspected. Before elective surgery hold empagliflozin, dapagliflozin or canagliflozin at least 3 days, ertugliflozin 4 days. The chart advises asking about prior DKA before prescribing and describes an ADA caution against initiation with a DKA history." },
];

export default function DkaTeachingCharts() {
  return (
    <section className="space-y-4" aria-labelledby="dka-teaching-title">
      <h3 id="dka-teaching-title" className="text-xl font-semibold">DKA teaching charts</h3>
      <Callout tone="warning" title="Adult DKA consensus reference">
        These uploaded charts are educational references, not automatic treatment orders. Use the 2024 adult hyperglycemic crises consensus and local monitored protocols. Older criteria elsewhere on this screen use different glucose, potassium and anion-gap thresholds; do not use them to exclude DKA with near-normal glucose or to determine resolution by anion gap alone. Existing calculators have not been changed by adding these figures.
      </Callout>
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        {charts.map(({ asset, ...chart }) => <ClinicalReferenceFigure key={chart.title} src={asset.url} {...chart} />)}
      </div>
      <p className="text-xs text-muted-foreground">Uploaded educational figures. The clinical essentials chart cites the adult hyperglycemic crises consensus report (2024). Confirm dosing, monitoring, insulin overlap and SGLT2 decisions with the treating team and local protocol.</p>
    </section>
  );
}