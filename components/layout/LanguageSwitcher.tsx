"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { usePathname, useRouter, routing } from "@/i18n/routing";

const LABELS: Record<string, { court: string; long: string }> = {
  fr: { court: "FR", long: "Français" },
  ar: { court: "عربي", long: "العربية" },
};

export function LanguageSwitcher({
  className,
  compact,
}: {
  className?: string;
  compact?: boolean;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <ul className={clsx("flex items-center gap-1", className)}>
      {routing.locales.map((l) => {
        const actif = l === locale;
        const label = LABELS[l] ?? { court: l.toUpperCase(), long: l };
        return (
          <li key={l}>
            <button
              type="button"
              lang={l}
              onClick={() => router.replace(pathname, { locale: l })}
              aria-current={actif ? "true" : undefined}
              aria-label={compact ? label.long : undefined}
              className={clsx(
                "inline-flex min-h-11 min-w-11 items-center justify-center px-2",
                l === "ar" ? "font-[Amiri] text-lg" : "font-[Libre_Caslon_Text] text-[0.8125rem] tracking-[0.16em]"
              )}
            >
              <span
                className={clsx(
                  "border-b pb-0.5 transition-colors",
                  actif ? "border-or" : "border-transparent hover:border-current"
                )}
              >
                {compact ? label.court : label.long}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
