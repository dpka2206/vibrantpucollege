"use client";

import { useState } from "react";
import { PersonCard } from "@/components/ui/Kit";
import { facultyGroups } from "@/content/faculty";

export function FacultyBrowser() {
  const [subject, setSubject] = useState("All");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = facultyGroups
    .filter((g) => subject === "All" || g.subject === subject)
    .map((g) => ({ ...g, members: g.members.filter((m) => m.name.toLowerCase().includes(needle)) }))
    .filter((g) => g.members.length > 0);
  const total = shown.reduce((sum, g) => sum + g.members.length, 0);

  return (
    <>
      <div className="z-20 flex flex-col gap-3 border-b border-line bg-white/95 px-4 py-3 backdrop-blur md:px-8 lg:sticky lg:top-20 xl:flex-row xl:items-center">
        <div role="group" aria-label="Filter by department" className="no-scrollbar flex flex-1 gap-2 overflow-x-auto p-1">
          {["All", ...facultyGroups.map((g) => g.subject)].map((name) => (
            <button key={name} type="button" aria-pressed={subject === name} onClick={() => setSubject(name)} className={`min-h-11 whitespace-nowrap rounded-full px-5 text-sm font-bold transition-colors ${subject === name ? "bg-navy text-white" : "bg-navy-soft text-navy hover:bg-cream"}`}>
              {name}
            </button>
          ))}
        </div>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name" aria-label="Search faculty by name" className="min-h-11 rounded-full border border-line bg-paper px-4 text-base focus:border-navy xl:w-64" />
      </div>
      <p role="status" className="sr-only">{total} faculty shown</p>
      {shown.map((group) => (
        <section key={group.subject} className="gutter py-12 odd:bg-navy-soft">
          <div className="wrap">
          <h2 className="t-section mb-6 flex items-baseline gap-3 text-navy-deep">
            Department of {group.subject}
            <span className="text-sm font-semibold text-muted">{group.members.length}</span>
          </h2>
          <ul className="people">
            {group.members.map((m) => (
              <PersonCard key={m.name} photo={m.photo} name={m.name} line={m.tag} sub={`${m.years} years of teaching`} />
            ))}
          </ul>
          </div>
        </section>
      ))}
      {total === 0 && <p className="px-4 py-16 text-center text-muted">No faculty member matches “{query}”.</p>}
    </>
  );
}
