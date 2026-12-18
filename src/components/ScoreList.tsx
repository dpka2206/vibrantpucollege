"use client";

import { useState } from "react";
import type { Score } from "@/content/results";

export function ScoreList({ title, rows }: { title: string; rows: Score[] }) {
  const [query, setQuery] = useState("");
  const shown = rows.filter((row) => row.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="mt-8 overflow-hidden card">
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="t-card text-navy-deep">{title} <span className="text-sm font-semibold text-muted">· {rows.length} students</span></h2>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a student" aria-label={`Find a student in ${title}`} className="min-h-11 w-full rounded-full border border-line bg-paper px-4 text-base focus:border-navy sm:w-64" />
      </div>
      <ul className="grid max-h-96 gap-x-8 overflow-y-auto px-4 py-2 sm:grid-cols-2 xl:grid-cols-3" tabIndex={0} aria-label={title}>
        {shown.map((row) => (
          <li key={row.name} className="flex justify-between gap-3 border-b border-line/60 py-2 text-sm">
            <span>{row.name}</span>
            <span className="text-right font-extrabold tabular-nums text-navy">{row.value}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="px-4 pb-3 text-sm text-muted">{shown.length === 0 ? `No student matches “${query}”.` : ""}</p>
    </div>
  );
}
