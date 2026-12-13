import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AboutSection,
  BookingLocationSection,
  DepartmentsShowcase,
  DoctorsShowcase,
  HeroSection,
  LatestArticlesSection,
  QuickActionsBar,
  ServicesShowcase,
  WhyChooseUsSection,
} from "@/components/sections";
import { AlertNotice, Container } from "@/components/ui";
import {
  extractPublishedRelation,
  getArticles,
  getDepartments,
  getDoctors,
  getHomePage,
  getServices,
  getSiteSettings,
} from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";

const DEPARTMENT_FALLBACK_IMAGES = [
  "/images/home/dept-cardiology.webp",
  "/images/home/dept-pediatrics.webp",
  "/images/home/dept-orthopedics.webp",
  "/images/home/dept-internal-medicine.webp",
  "/images/home/dept-dermatology.webp",
  "/images/home/dept-general-surgery.webp",
] as const;

const ARTICLE_FALLBACK_IMAGES = [
  "/images/home/article-nutrition.webp",
  "/images/home/article-child-health.webp",
  "/images/home/article-joint-health.webp",
] as const;

function resolveDepartmentImage(
  dept: { slug?: string | null; name?: string | null },
  index: number,
): string {
  const text = `${dept.slug ?? ""} ${dept.name ?? ""}`.toLowerCase();
  if (/طوارئ|حرج|emergency|critical/.test(text))
    return "/images/home/dept-general-surgery.webp";
  if (/cardio|قلب/.test(text)) return "/images/home/dept-cardiology.webp";
  if (/pediat|أطفال|اطفال/.test(text)) return "/images/home/dept-pediatrics.webp";
  if (/ortho|عظام|مفاصل/.test(text)) return "/images/home/dept-orthopedics.webp";
  if (/internal|digest|باطن|هضم|كل/.test(text))
    return "/images/home/dept-internal-medicine.webp";
  if (/derma|جلد|تجميل/.test(text)) return "/images/home/dept-dermatology.webp";
  if (/surg|جراح/.test(text)) return "/images/home/dept-general-surgery.webp";
  return DEPARTMENT_FALLBACK_IMAGES[index % DEPARTMENT_FALLBACK_IMAGES.length];
}

function resolveArticleImage(
  article: { slug?: string | null; title?: string | null },
  index: number,
): string {
  const text = `${article.slug ?? ""} ${article.title ?? ""}`.toLowerCase();
  if (/توسع|افتتاح|عياد|مبنى|expansion|clinic/.test(text))
    return "/images/home/about-reception.webp";
  if (/قلب|heart|cardio/.test(text))
    return "/images/home/dept-cardiology.webp";
  if (/طفل|أطفال|اطفال|child|pediat|kid/.test(text))
    return "/images/home/article-child-health.webp";
  if (/مفاصل|مفاص|عظام|ركب|joint|bone|ortho/.test(text))
    return "/images/home/article-joint-health.webp";
  if (/تغذية|تغذي|مناعة|مناع|غذاء|طعام|nutrit|diet|food/.test(text))
    return "/images/home/article-nutrition.webp";
  return ARTICLE_FALLBACK_IMAGES[index % ARTICLE_FALLBACK_IMAGES.length];
}

function resolveArabicText(
  value: string | null | undefined,
  locale: "ar" | "en",
  fallback: string,
): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;
  if (locale === "ar" && !/[\u0600-\u06FF]/.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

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
  const homeResult = await getHomePage(locale);
  const seo = homeResult.data?.seo;

  return buildPageMetadata({
    locale,
    pathname: "",
    title: seo?.title || dict.home.title,
    description: seo?.description || dict.home.description,
    canonicalUrl: seo?.canonicalUrl,
    noIndex: seo?.noIndex,
  });
}

