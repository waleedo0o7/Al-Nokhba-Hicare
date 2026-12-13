"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  Ambulance,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  ClipboardCheck,
  Clock,
  Copy,
  FileText,
  Globe,
  HeartPulse,
  MapPin,
  Microscope,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  Siren,
  Stethoscope,
  UserRound,
} from "lucide-react";
import {
  Accordion,
  AlertNotice,
  Badge,
  BrandLogo,
  Button,
  Card,
  Carousel,
  Container,
  FieldWrapper,
  IconBox,
  Input,
  Loader,
  MediaFrame,
  Section,
  SectionHeader,
  Select,
  Skeleton,
  Tabs,
  Textarea,
  ToastProvider,
  useToast,
  type BadgeTone,
  type ButtonTone,
  type IconBoxVariant,
} from "@/components/ui";
import { getAlternateLocale, type Locale } from "@/lib/i18n";

interface SwatchStep {
  step: string;
  hex: string;
  token: string;
}

interface ColorFamily {
  id: string;
  nameAr: string;
  nameEn: string;
  usageAr: string;
  usageEn: string;
  anchorStep: string;
  swatches: SwatchStep[];
}

const COLOR_FAMILIES: ColorFamily[] = [
  {
    id: "primary",
    nameAr: "الأساسي (التيل المخضرّ)",
    nameEn: "Primary (Green-Shifted Teal)",
    usageAr: "الأزرار الأساسية، الهيدر والفوتر الداكن، وحالات التركيز والتحديد.",
    usageEn: "Primary CTAs, dark header/footer surfaces, and brand focus states.",
    anchorStep: "600 / 800",
    swatches: [
      { step: "50", hex: "#EEF7F5", token: "--hc-primary-50" },
      { step: "100", hex: "#DDF1EE", token: "--hc-primary-100" },
      { step: "200", hex: "#B3DFD9", token: "--hc-primary-200" },
      { step: "300", hex: "#7AC7BE", token: "--hc-primary-300" },
      { step: "400", hex: "#39A69A", token: "--hc-primary-400" },
      { step: "500", hex: "#0F7E72", token: "--hc-primary-500" },
      { step: "600", hex: "#005248", token: "--hc-primary-600" },
      { step: "700", hex: "#00463E", token: "--hc-primary-700" },
      { step: "800", hex: "#003D36", token: "--hc-primary-800" },
      { step: "900", hex: "#002924", token: "--hc-primary-900" },
    ],
  },
  {
    id: "secondary",
    nameAr: "الثانوي (التيل الطبي الحيوي)",
    nameEn: "Secondary (Vibrant Medical Teal)",
    usageAr: "الإجراءات الثانوية، الأيقونات التفاعلية، التبويبات النشطة، وحدود التحويم.",
    usageEn: "Secondary actions, interactive icons, active tabs, and hover borders.",
    anchorStep: "500",
    swatches: [
      { step: "50", hex: "#EDFAF9", token: "--hc-secondary-50" },
      { step: "100", hex: "#D1F3F0", token: "--hc-secondary-100" },
      { step: "200", hex: "#9FE5DF", token: "--hc-secondary-200" },
      { step: "300", hex: "#63D1C8", token: "--hc-secondary-300" },
      { step: "400", hex: "#28BBB0", token: "--hc-secondary-400" },
      { step: "500", hex: "#00A59B", token: "--hc-secondary-500" },
      { step: "600", hex: "#00877E", token: "--hc-secondary-600" },
      { step: "700", hex: "#006B64", token: "--hc-secondary-700" },
      { step: "800", hex: "#00524D", token: "--hc-secondary-800" },
      { step: "900", hex: "#003835", token: "--hc-secondary-900" },
    ],
  },
  {
    id: "neutral",
    nameAr: "المحايد (الرمادي المائل للتيل)",
    nameEn: "Neutral (Teal-Tinted Slate)",
    usageAr: "خلفية الصفحة (#F9FCFB)، الحدود (#D7E7E4)، والنصوص الداعمة والأساسية.",
    usageEn: "Page background (#F9FCFB), borders (#D7E7E4), body and muted copy.",
    anchorStep: "200 / 500 / 800",
    swatches: [
      { step: "50", hex: "#F9FCFB", token: "--hc-neutral-50" },
      { step: "100", hex: "#F2F7F6", token: "--hc-neutral-100" },
      { step: "200", hex: "#D7E7E4", token: "--hc-neutral-200" },
      { step: "300", hex: "#B9CECA", token: "--hc-neutral-300" },
      { step: "400", hex: "#8DA5A1", token: "--hc-neutral-400" },
      { step: "500", hex: "#5E726F", token: "--hc-neutral-500" },
      { step: "600", hex: "#455855", token: "--hc-neutral-600" },
      { step: "700", hex: "#314240", token: "--hc-neutral-700" },
      { step: "800", hex: "#243331", token: "--hc-neutral-800" },
      { step: "900", hex: "#141F1E", token: "--hc-neutral-900" },
    ],
  },
  {
    id: "success",
    nameAr: "النجاح (الأخضر الطبي)",
    nameEn: "Success (Medical Leaf / Green)",
    usageAr: "تأكيد الحجوزات، حالة التوفر، ورسائل النجاح والتوثيق.",
    usageEn: "Appointment confirmations, availability badges, and success notices.",
    anchorStep: "400 / 600",
    swatches: [
      { step: "50", hex: "#F1FAEA", token: "--hc-success-50" },
      { step: "100", hex: "#DDF3CB", token: "--hc-success-100" },
      { step: "200", hex: "#BBE59A", token: "--hc-success-200" },
      { step: "300", hex: "#95D466", token: "--hc-success-300" },
      { step: "400", hex: "#7AC143", token: "--hc-success-400" },
      { step: "500", hex: "#4A9E32", token: "--hc-success-500" },
      { step: "600", hex: "#1B7A43", token: "--hc-success-600" },
      { step: "700", hex: "#156135", token: "--hc-success-700" },
      { step: "800", hex: "#104B29", token: "--hc-success-800" },
      { step: "900", hex: "#09301A", token: "--hc-success-900" },
    ],
  },
  {
    id: "warning",
    nameAr: "التحذير (العنبر السريري)",
    nameEn: "Warning (Clinical Amber)",
    usageAr: "تنبيهات الملاحظات الإرشادية، الحالات المعلقة، وإشعارات المتابعة.",
    usageEn: "Advisory notices, pending states, and follow-up warnings.",
    anchorStep: "600 / 700",
    swatches: [
      { step: "50", hex: "#FEF8EC", token: "--hc-warning-50" },
      { step: "100", hex: "#FDECC8", token: "--hc-warning-100" },
      { step: "200", hex: "#FBD78D", token: "--hc-warning-200" },
      { step: "300", hex: "#F5BC4D", token: "--hc-warning-300" },
      { step: "400", hex: "#E59A1A", token: "--hc-warning-400" },
      { step: "500", hex: "#C97E04", token: "--hc-warning-500" },
      { step: "600", hex: "#B76E00", token: "--hc-warning-600" },
      { step: "700", hex: "#8A5300", token: "--hc-warning-700" },
      { step: "800", hex: "#6B3F00", token: "--hc-warning-800" },
      { step: "900", hex: "#4A2B00", token: "--hc-warning-900" },
    ],
  },
  {
    id: "danger",
    nameAr: "الطوارئ والخطر (الأحمر)",
    nameEn: "Danger / Emergency",
    usageAr: "محصور تمامًا لخدمات الطوارئ وأخطاء النماذج الحرجة فقط.",
    usageEn: "Strictly reserved for Emergency channels and critical form errors.",
    anchorStep: "500 / 600",
    swatches: [
      { step: "50", hex: "#FDECEE", token: "--hc-danger-50" },
      { step: "100", hex: "#FAD4D8", token: "--hc-danger-100" },
      { step: "200", hex: "#F4A9B0", token: "--hc-danger-200" },
      { step: "300", hex: "#EC7682", token: "--hc-danger-300" },
      { step: "400", hex: "#E24756", token: "--hc-danger-400" },
      { step: "500", hex: "#D92332", token: "--hc-danger-500" },
      { step: "600", hex: "#B81B28", token: "--hc-danger-600" },
      { step: "700", hex: "#941520", token: "--hc-danger-700" },
      { step: "800", hex: "#731019", token: "--hc-danger-800" },
      { step: "900", hex: "#4F0A11", token: "--hc-danger-900" },
    ],
  },
];

