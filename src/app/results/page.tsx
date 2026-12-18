import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { Tabs } from "@/components/Tabs";
import { ScoreList } from "@/components/ScoreList";
import { TopperGrid } from "@/components/ui/Kit";
import { PageHero } from "@/components/ui/PageHero";
import { alumni, jeeAdvanced, jeeMain, kcet, neet, puc } from "@/content/results";

export const metadata: Metadata = { title: "Results", description: "II PUC, NEET, JEE and K-CET 2026 results of New Vibrant PU College." };

function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="mb-5 flex flex-wrap justify-center gap-3">
      {items.map((s) => (
        <div key={s.label} className="flex min-w-28 flex-1 flex-col-reverse rounded-xl bg-white p-3 text-center">
          <dt className="text-xs font-semibold text-muted">{s.label}</dt>
          <dd className="font-display text-3xl font-bold tabular-nums text-crimson">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const tabs = [
  { id: "puc", label: "II PUC", content: <><Stats items={puc.stats} /><TopperGrid people={puc.toppers} /><ScoreList title="More high scorers, out of 600" rows={puc.all} /></> },
  { id: "neet", label: "NEET", content: <><TopperGrid people={neet.toppers} /><ScoreList title="More NEET percentiles" rows={neet.all} /></> },
  { id: "jee-main", label: "JEE Main", content: <><Stats items={jeeMain.bands.map((b) => ({ value: b.value, label: `Percentile · ${b.label}` }))} /><TopperGrid people={jeeMain.toppers} /><ScoreList title="More JEE Main percentiles" rows={jeeMain.all} /></> },
  { id: "jee-advanced", label: "JEE Advanced", content: <TopperGrid people={jeeAdvanced} /> },
  { id: "kcet", label: "K-CET", content: <><TopperGrid people={kcet.toppers} /><ScoreList title="More K-CET ranks" rows={kcet.all} /></> },
  { id: "stars", label: "Vibrant Stars", content: <><p className="mb-4 text-center text-sm text-muted">Our students at reputed institutions.</p><TopperGrid people={alumni} /></> },
];

export default function ResultsPage() {
  return (
    <>
      <PageHero eyebrow="Results" title="Results 2026" description="Board, NEET, JEE and K-CET performance of our students." />
      <Tabs label="Examination" tabs={tabs} />
      <FinalCta />
    </>
  );
}
