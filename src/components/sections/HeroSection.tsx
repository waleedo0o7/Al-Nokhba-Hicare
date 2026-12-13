import Image from "next/image";
import { Calendar, Phone } from "lucide-react";
import { Badge, Button, Container, MediaFrame } from "@/components/ui";

export interface HeroSectionProps {
  locale: "ar" | "en";
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  emergencyCtaLabel: string;
  emergencyCtaHref: string;
  showPreviewBadge?: boolean;
  imageUrl?: string;
}

/**
 * Full-width homepage hero with layered medical wave geometry, logical two-column layout,
 * prominent dual CTAs, and an optional seamless full-bleed hero image.
 */
export function HeroSection({
  locale,
  title,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  emergencyCtaLabel,
  emergencyCtaHref,
  showPreviewBadge = false,
  imageUrl,
}: HeroSectionProps) {
  const previewLabel =
    locale === "ar" ? "رعاية صحية متكاملة" : "Comprehensive Medical Care";

  const heroImageAlt =
    locale === "ar"
      ? "طبيب وواجهة مستشفى النخبة هايكير"
      : "Hi-Care Elite Hospital doctor and facade";
  const resolvedImageUrl = imageUrl?.trim() || undefined;

  return (
    <section
      className={`relative flex min-h-[600px] items-center overflow-hidden bg-gradient-to-b from-brand-pale/70 via-white to-brand-light/50 pt-10 pb-24 lg:min-h-[clamp(560px,50vw,960px)] lg:pt-14 lg:pb-28 ${
        resolvedImageUrl ? "lg:bg-[#EAF7F8] lg:bg-none" : ""
      }`}
    >
      {resolvedImageUrl ? (
        <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block">
          <Image
            src={resolvedImageUrl}
            alt={heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[left_bottom]"
          />
        </div>
      ) : null}

      {/* Subtle decorative outlined medical cross */}
      {!resolvedImageUrl ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="pointer-events-none absolute top-10 end-10 z-0 size-28 text-brand-secondary/10 lg:top-16 lg:end-16 lg:size-40"
        >
          <path
            d="M44 12H76V44H108V76H76V108H44V76H12V44H44V12Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}

      {/* Layered flowing green-teal bottom waves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 w-full lg:h-36 ${
          resolvedImageUrl ? "lg:hidden" : ""
        }`}
      >
        <path
          d="M0,96 C260,158 520,28 820,86 C1080,136 1260,92 1440,56 L1440,180 L0,180 Z"
          fill="#DDF1EE"
          fillOpacity="0.65"
        />
        <path
          d="M0,128 C320,76 620,168 960,118 C1180,86 1320,116 1440,132 L1440,180 L0,180 Z"
          fill="#00A59B"
          fillOpacity="0.08"
        />
      </svg>

      <Container className="relative z-10">
        <div
          className={
            resolvedImageUrl
              ? "flex flex-col gap-8 lg:block"
              : "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          }
        >
          <div
            className={
              resolvedImageUrl ? "text-start lg:w-[50%]" : "text-start lg:col-span-6"
            }
          >
            {showPreviewBadge ? (
              <div className="mb-4">
                <Badge tone="secondary" appearance="faded">
                  {previewLabel}
                </Badge>
              </div>
            ) : null}

            <h1 className="text-4xl font-extrabold leading-[1.2] text-heading sm:text-5xl lg:text-[56px]">
              {title}
            </h1>

            <svg
              aria-hidden="true"
              viewBox="0 0 180 14"
              fill="none"
              className="mt-2.5 h-3.5 w-44 text-[#00A59B]"
            >
              <path
                d="M3 10.5C48 3.5 118 2.5 177 8.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 max-w-xl text-lg leading-[1.7] text-body/90 lg:text-[20px]">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                tone="primary"
                href={primaryCtaHref}
                startIcon={<Calendar className="size-5" />}
                className="h-[56px] px-7"
              >
                {primaryCtaLabel}
              </Button>

              <Button
                size="lg"
                appearance="outline"
                tone="primary"
                href={emergencyCtaHref}
                startIcon={<Phone className="size-5" />}
                className="h-[56px] bg-white/85 px-7"
              >
                {emergencyCtaLabel}
              </Button>
            </div>
          </div>

          {resolvedImageUrl ? (
            <div className="lg:hidden">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-card">
                <Image
                  src={resolvedImageUrl}
                  alt={heroImageAlt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          ) : (
            <div className="lg:col-span-6">
              <MediaFrame
                aspect="4/3"
                radius="panel"
                alt={heroImageAlt}
                placeholderLabel={
                  locale === "ar"
                    ? "مساحة صورة الهيرو (الطبيب + واجهة المستشفى) — Placeholder"
                    : "Hero Composition (Doctor + Hospital Facade) — Placeholder"
                }
                className="min-h-[320px] shadow-card lg:min-h-[440px]"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
