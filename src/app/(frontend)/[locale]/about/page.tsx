import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RichText, type RichTextData } from "@/components/RichText";
import { StateNotice } from "@/components/StateNotice";
import { getSiteSettings } from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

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
  const siteRes = await getSiteSettings(locale);
  const seo = siteRes.data?.seo;

  return buildPageMetadata({
    locale,
    pathname: "/about",
    title: dict.about.title,
    description:
      siteRes.data?.aboutSummary || seo?.description || dict.about.description,
    canonicalUrl: seo?.canonicalUrl,
    noIndex: seo?.noIndex,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const siteRes = await getSiteSettings(locale);
  const site = siteRes.data;

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.about },
        ]}
      />

      <h1>{dict.nav.about}</h1>

      {siteRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : null}

      {site?.aboutSummary ? (
        <section aria-labelledby="about-summary-heading">
          <h2 id="about-summary-heading">{dict.about.summaryHeading}</h2>
          <p>{site.aboutSummary}</p>
        </section>
      ) : null}

      {site?.aboutContent ? (
        <section aria-labelledby="about-details-heading">
          <h2 id="about-details-heading">{dict.about.detailsHeading}</h2>
          <RichText data={site.aboutContent as RichTextData} />
        </section>
      ) : null}

      {site?.mission ? (
        <section aria-labelledby="about-mission-heading">
          <h2 id="about-mission-heading">{dict.about.missionHeading}</h2>
          <p>{site.mission}</p>
        </section>
      ) : null}

      {site?.vision ? (
        <section aria-labelledby="about-vision-heading">
          <h2 id="about-vision-heading">{dict.about.visionHeading}</h2>
          <p>{site.vision}</p>
        </section>
      ) : null}

      {Array.isArray(site?.values) && site.values.length > 0 ? (
        <section aria-labelledby="about-values-heading">
          <h2 id="about-values-heading">{dict.about.valuesHeading}</h2>
          <ul>
            {site.values.map((val, idx) => (
              <li key={val.id ?? idx}>
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {!siteRes.sourceUnavailable &&
      !site?.aboutSummary &&
      !site?.aboutContent &&
      !site?.mission &&
      !site?.vision ? (
        <StateNotice message={dict.states.emptyList} />
      ) : null}
    </>
  );
}
