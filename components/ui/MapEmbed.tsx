"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import { CABINET } from "@/lib/constants";

const query = encodeURIComponent(CABINET.mapsQuery);
const EMBED_URL = `https://www.google.com/maps?q=${query}&output=embed`;
const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${query}`;

/**
 * Google Maps embed that loads only after an explicit click. Loading the
 * iframe sends browsing data to Google (and may set its cookies), so it must
 * not happen on page load: the privacy policy promises no tracking cookies.
 */
export function MapEmbed() {
  const t = useTranslations("contactPage");
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="aspect-[4/3] w-full border border-noir/10 overflow-hidden">
      {loaded ? (
        <iframe
          title={t("mapTitle")}
          className="w-full h-full grayscale"
          referrerPolicy="no-referrer-when-downgrade"
          src={EMBED_URL}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-gris-clair/40 px-6 text-center">
          <MapPin size={22} strokeWidth={1.5} className="text-dore-fonce" aria-hidden="true" />
          <p className="max-w-xs text-[13px] leading-relaxed text-noir/70">
            {t("mapNotice")}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="border border-noir px-5 py-3 text-[12px] uppercase tracking-[0.12em] text-noir transition-colors duration-300 hover:bg-noir hover:text-blanc-casse"
            >
              {t("mapLoad")}
            </button>
            <a
              href={OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-[12px] uppercase tracking-[0.12em] text-noir underline underline-offset-4 decoration-dore transition-colors hover:text-dore-fonce"
            >
              {t("mapOpen")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
