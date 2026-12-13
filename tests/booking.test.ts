import assert from "node:assert/strict";
import test from "node:test";
import type { CollectionConfig, Payload } from "payload";
import { BookingRequests } from "../src/collections/BookingRequests";
import { buildWhatsAppAppointmentUrl, validateBookingRequestInput } from "../src/lib/booking";
import { BookingRequestValidationError, checkBookingSelections } from "../src/lib/booking-data";

const appointment = {
  requestType: "appointment",
  patientName: "Synthetic Tester",
  phone: "+1 (202) 555-0100",
  departmentId: "2",
  doctorId: "3",
  preferredPeriod: "evening",
};
const inquiry = { requestType: "inquiry", patientName: appointment.patientName, phone: appointment.phone };

test("appointment requires both selections and an explicit preferred period", () => {
  const result = validateBookingRequestInput({ ...inquiry, requestType: "appointment" }, "en");
  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ["departmentId", "doctorId", "preferredPeriod"]);
});

test("general inquiry may omit relationships and scheduling data", () => {
  const result = validateBookingRequestInput(inquiry, "ar");
  assert.equal(result.valid, true);
  if (!result.valid) return;
  assert.equal(result.data.department, undefined);
  assert.equal(result.data.doctor, undefined);
  assert.equal(result.data.preferredPeriod, undefined);
});

test("malformed selections are reported instead of dropped", () => {
  for (const invalidId of ["3e0", " 3", "0", "-1", 0.5, {}, "2147483648", "abc", "none", NaN]) {
    const result = validateBookingRequestInput({
      ...inquiry,
      departmentId: invalidId,
      doctorId: invalidId,
      branchId: invalidId,
    }, "en");
    assert.equal(result.valid, false);
    assert.deepEqual(Object.keys(result.errors).sort(), ["branchId", "departmentId", "doctorId"]);
    assert.ok(result.errors.departmentId);
    assert.ok(result.errors.doctorId);
    assert.ok(result.errors.branchId);
  }
});

test("phone input supports Arabic digits and rejects arbitrary text", () => {
  const localized = validateBookingRequestInput({ ...inquiry, phone: "+١ (۲۰۲) ۵۵۵-۰۱۰۰" }, "ar");
  assert.equal(localized.valid, true);
  if (localized.valid) assert.equal(localized.data.phone, appointment.phone);
  const invalid = validateBookingRequestInput({ ...inquiry, phone: "call +1 (202) 555-0100" }, "en");
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.phone);
});

test("current public selections reject a withdrawn doctor, reassignment, or branch", async () => {
  const fixtures = makeFixtures();
  const selection = { department: 2, doctor: 3, branch: 4 };
  assert.deepEqual((await checkBookingSelections(fixtures.payload, selection, "en")).errors, {});

  fixtures.doctor.acceptingBookingRequests = false;
  assert.ok((await checkBookingSelections(fixtures.payload, selection, "en")).errors.doctorId);
  fixtures.doctor.acceptingBookingRequests = true;
  fixtures.doctor.departments = [5];
  assert.ok((await checkBookingSelections(fixtures.payload, selection, "en")).errors.doctorId);
  fixtures.doctor.departments = [2];
  fixtures.doctor._status = "draft";
  fixtures.branch._status = "draft";
  const { errors } = await checkBookingSelections(fixtures.payload, selection, "ar");
  assert.ok(errors.doctorId);
  assert.ok(errors.branchId);
});

test("doctor branch selection rejects unlinked branch and allows linked or unrestricted doctor", async () => {
  const fixtures = makeFixtures();
  assert.deepEqual((await checkBookingSelections(fixtures.payload, { department: 2, doctor: 3, branch: 4 }, "en")).errors, {});

  fixtures.doctor.branches = [5];
  const mismatch = await checkBookingSelections(fixtures.payload, { department: 2, doctor: 3, branch: 4 }, "en");
  assert.ok(mismatch.errors.branchId);

  fixtures.doctor.branches = [4, 5];
  assert.deepEqual((await checkBookingSelections(fixtures.payload, { department: 2, doctor: 3, branch: 4 }, "en")).errors, {});

  fixtures.doctor.branches = [];
  assert.deepEqual((await checkBookingSelections(fixtures.payload, { department: 2, doctor: 3, branch: 5 }, "en")).errors, {});
});

