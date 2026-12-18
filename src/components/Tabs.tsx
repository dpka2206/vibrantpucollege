"use client";

import { type KeyboardEvent, type ReactNode, useEffect, useState } from "react";

type Tab = { id: string; label: string; content: ReactNode };

export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(tabs[0].id);

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (tabs.some((t) => t.id === id)) setActive(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tabs]);

  const select = (id: string) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length].id;
    select(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label={label} className="no-scrollbar sticky top-16 z-20 flex gap-2 overflow-x-auto border-b border-line bg-white/95 px-4 py-3 backdrop-blur md:px-8 lg:top-20">
        {tabs.map((tab, index) => (
          <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={active === tab.id} aria-controls={`panel-${tab.id}`} tabIndex={active === tab.id ? 0 : -1} onClick={() => select(tab.id)} onKeyDown={(e) => onKeyDown(e, index)} className={`min-h-11 flex-1 whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors ${active === tab.id ? "bg-navy text-white" : "text-navy hover:bg-navy-soft"}`}>
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} hidden={active !== tab.id} className="gutter bg-navy-soft py-12">
          <div className="wrap">{tab.content}</div>
        </div>
      ))}
    </>
  );
}
