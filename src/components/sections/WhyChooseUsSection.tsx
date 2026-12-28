import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Scissors,
  Siren,
  Sparkles,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { Button, Container, Section, SectionHeader } from "@/components/ui";

export interface WhyChooseUsSectionProps {
  locale: "ar" | "en";
}

const SECTION_COPY = {
  ar: {
    label: "لماذا تختارنا؟",
    heading: "رعاية متكاملة تستحق ثقتك",
    intro: "في مستشفى النخبة هايكير، نقدم لك رعاية طبية متكاملة تهتم بصحتك وصحة أسرتك.",
    action: "تعرف على الأقسام",
  },
  en: {
    label: "Why choose us?",
    heading: "Comprehensive care you can trust",
    intro: "At Hi-Care Elite Hospital, we provide comprehensive medical care for you and your family.",
    action: "Explore our departments",
  },
};

const ADVANTAGES = [
  {
    Icon: Stethoscope,
    ar: {
      title: "تخصصات متكاملة",
      description: "11 قسمًا طبيًا لتلبية احتياجاتك الصحية.",
    },
    en: {
      title: "Medical specialties",
      description: "11 medical departments to meet your healthcare needs.",
    },
  },
  {
    Icon: Siren,
    ar: {
      title: "طوارئ واستقبال",
      description: "خدمات الطوارئ والاستقبال للتعامل مع الحالات الطارئة.",
    },
    en: {
      title: "Emergency and reception",
      description: "Emergency and reception services for urgent cases.",
    },
  },
  {
    Icon: MapPin,
    ar: {
      title: "موقع مركزي",
      description: "في قلب مدينة نصر، بموقع يسهل الوصول إليه.",
    },
    en: {
      title: "Central location",
      description: "Easy to reach in the heart of Nasr City.",
    },
  },
  {
    Icon: Scissors,
    ar: {
      title: "جراحات متخصصة",
      description: "تخصصات جراحية متنوعة تحت إشراف فريق طبي متخصص.",
    },
    en: {
      title: "Specialized surgery",
      description: "A range of surgical specialties overseen by a dedicated medical team.",
    },
  },
  {
    Icon: Sparkles,
    ar: {
      title: "تجميل وجلدية",
      description: "خدمات متخصصة للعناية بصحة وجمال البشرة.",
    },
    en: {
      title: "Aesthetics and dermatology",
      description: "Specialized services for skin health and appearance.",
    },
  },
  {
    Icon: UsersRound,
    ar: {
      title: "رعاية للأسرة",
      description: "رعاية طبية من حديثي الولادة إلى كبار السن.",
    },
    en: {
      title: "Family care",
      description: "Medical care for all ages, from newborns to older adults.",
    },
  },
];

export function WhyChooseUsSection({ locale }: WhyChooseUsSectionProps) {
  const copy = SECTION_COPY[locale];
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  return (
    <Section aria-labelledby="why-choose-us-heading" spacing="none">
      <Container
        dir="ltr"
        className="grid items-center md:grid-cols-[minmax(0,8fr)_minmax(0,17fr)] xl:grid-cols-[min(35%,670px)_minmax(0,1fr)]"
      >
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="min-w-0 py-12 text-start md:max-xl:contents xl:col-start-2 xl:row-start-1 xl:py-9 xl:pl-5 2xl:py-16"
        >
          <header className="min-w-0 md:max-xl:col-start-2 md:max-xl:row-start-1 md:max-xl:py-8 md:max-xl:pl-5">
            <SectionHeader
              align="start"
              className="md:max-xl:mr-auto"
              eyebrow={copy.label}
              title={<span id="why-choose-us-heading">{copy.heading}</span>}
              description={copy.intro}
            />
          </header>

          <div className="mt-8 md:max-xl:col-span-2 md:max-xl:row-start-2 md:max-xl:pb-12 xl:mt-10">
            <ul role="list" className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-y-9 2xl:gap-y-11">
              {ADVANTAGES.map(({ Icon, ...localized }) => {
                const { title, description } = localized[locale];

                return (
                  <li
                    key={localized.en.title}
                    className="flex min-w-0 items-start gap-3 border-primary-100 sm:px-3 sm:max-xl:[&:nth-child(even)]:border-s xl:pe-2 xl:[&:nth-child(3n+1)]:ps-0 xl:[&:nth-child(3n)]:pe-0 xl:[&:not(:nth-child(3n+1))]:border-s 2xl:px-4"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-lg bg-brand-light text-secondary-700 xl:size-14"
                    >
                      <Icon className="size-6 xl:size-7" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg leading-tight font-bold text-heading xl:text-xl">
                        {title}
                      </h3>
                      <p className="mt-1 text-base leading-relaxed text-body">
                        {description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex justify-center xl:mt-10">
              <Button
                href={`/${locale}/departments`}
                size="lg"
                className="rounded-pill shadow-none!"
                endIcon={<ArrowIcon className="size-4" />}
              >
                {copy.action}
              </Button>
            </div>
          </div>
        </div>

        <Image
          src="/images/home/smiling-doctor-with-stethoscope.png"
          alt=""
          width={1086}
          height={1448}
          loading="lazy"
          unoptimized
          className="block h-auto w-full max-w-md max-md:mx-auto md:col-start-1 md:row-start-1 md:max-w-[670px] md:self-start"
        />
      </Container>
    </Section>
  );
}
