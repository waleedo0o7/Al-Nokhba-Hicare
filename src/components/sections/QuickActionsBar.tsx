import Link from "next/link";
import { Calendar, MapPin, Siren, Stethoscope, UserRound } from "lucide-react";
import { Container, IconBox } from "@/components/ui";

export interface QuickActionsBarProps {
  locale: "ar" | "en";
  emergencyTitle?: string;
  emergencySubtitle?: string;
}

/**
 * Floating 5-action navigation bar overlapping the hero bottom edge.
 */
export function QuickActionsBar({
  locale,
  emergencyTitle,
  emergencySubtitle,
}: QuickActionsBarProps) {
  const isAr = locale === "ar";

  const resolvedEmergencyTitle =
    emergencyTitle ?? (isAr ? "الطوارئ" : "Emergency");
  const resolvedEmergencySubtitle =
    emergencySubtitle ??
    (isAr ? "وصول فوري لخدمة الطوارئ" : "Immediate emergency access");

  const standardActions = [
    {
      key: "booking",
      href: `/${locale}/booking`,
      title: isAr ? "حجز موعد" : "Book Appointment",
      subtitle: isAr ? "احجز موعداً أو أرسل استفساراً" : "Schedule or send inquiry",
      Icon: Calendar,
    },
    {
      key: "departments",
      href: `/${locale}/departments`,
      title: isAr ? "الأقسام الطبية" : "Medical Departments",
      subtitle: isAr ? "تصفح التخصصات المتاحة" : "Browse specialties",
      Icon: Stethoscope,
    },
    {
      key: "doctors",
      href: `/${locale}/doctors`,
      title: isAr ? "الأطباء" : "Doctors",
      subtitle: isAr ? "ابحث عن طبيب واستشاري" : "Find a physician",
      Icon: UserRound,
    },
    {
      key: "location",
      href: "#hospital-location",
      title: isAr ? "موقع المستشفى" : "Hospital Location",
      subtitle: isAr ? "الفروع وساعات العمل" : "Branches & hours",
      Icon: MapPin,
    },
  ];

  return (
    <div className="relative z-20 -mt-12 lg:-mt-16">
      <Container>
        <nav
          aria-label={isAr ? "إجراءات سريعة" : "Quick actions"}
          className="rounded-[22px] border border-border/60 bg-white p-3 shadow-card lg:p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-border/70 rtl:lg:divide-x-reverse">
            <Link
              href={`/${locale}/emergency`}
              className="flex items-center gap-3.5 rounded-[16px] bg-emergency p-4 text-start text-white shadow-soft transition-colors duration-200 hover:bg-danger-600"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-white/15">
                <Siren className="size-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-snug">
                  {resolvedEmergencyTitle}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-white/90">
                  {resolvedEmergencySubtitle}
                </span>
              </span>
            </Link>

            {standardActions.map(({ key, href, title, subtitle, Icon }) => (
              <Link
                key={key}
                href={href}
                className="flex items-center gap-3.5 rounded-[14px] bg-transparent p-4 text-start transition-colors duration-200 hover:bg-brand-pale/60"
              >
                <IconBox variant="pale" size="md">
                  <Icon aria-hidden="true" />
                </IconBox>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-snug text-heading">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                    {subtitle}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </div>
  );
}
