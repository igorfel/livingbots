import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageToggle } from "@/components/language-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { NavCompanion } from "@/components/nav-companion";
import { arcanes, brand, itchProfileHref } from "@/lib/content";

const linkClass =
  "whitespace-nowrap text-fg-muted transition-colors hover:text-fg focus-visible:text-fg";

export function Nav() {
  const t = useTranslations("Nav");

  return (
    <header className="sticky top-0 z-50 border-b border-hairline/70 bg-ink/85 backdrop-blur-md">
      {/* Phone: one 56px bar (logo, Play, menu) so the page keeps the screen.
          Desktop: logo, inline links, language switch. */}
      <nav
        className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-auto md:gap-6 md:py-4"
        aria-label="Main"
      >
        <Link
          href="/"
          aria-label={t("home")}
          className="-ml-1 flex min-h-11 items-center gap-2 rounded-md px-1 font-display text-base font-semibold tracking-tight md:ml-0 md:min-h-0 md:px-0 md:text-lg"
        >
          <Image src={brand.botHead} alt="" width={24} height={18} className="pixelated" />
          LivingBots
        </Link>
        <div className="flex items-center gap-2 md:order-last">
          <a
            href={arcanes.playHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-arcane inline-flex min-h-11 items-center rounded-md px-3.5 font-pixel text-sm font-bold uppercase tracking-wide md:hidden"
          >
            ▶ {t("play")}
            <span className="sr-only"> ({t("external")})</span>
          </a>
          <div className="hidden md:block">
            <LanguageToggle />
          </div>
          <MobileMenu />
        </div>
        <ul className="hidden items-center gap-x-5 text-sm md:ml-auto md:flex lg:gap-x-7">
          <li>
            <Link
              href={{ pathname: "/", hash: "arcanes" }}
              data-nav-item="arcanes"
              className="whitespace-nowrap font-medium text-arcane transition-colors hover:text-[#ffd885]"
            >
              {t("arcanes")}
            </Link>
          </li>
          <li>
            <Link
              href={{ pathname: "/", hash: "games" }}
              data-nav-item="games"
              className={linkClass}
            >
              {t("games")}
            </Link>
          </li>
          <li>
            <a
              href={itchProfileHref}
              target="_blank"
              rel="noopener noreferrer"
              data-nav-item="itch"
              className={linkClass}
            >
              {t("itch")}
              <span aria-hidden="true"> ↗</span>
              <span className="sr-only"> ({t("external")})</span>
            </a>
          </li>
          <li>
            <Link
              href={{ pathname: "/", hash: "tools" }}
              data-nav-item="tools"
              className={linkClass}
            >
              {t("tools")}
            </Link>
          </li>
          <li>
            <Link href="/about" data-nav-item="about" className={linkClass}>
              {t("about")}
            </Link>
          </li>
          <li>
            <Link
              href={{ pathname: "/about", hash: "contact" }}
              data-nav-item="contact"
              className={linkClass}
            >
              {t("contact")}
            </Link>
          </li>
        </ul>
        <NavCompanion />
      </nav>
    </header>
  );
}
