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

const actionClassName =
  "h-auto min-h-12 w-full min-w-0 max-w-full whitespace-normal wrap-anywhere px-3 py-2 text-center leading-tight sm:w-auto lg:min-h-14 lg:px-7";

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
      className={`relative flex items-center overflow-hidden bg-gradient-to-b from-brand-pale/70 via-white to-brand-light/50 pt-6 pb-16 lg:h-[80vh] lg:[@media(max-height:45rem)]:min-h-min lg:pt-10 lg:pb-24 ${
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
            className="object-cover object-[left_20%]"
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
              ? "flex flex-col gap-5 lg:block"
              : "grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          }
        >
          <div
            className={
              resolvedImageUrl ? "text-start lg:ml-auto lg:w-1/2" : "text-start lg:col-span-6"
            }
          >
            {showPreviewBadge ? (
              <div className="mb-4">
                <Badge tone="secondary" appearance="faded">
                  {previewLabel}
                </Badge>
              </div>
            ) : null}

            <h1 className="text-[2rem] font-extrabold leading-[1.2] text-balance text-heading sm:text-[2.75rem] lg:text-[clamp(2.5rem,4vw,3.5rem)]">
              {title}
            </h1>

            <svg
              aria-hidden="true"
              viewBox="0 0 180 14"
              fill="none"
              className="mt-1.5 h-3 w-36 text-[#00A59B] lg:mt-2.5 lg:h-3.5 lg:w-44"
            >
              <path
                d="M3 10.5C48 3.5 118 2.5 177 8.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-3 max-w-xl text-base leading-[1.65] text-body/90 sm:text-lg lg:mt-5 lg:text-[20px] lg:leading-[1.7]">
              {subtitle}
            </p>

            <div className="mt-4 grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-4 lg:mt-8">
              <Button
                size="lg"
                tone="primary"
                href={primaryCtaHref}
                startIcon={<Calendar className="size-5" />}
                className={actionClassName}
              >
                {primaryCtaLabel}
              </Button>

              <Button
                size="lg"
                appearance="outline"
                tone="primary"
                href={emergencyCtaHref}
                startIcon={<Phone className="size-5" />}
                className={`${actionClassName} bg-white/85`}
              >
                {emergencyCtaLabel}
              </Button>
            </div>
          </div>

          {resolvedImageUrl ? (
            <div className="lg:hidden">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-card sm:max-h-72">
                <Image
                  src={resolvedImageUrl}
                  alt={heroImageAlt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-top sm:object-[left_20%]"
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
