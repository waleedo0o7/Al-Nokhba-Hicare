import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StateNotice } from "@/components/StateNotice";
import { TrackedActionLink } from "@/components/TrackedActionLink";
import {
  buildEmergencyTelHref,
  buildWhatsAppEmergencyUrl,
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
    pathname: "/emergency",
    title: dict.emergency.title,
    description: dict.emergency.description,
  });
}

export default async function EmergencyPage({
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
  const mapUrl = site?.emergencyMapUrlVerified
    ? sanitizeExternalHttpUrl(site?.emergencyMapUrl)
    : null;
  const emergencyTelHref = buildEmergencyTelHref({
    phone: site?.emergencyPhone,
    verified: Boolean(site?.emergencyPhoneVerified),
  });
  const emergencyWhatsapp = buildWhatsAppEmergencyUrl({
    phone: site?.whatsappInquiries,
    verified: Boolean(site?.whatsappInquiriesVerified),
    locale,
  });

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.emergency },
        ]}
      />

      <h1>{dict.nav.emergency}</h1>

      {siteRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : null}

      <section aria-labelledby="emergency-hotline-heading">
        <h2 id="emergency-hotline-heading">
          {dict.emergency.hotlineHeading}
        </h2>
        {emergencyTelHref && site?.emergencyPhone ? (
          <p>
            <TrackedActionLink
              href={emergencyTelHref}
              event="emergency_call_click"
              locale={locale}
            >
              {dict.booking.emergencyCallActionLabel}: {site.emergencyPhone}
            </TrackedActionLink>
          </p>
        ) : (
          <StateNotice
            role="status"
            title={dict.states.unverifiedChannelTitle}
            message={dict.states.unverifiedChannelBody}
          />
        )}
      </section>

      <section aria-labelledby="emergency-channel-slot-heading">
        <h2 id="emergency-channel-slot-heading">
          {dict.emergency.channelSlotHeading}
        </h2>
        <p>{dict.emergency.channelSlotBody}</p>
        {emergencyWhatsapp.ok ? (
          <p>
            <TrackedActionLink
              href={emergencyWhatsapp.url}
              event="inquiry_whatsapp_click"
              locale={locale}
              external
            >
              {dict.booking.emergencyWhatsappActionLabel}
            </TrackedActionLink>
          </p>
        ) : (
          <p role="alert">
            {dict.booking.whatsappDisabledNotice} {emergencyWhatsapp.reason}
          </p>
        )}
      </section>

      <section aria-labelledby="emergency-hours-heading">
        <h2 id="emergency-hours-heading">{dict.emergency.hoursHeading}</h2>
        <p>{site?.workingHours || dict.emergency.defaultHours}</p>
      </section>

      {site?.address || mapUrl ? (
        <section aria-labelledby="emergency-address-heading">
          <h2 id="emergency-address-heading">
            {dict.emergency.addressHeading}
          </h2>
          {site?.address ? <p>{site.address}</p> : null}
          {mapUrl ? (
            <p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                {dict.emergency.mapLinkLabel}
              </a>
            </p>
          ) : null}
        </section>
      ) : null}

      {site?.emergencyInstructions ? (
        <section aria-labelledby="emergency-instructions-heading">
          <h2 id="emergency-instructions-heading">
            {dict.emergency.instructionsHeading}
          </h2>
          <p>{site.emergencyInstructions}</p>
        </section>
      ) : null}

      {branchesRes.data.length > 0 ? (
        <section aria-labelledby="emergency-branches-heading">
          <h2 id="emergency-branches-heading">
            {dict.emergency.branchesHeading}
          </h2>
          <ul>
            {branchesRes.data.map((branch) => {
              const branchMap = branch.mapUrlVerified
                ? sanitizeExternalHttpUrl(branch.mapUrl)
                : null;
              const branchTel = buildEmergencyTelHref({
                phone: branch.emergencyPhone,
                verified: Boolean(branch.emergencyPhoneVerified),
              });
              return (
                <li key={branch.id}>
                  <article>
                    <h3>{branch.name}</h3>
                    <p>{branch.address}</p>
                    {branch.workingHours ? <p>{branch.workingHours}</p> : null}
                    {branchTel && branch.emergencyPhone ? (
                      <p>
                        <TrackedActionLink
                          href={branchTel}
                          event="emergency_call_click"
                          locale={locale}
                        >
                          {branch.emergencyPhone}
                        </TrackedActionLink>
                      </p>
                    ) : (
                      <p>{dict.states.unverifiedChannelTitle}</p>
                    )}
                    {branchMap ? (
                      <p>
                        <a
                          href={branchMap}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {dict.emergency.mapLinkLabel}
                        </a>
                      </p>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}
