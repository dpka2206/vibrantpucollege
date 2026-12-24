"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MAP_DIRECTIONS_URL, MAP_EMBED_URL } from "@/data/site";
import { PinIcon } from "./icons";

/** An address that opens the campus map in a popup. */
export function MapLink({ children }: { children: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="map-link" title="Open map" onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && createPortal(<MapDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function MapDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="mapdlg"
      aria-label="Map to the campus"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button className="x" type="button" aria-label="Close map" onClick={onClose}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      <div className="mapcard">
        <div className="fallback" />
        <div className="pin">
          <PinIcon />
        </div>
        <iframe title="Map to New Vibrant PU College" referrerPolicy="no-referrer-when-downgrade" src={MAP_EMBED_URL} />
        <div className="map-over">
          <div>
            <b>New Vibrant PU College</b>
            <span>Vidyapeetha Campus, Kallabettu, Moodubidire 574197</span>
          </div>
          <a className="btn btn-sun" target="_blank" rel="noopener" href={MAP_DIRECTIONS_URL}>
            Get directions
          </a>
        </div>
      </div>
    </dialog>
  );
}
