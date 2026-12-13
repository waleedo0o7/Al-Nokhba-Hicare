import Image from "next/image";
import { ServiceTile } from "@/components/cards";
import {
  AlertNotice,
  Container,
  MediaFrame,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface ServicesShowcaseProps {
  locale: "ar" | "en";
  services: Array<{
    id: string | number;
    name: string;
    shortDescription?: string | null;
    departmentSlug?: string | null;
  }>;
  imageUrl?: string | null;
}

const SERVICE_ICONS = [
  "stethoscope",
  "building",
  "activity",
  "heart",
  "scissors",
  "siren",
] as const;

/**
 * Homepage featured services section pairing an editorial split with an overlapping service strip.
 */
export function ServicesShowcase({
  locale,
  services,
  imageUrl,
}: ServicesShowcaseProps) {
  const isAr = locale === "ar";
  const visibleServices = services.slice(0, 6);
  const gridColumnsClass =
    visibleServices.length <= 3
      ? "grid-cols-1 sm:grid-cols-3"
      : visibleServices.length === 4
        ? "grid-cols-2 lg:grid-cols-4"
        : "grid-cols-2 md:grid-cols-3 lg:grid-cols-6";
  const teamImageAlt = isAr
    ? "صورة الفريق الطبي والخدمات في مستشفى هاي كير"
    : "Hi-Care Hospital medical and surgical team";
  const resolvedImageUrl = imageUrl?.trim() || undefined;

  return (
    <Section surface="gradient" spacing="lg">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeader
              align="start"
              eyebrow={isAr ? "خدماتنا المميزة" : "Featured Services"}
              title={
                isAr
                  ? "خدمات طبية متكاملة بأعلى معايير الجودة"
                  : "Comprehensive Medical Services With Top Quality Standards"
              }
              description={
                isAr
                  ? "نقدم باقة متكاملة من الخدمات التشخيصية والعلاجية والجراحية بإشراف فرق طبية متخصصة وتجهيزات حديثة."
                  : "We provide integrated diagnostic, therapeutic, and surgical services delivered by specialized medical teams."
              }
            />
          </div>

          <div className="lg:col-span-7">
            {resolvedImageUrl ? (
              <div className="relative aspect-video min-h-[320px] w-full overflow-hidden rounded-lg shadow-card lg:min-h-[400px]">
                <Image
                  src={resolvedImageUrl}
                  alt={teamImageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 58vw, 720px"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <MediaFrame
                aspect="16/9"
                radius="panel"
                alt={teamImageAlt}
                placeholderLabel={
                  isAr
                    ? "مساحة صورة الفريق الطبي والخدمات — Placeholder"
                    : "Medical & Surgical Team — Placeholder"
                }
                className="min-h-[320px] shadow-card lg:min-h-[400px]"
              />
            )}
          </div>
        </div>

        {visibleServices.length === 0 ? (
          <AlertNotice tone="info" className="relative z-10 mt-8 max-w-2xl">
            {isAr
              ? "لا توجد خدمات مميزة منشورة حاليًا."
              : "No featured services are currently published."}
          </AlertNotice>
        ) : (
          <div
            className={`relative z-10 mt-6 grid gap-4 lg:-mt-10 ${gridColumnsClass}`}
          >
            {visibleServices.map((service, index) => (
              <ServiceTile
                key={service.id}
                name={service.name}
                shortDescription={service.shortDescription}
                iconName={SERVICE_ICONS[index % SERVICE_ICONS.length]}
                href={
                  service.departmentSlug
                    ? `/${locale}/departments/${service.departmentSlug}`
                    : `/${locale}/services`
                }
              />
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