const ALL_TONES: ButtonTone[] = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "neutral",
  "dark",
];

const BADGE_TONES: BadgeTone[] = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "neutral",
  "dark",
];

const ICON_SCALE_SIZES = [14, 16, 20, 24, 32, 44] as const;

const MEDICAL_ICON_GRID: Array<{
  id: string;
  labelAr: string;
  labelEn: string;
  variant: IconBoxVariant;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    id: "stethoscope",
    labelAr: "العيادات الخارجية",
    labelEn: "Outpatient Clinics",
    variant: "pale",
    Icon: Stethoscope,
  },
  {
    id: "heart",
    labelAr: "رعاية القلب",
    labelEn: "Cardiology",
    variant: "pale",
    Icon: HeartPulse,
  },
  {
    id: "calendar",
    labelAr: "حجز المواعيد",
    labelEn: "Appointments",
    variant: "primary",
    Icon: Calendar,
  },
  {
    id: "phone",
    labelAr: "الاستقبال الهاتفي",
    labelEn: "Reception Phone",
    variant: "white",
    Icon: Phone,
  },
  {
    id: "ambulance",
    labelAr: "الإسعاف",
    labelEn: "Ambulance",
    variant: "emergency",
    Icon: Ambulance,
  },
  {
    id: "siren",
    labelAr: "طوارئ 24/7",
    labelEn: "24/7 Emergency",
    variant: "emergency",
    Icon: Siren,
  },
  {
    id: "building",
    labelAr: "الفروع والمباني",
    labelEn: "Branches",
    variant: "outline",
    Icon: Building2,
  },
  {
    id: "mappin",
    labelAr: "الموقع الجغرافي",
    labelEn: "Location",
    variant: "pale",
    Icon: MapPin,
  },
  {
    id: "clock",
    labelAr: "مواعيد العمل",
    labelEn: "Working Hours",
    variant: "white",
    Icon: Clock,
  },
  {
    id: "doctor",
    labelAr: "الأطباء",
    labelEn: "Physicians",
    variant: "pale",
    Icon: UserRound,
  },
  {
    id: "shield",
    labelAr: "معايير السلامة",
    labelEn: "Safety Standards",
    variant: "primary",
    Icon: ShieldCheck,
  },
  {
    id: "activity",
    labelAr: "العلامات الحيوية",
    labelEn: "Vital Care",
    variant: "outline",
    Icon: Activity,
  },
  {
    id: "microscope",
    labelAr: "المختبر",
    labelEn: "Laboratory",
    variant: "pale",
    Icon: Microscope,
  },
  {
    id: "pill",
    labelAr: "الصيدلية",
    labelEn: "Pharmacy",
    variant: "white",
    Icon: Pill,
  },
  {
    id: "clipboard",
    labelAr: "الفحوصات",
    labelEn: "Checkups",
    variant: "outline",
    Icon: ClipboardCheck,
  },
  {
    id: "file",
    labelAr: "السجل الإرشادي",
    labelEn: "Patient Guide",
    variant: "pale",
    Icon: FileText,
  },
];

export function DesignSystemShowcase({ locale }: { locale: Locale }) {
  return (
    <ToastProvider>
      <DesignSystemShowcaseInner locale={locale} />
    </ToastProvider>
  );
}

