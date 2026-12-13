"use client";

import { useActionState, useId, useMemo, useState } from "react";
import {
  type BookingFormState,
  submitBookingRequestAction,
} from "@/app/(frontend)/[locale]/booking/actions";
import {
  BOOKING_EMAIL_MAX_LENGTH,
  BOOKING_NAME_MAX_LENGTH,
  BOOKING_PHONE_MAX_LENGTH,
  type BookingRequestType,
} from "@/lib/booking";
import type { Dictionary, Locale } from "@/lib/i18n";
import type {
  BookingDepartmentOption,
  BookingDoctorOption,
} from "./AppointmentWhatsAppBuilder";

export interface BookingBranchOption {
  id: number;
  name: string;
  slug: string;
}

interface BookingRequestFormProps {
  locale: Locale;
  dict: Dictionary;
  departments: BookingDepartmentOption[];
  doctors: BookingDoctorOption[];
  branches: BookingBranchOption[];
  initialRequestType?: BookingRequestType;
  initialDepartmentId?: number | null;
  initialDoctorId?: number | null;
  headingId?: string;
}

const INITIAL_STATE: BookingFormState = {
  status: "idle",
  errors: {},
  message: "",
};

const INITIAL_FIELD_VALUES = {
  patientName: "",
  phone: "",
  email: "",
  branchId: "",
  preferredPeriod: "",
  preferredDate: "",
};

function isDoctorEligible(
  doctor: BookingDoctorOption,
  requestType: BookingRequestType,
  department: BookingDepartmentOption | undefined,
  branch: BookingBranchOption | undefined,
): boolean {
  if (!doctor.acceptingBookingRequests) {
    return false;
  }
  const matchesDepartment = department
    ? doctor.departmentIds.includes(department.id)
    : requestType === "inquiry" && doctor.departmentIds.length > 0;
  if (!matchesDepartment) {
    return false;
  }
  if (branch && doctor.branchIds && doctor.branchIds.length > 0) {
    return doctor.branchIds.includes(branch.id);
  }
  return true;
}

