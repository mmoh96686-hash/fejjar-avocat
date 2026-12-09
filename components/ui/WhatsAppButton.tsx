"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { MessageCircle, X, Send, RotateCcw } from "lucide-react";
import clsx from "clsx";
import { CABINET, getCabinetName } from "@/lib/constants";
import { useLocale } from "next-intl";

type DomainItem = { nom: string };

type Step = "intro" | "domain" | "name" | "phone" | "confirm" | "sent";

type Bubble =
  | { kind: "bot"; id: string; text: string }
  | { kind: "user"; id: string; text: string }
  | { kind: "summary"; id: string };

function buildWhatsAppMessage(
  t: ReturnType<typeof useTranslations<"whatsapp">>,
  name: string,
  phone: string,
  domainNom: string
) {
  const lines = [
    t("message.greeting"),
    "",
    t("message.intro"),
    "",
    t("message.nameLabel"),
    name,
    "",
    t("message.phoneLabel"),
    phone,
    "",
    t("message.domainLabel"),
    domainNom,
    "",
    t("message.outro"),
  ];
  return lines.join("\n");
}

let uid = 0;
const nextId = () => `b${++uid}`;

function WhatsAppModal({
  onClose,
  initialDomainSlug,
}: {
  onClose: () => void;
  initialDomainSlug?: string;
}) {
  const t = useTranslations("whatsapp");
  const td = useTranslations("domains");
  const locale = useLocale();
  const order = td.raw("order") as string[];
  const items = td.raw("items") as Record<string, DomainItem>;

  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [step, setStep] = useState<Step>("intro");
  const [typing, setTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const name = useRef("");
  const phone = useRef("");
  const domainSlug = useRef(initialDomainSlug ?? "");
  const finalMessage = useRef("");

  const scrollRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  function say(text: string, delay = 550) {
    return new Promise<void>((resolve) => {
      setTyping(true);
      const timer = setTimeout(() => {
        setTyping(false);
        setBubbles((prev) => [...prev, { kind: "bot", id: nextId(), text }]);
        resolve();
      }, delay);
      timers.current.push(timer);
    });
  }

  function reply(text: string) {
    setBubbles((prev) => [...prev, { kind: "user", id: nextId(), text }]);
  }

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    (async () => {
      await say(t("chat.greeting1"), 400);
      await say(t("chat.greeting2", { nom: getCabinetName(locale) }), 700);
      if (domainSlug.current) {
        reply(items[domainSlug.current]?.nom ?? domainSlug.current);
        await say(t("chat.askName"), 600);
        setStep("name");
      } else {
        await say(t("chat.askDomain"), 600);
        setStep("domain");
      }
    })();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [bubbles, typing]);

  async function handleDomainPick(slug: string) {
    domainSlug.current = slug;
    reply(items[slug]?.nom ?? slug);
    setInputValue("");
    setError(null);
    await say(t("chat.askName"), 550);
    setStep("name");
  }

  async function handleNameSubmit() {
    const value = inputValue.trim();
    if (value.length < 2) {
      setError(t("chat.errorName"));
      return;
    }
    name.current = value;
    reply(value);
    setInputValue("");
    setError(null);
    await say(t("chat.askPhone", { name: value }), 550);
    setStep("phone");
  }

  async function handlePhoneSubmit() {
    const value = inputValue.trim();
    if (value.length < 8) {
      setError(t("chat.errorPhone"));
      return;
    }
    phone.current = value;
    reply(value);
    setInputValue("");
    setError(null);
    await say(t("chat.summaryIntro"), 550);
    setBubbles((prev) => [...prev, { kind: "summary", id: nextId() }]);
    await say(t("chat.confirmQuestion"), 500);
    setStep("confirm");
  }

  function handleInputSubmit() {
    if (step === "name") handleNameSubmit();
    else if (step === "phone") handlePhoneSubmit();
  }

  async function handleSend() {
    const domainNom = items[domainSlug.current]?.nom ?? "";
    const message = buildWhatsAppMessage(t, name.current, phone.current, domainNom);
    finalMessage.current = message;
    const url = `https://wa.me/${CABINET.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    reply(t("chat.send"));
    await say(t("chat.sentTitle") + " " + t("chat.sentText"), 500);
    setStep("sent");
  }

  function handleReopen() {
    const url = `https://wa.me/${CABINET.whatsappNumber}?text=${encodeURIComponent(finalMessage.current)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleRestart() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    name.current = "";
    phone.current = "";
    domainSlug.current = "";
    finalMessage.current = "";
    setInputValue("");
    setError(null);
    setBubbles([]);
    setStep("intro");
    (async () => {
      await say(t("chat.greeting1"), 300);
      await say(t("chat.askDomain"), 500);
      setStep("domain");
    })();
  }

  const inputType = step === "phone" ? "tel" : "text";
  const placeholder =
    step === "name" ? t("chat.namePlaceholder") : step === "phone" ? t("chat.phonePlaceholder") : "";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="presentation">
      <div className="absolute inset-0 bg-noir/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-modal-title"
        className="relative flex w-full max-w-md flex-col overflow-hidden border border-dore/30 bg-blanc-casse shadow-2xl max-h-[88vh]"
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-dore/25 bg-noir px-5 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-dore/50 bg-noir text-dore">
            <MessageCircle size={18} strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <p id="whatsapp-modal-title" className="truncate font-display text-[15px] text-blanc-casse">
              {getCabinetName(locale)}
            </p>
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-dore/80">
              <span className="h-1.5 w-1.5 rounded-full bg-dore" />
              {t("chat.headerStatus")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("modal.close")}
            className="text-blanc-casse/50 transition-colors hover:text-dore"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Transcript */}
        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-gris-clair/40 px-4 py-5">
          {bubbles.map((b) => {
            if (b.kind === "summary") {
              return (
                <div key={b.id} className="flex justify-start">
                  <div className="max-w-[85%] space-y-1.5 rounded-2xl rounded-tl-sm border border-dore/30 bg-white px-4 py-3 text-[13.5px] leading-relaxed text-noir shadow-sm">
                    <p className="flex justify-between gap-4">
                      <span className="text-noir/50">{t("chat.summaryName")}</span>
                      <span className="text-end font-medium">{name.current}</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span className="text-noir/50">{t("chat.summaryPhone")}</span>
                      <span className="text-end font-medium">{phone.current}</span>
                    </p>
                    <p className="flex justify-between gap-4">
                      <span className="text-noir/50">{t("chat.summaryDomain")}</span>
                      <span className="text-end font-medium">{items[domainSlug.current]?.nom}</span>
                    </p>
                  </div>
                </div>
              );
            }
            const isBot = b.kind === "bot";
            return (
              <div key={b.id} className={clsx("flex", isBot ? "justify-start" : "justify-end")}>
                <div
                  className={clsx(
                    "max-w-[80%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed shadow-sm",
                    isBot
                      ? "rounded-tl-sm border border-dore/20 bg-white text-noir"
                      : "rounded-tr-sm bg-noir text-blanc-casse"
                  )}
                >
                  {b.text}
                </div>
              </div>
            );
          })}

          {typing && (
            <div className="flex justify-start">
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-dore/20 bg-white px-4 py-3 shadow-sm">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-noir/40"
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quick replies for domain choice */}
          {step === "domain" && !typing && (
            <div className="flex flex-wrap justify-start gap-2 pt-1">
              {order.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => handleDomainPick(slug)}
                  className="rounded-full border border-dore/40 bg-white px-4 py-2 text-[12.5px] text-noir/80 transition-colors hover:border-dore hover:bg-dore hover:text-noir"
                >
                  {items[slug]?.nom}
                </button>
              ))}
            </div>
          )}

          {/* Confirm / send buttons */}
          {step === "confirm" && !typing && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={handleSend}
                className="inline-flex items-center gap-2 rounded-full bg-noir px-5 py-2.5 text-[12.5px] uppercase tracking-[0.1em] text-blanc-casse transition-colors hover:bg-dore hover:text-noir"
              >
                <MessageCircle size={14} strokeWidth={1.5} />
                {t("chat.send")}
              </button>
            </div>
          )}

          {/* Sent state actions */}
          {step === "sent" && !typing && (
            <div className="flex flex-wrap justify-start gap-2 pt-1">
              <button
                type="button"
                onClick={handleReopen}
                className="inline-flex items-center gap-2 rounded-full bg-noir px-4 py-2 text-[12px] uppercase tracking-[0.1em] text-blanc-casse transition-colors hover:bg-dore hover:text-noir"
              >
                <MessageCircle size={13} strokeWidth={1.5} />
                {t("chat.reopen")}
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-full border border-dore/40 px-4 py-2 text-[12px] uppercase tracking-[0.1em] text-noir/70 transition-colors hover:border-dore hover:text-dore-fonce"
              >
                <RotateCcw size={13} strokeWidth={1.5} />
                {t("chat.restart")}
              </button>
            </div>
          )}
        </div>

        {/* Input bar (name / phone steps only) */}
        {(step === "name" || step === "phone") && (
          <div className="border-t border-dore/25 bg-blanc-casse px-4 py-3">
            {error && <p className="mb-2 text-xs text-red-700">{error}</p>}
            <div className="flex items-center gap-2">
              <input
                autoFocus
                type={inputType}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleInputSubmit();
                  }
                }}
                placeholder={placeholder}
                className="w-full flex-1 rounded-full border border-noir/20 bg-white px-4 py-2.5 text-[13.5px] outline-none transition-colors focus:border-dore"
              />
              <button
                type="button"
                onClick={handleInputSubmit}
                aria-label={t("chat.inputSend")}
                className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-noir text-dore transition-colors hover:bg-dore hover:text-noir"
              >
                <Send size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

