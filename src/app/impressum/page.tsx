import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Impressum | ${siteConfig.name}`,
  description: `Anbieterinformationen von ${siteConfig.name}.`,
  alternates: { canonical: `${siteConfig.seo.url}/impressum` },
};

/* Falls eine USt-IdNr oder Wirtschafts-Identifikationsnummer vorliegt,
   muss sie gemäß § 5 DDG zusätzlich ergänzt werden. */

export default function ImpressumPage() {
  return (
    <LegalPageShell
      eyebrow="Rechtliches"
      title="Impressum"
      intro="Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)."
    >
      <div className="space-y-4 text-sm leading-relaxed text-stone-600">
        <div>
          <h2 className="mb-1 font-bold text-navy">Anbieter</h2>
          <p>
            {siteConfig.owner}
            <br />
            {siteConfig.name}
          </p>
        </div>

        <div>
          <h2 className="mb-1 font-bold text-navy">
            Geschäftsanschrift
          </h2>
          <p>
            {siteConfig.contact.address.street}
            <br />
            {siteConfig.contact.address.postalCode}{" "}
            {siteConfig.contact.address.city}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {siteConfig.contact.address.type} ·{" "}
            {siteConfig.contact.address.appointmentNote}
          </p>
        </div>

        <div>
          <h2 className="mb-1 font-bold text-navy">Kontakt</h2>
          <p dir="ltr">
            E-Mail: {siteConfig.contact.emailDisplay}
            <br />
            Telefon / WhatsApp: {siteConfig.contact.phoneDisplay}
          </p>
        </div>

        <div>
          <h2 className="mb-1 font-bold text-navy">Umsatzsteuer</h2>
          <p>
            Die Umsätze sind gemäß § 19 Abs. 1 UStG umsatzsteuerfrei
            (Kleinunternehmerregelung).
          </p>
        </div>

        <div>
          <h2 className="mb-1 font-bold text-navy">
            Verantwortlich für den Inhalt
          </h2>
          <p>{siteConfig.owner}</p>
        </div>
      </div>
    </LegalPageShell>
  );
}
