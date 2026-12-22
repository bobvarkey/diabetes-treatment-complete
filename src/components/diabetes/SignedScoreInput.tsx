import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function toggleScoreSign(value: string) {
  return value.startsWith("-") ? value.slice(1) : `-${value.replace(/^\+/, "")}`;
}

export default function SignedScoreInput({ value, onChange, label, id, placeholder, disabled }: {
  value: string; onChange: (value: string) => void; label: string;
  id?: string; placeholder?: string; disabled?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <Button type="button" variant="outline" className="h-10 w-10 shrink-0 text-xl" disabled={disabled}
        aria-label={`Toggle minus sign for ${label}`} aria-pressed={value.startsWith("-")}
        onClick={() => onChange(toggleScoreSign(value))}>−</Button>
      <Input id={id} aria-label={label} type="text" inputMode="decimal" value={value} placeholder={placeholder}
        disabled={disabled} onChange={(e) => onChange(e.target.value.replace(/−/g, "-"))} className="min-w-0" />
    </div>
  );
}

export function SignedNumberScoreInput({ value, onChange, label }: {
  value: number | null; onChange: (value: number | null) => void; label: string;
}) {
  const [draft, setDraft] = useState(value === null ? "" : String(value));
  useEffect(() => {
    setDraft((current) => value === null && (current === "-" || current === "-.") ? current : value === null ? "" : String(value));
  }, [value]);
  return <SignedScoreInput label={label} value={draft} onChange={(next) => {
    setDraft(next);
    const parsed = Number(next);
    onChange(next.trim() === "" || !Number.isFinite(parsed) ? null : parsed);
  }} />;
}