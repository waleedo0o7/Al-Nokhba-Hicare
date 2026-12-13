import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RichText, type RichTextData } from "@/components/RichText";
import { StateNotice } from "@/components/StateNotice";
import { getLegalPages } from "@/lib/cms";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

function formatDate(dateString: string | null | undefined, locale: Locale) {
  if (!dateString) return null;
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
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
  const legalRes = await getLegalPages(locale);
  const seo = legalRes.data?.seo;

  return buildPageMetadata({
    locale,
    pathname: "/privacy",
    title:
      seo?.title || legalRes.data?.privacyTitle || dict.privacy.title,
    description: seo?.description || dict.privacy.description,
    canonicalUrl: seo?.canonicalUrl,
    noIndex: seo?.noIndex || !legalRes.data?.privacyApproved,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const legalRes = await getLegalPages(locale);
  const legal = legalRes.data;
  const updatedAt = formatDate(legal?.privacyUpdatedAt, locale);

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.privacy },
        ]}
      />

      <h1>{legal?.privacyTitle || dict.nav.privacy}</h1>

      {legalRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : null}

      {!legal?.privacyApproved ? (
        <StateNotice
          role="status"
          message={dict.states.privacyUnapprovedNotice}
        />
      ) : null}

      {updatedAt ? (
        <p>
          {dict.privacy.updatedAtLabel}:{" "}
          <time dateTime={legal?.privacyUpdatedAt ?? undefined}>
            {updatedAt}
          </time>
        </p>
      ) : null}

      {legal?.privacyContent ? (
        <section>
          <RichText data={legal.privacyContent as RichTextData} />
        </section>
      ) : !legalRes.sourceUnavailable ? (
        <StateNotice message={dict.states.emptyList} />
      ) : null}

      {legal?.termsTitle || legal?.termsContent ? (
        <section aria-labelledby="terms-heading">
          <h2 id="terms-heading">
            {legal.termsTitle || dict.privacy.termsHeading}
          </h2>
          {legal.termsContent ? (
            <RichText data={legal.termsContent as RichTextData} />
          ) : null}
        </section>
      ) : null}
    </>
  );
}
