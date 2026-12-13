import { DepartmentCard } from "@/components/cards";
import {
  AlertNotice,
  Button,
  Container,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface DepartmentsShowcaseProps {
  locale: "ar" | "en";
  departments: Array<{
    id: string | number;
    slug: string;
    name: string;
    shortDescription?: string | null;
    imageUrl?: string | null;
  }>;
}

/**
 * Homepage showcase displaying up to six featured medical departments.
 */
export function DepartmentsShowcase({
  locale,
  departments,
}: DepartmentsShowcaseProps) {
  const isAr = locale === "ar";
  const visibleDepartments = departments.slice(0, 6);

  return (
    <Section surface="white" spacing="lg">
      <Container>
        <SectionHeader
          align="center"
          eyebrow={isAr ? "الأقسام الطبية" : "Medical Departments"}
          title={
            isAr
              ? "تخصصات طبية متكاملة تحت سقف واحد"
              : "Integrated Medical Specialties Under One Roof"
          }
          description={
            isAr
              ? "نضم مجموعة متكاملة من الأقسام الطبية والجراحية المجهزة بأحدث التقنيات لتقديم رعاية صحية متخصصة وآمنة."
              : "Our medical and surgical departments bring together experienced teams and modern equipment for safe, specialized care."
          }
        />

        <div className="mt-12">
          {visibleDepartments.length === 0 ? (
            <AlertNotice tone="info" className="mx-auto max-w-2xl">
              {isAr
                ? "لا توجد أقسام طبية متاحة للعرض حاليًا."
                : "No medical departments are currently available to display."}
            </AlertNotice>
          ) : (
            <div
              className={
                visibleDepartments.length === 4
                  ? "grid grid-cols-1 gap-6 md:grid-cols-2"
                  : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              }
            >
              {visibleDepartments.map((department) => (
                <DepartmentCard
                  key={department.id}
                  locale={locale}
                  slug={department.slug}
                  name={department.name}
                  shortDescription={department.shortDescription}
                  imageUrl={department.imageUrl}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            appearance="outline"
            tone="primary"
            size="md"
            href={`/${locale}/departments`}
          >
            {isAr ? "عرض جميع الأقسام" : "View All Departments"}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
