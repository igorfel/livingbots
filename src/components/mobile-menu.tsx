"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageToggle } from "@/components/language-toggle";
import { itchProfileHref } from "@/lib/content";

const rowClass =
  "flex min-h-14 items-center justify-between border-b border-hairline/70 px-6 text-lg text-fg transition-colors active:bg-panel";

/**
 * Phone navigation: a menu button in the top bar opens a full-width sheet with
 * big, thumb-sized rows and the language switch. Hidden from `md` up, where the
 * inline nav takes over.
 */
export function MobileMenu() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Route changes (including hash links on the same page) close the sheet.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // Rotating or resizing past the breakpoint must not leave the page locked.
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("closeMenu") : t("menu")}
        onClick={() => setOpen((v) => !v)}
        className="grid size-11 place-items-center rounded-full border border-hairline text-fg transition-colors active:bg-panel"
      >
        <svg
          viewBox="0 0 20 20"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
        </svg>
      </button>

      {open && (
        <>
          {/* Tap outside the sheet to dismiss. */}
          <div
            aria-hidden="true"
            onClick={close}
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-ink/70 backdrop-blur-sm"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-3.5rem)] overflow-y-auto overscroll-contain border-b border-hairline bg-ink shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
          >
            <ul>
              <li>
                <Link
                  href={{ pathname: "/", hash: "arcanes" }}
                  onClick={close}
                  className={`${rowClass} font-medium text-arcane`}
                >
                  {t("arcanes")}
                </Link>
              </li>
              <li>
                <Link href={{ pathname: "/", hash: "games" }} onClick={close} className={rowClass}>
                  {t("games")}
                </Link>
              </li>
              <li>
                <Link href={{ pathname: "/", hash: "tools" }} onClick={close} className={rowClass}>
                  {t("tools")}
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={close} className={rowClass}>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href={{ pathname: "/about", hash: "contact" }}
                  onClick={close}
                  className={rowClass}
                >
                  {t("contact")}
                </Link>
              </li>
              <li>
                <a
                  href={itchProfileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowClass}
                >
                  <span>
                    {t("itch")}
                    <span className="sr-only"> ({t("external")})</span>
                  </span>
                  <span aria-hidden="true" className="text-fg-muted">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
                {t("languageToggle")}
              </span>
              <LanguageToggle />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
