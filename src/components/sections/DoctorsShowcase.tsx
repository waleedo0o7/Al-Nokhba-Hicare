import { DoctorCard } from "@/components/cards";
import {
  AlertNotice,
  Button,
  Carousel,
  Container,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface DoctorsShowcaseProps {
  locale: "ar" | "en";
  doctors: Array<{
    id: string | number;
    slug: string;
    name: string;
    title?: string | null;
    specialty?: string | null;
    imageUrl?: string | null;
  }>;
}

/**
 * Homepage carousel showcase highlighting featured hospital physicians.
 */
export function DoctorsShowcase({ locale, doctors }: DoctorsShowcaseProps) {
  const isAr = locale === "ar";

  return (
    <Section surface="default" spacing="lg">
      <Container>
        <SectionHeader
          align="center"
          eyebrow={isAr ? "نخبة الأطباء" : "Our Medical Team"}
          title={
            isAr
              ? "فريق طبي بخبرة وكفاءة عالية"
              : "Experienced & Dedicated Medical Team"
          }
          description={
            isAr
              ? "استشاريون وأخصائيون معتمدون في مختلف التخصصات لتقديم تشخيص دقيق وخطط علاجية مبنية على أحدث المعايير."
              : "Board-certified consultants and specialists committed to accurate diagnosis and evidence-based care."
          }
        />

        <div className="mt-12">
          {doctors.length === 0 ? (
            <AlertNotice tone="info" className="mx-auto max-w-2xl">
              {isAr
                ? "لا تتوفر بيانات أطباء للعرض حاليًا."
                : "No physician profiles are currently available to display."}
            </AlertNotice>
          ) : (
            <Carousel
              visibleDesktop={4}
              showDots
              ariaLabel={
                isAr ? "نخبة أطباء المستشفى" : "Featured Hospital Doctors"
              }
              items={doctors.map((doc) => (
                <DoctorCard
                  key={doc.id}
                  locale={locale}
                  slug={doc.slug}
                  name={doc.name}
                  title={doc.title}
                  specialty={doc.specialty}
                  imageUrl={doc.imageUrl}
                />
              ))}
            />
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            appearance="outline"
            tone="primary"
            size="md"
            href={`/${locale}/doctors`}
          >
            {isAr ? "عرض جميع الأطباء" : "View All Doctors"}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
