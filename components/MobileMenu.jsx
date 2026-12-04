"use client";

import { useEffect, useState } from "react";

export default function MobileMenu({ links }) {
  const [open, setOpen] = useState(false);

  // While the menu is open, let the Escape key close it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex size-11 items-center justify-center rounded-full text-heading transition-colors hover:bg-sand"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* The panel hangs below the header, full width */}
      <ul
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y border-line bg-bg px-5 py-2 shadow-lg"
      >
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-lead font-semibold text-heading hover:text-green"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
