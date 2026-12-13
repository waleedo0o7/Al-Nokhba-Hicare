import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StateNotice } from "@/components/StateNotice";
import { TrackedActionLink } from "@/components/TrackedActionLink";
import {
  buildEmergencyTelHref,
  buildWhatsAppInquiryUrl,
} from "@/lib/booking";
import { getBranches, getSiteSettings } from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

function sanitizeExternalHttpUrl(url: string | null | undefined): string | null {
  if (!url || typeof url !== "string") {
    return null;
  }
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathname: "/contact",
    title: dict.contact.title,
    description: dict.contact.description,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const [siteRes, branchesRes] = await Promise.all([
    getSiteSettings(locale),
    getBranches(locale),
  ]);

  const site = siteRes.data;
  const anyUnavailable =
    siteRes.sourceUnavailable || branchesRes.sourceUnavailable;

  const mainTelHref = buildEmergencyTelHref({
    phone: site?.mainPhone,
    verified: Boolean(site?.mainPhoneVerified),
  });
  const inquiryWhatsapp = buildWhatsAppInquiryUrl({
    phone: site?.whatsappInquiries,
    verified: Boolean(site?.whatsappInquiriesVerified),
    locale,
  });
  const hasAnyVerifiedMainChannel = Boolean(
    (mainTelHref && site?.mainPhone) ||
      (site?.whatsappAppointmentsVerified && site?.whatsappAppointments) ||
      (inquiryWhatsapp.ok && site?.whatsappInquiries) ||
      (site?.emailVerified && site?.email),
  );

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.contact },
        ]}
      />

      <h1>{dict.nav.contact}</h1>

      {anyUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : null}

      <section aria-labelledby="main-channels-heading">
        <h2 id="main-channels-heading">{dict.contact.mainChannelsHeading}</h2>

        {!hasAnyVerifiedMainChannel ? (
          <StateNotice
            role="status"
            title={dict.states.unverifiedChannelTitle}
            message={dict.states.unverifiedChannelBody}
          />
        ) : null}

        <dl>
          {mainTelHref && site?.mainPhone ? (
            <>
              <dt>{dict.contact.phoneLabel}</dt>
              <dd>
                <a href={mainTelHref}>{site.mainPhone}</a>
              </dd>
            </>
          ) : null}

          {site?.whatsappAppointmentsVerified && site?.whatsappAppointments ? (
            <>
              <dt>{dict.contact.whatsappAppointmentsLabel}</dt>
              <dd>
                <Link href={`/${locale}/booking`}>
                  {dict.home.bookingCta} ({site.whatsappAppointments})
                </Link>
              </dd>
            </>
          ) : null}

          {inquiryWhatsapp.ok && site?.whatsappInquiries ? (
            <>
              <dt>{dict.contact.whatsappInquiriesLabel}</dt>
              <dd>
                <TrackedActionLink
                  href={inquiryWhatsapp.url}
                  event="inquiry_whatsapp_click"
                  locale={locale}
                  external
                >
                  {site.whatsappInquiries}
                </TrackedActionLink>
              </dd>
            </>
          ) : null}

          {site?.emailVerified && site?.email ? (
            <>
              <dt>{dict.contact.emailLabel}</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </>
          ) : null}

          {site?.address ? (
            <>
              <dt>{dict.contact.addressLabel}</dt>
              <dd>{site.address}</dd>
            </>
          ) : null}

          {site?.workingHours ? (
            <>
              <dt>{dict.contact.hoursLabel}</dt>
              <dd>{site.workingHours}</dd>
            </>
          ) : null}
        </dl>
      </section>

      <section aria-labelledby="contact-inquiry-heading">
        <h2 id="contact-inquiry-heading">{dict.contact.inquirySlotHeading}</h2>
        <p>{dict.contact.inquirySlotBody}</p>
        {inquiryWhatsapp.ok ? (
          <p>
            <TrackedActionLink
              href={inquiryWhatsapp.url}
              event="inquiry_whatsapp_click"
              locale={locale}
              external
            >
              {dict.booking.whatsappInquiryActionLabel}
            </TrackedActionLink>
          </p>
        ) : (
          <p role="alert">
            {dict.booking.whatsappDisabledNotice} {inquiryWhatsapp.reason}
          </p>
        )}
        <p>
          <Link href={`/${locale}/booking?type=inquiry`}>
            {dict.contact.inquirySlotCta}
          </Link>
        </p>
        <p>
          <Link href={`/${locale}/booking`}>{dict.home.bookingCta}</Link>
        </p>
      </section>

      <section aria-labelledby="branches-heading">
        <h2 id="branches-heading">{dict.contact.branchesHeading}</h2>
        {branchesRes.data.length === 0 ? (
          <StateNotice message={dict.states.emptyList} />
        ) : (
          <ul>
            {branchesRes.data.map((branch) => {
              const mapUrl = branch.mapUrlVerified
                ? sanitizeExternalHttpUrl(branch.mapUrl)
                : null;
              const branchTel = buildEmergencyTelHref({
                phone: branch.phone,
                verified: Boolean(branch.phoneVerified),
              });
              const branchWhatsapp = buildWhatsAppInquiryUrl({
                phone: branch.whatsappNumber,
                verified: Boolean(branch.whatsappNumberVerified),
                locale,
              });
              const hasAnyVerifiedBranchChannel = Boolean(
                (branchTel && branch.phone) ||
                  (branchWhatsapp.ok && branch.whatsappNumber) ||
                  mapUrl,
              );
              return (
                <li key={branch.id}>
                  <article>
                    <h3>
                      {branch.name}
                      {branch.isPrimary
                        ? ` (${dict.contact.primaryBranchLabel})`
                        : ""}
                    </h3>
                    <dl>
                      <dt>{dict.contact.addressLabel}</dt>
                      <dd>{branch.address}</dd>

                      {branch.workingHours ? (
                        <>
                          <dt>{dict.contact.hoursLabel}</dt>
                          <dd>{branch.workingHours}</dd>
                        </>
                      ) : null}

                      {branchTel && branch.phone ? (
                        <>
                          <dt>{dict.contact.phoneLabel}</dt>
                          <dd>
                            <a href={branchTel}>{branch.phone}</a>
                          </dd>
                        </>
                      ) : null}

                      {branchWhatsapp.ok && branch.whatsappNumber ? (
                        <>
                          <dt>{dict.contact.whatsappInquiriesLabel}</dt>
                          <dd>
                            <TrackedActionLink
                              href={branchWhatsapp.url}
                              event="inquiry_whatsapp_click"
                              locale={locale}
                              external
                            >
                              {branch.whatsappNumber}
                            </TrackedActionLink>
                          </dd>
                        </>
                      ) : null}
                    </dl>
                    {!hasAnyVerifiedBranchChannel ? (
                      <p>{dict.states.unverifiedChannelTitle}</p>
                    ) : null}
                    {mapUrl ? (
                      <p>
                        <a
                          href={mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {dict.contact.mapLinkLabel}
                        </a>
                      </p>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
