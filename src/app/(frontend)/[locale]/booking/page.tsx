import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AppointmentWhatsAppBuilder,
  type BookingDepartmentOption,
  type BookingDoctorOption,
} from "@/components/AppointmentWhatsAppBuilder";
import {
  type BookingBranchOption,
  BookingRequestForm,
} from "@/components/BookingRequestForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { StateNotice } from "@/components/StateNotice";
import {
  extractPublishedRelations,
  getBranches,
  getDepartments,
  getDoctors,
  getSiteSettings,
} from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import type { Branch, Department } from "@/payload-types";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    pathname: "/booking",
    title: dict.booking.title,
    description: dict.booking.description,
  });
}

export default async function BookingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    department?: string;
    doctor?: string;
    type?: string;
  }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const resolvedSearchParams = await searchParams;
  const dict = getDictionary(locale);

  const [siteRes, deptRes, docRes, branchRes] = await Promise.all([
    getSiteSettings(locale),
    getDepartments(locale),
    getDoctors(locale),
    getBranches(locale),
  ]);

  const anyUnavailable =
    siteRes.sourceUnavailable ||
    deptRes.sourceUnavailable ||
    docRes.sourceUnavailable ||
    branchRes.sourceUnavailable;

  const departments: BookingDepartmentOption[] = deptRes.data.map((dept) => ({
    id: dept.id,
    name: dept.name,
    slug: dept.slug,
    whatsappAvailable: dept.whatsappAvailable !== false,
  }));

  const doctors: BookingDoctorOption[] = docRes.data.map((doc) => {
    const publishedDepts = extractPublishedRelations<Department>(
      doc.departments,
      "departments",
    );
    const publishedBranches = extractPublishedRelations<Branch>(
      doc.branches,
      "branches",
    );
    return {
      id: doc.id,
      name: doc.name,
      slug: doc.slug,
      departmentIds: publishedDepts.map((dept) => dept.id),
      branchIds: publishedBranches.map((branch) => branch.id),
      acceptingBookingRequests: doc.acceptingBookingRequests !== false,
    };
  });

  const branches: BookingBranchOption[] = branchRes.data.map((branch) => ({
    id: branch.id,
    name: branch.name,
    slug: branch.slug,
  }));

  const matchedDepartment = resolvedSearchParams.department
    ? departments.find((d) => d.slug === resolvedSearchParams.department)
    : undefined;
  const matchedDoctor = resolvedSearchParams.doctor
    ? doctors.find((d) => d.slug === resolvedSearchParams.doctor)
    : undefined;
  const initialDepartment = matchedDepartment ?? departments.find(
    (department) => matchedDoctor?.departmentIds.includes(department.id),
  );

  const initialRequestType =
    resolvedSearchParams.type === "inquiry" ? "inquiry" : "appointment";

  const site = siteRes.data;

  return (
    <>
      <Breadcrumbs
        dict={dict}
        items={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.booking },
        ]}
      />

      <h1>{dict.booking.pageHeading}</h1>

      {anyUnavailable ? (
        <StateNotice
          title={dict.states.sourceUnavailableTitle}
          message={dict.states.sourceUnavailableBody}
        />
      ) : null}

      <AppointmentWhatsAppBuilder
        locale={locale}
        dict={dict}
        whatsappPhone={site?.whatsappAppointmentsVerified === true ? site.whatsappAppointments : null}
        channelsVerified={site?.whatsappAppointmentsVerified === true}
        departments={departments}
        doctors={doctors}
        lockedDepartmentSlug={matchedDepartment?.slug}
        lockedDoctorSlug={matchedDoctor?.slug}
        headingId="booking-whatsapp-heading"
      />

      <BookingRequestForm
        locale={locale}
        dict={dict}
        departments={departments}
        doctors={doctors}
        branches={branches}
        initialRequestType={initialRequestType}
        initialDepartmentId={initialDepartment?.id ?? null}
        initialDoctorId={matchedDoctor?.id ?? null}
        headingId="booking-form-heading"
      />
    </>
  );
}