/** SSR-safe "is this running on the client" check, without the cascading
 * re-render caused by calling setState inside a mount effect. */
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

// Colours of the inline button, by background. Pass colours through `tone`,
// never through `className` (see the note in components/ui/Button.tsx).
const INLINE_TONES = {
  // Light sections (default).
  light: "border-dore text-dore-fonce hover:bg-dore hover:text-noir",
  // Dark sections, gold outline (hero).
  gold: "border-dore/60 text-dore hover:bg-dore hover:text-noir",
  // Dark sections, neutral outline matching Button's "ghost" (closing band).
  ghost:
    "border-blanc-casse/40 text-blanc-casse hover:bg-dore hover:text-noir hover:border-dore",
} as const;

export function WhatsAppButton({
  domainSlug,
  variant = "inline",
  tone = "light",
  className,
}: {
  /** Pre-selects this domain in the modal (e.g. on a domain detail page). */
  domainSlug?: string;
  variant?: "inline" | "floating";
  tone?: keyof typeof INLINE_TONES;
  /** Layout only (margins, width…): colours go through `tone`. */
  className?: string;
}) {
  const t = useTranslations("whatsapp");
  const [open, setOpen] = useState(false);
  const mounted = useIsMounted();

  const modal =
    mounted && open
      ? createPortal(
          <WhatsAppModal onClose={() => setOpen(false)} initialDomainSlug={domainSlug} />,
          document.body
        )
      : null;

  if (variant === "floating") {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t("floatingAriaLabel")}
          className="fixed bottom-6 end-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-noir text-dore border border-dore/50 shadow-lg shadow-black/20 hover:bg-dore hover:text-noir transition-colors"
        >
          <MessageCircle size={24} strokeWidth={1.5} />
        </button>
        {modal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={clsx(
          "inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[13px] tracking-[0.12em] uppercase transition-colors duration-300 border",
          INLINE_TONES[tone],
          className
        )}
      >
        <MessageCircle size={15} strokeWidth={1.5} />
        {t("buttonLabel")}
      </button>
      {modal}
    </>
  );
}
