import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StateNotice } from "@/components/StateNotice";
import { extractPublishedRelation, getFaqs } from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import type { Department } from "@/payload-types";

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

  return buildPageMetadata({
    locale,
    pathname: "/faq",
    title: dict.faq.title,
    description: dict.faq.description,
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const faqsRes = await getFaqs(locale);

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.faq },
        ]}
      />

      <h1>{dict.nav.faq}</h1>

      {faqsRes.sourceUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : faqsRes.data.length === 0 ? (
        <StateNotice message={dict.states.emptyList} />
      ) : (
        <section>
          {faqsRes.data.map((faq) => {
            const dept = extractPublishedRelation<Department>(
              faq.relatedDepartment,
            );
            return (
              <details key={faq.id}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
                <p>
                  {faq.category ? (
                    <>
                      <span>{dict.faq.categories[faq.category]}</span>
                      {" — "}
                    </>
                  ) : null}
                  <span>
                    {faq.medicallyReviewed
                      ? dict.faq.medicallyReviewed
                      : dict.faq.reviewPending}
                  </span>
                </p>
                {dept ? (
                  <p>
                    <Link href={`/${locale}/departments/${dept.slug}`}>
                      {dept.name}
                    </Link>
                  </p>
                ) : null}
              </details>
            );
          })}
        </section>
      )}
    </>
  );
}
