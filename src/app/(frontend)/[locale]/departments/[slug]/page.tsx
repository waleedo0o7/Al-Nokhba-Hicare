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
  extractPublishedRelation,
  extractPublishedRelations,
  getDepartmentBySlug,
  getDoctors,
  getServices,
  getSiteSettings,
} from "@/lib/cms";
import { getDictionary, getDirection, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import type { Department } from "@/payload-types";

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
  const deptRes = await getDepartmentBySlug(locale, slug);
  const dept = deptRes.data;

  return buildPageMetadata({
    locale,
    pathname: "/departments/" + encodeURIComponent(slug),
    title:
      dept?.seo?.title ||
      (dept
        ? `${dept.name} | ${dict.nav.departments}`
        : dict.departments.title),
    description:
      dept?.seo?.description ||
      dept?.shortDescription ||
      dict.departments.description,
    canonicalUrl: dept?.seo?.canonicalUrl,
    noIndex: !deptRes.nativeLocales.includes(locale) || dept?.seo?.noIndex,
    canonicalLocale: dept?.contentLocale,
    alternateLocales: deptRes.nativeLocales,
  });
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const deptRes = await getDepartmentBySlug(locale, slug);

  if (deptRes.sourceUnavailable) {
    return (
      <>
        <Breadcrumbs
          dict={dict}
          items={[
            { label: dict.breadcrumbs.home, href: `/${locale}` },
            { label: dict.nav.departments, href: `/${locale}/departments` },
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

  const dept = deptRes.data;
  if (!dept) {
    notFound();
  }

  const contentLanguage =
    dept.contentLocale === locale ? undefined : dept.contentLocale;
  const contentDirection = contentLanguage
    ? getDirection(contentLanguage)
    : undefined;

  const [doctorsRes, servicesRes, siteRes] = await Promise.all([
    getDoctors(locale, { departmentId: dept.id }),
    getServices(locale, { departmentId: dept.id }),
    getSiteSettings(locale),
  ]);

  const departmentOption: BookingDepartmentOption = {
    id: dept.id,
    name: dept.name,
    slug: dept.slug,
    whatsappAvailable: dept.whatsappAvailable !== false,
  };

  const eligibleDoctorOptions: BookingDoctorOption[] = doctorsRes.data.map(
    (doc) => ({
      id: doc.id,
      name: doc.name,
      slug: doc.slug,
      departmentIds: extractPublishedRelations<Department>(
        doc.departments,
        "departments",
      ).map((item) => item.id),
      acceptingBookingRequests: doc.acceptingBookingRequests !== false,
    }),
  );

  const site = siteRes.data;
  const image = extractPublishedRelation(dept.image);

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.departments, href: `/${locale}/departments` },
          {
            label: (
              <span lang={contentLanguage} dir={contentDirection}>
                {dept.name}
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
          {dept.name}
        </h1>
        <p lang={contentLanguage} dir={contentDirection}>
          {dept.shortDescription}
        </p>
        {image?.url &&
        (!image.mimeType || image.mimeType.startsWith("image/")) ? (
          // Payload serves uploads directly and older media may lack dimensions.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={image.alt ?? ""}
            lang={contentLanguage}
            width={image.width ?? undefined}
            height={image.height ?? undefined}
            decoding="async"
          />
        ) : null}
        {dept.description ? (
          <div lang={contentLanguage} dir={contentDirection}>
            <RichText data={dept.description as RichTextData} />
          </div>
        ) : null}
      </article>

      <section aria-labelledby="dept-doctors-heading">
        <h2 id="dept-doctors-heading">
          {dict.departments.relatedDoctorsHeading}
        </h2>
        {doctorsRes.data.length === 0 ? (
          <p>{dict.departments.noRelatedDoctors}</p>
        ) : (
          <ul>
            {doctorsRes.data.map((doc) => (
              <li key={doc.id}>
                <article>
                  <h3>
                    <Link href={`/${locale}/doctors/${doc.slug}`}>
                      {doc.name}
                    </Link>
                  </h3>
                  <p>
                    {doc.title} — {doc.specialty}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="dept-services-heading">
        <h2 id="dept-services-heading">
          {dict.departments.relatedServicesHeading}
        </h2>
        {servicesRes.data.length === 0 ? (
          <p>{dict.departments.noRelatedServices}</p>
        ) : (
          <ul>
            {servicesRes.data.map((svc) => (
              <li key={svc.id}>
                <article>
                  <h3>{svc.name}</h3>
                  <p>{svc.shortDescription}</p>
                </article>
              </li>
            ))}
          </ul>
        )}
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
        departments={[departmentOption]}
        doctors={eligibleDoctorOptions}
        lockedDepartmentSlug={dept.slug}
        headingId="dept-booking-heading"
      />

      <section aria-labelledby="dept-booking-link-heading">
        <h2 id="dept-booking-link-heading">
          {dict.departments.bookingSlotHeading}
        </h2>
        <p>{dict.departments.bookingSlotBody}</p>
        <p>
          {dept.whatsappAvailable
            ? dict.departments.whatsappAvailable
            : dict.departments.whatsappUnavailable}
        </p>
        <p>
          <Link
            href={`/${locale}/booking?department=${encodeURIComponent(dept.slug)}`}
          >
            {dict.departments.bookingSlotCta}
          </Link>
        </p>
      </section>
    </>
  );
}
