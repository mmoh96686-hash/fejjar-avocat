"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter, routing } from "@/i18n/routing";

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

  const labels: Record<string, string> = compact
    ? { fr: "FR", ar: "AR" }
    : { fr: "Français", ar: "العربية" };

  return (
    <div className={`flex items-center gap-2 text-[12px] uppercase tracking-[0.08em] whitespace-nowrap ${className ?? ""}`}>
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span className="text-current/25" aria-hidden="true">|</span>}
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: l })}
            aria-current={locale === l ? "true" : undefined}
            className={
              l === locale
                ? "text-dore font-medium"
                : "opacity-60 hover:opacity-100 transition-opacity"
            }
          >
            {labels[l]}
          </button>
        </span>
      ))}
    </div>
  );
}
