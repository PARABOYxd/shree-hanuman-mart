"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink } from "@/config/navigation";

export function MobileNavigation({
  primary,
  services,
}: {
  primary: NavLink[];
  services: { heading: string; links: NavLink[] }[];
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-sm border border-ink/20 text-ink"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {open && (
      <div
        id={panelId}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-rule bg-paper pb-28"
      >
        <nav aria-label="Mobile" className="px-5 py-4 sm:px-8">
          <ul className="divide-y divide-rule">
            {primary
              .filter((l) => l.href !== "/services")
              .map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="block py-3.5 text-lg font-semibold text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
          </ul>
          {services.map((g) => (
            <div key={g.heading} className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{g.heading}</p>
              <ul className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="block py-2.5 text-base text-ink-soft">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/services" onClick={close} className="mt-6 inline-block font-semibold text-accent-strong">
            All services
          </Link>
        </nav>
      </div>
      )}
    </div>
  );
}
