import { ServiceTile, type ServiceTileIconName } from "@/components/cards";
import { Container, Section, SectionHeader } from "@/components/ui";

export interface WhyChooseUsSectionProps {
  locale: "ar" | "en";
}

interface AdvantageItem {
  iconName: ServiceTileIconName;
  ar: string;
  en: string;
}

const ADVANTAGE_ITEMS: AdvantageItem[] = [
  {
    iconName: "stethoscope",
    ar: "تخصصات متكاملة",
    en: "Integrated Specialties",
  },
  {
    iconName: "scissors",
    ar: "جراحات متخصصة",
    en: "Specialized Surgeries",
  },
  {
    iconName: "siren",
    ar: "طوارئ واستقبال",
    en: "Emergency & Reception",
  },
  {
    iconName: "building",
    ar: "موقع مركزي",
    en: "Central Location",
  },
  {
    iconName: "activity",
    ar: "تجميل وجلدية",
    en: "Aesthetics & Dermatology",
  },
  {
    iconName: "heart",
    ar: "رعاية للأسرة",
    en: "Family Care",
  },
];

/**
 * Pale green-teal rounded panel showcasing the hospital's six core strengths in one desktop row.
 */
export function WhyChooseUsSection({ locale }: WhyChooseUsSectionProps) {
  const isAr = locale === "ar";

  return (
    <Section surface="default" spacing="md">
      <Container>
        <div className="rounded-[32px] bg-brand-pale p-8 md:p-12 lg:p-14">
          <SectionHeader
            align="center"
            title={isAr ? "لماذا تختارنا؟" : "Why Choose Us?"}
            description={
              isAr
                ? "مزايا تجعلنا خيارك الأول للرعاية الصحية"
                : "Care pillars that make us your trusted healthcare choice"
            }
            underline
          />

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {ADVANTAGE_ITEMS.map((item) => (
              <ServiceTile
                key={item.iconName}
                name={isAr ? item.ar : item.en}
                iconName={item.iconName}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
