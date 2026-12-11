import Image from "next/image";
import { useTranslations } from "next-intl";
import { ExternalArrow, Section, SectionHeading } from "@/components/section";
import { arcanes, itchGames, itchProfileHref } from "@/lib/content";

export function ItchBand() {
  const t = useTranslations("Itch");

  return (
    <Section id="itch" navSection="itch" className="border-t border-hairline">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <a
          href={arcanes.itchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative order-last block overflow-hidden rounded-2xl border border-hairline active:opacity-90 lg:order-first"
          aria-label="Arcanes on itch.io"
        >
          <Image
            src={arcanes.itchCover}
            alt=""
            placeholder="blur"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </a>

        <div>
          <SectionHeading label={t("label")}>{t("heading")}</SectionHeading>
          <p className="mt-4 text-pretty text-fg-muted">{t("copy")}</p>

          <ul className="mt-6 divide-y divide-hairline border-y border-hairline sm:mt-8">
            {itchGames.map((game) => (
              <li key={game.id}>
                <a
                  href={game.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center justify-between gap-4 py-3 active:bg-panel/60"
                >
                  <span>
                    <span className="block font-display font-semibold text-fg transition-colors group-hover:text-foreman">
                      {game.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-fg-muted">
                      {t(`items.${game.id}`)}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-fg-muted transition-transform group-hover:translate-x-1 group-hover:text-foreman"
                  >
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href={itchProfileHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreman px-6 font-medium text-ink transition-opacity hover:opacity-90 active:opacity-80 sm:mt-8 sm:w-auto"
          >
            {t("cta")} <ExternalArrow />
          </a>
        </div>
      </div>
    </Section>
  );
}
