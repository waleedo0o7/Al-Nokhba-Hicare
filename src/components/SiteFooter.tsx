import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo, Container } from "@/components/ui";
import { buildEmergencyTelHref, buildWhatsAppInquiryUrl } from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";

export interface FooterDepartmentLink {
  slug: string;
  name: string;
}

export interface SiteFooterPhones {
  main?: string | null;
  emergency?: string | null;
}

export interface SiteFooterWhatsapp {
  appointments?: string | null;
  inquiries?: string | null;
}

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
  hospitalName: string;
  tagline?: string | null;
  address?: string | null;
  workingHours?: string | null;
  departments?: FooterDepartmentLink[];
  phones?: SiteFooterPhones;
  whatsapp?: SiteFooterWhatsapp;
  email?: string | null;
}

const DEFAULT_ADDRESS = {
  ar: "٣٥ شارع عبد الرازق السنهوري، مدينة نصر، القاهرة",
  en: "35 Abdel Razek El Sanhoury St., Nasr City, Cairo",
} as const;

export function SiteFooter({
  locale,
  dict,
  hospitalName,
  tagline,
  address,
  workingHours,
  departments = [],
  phones,
  whatsapp,
  email,
}: SiteFooterProps) {
  const isAr = locale === "ar";
  const currentYear = new Date().getFullYear();

  const mainTelHref = buildEmergencyTelHref({
    phone: phones?.main,
    verified: Boolean(phones?.main),
  });
  const emergencyTelHref = buildEmergencyTelHref({
    phone: phones?.emergency,
    verified: Boolean(phones?.emergency),
  });
  const verifiedWhatsappNumber =
    whatsapp?.inquiries || whatsapp?.appointments || null;
  const floatingWhatsapp = buildWhatsAppInquiryUrl({
    phone: verifiedWhatsappNumber,
    verified: Boolean(verifiedWhatsappNumber),
    locale,
  });

  const displayAddress = address?.trim() || DEFAULT_ADDRESS[locale];
  const displayTagline = tagline?.trim() || dict.home.heroDefaultSubtitle;

  const hospitalLinks = [
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/doctors`, label: dict.nav.doctors },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/articles`, label: dict.nav.articles },
  ];

  const patientLinks = [
    { href: `/${locale}/booking`, label: dict.nav.booking },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/emergency`, label: dict.nav.emergency },
    {
      href: `/${locale}/contact`,
      label: isAr ? "تواصل معنا" : "Contact Us",
    },
  ];

  const headingClass =
    "relative mb-4 border-b border-white/15 pb-2.5 text-base font-bold text-white after:absolute after:bottom-0 after:start-0 after:h-0.5 after:w-10 after:bg-brand-secondary after:content-['']";

  return (
    <>
      <footer className="bg-brand-dark text-white">
        <Container>
          <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
            {/* 1. Brand Column */}
            <div className="lg:col-span-3">
              <Link
                href={`/${locale}`}
                aria-label={hospitalName}
                className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <BrandLogo variant="white" size="footer" alt={hospitalName} />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-primary-100/90">
                {displayTagline}
              </p>
            </div>

            {/* 2. Departments Column */}
            <div className="lg:col-span-3">
              <h2 className={headingClass}>{dict.nav.departments}</h2>
              {departments.length > 0 ? (
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {departments.map((dept) => (
                    <li key={dept.slug}>
                      <Link
                        href={`/${locale}/departments/${dept.slug}`}
                        className="text-sm text-primary-100/90 transition-colors hover:text-white"
                      >
                        {dept.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  href={`/${locale}/departments`}
                  className="text-sm text-primary-100/90 transition-colors hover:text-white"
                >
                  {dict.home.viewAllDepartments}
                </Link>
              )}
            </div>

            {/* 3. Hospital Column */}
            <div className="lg:col-span-2">
              <h2 className={headingClass}>{isAr ? "المستشفى" : "Hospital"}</h2>
              <nav aria-label={isAr ? "روابط المستشفى" : "Hospital links"}>
                <ul className="space-y-2.5">
                  {hospitalLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-primary-100/90 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* 4. For Patients Column */}
            <div className="lg:col-span-2">
              <h2 className={headingClass}>
                {isAr ? "للمرضى" : "For Patients"}
              </h2>
              <nav aria-label={dict.nav.footerLabel}>
                <ul className="space-y-2.5">
                  {patientLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-primary-100/90 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* 5. Contact Column */}
            <div className="lg:col-span-2">
              <h2 className={headingClass}>
                {isAr ? "تواصل معنا" : "Contact Us"}
              </h2>
              <ul className="space-y-3 text-sm text-primary-100/90">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-brand-secondary"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{displayAddress}</span>
                </li>

                {mainTelHref && phones?.main ? (
                  <li className="flex items-center gap-2.5">
                    <Phone
                      className="size-4 shrink-0 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <a
                      href={mainTelHref}
                      dir="ltr"
                      className="transition-colors hover:text-white"
                    >
                      {phones.main}
                    </a>
                  </li>
                ) : null}

                {emergencyTelHref &&
                phones?.emergency &&
                phones.emergency !== phones.main ? (
                  <li className="flex items-center gap-2.5">
                    <Phone
                      className="size-4 shrink-0 text-danger-300"
                      aria-hidden="true"
                    />
                    <a
                      href={emergencyTelHref}
                      dir="ltr"
                      className="transition-colors hover:text-white"
                    >
                      {phones.emergency}
                    </a>
                  </li>
                ) : null}

                {email ? (
                  <li className="flex items-start gap-2.5">
                    <Mail
                      className="mt-0.5 size-4 shrink-0 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${email}`}
                      dir="ltr"
                      className="break-all transition-colors hover:text-white"
                    >
                      {email}
                    </a>
                  </li>
                ) : null}

                {workingHours?.trim() ? (
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 size-4 shrink-0 text-brand-secondary"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{workingHours}</span>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-5 text-xs text-primary-100/80 sm:flex-row sm:text-sm">
            <p>
              {isAr
                ? `جميع الحقوق محفوظة © ${currentYear} ${hospitalName}`
                : `All rights reserved © ${currentYear} ${hospitalName}`}
            </p>
            <div className="flex items-center gap-5">
              <Link
                href={`/${locale}/privacy`}
                className="transition-colors hover:text-white"
              >
                {dict.nav.privacy}
              </Link>
              <Link
                href={`/${locale}/privacy#terms-heading`}
                className="transition-colors hover:text-white"
              >
                {dict.privacy.termsHeading}
              </Link>
            </div>
          </div>
        </Container>
      </footer>

      {floatingWhatsapp.ok ? (
        <a
          href={floatingWhatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
          className="fixed end-5 bottom-5 z-30 inline-flex size-13 items-center justify-center rounded-full bg-success-600 text-white shadow-elevated transition-transform duration-200 hover:scale-105 hover:bg-success-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
        >
          <MessageCircle className="size-6" aria-hidden="true" />
        </a>
      ) : null}
    </>
  );
}
