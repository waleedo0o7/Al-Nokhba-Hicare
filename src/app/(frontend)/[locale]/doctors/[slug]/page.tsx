import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AppointmentWhatsAppBuilder,
  type BookingDepartmentOption,
  type BookingDoctorOption,
} from "@/components/AppointmentWhatsAppBuilder";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RichText, type RichTextData } from "@/components/RichText";
import { StateNotice } from "@/components/StateNotice";
import {
  extractPublishedRelations,
  getDoctorBySlug,
  getSiteSettings,
} from "@/lib/cms";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import type { Branch, Department } from "@/payload-types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);
  const docRes = await getDoctorBySlug(locale, slug);
  const doc = docRes.data;

  return buildPageMetadata({
    locale,
    pathname: "/doctors/" + encodeURIComponent(slug),
    title:
      doc?.seo?.title ||
      (doc ? `${doc.name} | ${dict.nav.doctors}` : dict.doctors.title),
    description:
      doc?.seo?.description ||
      (doc ? `${doc.title} — ${doc.specialty}` : dict.doctors.description),
    canonicalUrl: doc?.seo?.canonicalUrl,
    noIndex: !docRes.nativeLocales.includes(locale) || doc?.seo?.noIndex,
    canonicalLocale: doc?.contentLocale,
    alternateLocales: docRes.nativeLocales,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const [docRes, siteRes] = await Promise.all([
    getDoctorBySlug(locale, slug),
    getSiteSettings(locale),
  ]);

  if (docRes.sourceUnavailable) {
    return (
      <>
        <Breadcrumbs
          dict={dict}
          items={[
            { label: dict.breadcrumbs.home, href: `/${locale}` },
            { label: dict.nav.doctors, href: `/${locale}/doctors` },
            { label: slug },
          ]}
        />
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      </>
    );
  }

  const doc = docRes.data;
  if (!doc) {
    notFound();
  }

  const contentLanguage =
    doc.contentLocale === locale ? undefined : doc.contentLocale;
  const contentDirection = contentLanguage
    ? getDirection(contentLanguage)
    : undefined;

  const departments = extractPublishedRelations<Department>(
    doc.departments,
    "departments",
  );
  const branches = extractPublishedRelations<Branch>(doc.branches, "branches");

  const departmentOptions: BookingDepartmentOption[] = departments.map(
    (dept) => ({
      id: dept.id,
      name: dept.name,
      slug: dept.slug,
      whatsappAvailable: dept.whatsappAvailable !== false,
    }),
  );

  const doctorOption: BookingDoctorOption = {
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    departmentIds: departments.map((dept) => dept.id),
    acceptingBookingRequests: doc.acceptingBookingRequests !== false,
  };

  const site = siteRes.data;

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.doctors, href: `/${locale}/doctors` },
          {
            label: (
              <span lang={contentLanguage} dir={contentDirection}>
                {doc.name}
              </span>
            ),
          },
        ]}
      />

      {contentLanguage ? (
        <StateNotice message={dict.states.arabicFallbackNotice} />
      ) : null}

      <article>
        <h1 lang={contentLanguage} dir={contentDirection}>
          {doc.name}
        </h1>
        <dl>
          <dt>{dict.doctors.titleLabel}</dt>
          <dd lang={contentLanguage} dir={contentDirection}>
            {doc.title}
          </dd>

          <dt>{dict.doctors.specialtyLabel}</dt>
          <dd lang={contentLanguage} dir={contentDirection}>
            {doc.specialty}
          </dd>

          {departments.length > 0 ? (
            <>
              <dt>{dict.doctors.departmentsLabel}</dt>
              <dd>
                <ul>
                  {departments.map((dept) => (
                    <li key={dept.id}>
                      <Link href={`/${locale}/departments/${dept.slug}`}>
                        <span lang={contentLanguage} dir={contentDirection}>
                          {dept.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </>
          ) : null}

          {branches.length > 0 ? (
            <>
              <dt>{dict.doctors.branchesLabel}</dt>
              <dd>
                <ul>
                  {branches.map((branch) => (
                    <li
                      key={branch.id}
                      lang={contentLanguage}
                      dir={contentDirection}
                    >
                      {branch.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </>
          ) : null}

          {doc.scheduleSummary ? (
            <>
              <dt>{dict.doctors.scheduleLabel}</dt>
              <dd>
                <p lang={contentLanguage} dir={contentDirection}>
                  {doc.scheduleSummary}
                </p>
                <p>{dict.doctors.scheduleDisclaimer}</p>
              </dd>
            </>
          ) : null}
        </dl>

        {Array.isArray(doc.qualifications) && doc.qualifications.length > 0 ? (
          <section aria-labelledby="doctor-qualifications-heading">
            <h2 id="doctor-qualifications-heading">
              {dict.doctors.qualificationsLabel}
            </h2>
            <ul>
              {doc.qualifications.map((item, idx) => (
                <li
                  key={item.id ?? idx}
                  lang={contentLanguage}
                  dir={contentDirection}
                >
                  {item.text}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {doc.bio ? (
          <section aria-labelledby="doctor-bio-heading">
            <h2 id="doctor-bio-heading">{dict.doctors.bioHeading}</h2>
            <div lang={contentLanguage} dir={contentDirection}>
              <RichText data={doc.bio as RichTextData} />
            </div>
          </section>
        ) : null}
      </article>

      <section aria-labelledby="doctor-booking-status-heading">
        <h2 id="doctor-booking-status-heading">
          {dict.doctors.bookingSlotHeading}
        </h2>
        <p>
          {doc.acceptingBookingRequests
            ? dict.doctors.acceptingBookings
            : dict.doctors.notAcceptingBookings}
        </p>
        <p>{dict.doctors.bookingSlotBody}</p>
        <p>
          <Link
            href={`/${locale}/booking?doctor=${encodeURIComponent(doc.slug)}`}
          >
            {dict.doctors.bookingSlotCta}
          </Link>
        </p>
      </section>

      <AppointmentWhatsAppBuilder
        locale={locale}
        dict={dict}
        whatsappPhone={
          site?.whatsappAppointmentsVerified === true
            ? site.whatsappAppointments
            : null
        }
        channelsVerified={site?.whatsappAppointmentsVerified === true}
        departments={departmentOptions}
        doctors={[doctorOption]}
        lockedDoctorSlug={doc.slug}
        headingId="doctor-whatsapp-booking-heading"
      />
    </>
  );
}