export default async function HomePageRoute({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const [homeRes, siteRes, deptRes, docRes, svcRes, articleRes] =
    await Promise.all([
      getHomePage(locale),
      getSiteSettings(locale),
      getDepartments(locale, { featuredOnly: true, limit: 6 }),
      getDoctors(locale, { featuredOnly: true, limit: 8 }),
      getServices(locale, { featuredOnly: true, limit: 6 }),
      getArticles(locale, { limit: 3 }),
    ]);

  const home = homeRes.data;
  const site = siteRes.data;
  const anyUnavailable =
    homeRes.sourceUnavailable ||
    siteRes.sourceUnavailable ||
    deptRes.sourceUnavailable ||
    docRes.sourceUnavailable ||
    svcRes.sourceUnavailable ||
    articleRes.sourceUnavailable;

  const isAr = locale === "ar";

  const departments = deptRes.data.map((dept, index) => ({
    id: dept.id,
    slug: dept.slug,
    name: dept.name,
    shortDescription: dept.shortDescription,
    imageUrl: resolveDepartmentImage(dept, index),
  }));

  const doctors = docRes.data.map((doc) => ({
    id: doc.id,
    slug: doc.slug,
    name: doc.name,
    title: doc.title,
    specialty: doc.specialty,
    imageUrl: undefined,
  }));

  const services = svcRes.data.map((svc) => ({
    id: svc.id,
    name: svc.name,
    shortDescription: svc.shortDescription,
    departmentSlug: extractPublishedRelation(svc.department)?.slug ?? null,
  }));

  const articles = articleRes.data.map((article, index) => ({
    id: article.id,
    slug: article.slug,
    title: article.title,
    publishedAt: article.publishedAt,
    excerpt: article.excerpt,
    imageUrl: resolveArticleImage(article, index),
  }));

  return (
    <>
      {anyUnavailable ? (
        <div className="bg-brand-pale/40 py-3">
          <Container>
            <AlertNotice
              tone="warning"
              title={dict.states.sourceUnavailableTitle}
            >
              {dict.states.sourceUnavailableBody}
            </AlertNotice>
          </Container>
        </div>
      ) : null}

      <HeroSection
        locale={locale}
        title={resolveArabicText(
          home?.heroTitle,
          locale,
          isAr ? "رعاية فائقة لصحة أفضل" : "Superior Care for Better Health",
        )}
        subtitle={home?.heroSubtitle || dict.home.heroDefaultSubtitle}
        primaryCtaLabel={
          home?.heroCtaLabel || (isAr ? "احجز موعدك" : "Book Appointment")
        }
        primaryCtaHref={`/${locale}/booking`}
        emergencyCtaLabel={
          home?.emergencyBannerTitle || (isAr ? "الطوارئ" : "Emergency")
        }
        emergencyCtaHref={`/${locale}/emergency`}
        imageUrl="/images/home/hero-banner-bg.png"
      />

      <QuickActionsBar
        locale={locale}
        emergencyTitle={isAr ? "الطوارئ" : "Emergency"}
        emergencySubtitle={
          isAr ? "خدمة طوارئ على مدار الساعة" : "24/7 Emergency Care"
        }
      />

      <AboutSection
        locale={locale}
        eyebrow={dict.nav.about}
        title={
          home?.aboutSectionTitle ||
          site?.hospitalName ||
          dict.home.aboutHeading
        }
        description={
          home?.aboutSectionBody ||
          site?.aboutSummary ||
          dict.home.description
        }
        imageUrl="/images/home/about-reception.webp"
      />

      <WhyChooseUsSection locale={locale} />

      <DepartmentsShowcase locale={locale} departments={departments} />

      <DoctorsShowcase locale={locale} doctors={doctors} />

      <ServicesShowcase
        locale={locale}
        services={services}
        imageUrl="/images/home/services-medical-team.webp"
      />

      <LatestArticlesSection locale={locale} articles={articles} />

      <BookingLocationSection
        locale={locale}
        address={resolveHospitalAddress(site?.address, locale)}
        mapUrl={site?.emergencyMapUrl}
        imageUrl="/images/home/location-hospital-facade.webp"
      />
    </>
  );
}
