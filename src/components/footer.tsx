import Image from "next/image";
import { useTranslations } from "next-intl";
import { LanguageToggle } from "@/components/language-toggle";
import { brand, company, socialLinks } from "@/lib/content";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-hairline bg-panel/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-start sm:justify-between sm:py-12">
        <div className="flex items-center gap-4">
          <Image
            src={brand.botHead}
            alt=""
            width={40}
            height={30}
            className="pixelated"
          />
          <div>
            <p className="font-display font-semibold text-fg">{t("line")}</p>
            <p className="mt-1 text-sm text-fg-muted">{t("place")}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:items-end sm:gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
            {t("follow")}
          </p>
          <ul className="-mx-2 flex flex-wrap text-sm sm:mx-0 sm:gap-x-5">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center px-2 text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline active:text-fg sm:px-0"
                >
                  {t(`socials.${link.id}`)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 w-fit">
            <LanguageToggle />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-10">
        <ul className="flex flex-col gap-x-8 gap-y-1.5 border-t border-hairline pt-6 text-xs text-fg-muted sm:flex-row sm:flex-wrap">
          <li>{company.legalName}</li>
          <li>CNPJ {company.cnpj}</li>
          <li>{t("location")}</li>
        </ul>
      </div>
    </footer>
  );
}
