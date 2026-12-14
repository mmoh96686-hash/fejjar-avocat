"use client";

import { useId, useState } from "react";
import clsx from "clsx";

export type FAQItem = { question: string; reponse: string };

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-y border-trait-ivoire">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-reponse-${i}`;
        return (
          <div key={item.question} className={clsx(i > 0 && "border-t border-trait-ivoire")}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-center justify-between gap-6 py-6 text-start"
              >
                <span className="font-display text-[1.3125rem] leading-snug group-hover:underline">{item.question}</span>
                <span aria-hidden="true" className="relative size-3.5 shrink-0">
                  <span className="absolute inset-x-0 top-1/2 border-t border-current" />
                  <span
                    className={clsx(
                      "absolute inset-y-0 left-1/2 border-s border-current transition-transform duration-300",
                      isOpen && "scale-y-0"
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-label={item.question}
              className={clsx(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="max-w-[40rem] pb-8 leading-relaxed text-gris">{item.reponse}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
