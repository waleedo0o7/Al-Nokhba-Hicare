import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getDepartments, getSiteSettings } from "@/lib/cms";
import { tajawal } from "@/lib/fonts";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import "@/styles/design-system.css";

function resolveHospitalAddress(
  address: string | null | undefined,
  locale: "ar" | "en",
): string {
  const trimmed = address?.trim();
  if (!trimmed || /تجريبي|placeholder/i.test(trimmed)) {
    return locale === "ar"
      ? "٣٥ شارع عبد الرازق السنهوري، مدينة نصر، القاهرة"
      : "35 Abdel Razek El Sanhoury St., Nasr City, Cairo";
  }
  return trimmed;
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dict = getDictionary(locale);
  const [siteSettingsResult, nativeSiteSettingsResult, departmentsResult] =
    await Promise.all([
      getSiteSettings(locale),
      locale === "en" ? getSiteSettings("en", false) : Promise.resolve(null),
      getDepartments(locale, { limit: 12 }),
    ]);
  const siteSettings = siteSettingsResult.data;
  const tagline =
    locale === "en"
      ? nativeSiteSettingsResult?.data?.tagline
      : siteSettings?.tagline;

  const hospitalName =
    siteSettings?.hospitalName || dict.site.defaultHospitalName;

  const departments = departmentsResult.data.map((dept) => ({
    slug: dept.slug,
    name: dept.name,
  }));

  return (
    <html lang={locale} dir={dir} className={`${tajawal.variable} ${tajawal.className}`}>
      <body className="hc-ds-root flex min-h-screen flex-col bg-page-bg text-body antialiased">
        <SiteHeader
          locale={locale}
          dict={dict}
          hospitalName={hospitalName}
          departments={departments}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter
          locale={locale}
          dict={dict}
          hospitalName={hospitalName}
          tagline={tagline}
          address={resolveHospitalAddress(siteSettings?.address, locale)}
          workingHours={siteSettings?.workingHours}
          departments={departments}
          phones={{
            main: siteSettings?.mainPhoneVerified
              ? siteSettings.mainPhone
              : null,
            emergency: siteSettings?.emergencyPhoneVerified
              ? siteSettings.emergencyPhone
              : null,
          }}
          whatsapp={{
            appointments: siteSettings?.whatsappAppointmentsVerified
              ? siteSettings.whatsappAppointments
              : null,
            inquiries: siteSettings?.whatsappInquiriesVerified
              ? siteSettings.whatsappInquiries
              : null,
          }}
          email={siteSettings?.emailVerified ? siteSettings.email : null}
        />
      </body>
    </html>
  );
}