test("public API creation keeps only approved fields and starts with new status", async () => {
  const { payload } = makeFixtures();
  const hook = BookingRequests.hooks?.beforeOperation?.[0] as NonNullable<
    NonNullable<CollectionConfig["hooks"]>["beforeOperation"]
  >[number];
  const makeCreateArgs = (data: Record<string, unknown>) =>
    ({
      operation: "create",
      req: { payload },
      args: { data },
    }) as unknown as Parameters<typeof hook>[0];

  const result = await hook(makeCreateArgs({
    ...inquiry,
    locale: "en",
    notes: "synthetic private field that must be discarded",
    status: "confirmed",
    createdAt: "2000-01-01",
    preferredPeriod: "morning",
  }));
  assert.ok(result && "data" in result && result.data);
  const data = result.data as Record<string, unknown>;
  assert.equal(data.status, "new");
  assert.equal(data.notes, undefined);
  assert.equal(data.createdAt, undefined);
  assert.equal(data.preferredPeriod, undefined);

  await assert.rejects(
    async () => hook(makeCreateArgs({ ...appointment, department: 2, doctor: 999, locale: "en" })),
    (error) => error instanceof BookingRequestValidationError && Boolean(error.formErrors.doctorId),
  );

  await assert.rejects(
    async () => hook(makeCreateArgs({ ...inquiry, department: "none", locale: "en" })),
    (error) => error instanceof BookingRequestValidationError && Boolean(error.formErrors.departmentId),
  );
});

test("verified WhatsApp messages encode only approved appointment data", () => {
  const selection = {
    phone: "+12025550100",
    verified: true,
    departmentName: "Department & Clinic",
    doctorName: "Synthetic Doctor",
    preferredPeriod: "evening",
    preferredDate: "2028-02-29",
  };
  for (const locale of ["ar", "en"] as const) {
    const result = buildWhatsAppAppointmentUrl({ ...selection, locale });
    assert.equal(result.ok, true);
    if (!result.ok) continue;

    const url = new URL(result.url);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/12025550100");
    assert.equal(url.searchParams.get("text"), result.previewMessage);
    assert.match(result.previewMessage, /Department & Clinic/);
    assert.match(result.previewMessage, /Synthetic Doctor/);
    assert.match(result.previewMessage, /2028-02-29/);
  }
  assert.equal(buildWhatsAppAppointmentUrl({ ...selection, locale: "ar", verified: false }).ok, false);
  assert.equal(buildWhatsAppAppointmentUrl({ ...selection, locale: "en", doctorName: "" }).ok, false);
  assert.equal(buildWhatsAppAppointmentUrl({ ...selection, locale: "en", preferredDate: "2027-02-29" }).ok, false);
});

function makeFixtures() {
  const department = {
    id: 2, slug: "synthetic-department", name: "Synthetic Department", shortDescription: "Synthetic description", _status: "published",
  };
  const doctor = {
    id: 3, slug: "synthetic-doctor", name: "Synthetic Doctor", title: "Test", specialty: "Test",
    departments: [2], branches: undefined as number[] | undefined, acceptingBookingRequests: true, _status: "published",
  };
  const branch = {
    id: 4, slug: "synthetic-branch", name: "Synthetic Branch", address: "Synthetic Address", _status: "published",
  };
  const branch2 = {
    id: 5, slug: "synthetic-branch-2", name: "Synthetic Branch 2", address: "Synthetic Address 2", _status: "published",
  };
  const documents = {
    departments: [department],
    doctors: [doctor],
    branches: [branch, branch2],
  };
  const payload = {
    async find(query: {
      collection: keyof typeof documents;
      fallbackLocale: boolean;
      locale: string;
      overrideAccess: boolean;
      where: { id: { equals: number }; _status: { equals: string } };
    }) {
      assert.equal(query.overrideAccess, false);
      assert.equal(query.fallbackLocale, false);
      const docs = documents[query.collection].filter((doc) =>
        doc.id === query.where.id.equals && doc._status === query.where._status.equals &&
        // Only the Arabic fixture has a complete department record.
        (query.collection !== "departments" || query.locale === "ar"),
      );
      return { docs };
    },
  } as unknown as Payload;
  return { payload, doctor, branch };
}
