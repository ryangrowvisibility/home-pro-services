"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Do you handle only residential, or commercial too?",
    a: "Primarily residential — single-family homes, duplexes, small triplexes, and landlord-managed properties. Small commercial (a strip-mall storefront, a professional office, a restaurant patio) is on the table too. For anything larger — a warehouse pressure-wash, a multi-story office HVAC system — we usually recommend a specialist and can point you to one.",
  },
  {
    q: "How often should I schedule gutter cleaning in the Central Valley?",
    a: "For most homes with mature trees, twice a year is the honest answer: once after leaf-drop in mid-to-late fall, and once again before the first serious winter storm (late December / early January). Pine-heavy properties or homes near cottonwood may want a mid-summer check as well.",
  },
  {
    q: "Do you use eco-friendly cleaning solutions?",
    a: "For pressure washing, we use plant- and pet-safe surfactants where they help, and rely primarily on pressure and water temperature for the rest. For exterior wood cleaning we specifically use products safe around landscaping and pets during a wet-down.",
  },
  {
    q: "How long does duct cleaning take?",
    a: "A standard single-family residential system runs three to five hours depending on the number of runs, the accessibility of the plenum, and the condition of the evaporator coil. We do not upcharge for chemical treatments or 'sanitizing sprays' that don't actually clean anything.",
  },
  {
    q: "You diagnose window leaks — will you also do the repair?",
    a: "Most of the time yes: caulking failures, sill flashing repairs, and minor exterior seals are within our scope. If the diagnosis reveals a real stucco expansion crack, a rotted rough-opening frame, or a manufacturing defect in the window unit itself, that's a general-contractor job and we'll say so and refer.",
  },
  {
    q: "Do you provide written estimates?",
    a: "Yes — a written quote at the door for anything beyond a single-service same-day job. No hourly-plus-materials math done in the driveway; the number you see is the number you pay unless we discover something during the work that changes scope, in which case we stop and re-quote before proceeding.",
  },
  {
    q: "Are you licensed and insured?",
    a: "General liability insurance is in force. For work that requires a California contractor's license (typically anything structural or over the CSLB thresholds), we scope carefully to stay within the sub-threshold work our license class covers, or refer out. Ask on the call and we'll answer specifically to your scope.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b border-ink bg-cream-deep py-24 md:py-32">
      <div className="mx-auto max-w-[1080px] px-6 md:px-10">
        <div className="mb-14">
          <span className="label text-[11px] text-red">§ F — Reader Q &amp; A</span>
          <h2
            className="mt-4 font-display font-black text-ink"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              lineHeight: 0.94,
              letterSpacing: "-0.03em",
            }}
          >
            What people
            <br />
            <span className="italic font-normal text-red">ask</span> before
            calling.
          </h2>
        </div>

        <ul className="border-t-2 border-ink">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <li key={idx} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="press flex w-full items-baseline justify-between gap-6 py-6 text-left hover:text-red md:py-8"
                >
                  <span className="grid grid-cols-[auto_1fr] items-baseline gap-6">
                    <span className="label tabular text-[11px] text-red">
                      Q.{String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="font-display font-bold text-ink"
                      style={{
                        fontSize: "clamp(1.05rem, 1.5vw, 1.35rem)",
                        lineHeight: 1.25,
                        letterSpacing: "-0.015em",
                      }}
                    >
                      {f.q}
                    </span>
                  </span>
                  <span
                    className="font-display flex-shrink-0 self-center text-[24px] leading-none text-red transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="grid grid-cols-[auto_1fr] gap-6 pb-8 md:pb-10">
                    <span className="label text-[10.5px] text-ink-mid tabular">
                      A.
                    </span>
                    <p
                      className="font-display text-ink-mid"
                      style={{ fontSize: "1.05rem", lineHeight: 1.75 }}
                    >
                      {f.a}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
