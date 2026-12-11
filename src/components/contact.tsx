import { useTranslations } from "next-intl";
import { Section, SectionHeading } from "@/components/section";
import { EmailCta } from "@/components/email-cta";
import { HeroSwarm } from "@/components/hero-swarm";
import { contactEmail, contactLinks } from "@/lib/content";

export function Contact() {
  const t = useTranslations("Contact");

  return (
    <Section id="contact" navSection="contact" className="border-t border-hairline">
      <SectionHeading label={t("label")}>{t("heading")}</SectionHeading>
      <p className="mt-4 max-w-2xl text-fg-muted">{t("copy")}</p>

      <div className="relative mt-10 aspect-21/6 min-h-36 w-full" aria-hidden="true">
        <HeroSwarm word={t("swarmWord")} />
      </div>

      <EmailCta label={t("emailCta")} email={contactEmail} />

      <h3 className="mt-10 font-display text-lg font-semibold text-fg sm:mt-14">
        {t("linksHeading")}
      </h3>
      <ul className="mt-2 flex flex-wrap gap-x-6 text-sm sm:mt-4">
        {contactLinks.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-fg-muted underline-offset-4 hover:text-fg hover:underline active:text-fg"
            >
              {t(`links.${link.id}`)}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