function DesignSystemShowcaseInner({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const alternateLocale = getAlternateLocale(locale);
  const { notify } = useToast();

  const [selectedDept, setSelectedDept] = React.useState("cardiology");
  const [selectedDate, setSelectedDate] = React.useState("2026-05-15");
  const [notesValue, setNotesValue] = React.useState("");

  const navLinks = React.useMemo(
    () => [
      { id: "colors", label: isAr ? "1. الألوان" : "1. Colors" },
      { id: "typography", label: isAr ? "2. الطباعة والشعار" : "2. Typography" },
      { id: "containers", label: isAr ? "3. الحاويات" : "3. Containers" },
      { id: "buttons", label: isAr ? "4. الأزرار" : "4. Buttons" },
      { id: "badges", label: isAr ? "5. الشارات" : "5. Badges" },
      { id: "forms", label: isAr ? "6. النماذج" : "6. Forms" },
      { id: "icons", label: isAr ? "7. الأيقونات" : "7. Icons" },
      { id: "tabs", label: isAr ? "8. التبويبات" : "8. Tabs & FAQ" },
      { id: "carousel", label: isAr ? "9. المنزلق" : "9. Carousel" },
      { id: "loaders", label: isAr ? "10. التحميل" : "10. Loaders" },
      { id: "notifications", label: isAr ? "11. التنبيهات" : "11. Alerts" },
      { id: "cards", label: isAr ? "12. البطاقات" : "12. Cards" },
    ],
    [isAr],
  );

  const handleCopyHex = async (hex: string, token: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(hex);
      }
      notify({
        tone: "success",
        title: isAr ? "تم نسخ اللون" : "Color copied",
        message: `${hex} (${token})`,
      });
    } catch {
      notify({
        tone: "info",
        title: isAr ? "قيمة اللون" : "Color value",
        message: `${hex} (${token})`,
      });
    }
  };

  const tabItems = [
    {
      id: "overview",
      label: isAr ? "نظرة عامة (نموذج)" : "Overview (Sample)",
      content: (
        <p className="text-sm leading-relaxed text-body">
          {isAr
            ? "محتوى تجريبي يوضح توافق التبويبات مع التنقل بلوحة المفاتيح والاتجاه من اليمين إلى اليسار."
            : "Sample tab panel demonstrating keyboard arrow navigation and full RTL/LTR support."}
        </p>
      ),
    },
    {
      id: "clinics",
      label: isAr ? "العيادات (نموذج)" : "Clinics (Sample)",
      content: (
        <p className="text-sm leading-relaxed text-body">
          {isAr
            ? "تُعرض هنا مواعيد العيادات الإرشادية، ويتم تأكيد المواعيد النهائية عبر فريق الاستقبال."
            : "Informational clinic schedules appear here; final appointment confirmation is handled by reception."}
        </p>
      ),
    },
    {
      id: "prep",
      label: isAr ? "إرشادات الزيارة (نموذج)" : "Visit Guide (Sample)",
      content: (
        <p className="text-sm leading-relaxed text-body">
          {isAr
            ? "يرجى إحضار بطاقة الهوية وأي تقارير طبية سابقة ذات صلة عند الحضور للموعد."
            : "Please bring a valid ID and any relevant prior medical reports when arriving for your visit."}
        </p>
      ),
    },
  ];

  const faqItems = [
    {
      id: "faq-1",
      title: isAr
        ? "نموذج سؤال: كيف يمكنني طلب موعد في المستشفى؟"
        : "Sample FAQ: How can I request an appointment?",
      content: isAr
        ? "يمكنكم تجهيز رسالة طلب موعد عبر WhatsApp أو إرسال بيانات التواصل عبر نموذج الموقع ليقوم فريق الاستقبال بتأكيد الموعد."
        : "You can prepare a WhatsApp appointment request or submit your contact details via the website form for reception confirmation.",
    },
    {
      id: "faq-2",
      title: isAr
        ? "نموذج سؤال: هل مواعيد العيادات المعروضة نهائية؟"
        : "Sample FAQ: Are displayed clinic schedules final?",
      content: isAr
        ? "المواعيد المعروضة إرشادية ومعلوماتية فقط، ويتولى فريق الاستقبال تأكيد الموعد النهائي."
        : "Displayed clinic schedules are informational only; our reception team confirms final appointment slots.",
    },
    {
      id: "faq-3",
      title: isAr
        ? "نموذج سؤال: كيف أتواصل في الحالات الطارئة؟"
        : "Sample FAQ: How do I reach emergency services?",
      content: isAr
        ? "في الحالات الطارئة يرجى التوجه مباشرة إلى قسم الطوارئ أو استخدام صفحة الطوارئ المعتمدة عند توثيق القنوات."
        : "For urgent cases, please proceed directly to the Emergency department or use the verified Emergency page channels.",
    },
  ];

  const sampleDoctorCards = Array.from({ length: 6 }, (_, idx) => {
    const num = idx + 1;
    return (
      <Card key={num} variant="white" interactive padding="md" className="h-full">
        <div className="space-y-4">
          <MediaFrame
            aspect="4/3"
            radius="panel"
            alt={isAr ? `صورة نموذج طبيب ${num}` : `Sample physician ${num}`}
            placeholderLabel={
              isAr ? `نموذج صورة طبيب #${num}` : `Sample Physician Photo #${num}`
            }
          />
          <div className="space-y-1.5">
            <Badge tone="primary" appearance="faded">
              {isAr ? "نموذج تخصص" : "Sample Specialty"}
            </Badge>
            <h3 className="text-base font-bold text-heading">
              {isAr ? `د. نموذج استشاري ${num}` : `Dr. Sample Consultant ${num}`}
            </h3>
            <p className="text-sm text-muted">
              {isAr
                ? "بطاقة معاينة للمنزلق بدون تشغيل تلقائي."
                : "Carousel preview card with zero auto-play."}
            </p>
          </div>
        </div>
      </Card>
    );
  });

  const sampleServiceCards = Array.from({ length: 5 }, (_, idx) => {
    const num = idx + 1;
    return (
      <Card key={num} variant="pale" padding="md" className="h-full">
        <div className="space-y-3">
          <IconBox variant="white" size="md">
            <Stethoscope aria-hidden="true" />
          </IconBox>
          <h3 className="text-base font-bold text-heading">
            {isAr ? `نموذج قسم طبي ${num}` : `Sample Department ${num}`}
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            {isAr
              ? "وصف مختصر تجريبي لعرض بطاقات الأقسام والخدمات بنسبة عرض 3 أعمدة."
              : "Short sample description demonstrating a 3-column desktop carousel layout."}
          </p>
        </div>
      </Card>
    );
  });

  return (
    <div className="min-h-screen bg-page-bg text-body">
      {/* Sticky Top Quick-Jump Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur-md">
        <Container size="default" className="py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <BrandLogo
                variant="color"
                size="compact"
                alt={isAr ? "شعار مستشفى النخبة هايكير" : "Hi-Care Elite Hospital"}
              />
              <div className="border-s border-border ps-3">
                <p className="text-sm font-bold text-heading">
                  {isAr ? "نظام التصميم الموحد" : "Unified Design System"}
                </p>
                <p className="text-xs text-muted">
                  {isAr
                    ? "معاينة المرحلة 08 المعزولة — غير مفهرسة"
                    : "Isolated Phase 08 Showcase — noindex"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge tone="secondary" appearance="faded">
                {locale.toUpperCase()}
              </Badge>
              <Button
                href={`/${alternateLocale}/design-system`}
                appearance="outline"
                tone="primary"
                size="sm"
                startIcon={<Globe className="size-4" />}
              >
                {isAr ? "English" : "العربية"}
              </Button>
            </div>
          </div>

          <nav
            aria-label={isAr ? "التنقل السريع بين الأقسام" : "Quick section jump"}
            className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
          >
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex min-h-[36px] shrink-0 items-center rounded-pill border border-border bg-neutral-50 px-3 py-1.5 text-xs font-medium text-heading transition-colors hover:border-brand-secondary hover:bg-brand-pale hover:text-brand-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Container>
      </header>

      {/* Hero Intro Banner */}
      <Section surface="gradient" spacing="md">
        <Container size="default">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <span className="inline-block text-[0.8125rem] font-bold tracking-wider uppercase text-brand-secondary">
                {isAr
                  ? "مستشفى النخبة هايكير — المرحلة 08"
                  : "Hi-Care Elite Hospital — Phase 08"}
              </span>
              <h1 className="text-[clamp(1.75rem,2.5vw+1rem,3rem)] font-extrabold leading-tight tracking-tight text-heading">
                {isAr
                  ? "مرجع الهوية البصرية ومكونات الواجهة"
                  : "Visual Identity & UI Primitives Reference"}
              </h1>
              <p className="text-base leading-relaxed text-muted md:text-lg">
                {isAr
                  ? "صفحة معاينة معزولة تضم الألوان المشتقة من الشعار، خط Tajawal، ومكونات الواجهة الـ 20 في اتجاهي العربية والإنجليزية."
                  : "Isolated showcase displaying logo-derived tokens, Tajawal typography, and all 20 UI primitives in both RTL and LTR."}
              </p>
            </div>
            <Badge tone="primary" appearance="solid" className="self-start md:self-auto">
              {isAr ? "12 قسمًا مكتملًا" : "12 Complete Sections"}
            </Badge>
          </div>
        </Container>
      </Section>

      {/* 1. Colors */}
      <Section id="colors" surface="white" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "01 / الألوان" : "01 / Colors"}
            title={isAr ? "تدرجات الألوان الدلالية (50 → 900)" : "Semantic Color Ramps (50 → 900)"}
            description={
              isAr
                ? "انقر على أي درجة لونية لنسخ كود Hex وإطلاق إشعار تأكيد. اللونان البنفسجي والبرتقالي محصوران داخل أصل الشعار فقط."
                : "Click any color swatch to copy its hex code and trigger a toast. Purple and orange remain strictly inside the brand logo asset."
            }
            underline
          />

          <div className="space-y-8">
            {COLOR_FAMILIES.map((family) => (
              <Card key={family.id} variant="white" padding="md" className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-heading">
                      {isAr ? family.nameAr : family.nameEn}
                    </h3>
                    <p className="text-sm text-muted">
                      {isAr ? family.usageAr : family.usageEn}
                    </p>
                  </div>
                  <Badge tone="neutral" appearance="faded">
                    {isAr ? `المرجع: ${family.anchorStep}` : `Anchor: ${family.anchorStep}`}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
                  {family.swatches.map((swatch) => {
                    const stepNum = Number(swatch.step);
                    const isDarkBg = stepNum >= 500;
                    return (
                      <button
                        key={swatch.token}
                        type="button"
                        onClick={() => handleCopyHex(swatch.hex, swatch.token)}
                        aria-label={`${swatch.step} ${swatch.hex}`}
                        className="group flex min-h-[44px] flex-col overflow-hidden rounded-md border border-border bg-surface text-start transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-card"
                      >
                        <div
                          className="flex h-16 w-full items-end justify-between p-2"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <span
                            className={
                              isDarkBg
                                ? "text-xs font-bold text-white"
                                : "text-xs font-bold text-neutral-900"
                            }
                          >
                            {swatch.step}
                          </span>
                          <Copy
                            aria-hidden="true"
                            className={`size-3.5 opacity-0 transition-opacity group-hover:opacity-100 ${
                              isDarkBg ? "text-white" : "text-neutral-900"
                            }`}
                          />
                        </div>
                        <div className="w-full space-y-0.5 px-2 py-2">
                          <p className="font-mono text-xs font-semibold text-heading" dir="ltr">
                            {swatch.hex}
                          </p>
                          <p className="truncate font-mono text-[10px] text-muted" dir="ltr">
                            {swatch.token}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 2. Typography & Brand Logo */}
      <Section id="typography" surface="default" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "02 / الطباعة والشعار" : "02 / Typography & Logo"}
            title={
              isAr
                ? "سُلّم خط Tajawal وعرض الشعار الرسمي"
                : "Tajawal Type Scale & Official BrandLogo"
            }
            description={
              isAr
                ? "الأوزان المعتمدة (400 / 500 / 700 / 800) مع تباين الشعار على الأسطح الفاتحة والداكنة (#003D36)."
                : "Approved weights (400 / 500 / 700 / 800) paired with color and white BrandLogo surfaces."
            }
            underline
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <Card variant="white" padding="lg" className="space-y-5 lg:col-span-7">
              <div className="space-y-1 border-b border-border pb-4">
                <span className="text-[0.8125rem] font-bold tracking-wider uppercase text-brand-secondary">
                  {isAr ? "EYEBROW · 13px / 700" : "EYEBROW · 13px / 700"}
                </span>
                <p className="text-xs text-muted">
                  {isAr ? "عنوان تمهيدي فوق الأقسام" : "Section eyebrow label"}
                </p>
              </div>

              <div className="space-y-1 border-b border-border pb-4">
                <p className="text-[clamp(1.75rem,2.5vw+1rem,3rem)] font-extrabold leading-tight text-heading">
                  {isAr
                    ? "عنوان البطل الرئيسي H1 — مستشفى النخبة هايكير"
                    : "Hero Display H1 — Hi-Care Elite Hospital"}
                </p>
                <p className="font-mono text-xs text-muted" dir="ltr">
                  clamp(1.75rem, 2.5vw + 1rem, 3rem) · font-extrabold (800)
                </p>
              </div>

              <div className="space-y-1 border-b border-border pb-4">
                <p className="text-[clamp(1.5rem,1.4vw+1rem,2.25rem)] font-bold leading-tight text-heading">
                  {isAr
                    ? "عنوان القسم H2 — التخصصات الطبية المتكاملة"
                    : "Section Heading H2 — Specialized Medical Departments"}
                </p>
                <p className="font-mono text-xs text-muted" dir="ltr">
                  clamp(1.5rem, 1.4vw + 1rem, 2.25rem) · font-bold (700)
                </p>
              </div>

              <div className="space-y-1 border-b border-border pb-4">
                <p className="text-xl font-bold text-heading">
                  {isAr
                    ? "عنوان فرعي H3 — دليل الأطباء والاستشاريين"
                    : "Secondary Heading H3 — Physicians & Consultants Directory"}
                </p>
                <p className="font-mono text-xs text-muted" dir="ltr">
                  1.25rem (20px) · font-bold (700)
                </p>
              </div>

              <div className="space-y-1 border-b border-border pb-4">
                <p className="text-lg font-semibold text-heading">
                  {isAr
                    ? "عنوان البطاقة H4 — قسم الطوارئ على مدار الساعة"
                    : "Card Title H4 — 24/7 Emergency Services"}
                </p>
                <p className="font-mono text-xs text-muted" dir="ltr">
                  1.125rem (18px) · font-semibold / medium
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-base font-normal leading-relaxed text-body">
                  {isAr
                    ? "النص الأساسي Body (16px / 400): صُمم ليكون مريحًا لقراءة الإرشادات الطبية وتفاصيل الأقسام والمواعيد بوضوح عالٍ."
                    : "Body copy (16px / 400): Sized for comfortable reading across department details, clinic notes, and patient instructions."}
                </p>
                <p className="text-sm font-normal text-muted">
                  {isAr
                    ? "النص الداعم Supporting (14px / 400): المواعيد المعروضة إرشادية فقط ويتم تأكيدها عبر فريق الاستقبال."
                    : "Supporting muted text (14px / 400): Displayed clinic hours are informational only and confirmed by reception."}
                </p>
              </div>
            </Card>

            <div className="space-y-6 lg:col-span-5">
              <Card variant="white" padding="lg" className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-heading">
                    {isAr ? "الشعار على خلفية بيضاء" : "Logo on White Surface"}
                  </h3>
                  <Badge tone="neutral" appearance="faded">
                    variant=&quot;color&quot;
                  </Badge>
                </div>
                <div className="flex flex-col gap-5 rounded-lg border border-border bg-white p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-muted">compact</span>
                    <BrandLogo variant="color" size="compact" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-muted">header</span>
                    <BrandLogo variant="color" size="header" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-muted">footer</span>
                    <BrandLogo variant="color" size="footer" />
                  </div>
                </div>
              </Card>

              <div className="space-y-4 rounded-card bg-[#003D36] p-6 text-white shadow-card">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">
                    {isAr
                      ? "الشعار على سطح التذييل الداكن (#003D36)"
                      : "Logo on Dark Footer Surface (#003D36)"}
                  </h3>
                  <span className="rounded-pill border border-white/25 px-3 py-1 font-mono text-xs text-white">
                    variant=&quot;white&quot;
                  </span>
                </div>
                <div className="flex flex-col gap-5 rounded-lg border border-white/15 bg-black/15 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-primary-100">compact</span>
                    <BrandLogo variant="white" size="compact" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-primary-100">header</span>
                    <BrandLogo variant="white" size="header" />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-primary-100">footer</span>
                    <BrandLogo variant="white" size="footer" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Containers */}
      <Section id="containers" surface="white" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "03 / الحاويات" : "03 / Containers"}
            title={isAr ? "مقاسات عرض الحاويات المتجاوبة" : "Responsive Container Widths"}
            description={
              isAr
                ? "تمثيل بصري فعلي لحاوية Container عبر المقاسات الخمسة المعتمدة."
                : "Live visual demonstration of the five Container sizes and horizontal padding."
            }
            underline
          />
        </Container>

        <div className="mt-6 space-y-4">
          {(
            [
              { size: "fluid", label: "fluid — 100%", barClass: "bg-primary-100 border-primary-300" },
              { size: "default", label: "default — 1536px", barClass: "bg-secondary-100 border-secondary-300" },
              { size: "xl", label: "xl — 1280px", barClass: "bg-secondary-50 border-secondary-200" },
              { size: "md", label: "md — 960px", barClass: "bg-brand-pale border-primary-200" },
              { size: "sm", label: "sm — 680px", barClass: "bg-neutral-100 border-neutral-300" },
            ] as const
          ).map((item) => (
            <div key={item.size} className="w-full border-y border-dashed border-border bg-page-bg py-2">
              <Container size={item.size}>
                <div
                  className={`flex min-h-[52px] items-center justify-between rounded-md border px-4 py-2 ${item.barClass}`}
                >
                  <span className="font-mono text-xs font-bold text-heading" dir="ltr">
                    {`<Container size="${item.size}" />`}
                  </span>
                  <span className="text-xs font-semibold text-primary-800" dir="ltr">
                    {item.label}
                  </span>
                </div>
              </Container>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Buttons */}
      <Section id="buttons" surface="default" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "04 / الأزرار" : "04 / Buttons"}
            title={isAr ? "مصفوفة الأزرار والحالات" : "Button Matrix, Sizes & States"}
            description={
              isAr
                ? "الأنماط (Solid / Faded / Outline / Disabled) عبر النغمات السبع، المقاسات، أزرار الأيقونات، وأمثلة دعوة الإجراء للمستشفى."
                : "Solid, Faded, Outline, and Disabled across all 7 tones, size scale, icon-only controls, and hospital CTAs."
            }
            underline
          />

          <Card variant="white" padding="lg" className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-heading">
                {isAr
                  ? "الأنماط والحالات عبر النغمات السبع"
                  : "Appearances & Disabled State Across 7 Tones"}
              </h3>
              <div className="overflow-x-auto">
                <div className="min-w-[680px] space-y-3">
                  {ALL_TONES.map((tone) => (
                    <div
                      key={tone}
                      className="grid grid-cols-5 items-center gap-3 rounded-md border border-border/70 bg-neutral-50/70 p-3"
                    >
                      <span className="font-mono text-xs font-bold uppercase text-heading">
                        {tone}
                      </span>
                      <Button tone={tone} appearance="solid" size="sm">
                        Solid
                      </Button>
                      <Button tone={tone} appearance="faded" size="sm">
                        Faded
                      </Button>
                      <Button tone={tone} appearance="outline" size="sm">
                        Outline
                      </Button>
                      <Button tone={tone} appearance="solid" size="sm" disabled>
                        Disabled
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 border-t border-border pt-6 md:grid-cols-2">
              <div className="space-y-4">
                <h3 className="text-base font-bold text-heading">
                  {isAr ? "المقاسات (xs / sm / md / lg / fullWidth)" : "Sizes (xs / sm / md / lg / fullWidth)"}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="xs">xs (32px)</Button>
                  <Button size="sm">sm (36px)</Button>
                  <Button size="md">md (44px)</Button>
                  <Button size="lg">lg (48px)</Button>
                </div>
                <Button size="md" fullWidth>
                  {isAr ? "زر بعرض كامل (fullWidth)" : "Full Width Action (fullWidth)"}
                </Button>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-bold text-heading">
                  {isAr
                    ? "أزرار الأيقونات فقط وأمثلة المستشفى"
                    : "Icon-Only Controls & Hospital CTAs"}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    iconOnly
                    size="sm"
                    tone="primary"
                    appearance="faded"
                    aria-label={isAr ? "بحث" : "Search"}
                  >
                    <Search className="size-4" />
                  </Button>
                  <Button
                    iconOnly
                    size="md"
                    tone="secondary"
                    appearance="solid"
                    aria-label={isAr ? "حجز موعد" : "Calendar"}
                  >
                    <Calendar className="size-5" />
                  </Button>
                  <Button
                    iconOnly
                    size="md"
                    tone="danger"
                    appearance="faded"
                    aria-label={isAr ? "اتصال طوارئ" : "Emergency call"}
                  >
                    <Phone className="size-5" />
                  </Button>
                  <Button
                    iconOnly
                    size="lg"
                    tone="neutral"
                    appearance="outline"
                    aria-label={isAr ? "التالي" : "Next"}
                  >
                    <ArrowRight className="size-5 rtl:rotate-180" />
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    tone="primary"
                    appearance="solid"
                    size="md"
                    startIcon={<Calendar className="size-4" />}
                  >
                    {isAr ? "طلب موعد بالعيادة" : "Request Appointment"}
                  </Button>
                  <Button
                    tone="danger"
                    appearance="outline"
                    size="md"
                    startIcon={<Phone className="size-4" />}
                  >
                    {isAr ? "خط الطوارئ" : "Emergency Hotline"}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 5. Badges */}
      <Section id="badges" surface="white" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "05 / الشارات" : "05 / Badges"}
            title={isAr ? "الشارات الدلالية والأشكال" : "Semantic Badges & Pill Shapes"}
            description={
              isAr
                ? "الأنماط الثلاثة (Solid / Faded / Outline) عبر النغمات السبع مع مقارنة الحواف الدائرية (Pill) والمربعة."
                : "Solid, Faded, and Outline appearances across all 7 tones plus Pill vs compact corner variants."
            }
            underline
          />

          <Card variant="white" padding="lg" className="space-y-6">
            <div className="overflow-x-auto">
              <div className="min-w-[560px] space-y-3">
                {BADGE_TONES.map((tone) => (
                  <div
                    key={tone}
                    className="grid grid-cols-4 items-center gap-4 rounded-md border border-border/70 bg-neutral-50/60 p-3"
                  >
                    <span className="font-mono text-xs font-bold uppercase text-heading">
                      {tone}
                    </span>
                    <div>
                      <Badge tone={tone} appearance="solid">
                        Solid
                      </Badge>
                    </div>
                    <div>
                      <Badge tone={tone} appearance="faded">
                        Faded
                      </Badge>
                    </div>
                    <div>
                      <Badge tone={tone} appearance="outline">
                        Outline
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <span className="text-sm font-semibold text-heading">
                {isAr ? "أمثلة الحواف:" : "Shape & Hospital Examples:"}
              </span>
              <Badge tone="success" appearance="faded" pill>
                {isAr ? "يستقبل المواعيد (Pill)" : "Accepting Bookings (Pill)"}
              </Badge>
              <Badge tone="danger" appearance="solid" pill>
                {isAr ? "طوارئ 24 ساعة (Pill)" : "24/7 Emergency (Pill)"}
              </Badge>
              <Badge tone="primary" appearance="outline" pill={false}>
                {isAr ? "شارة قياسية (pill=false)" : "Compact Radius (pill=false)"}
              </Badge>
              <Badge tone="warning" appearance="faded" pill={false}>
                {isAr ? "قيد المراجعة" : "Pending Review"}
              </Badge>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 6. Forms */}
      <Section id="forms" surface="default" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "06 / النماذج" : "06 / Forms"}
            title={isAr ? "عناصر الإدخال والنماذج" : "Form Controls & Validation States"}
            description={
              isAr
                ? "مقاسات Input وحالاته (Normal / Disabled / Error)، الحقل الدائري، الأيقونات، Select، حقل التاريخ، وTextarea."
                : "Input sizes, Normal/Disabled/Error states with FieldWrapper, rounded pill input, start/end adornments, Select, Date, and Textarea."
            }
            underline
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="white" padding="lg" className="space-y-5">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "المقاسات وحالات التحقق" : "Sizes & Validation States"}
              </h3>

              <FieldWrapper
                id="ds-input-sm"
                label={isAr ? "حقل صغير (inputSize='sm')" : "Small Input (inputSize='sm')"}
                helperText={isAr ? "نص إرشادي قصير تحت الحقل." : "Compact helper text below field."}
              >
                <Input
                  id="ds-input-sm"
                  inputSize="sm"
                  placeholder={isAr ? "اسم المراجع (نموذج)" : "Patient name (sample)"}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-md"
                label={isAr ? "حقل قياسي (inputSize='md')" : "Medium Input (inputSize='md')"}
                required
              >
                <Input
                  id="ds-input-md"
                  inputSize="md"
                  placeholder={isAr ? "رقم الهاتف للتواصل" : "Contact phone number"}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-lg"
                label={isAr ? "حقل كبير (inputSize='lg')" : "Large Input (inputSize='lg')"}
              >
                <Input
                  id="ds-input-lg"
                  inputSize="lg"
                  placeholder={isAr ? "عنوان البحث الواسع" : "Large search field"}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-disabled"
                label={isAr ? "حقل معطّل (Disabled)" : "Disabled Field"}
              >
                <Input
                  id="ds-input-disabled"
                  disabled
                  defaultValue={isAr ? "القسم محدد مسبقًا" : "Pre-selected department"}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-error"
                label={isAr ? "حالة خطأ (Error)" : "Error State"}
                required
                error={
                  isAr
                    ? "يرجى إدخال رقم هاتف صحيح مكون من 7 إلى 15 رقمًا."
                    : "Please enter a valid 7 to 15 digit phone number."
                }
              >
                <Input
                  id="ds-input-error"
                  error
                  defaultValue="123"
                />
              </FieldWrapper>
            </Card>

            <Card variant="white" padding="lg" className="space-y-5">
              <h3 className="text-base font-bold text-heading">
                {isAr
                  ? "الأيقونات، القوائم، التاريخ، والنص المتعدد"
                  : "Adornments, Select, Date & Textarea"}
              </h3>

              <FieldWrapper
                id="ds-input-rounded-search"
                label={isAr ? "حقل بحث دائري مع أيقونة بداية" : "Rounded Search Input with Start Icon"}
              >
                <Input
                  id="ds-input-rounded-search"
                  rounded
                  startIcon={<Search className="size-4" />}
                  placeholder={isAr ? "ابحث باسم الطبيب أو القسم..." : "Search doctor or department..."}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-end-check"
                label={isAr ? "حقل مع محتوى نهاية (End Content)" : "Input with End Content (Check)"}
              >
                <Input
                  id="ds-input-end-check"
                  defaultValue="appointments@hicare-sample.example"
                  endContent={<Check className="size-4 text-success-600" aria-hidden="true" />}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-select-dept"
                label={isAr ? "القسم الطبي (نموذج Select)" : "Medical Department (Sample Select)"}
              >
                <Select
                  id="ds-select-dept"
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                >
                  <option value="cardiology">
                    {isAr ? "أمراض القلب (نموذج)" : "Cardiology (Sample)"}
                  </option>
                  <option value="pediatrics">
                    {isAr ? "طب الأطفال (نموذج)" : "Pediatrics (Sample)"}
                  </option>
                  <option value="orthopedics">
                    {isAr ? "العظام والمفاصل (نموذج)" : "Orthopedics (Sample)"}
                  </option>
                  <option value="internal">
                    {isAr ? "الباطنة العامة (نموذج)" : "Internal Medicine (Sample)"}
                  </option>
                </Select>
              </FieldWrapper>

              <FieldWrapper
                id="ds-input-date"
                label={isAr ? "التاريخ المفضل (Date Input)" : "Preferred Date (type='date')"}
                helperText={
                  isAr
                    ? "تُعرض التفضيلات بتوقيت المستشفى المحلي."
                    : "Preferences are interpreted in local hospital time."
                }
              >
                <Input
                  id="ds-input-date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </FieldWrapper>

              <FieldWrapper
                id="ds-textarea"
                label={isAr ? "ملاحظات الاستفسار (Textarea)" : "Inquiry Notes (Textarea)"}
              >
                <Textarea
                  id="ds-textarea"
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  placeholder={
                    isAr
                      ? "اكتب استفسارك العام هنا (نموذج معاينة)..."
                      : "Write your general inquiry here (sample preview)..."
                  }
                />
              </FieldWrapper>
            </Card>
          </div>
        </Container>
      </Section>

      {/* 7. Icons */}
      <Section id="icons" surface="white" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "07 / الأيقونات" : "07 / Icons"}
            title={
              isAr
                ? "مكتبة الأيقونات الطبية وحاوية IconBox"
                : "Lucide Medical Icons & IconBox Scale"
            }
            description={
              isAr
                ? "سُلّم أحجام lucide-react من 14px إلى 44px مع شبكة من 16 أيقونة طبية داخل IconBox."
                : "lucide-react size scale from 14px to 44px alongside 16 curated hospital icons inside IconBox."
            }
            underline
          />

          <Card variant="pale" padding="md" className="space-y-4">
            <h3 className="text-base font-bold text-heading">
              {isAr ? "سُلّم أحجام الأيقونات (14px → 44px)" : "Icon Size Scale (14px → 44px)"}
            </h3>
            <div className="flex flex-wrap items-end gap-6">
              {ICON_SCALE_SIZES.map((px) => (
                <div key={px} className="flex flex-col items-center gap-2">
                  <div className="flex min-h-[52px] min-w-[52px] items-center justify-center rounded-md border border-primary-100 bg-surface p-2 text-brand-primary">
                    <Stethoscope size={px} strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-heading" dir="ltr">
                    {px}px
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {MEDICAL_ICON_GRID.map((item) => {
              const IconComp = item.Icon;
              return (
                <Card
                  key={item.id}
                  variant="white"
                  padding="sm"
                  className="flex flex-col items-center justify-center gap-3 text-center"
                >
                  <IconBox variant={item.variant} size="md">
                    <IconComp strokeWidth={1.85} />
                  </IconBox>
                  <span className="text-xs font-semibold text-heading">
                    {isAr ? item.labelAr : item.labelEn}
                  </span>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 8. Tabs & Accordion */}
      <Section id="tabs" surface="default" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "08 / التبويبات والأكورديون" : "08 / Tabs & Accordion"}
            title={
              isAr
                ? "أنماط التبويبات والأسئلة الشائعة"
                : "Tab Variants & Hospital FAQ Accordion"
            }
            description={
              isAr
                ? "ثلاثة أنماط للتبويبات (underline, pill, pill-outline) متوافقة مع الأسهم ولوحة المفاتيح، بالإضافة إلى مكون Accordion."
                : "Three Tabs variants (underline, pill, pill-outline) with keyboard navigation plus expandable Accordion."
            }
            underline
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="white" padding="lg" className="space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs font-bold text-brand-secondary">
                  variant=&quot;underline&quot;
                </p>
                <Tabs variant="underline" items={tabItems} defaultTab="overview" />
              </div>

              <div className="space-y-2 border-t border-border pt-5">
                <p className="font-mono text-xs font-bold text-brand-secondary">
                  variant=&quot;pill&quot;
                </p>
                <Tabs variant="pill" items={tabItems} defaultTab="clinics" />
              </div>

              <div className="space-y-2 border-t border-border pt-5">
                <p className="font-mono text-xs font-bold text-brand-secondary">
                  variant=&quot;pill-outline&quot;
                </p>
                <Tabs variant="pill-outline" items={tabItems} defaultTab="prep" />
              </div>
            </Card>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "مكون Accordion (نماذج أسئلة شائعة)" : "Accordion (Sample Hospital FAQs)"}
              </h3>
              <Accordion items={faqItems} defaultOpenIds={["faq-1"]} />
            </div>
          </div>
        </Container>
      </Section>

      {/* 9. Carousel */}
      <Section id="carousel" surface="white" spacing="md">
        <Container size="default" className="space-y-10">
          <SectionHeader
            eyebrow={isAr ? "09 / المنزلق الدوّار" : "09 / Carousel"}
            title={
              isAr
                ? "شرائح عرض رباعية وثلاثية (بدون تشغيل تلقائي)"
                : "4-Up & 3-Up Carousels (No Auto-Play)"
            }
            description={
              isAr
                ? "منزلق يدعم السحب والأزرار الدائرية ونقاط التنقل وعكس الاتجاه التلقائي في RTL."
                : "Manual snap-scroll carousels with circular prev/next buttons, dots, and automatic RTL directional handling."
            }
            underline
          />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "عرض 4 بطاقات على سطح المكتب" : "Desktop 4-Up (visibleDesktop={4})"}
              </h3>
              <Badge tone="primary" appearance="faded">
                visibleDesktop=4
              </Badge>
            </div>
            <Carousel
              items={sampleDoctorCards}
              visibleDesktop={4}
              showDots
              ariaLabel={isAr ? "منزلق الأطباء التجريبي" : "Sample doctors carousel"}
            />
          </div>

          <div className="space-y-4 border-t border-border pt-8">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "عرض 3 بطاقات على سطح المكتب" : "Desktop 3-Up (visibleDesktop={3})"}
              </h3>
              <Badge tone="secondary" appearance="faded">
                visibleDesktop=3
              </Badge>
            </div>
            <Carousel
              items={sampleServiceCards}
              visibleDesktop={3}
              showDots
              ariaLabel={isAr ? "منزلق الأقسام التجريبي" : "Sample departments carousel"}
            />
          </div>
        </Container>
      </Section>

      {/* 10. Loaders & Skeletons */}
      <Section id="loaders" surface="default" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "10 / مؤشرات التحميل والهياكل" : "10 / Loaders & Skeletons"}
            title={
              isAr
                ? "مؤشر الدوران Loader وهياكل Skeleton المتلألئة"
                : "Loader Spinner Scale & Shimmer Skeletons"
            }
            description={
              isAr
                ? "أحجام Loader الخمسة مع احترام prefers-reduced-motion في Skeleton."
                : "All five Loader sizes plus card, text, circle, and rect Skeleton placeholders."
            }
            underline
          />

          <Card variant="white" padding="lg" className="space-y-6">
            <h3 className="text-base font-bold text-heading">
              {isAr ? "مؤشرات Loader (xs → xl)" : "Loader Sizes (xs → xl)"}
            </h3>
            <div className="flex flex-wrap items-center gap-6">
              {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-md border border-border bg-neutral-50">
                    <Loader size={size} tone="primary" />
                  </div>
                  <span className="font-mono text-xs text-muted">{size}</span>
                </div>
              ))}

              <div className="flex items-center gap-4 rounded-md bg-brand-dark px-5 py-4 text-white">
                <Loader size="md" tone="white" />
                <span className="text-xs font-medium">tone=&quot;white&quot;</span>
              </div>

              <div className="flex items-center gap-4 rounded-md bg-secondary-50 px-5 py-4">
                <Loader size="md" tone="secondary" />
                <span className="text-xs font-medium text-secondary-800">
                  tone=&quot;secondary&quot;
                </span>
              </div>
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card variant="white" padding="lg" className="space-y-4">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "عناصر Skeleton الأساسية" : "Skeleton Primitives (text / circle / rect)"}
              </h3>
              <div className="flex items-center gap-4">
                <Skeleton variant="circle" />
                <div className="flex-1 space-y-2">
                  <Skeleton variant="text" className="w-1/2" />
                  <Skeleton variant="text" className="w-4/5" />
                </div>
              </div>
              <Skeleton variant="rect" />
            </Card>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-heading">
                {isAr ? "هيكل البطاقة الجاهز (variant='card')" : "Composite Card Skeleton (variant='card')"}
              </h3>
              <Skeleton variant="card" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 11. Notifications & Alerts */}
      <Section id="notifications" surface="white" spacing="md">
        <Container size="default" className="space-y-8">
          <SectionHeader
            eyebrow={isAr ? "11 / الإشعارات والتنبيهات" : "11 / Notifications & Alerts"}
            title={
              isAr
                ? "إشعارات Toast التفاعلية وشرائط AlertNotice"
                : "Interactive Toast Triggers & Inline AlertNotice"
            }
            description={
              isAr
                ? "اختبر إطلاق إشعارات Toast الفورية أو استعرض التنبيهات الثابتة لحالات النظام."
                : "Trigger live Toast notifications via useToast() and inspect static AlertNotice tones."
            }
            underline
          />

          <Card variant="pale" padding="lg" className="space-y-4">
            <h3 className="text-base font-bold text-heading">
              {isAr ? "تشغيل Toast تفاعليًا" : "Trigger Interactive Toasts"}
            </h3>
            <div className="flex flex-wrap gap-3">
              <Button
                tone="success"
                appearance="solid"
                onClick={() =>
                  notify({
                    tone: "success",
                    title: isAr ? "تم استلام الطلب (نموذج)" : "Request Recorded (Sample)",
                    message: isAr
                      ? "تم تسجيل طلب الموعد للمتابعة من فريق الاستقبال."
                      : "Sample appointment request logged for reception follow-up.",
                  })
                }
              >
                {isAr ? "إشعار نجاح (Success)" : "Success Toast"}
              </Button>

              <Button
                tone="danger"
                appearance="solid"
                onClick={() =>
                  notify({
                    tone: "danger",
                    title: isAr ? "تنبيه خطأ (نموذج)" : "Critical Error (Sample)",
                    message: isAr
                      ? "تعذر إكمال الإجراء مؤقتًا، يرجى التحقق من البيانات."
                      : "Action could not be completed; please verify required inputs.",
                  })
                }
              >
                {isAr ? "إشعار خطأ (Danger)" : "Danger Toast"}
              </Button>

              <Button
                tone="secondary"
                appearance="solid"
                onClick={() =>
                  notify({
                    tone: "info",
                    title: isAr ? "معلومة إرشادية (نموذج)" : "Informational Notice (Sample)",
                    message: isAr
                      ? "المواعيد المعروضة بتوقيت القاهرة المحلي."
                      : "Displayed preferences use local Cairo hospital time.",
                  })
                }
              >
                {isAr ? "إشعار معلومة (Info)" : "Info Toast"}
              </Button>

              <Button
                tone="warning"
                appearance="solid"
                onClick={() =>
                  notify({
                    tone: "warning",
                    title: isAr ? "تنبيه مراجعة (نموذج)" : "Pending Review (Sample)",
                    message: isAr
                      ? "بعض القنوات بانتظار التوثيق الرسمي من الإدارة."
                      : "Some direct channels are pending official administration verification.",
                  })
                }
              >
                {isAr ? "إشعار تحذير (Warning)" : "Warning Toast"}
              </Button>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <AlertNotice
              tone="info"
              title={isAr ? "تنبيه معلوماتي (Info)" : "Informational Notice (Info)"}
            >
              {isAr
                ? "المواعيد المعروضة إرشادية فقط، ويتولى فريق الاستقبال تأكيد الموعد النهائي."
                : "Clinic hours are informational only; final appointment slots are confirmed by reception."}
            </AlertNotice>

            <AlertNotice
              tone="success"
              title={isAr ? "تنبيه نجاح (Success)" : "Confirmation Notice (Success)"}
            >
              {isAr
                ? "تم حفظ تفضيلاتك بنجاح وجاهزة للمتابعة."
                : "Your sample submission preferences have been saved successfully."}
            </AlertNotice>

            <AlertNotice
              tone="warning"
              title={isAr ? "تنبيه تحذير (Warning)" : "Advisory Notice (Warning)"}
            >
              {isAr
                ? "قناة التواصل قيد التوثيق من الإدارة؛ تم تعطيل الروابط المباشرة مؤقتًا."
                : "Channel pending administrative verification; direct clickable links are temporarily disabled."}
            </AlertNotice>

            <AlertNotice
              tone="danger"
              title={isAr ? "تنبيه طوارئ أو خطأ (Danger)" : "Emergency / Error Notice (Danger)"}
            >
              {isAr
                ? "يُستخدم هذا النمط حصرًا لتنبيهات الطوارئ وأخطاء النماذج الحرجة."
                : "Strictly reserved for Emergency advisories and critical form validation errors."}
            </AlertNotice>
          </div>
        </Container>
      </Section>

      {/* 12. Cards & MediaFrame */}
      <Section id="cards" surface="default" spacing="md">
        <Container size="default" className="space-y-10">
          <SectionHeader
            eyebrow={isAr ? "12 / البطاقات والوسائط" : "12 / Cards & MediaFrame"}
            title={
              isAr
                ? "متغيرات Card ونسب أبعاد MediaFrame"
                : "Card Surface Variants & MediaFrame Ratios"
            }
            description={
              isAr
                ? "البطاقات الخمس (white, pale, translucent, elevated, interactive) وحاويات الوسائط مع بدائل مسمّاة."
                : "Five Card surfaces (white, pale, translucent, elevated, interactive) and labeled MediaFrame placeholders."
            }
            underline
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Card variant="white" padding="md" className="space-y-2">
              <Badge tone="neutral" appearance="faded">
                variant=&quot;white&quot;
              </Badge>
              <h3 className="text-base font-bold text-heading">
                {isAr ? "بطاقة بيضاء قياسية" : "White Surface Card"}
              </h3>
              <p className="text-sm text-muted">
                {isAr
                  ? "سطح أبيض مع حد رفيع وظل ناعم للأقسام والمقالات."
                  : "Clean white surface with subtle border and ambient shadow."}
              </p>
            </Card>

            <Card variant="pale" padding="md" className="space-y-2">
              <Badge tone="primary" appearance="faded">
                variant=&quot;pale&quot;
              </Badge>
              <h3 className="text-base font-bold text-heading">
                {isAr ? "بطاقة تيل باهت" : "Pale Teal Card"}
              </h3>
              <p className="text-sm text-muted">
                {isAr
                  ? "مناسبة للمربعات الإرشادية ومناطق إبراز المعلومات."
                  : "Ideal for callouts, appointment entries, and highlighted info blocks."}
              </p>
            </Card>

            <div className="rounded-card bg-linear-to-br from-primary-100 via-secondary-100 to-brand-pale p-3">
              <Card variant="translucent" padding="md" className="h-full space-y-2">
                <Badge tone="secondary" appearance="faded">
                  variant=&quot;translucent&quot;
                </Badge>
                <h3 className="text-base font-bold text-heading">
                  {isAr ? "بطاقة شبه شفافة" : "Translucent Glass Card"}
                </h3>
                <p className="text-sm text-muted">
                  {isAr
                    ? "تستخدم فوق الخلفيات المتدرجة أو صور البطل."
                    : "Designed to sit over soft gradients or hero visual backdrops."}
                </p>
              </Card>
            </div>

            <Card variant="elevated" padding="md" className="space-y-2">
              <Badge tone="dark" appearance="faded">
                variant=&quot;elevated&quot;
              </Badge>
              <h3 className="text-base font-bold text-heading">
                {isAr ? "بطاقة مرتفعة الظل" : "Elevated Card"}
              </h3>
              <p className="text-sm text-muted">
                {isAr
                  ? "ظل تيل عميق للبطاقات الرئيسية أو النماذج المحورية."
                  : "Deeper dark-teal elevation for featured containers and forms."}
              </p>
            </Card>

            <Card variant="white" interactive padding="md" className="space-y-2">
              <Badge tone="success" appearance="faded">
                interactive=true
              </Badge>
              <h3 className="text-base font-bold text-heading">
                {isAr ? "بطاقة تفاعلية عند التحويم" : "Interactive Hover Card"}
              </h3>
              <p className="text-sm text-muted">
                {isAr
                  ? "ترتفع قليلًا عند التحويم لبطاقات الأطباء والأقسام القابلة للنقر."
                  : "Subtle hover lift and shadow transition for clickable doctor or department cards."}
              </p>
            </Card>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-heading">
              {isAr
                ? "نسب أبعاد MediaFrame (عناصر بديلة مسمّاة)"
                : "MediaFrame Aspect Ratios (Labeled Placeholders)"}
            </h3>
            <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2">
                <MediaFrame
                  aspect="16/9"
                  alt={isAr ? "نسبة 16/9 — صورة عريضة" : "16/9 widescreen placeholder"}
                  placeholderLabel={
                    isAr ? "نموذج بديل 16/9 — صور المقالات والأقسام" : "Placeholder 16/9 — Articles & Hero"
                  }
                />
                <p className="font-mono text-xs text-muted">aspect=&quot;16/9&quot;</p>
              </div>

              <div className="space-y-2">
                <MediaFrame
                  aspect="4/3"
                  alt={isAr ? "نسبة 4/3 — بطاقات الخدمات" : "4/3 service card placeholder"}
                  placeholderLabel={
                    isAr ? "نموذج بديل 4/3 — بطاقات الخدمات" : "Placeholder 4/3 — Service Cards"
                  }
                />
                <p className="font-mono text-xs text-muted">aspect=&quot;4/3&quot;</p>
              </div>

              <div className="space-y-2">
                <MediaFrame
                  aspect="portrait"
                  alt={isAr ? "نسبة 3/4 — صور الأطباء" : "3/4 portrait physician placeholder"}
                  placeholderLabel={
                    isAr ? "نموذج بديل 3/4 — صور الأطباء" : "Placeholder 3/4 — Doctor Portraits"
                  }
                />
                <p className="font-mono text-xs text-muted">aspect=&quot;portrait&quot;</p>
              </div>

              <div className="space-y-2">
                <MediaFrame
                  aspect="square"
                  alt={isAr ? "نسبة 1/1 — صور مربعة" : "1/1 square placeholder"}
                  placeholderLabel={
                    isAr ? "نموذج بديل 1/1 — معاينة مربعة" : "Placeholder 1/1 — Square Thumbnail"
                  }
                />
                <p className="font-mono text-xs text-muted">aspect=&quot;square&quot;</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Footer Note */}
      <Section surface="dark" spacing="sm">
        <Container size="default">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="white" size="compact" />
              <span className="text-sm text-primary-100">
                {isAr
                  ? "مستشفى النخبة هايكير — نظام التصميم الموحد (المرحلة 08)"
                  : "Hi-Care Elite Hospital — Unified Design System (Phase 08)"}
              </span>
            </div>
            <Link
              href={`/${locale}`}
              className="text-sm font-medium text-secondary-200 underline-offset-4 hover:text-white hover:underline"
            >
              {isAr ? "العودة إلى الرئيسية" : "Back to Home"}
            </Link>
          </div>
        </Container>
      </Section>
    </div>
  );
}
