import { Fragment } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Stethoscope,
} from "lucide-react";
import {
  Button,
  Container,
  IconBox,
  MediaFrame,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface BookingLocationSectionProps {
  locale: "ar" | "en";
  address?: string | null;
  mapUrl?: string | null;
  imageUrl?: string | null;
}

/**
 * Homepage booking workflow and hospital location preview panel.
 */
export function BookingLocationSection({
  locale,
  address,
  mapUrl,
  imageUrl,
}: BookingLocationSectionProps) {
  const isAr = locale === "ar";
  const resolvedAddress =
    address?.trim() ||
    (isAr
      ? "٣٥ شارع عبد الرازق السنهوري، مدينة نصر، القاهرة"
      : "35 Abdel Razek El-Sanhouri St., Nasr City, Cairo");
  const trimmedMapUrl = mapUrl?.trim();
  const hasMapUrl = Boolean(trimmedMapUrl);
  const mapHref = trimmedMapUrl || `/${locale}/contact`;

  const steps = [
    {
      label: isAr
        ? "1. اختر القسم أو الطبيب"
        : "1. Choose Department or Doctor",
      Icon: Stethoscope,
    },
    {
      label: isAr ? "2. حدد الموعد المناسب" : "2. Select Preferred Time",
      Icon: Calendar,
    },
    {
      label: isAr ? "3. تأكيد طلب الحجز" : "3. Confirm Your Request",
      Icon: CheckCircle2,
    },
  ];

  return (
    <Section id="hospital-location" surface="default" spacing="lg">
      <Container>
        <div className="rounded-[32px] border border-border/60 bg-gradient-to-br from-brand-pale via-brand-light/45 to-brand-pale p-8 md:p-12 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col items-start gap-8 lg:col-span-7">
              <SectionHeader
                align="start"
                eyebrow={isAr ? "التواصل والحجز" : "Contact & Booking"}
                title={
                  isAr
                    ? "احجز موعدك في 3 خطوات بسيطة"
                    : "Book Your Appointment in 3 Simple Steps"
                }
                description={
                  isAr
                    ? "أرسل طلب الحجز إلكترونيًا خلال دقائق، وسيتواصل معك فريق التنسيق الطبي لمراجعة الطلب وتنسيق الموعد المناسب."
                    : "Submit your appointment request online in minutes, and our care coordination team will follow up to confirm your visit."
                }
              />

              <ol className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
                {steps.map(({ label, Icon }, index) => (
                  <Fragment key={label}>
                    <li className="flex flex-1 items-center gap-3 rounded-xl border border-border/70 bg-surface/90 p-3.5 shadow-soft">
                      <IconBox size="sm" variant="pale">
                        <Icon aria-hidden="true" strokeWidth={1.85} />
                      </IconBox>
                      <span className="text-sm font-semibold leading-snug text-heading">
                        {label}
                      </span>
                    </li>
                    {index < steps.length - 1 ? (
                      <li
                        aria-hidden="true"
                        className="hidden shrink-0 items-center justify-center text-brand-secondary sm:flex"
                      >
                        <ArrowRight
                          className="size-4 rtl:rotate-180"
                          strokeWidth={2}
                        />
                      </li>
                    ) : null}
                  </Fragment>
                ))}
              </ol>

              <Button
                size="lg"
                tone="primary"
                href={`/${locale}/booking`}
                startIcon={<Calendar className="size-5" strokeWidth={1.85} />}
              >
                {isAr ? "احجز موعدك الآن" : "Book Your Appointment"}
              </Button>
            </div>

            <div className="flex flex-col gap-5 lg:col-span-5">
              <MediaFrame
                aspect="16/9"
                radius="card"
                src={imageUrl ?? undefined}
                alt={
                  isAr
                    ? "صورة مبنى مستشفى هاي كير ومعاينة الموقع"
                    : "Hi-Care Hospital Building and Location Preview"
                }
                placeholderLabel={
                  isAr
                    ? "مساحة صورة مبنى المستشفى / معاينة الموقع — Placeholder"
                    : "Hospital Building / Location Preview — Placeholder"
                }
                className="shadow-card"
              />

              <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-border/70 bg-surface/90 p-5 shadow-soft sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    strokeWidth={1.85}
                    className="mt-0.5 size-5 shrink-0 text-brand-secondary"
                  />
                  <p className="text-sm font-medium leading-relaxed text-heading">
                    {resolvedAddress}
                  </p>
                </div>

                <Button
                  appearance="outline"
                  tone="primary"
                  size="sm"
                  href={mapHref}
                  target={hasMapUrl ? "_blank" : undefined}
                  rel={hasMapUrl ? "noopener noreferrer" : undefined}
                  className="shrink-0"
                >
                  {isAr ? "اعرض الخريطة" : "View Map"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
