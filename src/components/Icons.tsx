import type { ReactNode } from "react";

const paths = {
  home: <path d="M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10" />,
  faculty: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.6 2.7-5.6 6-5.6s6 2 6 5.6M16 5.2a3 3 0 0 1 0 5.6M17.5 14.6c2.2.6 3.5 2.4 3.5 5.4" /></>,
  campus: <path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-5h4v5M8 11.5h.01M16 11.5h.01M12 9.5h.01" />,
  book: <path d="M12 6c-2-1.5-4.8-2-9-2v14c4.2 0 7 .5 9 2 2-1.5 4.8-2 9-2V4c-4.2 0-7 .5-9 2Zm0 0v14" />,
  exam: <path d="M14 3H5v18h9M14 3l5 5v3M14 3v5h5M8 12h6M8 16h4M15 19.5l5-5 1.8 1.8-5 5H15z" />,
  result: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-2.6 5 2.6-1.5-7M9.6 9l1.7 1.7 3.2-3.2" /></>,
  award: <path d="M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9.5 18h5" />,
  calendar: <path d="M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17.5h2" />,
  quote: <path d="M4 5h16v11H9l-5 4V5Zm5 5.5h.01M12 10.5h.01M15 10.5h.01" />,
  partners: <path d="m12 8-3 3a1.8 1.8 0 0 0 2.5 2.5L14 11l5 5-3 3-2-1.5M3 7l4-2 5 2 5-2 4 2v8l-2 1M3 7v8l6 5 2-2" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4c0 1-1 2-2 2C10 20.5 3.5 14 3 6c0-1 1-2 2-2Z" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  pin: <><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" /></>,
  apply: <path d="M4 20h16M6 16l1-4L17 2l4 4-10 10-5 0Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrow: <path d="m9 6 6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  monitor: <path d="M3 4h18v12H3zM9 20h6M12 16v4" />,
  details: <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden>
      {paths[name]}
    </svg>
  );
}