export function BookingRequestForm({
  locale,
  dict,
  departments,
  doctors,
  branches,
  initialRequestType = "appointment",
  initialDepartmentId,
  initialDoctorId,
  headingId,
}: BookingRequestFormProps) {
  const baseId = useId();
  const [state, formAction, isPending] = useActionState(
    submitBookingRequestAction,
    INITIAL_STATE,
  );

  const [requestType, setRequestType] =
    useState<BookingRequestType>(initialRequestType);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>(
    initialDepartmentId ? String(initialDepartmentId) : "",
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    initialDoctorId ? String(initialDoctorId) : "",
  );

  // React resets uncontrolled fields whenever an action resolves, including validation errors.
  const [fieldValues, setFieldValues] = useState(INITIAL_FIELD_VALUES);
  const [lastSuccessfulSubmission, setLastSuccessfulSubmission] =
    useState<BookingFormState | null>(null);

  if (state.status === "success" && state !== lastSuccessfulSubmission) {
    setLastSuccessfulSubmission(state);
    setFieldValues(INITIAL_FIELD_VALUES);
  }

  function updateField(field: keyof typeof fieldValues, value: string) {
    setFieldValues((current) => ({ ...current, [field]: value }));
  }

  const activeDepartment = departments.find((option) => String(option.id) === selectedDepartmentId);
  const activeBranch = branches.find((option) => String(option.id) === fieldValues.branchId);
  const filteredDoctors = useMemo(
    () => doctors.filter((doctor) => isDoctorEligible(doctor, requestType, activeDepartment, activeBranch)),
    [activeBranch, activeDepartment, doctors, requestType],
  );

  const resolvedHeadingId = headingId || `${baseId}-heading`;

  const requestTypeId = `${baseId}-request-type`;
  const patientNameId = `${baseId}-patient-name`;
  const phoneId = `${baseId}-phone`;
  const emailId = `${baseId}-email`;
  const departmentId = `${baseId}-department`;
  const doctorId = `${baseId}-doctor`;
  const branchId = `${baseId}-branch`;
  const periodId = `${baseId}-period`;
  const dateId = `${baseId}-date`;

  return (
    <section aria-labelledby={resolvedHeadingId}>
      <h2 id={resolvedHeadingId}>{dict.booking.formSectionHeading}</h2>
      <p>{dict.booking.formSectionIntro}</p>

      {state.status === "success" ? (
        <section role="status" aria-live="polite">
          <h3>{dict.booking.formSuccessTitle}</h3>
          <p>{state.message}</p>
        </section>
      ) : null}

      {state.status === "source_unavailable" ? (
        <section role="alert" aria-live="assertive">
          <h3>{dict.booking.formSourceUnavailableTitle}</h3>
          <p>{state.message}</p>
        </section>
      ) : null}

      {state.status === "validation_error" ? (
        <section role="alert" aria-live="assertive">
          <p>{state.message}</p>
        </section>
      ) : null}

      <form
        action={formAction}
        noValidate
        onReset={(event) => event.preventDefault()}
      >
        <input type="hidden" name="locale" value={locale} />

        <div>
          <label htmlFor={requestTypeId}>{dict.booking.requestTypeLabel}</label>
          <select
            id={requestTypeId}
            name="requestType"
            value={requestType}
            aria-invalid={Boolean(state.errors.requestType)}
            aria-describedby={
              state.errors.requestType ? `${requestTypeId}-error` : undefined
            }
            onChange={(event) => {
              const value = event.target.value;
              if (value === "appointment" || value === "inquiry") {
                setRequestType(value);
                if (selectedDoctorId) {
                  const currentDoctor = doctors.find((doctor) => String(doctor.id) === selectedDoctorId);
                  if (!currentDoctor || !isDoctorEligible(currentDoctor, value, activeDepartment, activeBranch)) {
                    setSelectedDoctorId("");
                  }
                }
                if (value === "inquiry") {
                  setFieldValues((current) => ({
                    ...current,
                    preferredPeriod: INITIAL_FIELD_VALUES.preferredPeriod,
                    preferredDate: INITIAL_FIELD_VALUES.preferredDate,
                  }));
                }
              }
            }}
          >
            <option value="appointment">{dict.booking.appointmentType}</option>
            <option value="inquiry">{dict.booking.inquiryType}</option>
          </select>
          {state.errors.requestType ? (
            <p id={`${requestTypeId}-error`} role="alert">
              {state.errors.requestType}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={patientNameId}>{dict.booking.patientNameLabel}</label>
          <input
            id={patientNameId}
            name="patientName"
            type="text"
            required
            maxLength={BOOKING_NAME_MAX_LENGTH}
            autoComplete="name"
            value={fieldValues.patientName}
            onChange={(event) => updateField("patientName", event.target.value)}
            aria-invalid={Boolean(state.errors.patientName)}
            aria-describedby={
              state.errors.patientName ? `${patientNameId}-error` : undefined
            }
          />
          {state.errors.patientName ? (
            <p id={`${patientNameId}-error`} role="alert">
              {state.errors.patientName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={phoneId}>{dict.booking.phoneLabel}</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            required
            maxLength={BOOKING_PHONE_MAX_LENGTH}
            autoComplete="tel"
            value={fieldValues.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder={dict.booking.phonePlaceholder}
            aria-invalid={Boolean(state.errors.phone)}
            aria-describedby={state.errors.phone ? `${phoneId}-error` : undefined}
          />
          {state.errors.phone ? (
            <p id={`${phoneId}-error`} role="alert">
              {state.errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId}>{dict.booking.emailLabel}</label>
          <input
            id={emailId}
            name="email"
            type="email"
            maxLength={BOOKING_EMAIL_MAX_LENGTH}
            autoComplete="email"
            value={fieldValues.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(state.errors.email)}
            aria-describedby={state.errors.email ? `${emailId}-error` : undefined}
          />
          {state.errors.email ? (
            <p id={`${emailId}-error`} role="alert">
              {state.errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={departmentId}>{dict.booking.departmentLabel}</label>
          <select
            id={departmentId}
            name="departmentId"
            value={activeDepartment ? selectedDepartmentId : ""}
            required={requestType === "appointment"}
            aria-invalid={Boolean(state.errors.departmentId)}
            aria-describedby={state.errors.departmentId ? `${departmentId}-error` : undefined}
            onChange={(event) => {
              setSelectedDepartmentId(event.target.value);
              setSelectedDoctorId("");
            }}
          >
            <option value="">{dict.booking.selectDepartment}</option>
            {departments.map((dept) => (
              <option key={dept.id} value={String(dept.id)}>
                {dept.name}
              </option>
            ))}
          </select>
          {state.errors.departmentId ? (
            <p id={`${departmentId}-error`} role="alert">{state.errors.departmentId}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={doctorId}>{dict.booking.doctorLabel}</label>
          <select
            id={doctorId}
            name="doctorId"
            value={filteredDoctors.some((doctor) => String(doctor.id) === selectedDoctorId) ? selectedDoctorId : ""}
            required={requestType === "appointment"}
            aria-invalid={Boolean(state.errors.doctorId)}
            aria-describedby={state.errors.doctorId ? `${doctorId}-error` : undefined}
            onChange={(event) => {
              setSelectedDoctorId(event.target.value);
            }}
          >
            <option value="">{requestType === "appointment" ? dict.booking.selectDoctor : dict.booking.optionalDoctor}</option>
            {filteredDoctors.map((doc) => (
              <option key={doc.id} value={String(doc.id)}>
                {doc.name}
              </option>
            ))}
          </select>
          {state.errors.doctorId ? (
            <p id={`${doctorId}-error`} role="alert">{state.errors.doctorId}</p>
          ) : null}
          {activeDepartment && filteredDoctors.length === 0 ? <p>{dict.booking.noEligibleDoctorsNotice}</p> : null}
        </div>

        {branches.length > 0 || state.errors.branchId ? (
          <div>
            <label htmlFor={branchId}>{dict.booking.branchLabel}</label>
            <select
              id={branchId}
              name="branchId"
              value={branches.some((branch) => String(branch.id) === fieldValues.branchId) ? fieldValues.branchId : ""}
              onChange={(event) => {
                const nextBranchId = event.target.value;
                updateField("branchId", nextBranchId);
                const nextBranch = branches.find((option) => String(option.id) === nextBranchId);
                if (selectedDoctorId) {
                  const currentDoctor = doctors.find((doctor) => String(doctor.id) === selectedDoctorId);
                  if (!currentDoctor || !isDoctorEligible(currentDoctor, requestType, activeDepartment, nextBranch)) {
                    setSelectedDoctorId("");
                  }
                }
              }}
              aria-invalid={Boolean(state.errors.branchId)}
              aria-describedby={state.errors.branchId ? `${branchId}-error` : undefined}
            >
              <option value="">{dict.booking.optionalBranch}</option>
              {branches.map((branch) => (
                <option key={branch.id} value={String(branch.id)}>
                  {branch.name}
                </option>
              ))}
            </select>
            {state.errors.branchId ? (
              <p id={`${branchId}-error`} role="alert">{state.errors.branchId}</p>
            ) : null}
          </div>
        ) : null}

        {requestType === "appointment" ? (
          <>
            <div>
              <label htmlFor={periodId}>
                {dict.booking.preferredPeriodLabel}
              </label>
              <select
                id={periodId}
                name="preferredPeriod"
                required
                value={fieldValues.preferredPeriod}
                onChange={(event) =>
                  updateField("preferredPeriod", event.target.value)
                }
                aria-invalid={Boolean(state.errors.preferredPeriod)}
                aria-describedby={
                  state.errors.preferredPeriod ? `${periodId}-error` : undefined
                }
              >
                <option value="">{dict.booking.selectPreferredPeriod}</option>
                <option value="morning">{dict.booking.periods.morning}</option>
                <option value="evening">{dict.booking.periods.evening}</option>
                <option value="any">{dict.booking.periods.any}</option>
              </select>
              {state.errors.preferredPeriod ? (
                <p id={`${periodId}-error`} role="alert">
                  {state.errors.preferredPeriod}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor={dateId}>{dict.booking.preferredDateLabel}</label>
              <input
                id={dateId}
                name="preferredDate"
                type="date"
                value={fieldValues.preferredDate}
                onChange={(event) =>
                  updateField("preferredDate", event.target.value)
                }
                aria-invalid={Boolean(state.errors.preferredDate)}
                aria-describedby={
                  state.errors.preferredDate ? `${dateId}-error` : undefined
                }
              />
              {state.errors.preferredDate ? (
                <p id={`${dateId}-error`} role="alert">
                  {state.errors.preferredDate}
                </p>
              ) : null}
              <p>{dict.booking.timezoneNote}</p>
            </div>
          </>
        ) : null}

        <div>
          <button type="submit" disabled={isPending}>
            {isPending
              ? dict.booking.submittingLabel
              : dict.booking.submitFormLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
