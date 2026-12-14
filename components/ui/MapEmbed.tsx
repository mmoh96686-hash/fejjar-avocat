"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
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
    <div className="map-embed">
      {loaded ? (
        <iframe title={t("mapTitle")} referrerPolicy="no-referrer-when-downgrade" src={EMBED_URL} />
      ) : (
        <div className="map-embed__gate">
          <p>{t("mapNotice")}</p>
          <div className="btn-row">
            <button type="button" className="btn btn--secondary" onClick={() => setLoaded(true)}>
              {t("mapLoad")}
            </button>
            <a className="link" href={OPEN_URL} target="_blank" rel="noopener noreferrer">
              {t("mapOpen")}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
