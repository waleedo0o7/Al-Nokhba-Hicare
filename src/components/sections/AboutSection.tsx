import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  Button,
  Container,
  MediaFrame,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface AboutSectionProps {
  locale: "ar" | "en";
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string | null;
}

/**
 * Two-column hospital introduction section with editorial copy and 16:9 media frame.
 */
export function AboutSection({
  locale,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  imageUrl,
}: AboutSectionProps) {
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <Section surface="white" spacing="lg">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="text-start lg:col-span-5">
            <SectionHeader
              align="start"
              eyebrow={eyebrow}
              title={title}
              underline
            />

            <p className="mt-5 text-base leading-relaxed text-body/90 lg:text-lg">
              {description}
            </p>

            <div className="mt-7">
              <Button
                tone="primary"
                size="lg"
                href={ctaHref ?? `/${locale}/about`}
                endIcon={<ArrowIcon className="size-4" />}
              >
                {ctaLabel ?? (isAr ? "اعرف المزيد" : "Learn More")}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MediaFrame
              aspect="16/9"
              radius="panel"
              src={imageUrl ?? undefined}
              alt={title}
              placeholderLabel={
                isAr
                  ? "مساحة صورة الاستقبال الداخلي للمستشفى — Placeholder"
                  : "Hospital Reception Interior — Placeholder"
              }
              className="min-h-[300px] lg:min-h-[400px]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
