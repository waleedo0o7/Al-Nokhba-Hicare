import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, isAdminOrEditorField } from "../access";
import { validateBookingRequestInput } from "../lib/booking";
import { BookingRequestValidationError, checkBookingSelections } from "../lib/booking-data";
import { isValidLocale } from "../lib/i18n";

export const BookingRequests: CollectionConfig = {
  slug: "booking-requests",
  admin: {
    useAsTitle: "patientName",
    defaultColumns: [
      "patientName",
      "requestType",
      "phone",
      "status",
      "createdAt",
    ],
  },
  access: {
    create: () => true,
    read: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeOperation: [async ({ args, operation, req }) => {
      if (operation !== "create") return args;

      // Validate raw IDs before Payload normalizes relationship inputs.
      const data = args.data ?? {};
      const locale = isValidLocale(data.locale) ? data.locale : "ar";
      const validation = validateBookingRequestInput({
        requestType: data.requestType,
        patientName: data.patientName,
        phone: data.phone,
        email: data.email,
        departmentId: data.department,
        doctorId: data.doctor,
        branchId: data.branch,
        preferredPeriod: data.preferredPeriod,
        preferredDate: data.preferredDate,
      }, locale);
      if (!validation.valid) {
        throw new BookingRequestValidationError(validation.errors);
      }

      const { errors } = await checkBookingSelections(req.payload, validation.data, locale, req);
      if (Object.keys(errors).length > 0) {
        throw new BookingRequestValidationError(errors);
      }

      if (req.user?.role === "admin" || req.user?.role === "editor") {
        return { ...args, data: { ...data, ...validation.data, locale } };
      }
      return { ...args, data: { ...validation.data, locale, status: "new" } };
    }],
  },
  fields: [
    {
      name: "requestType",
      type: "select",
      required: true,
      options: [
        {
          label: "Appointment",
          value: "appointment",
        },
        {
          label: "Inquiry",
          value: "inquiry",
        },
      ],
    },
    {
      name: "patientName",
      type: "text",
      required: true,
    },
    {
      name: "phone",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
    },
    {
      name: "department",
      type: "relationship",
      relationTo: "departments",
    },
    {
      name: "doctor",
      type: "relationship",
      relationTo: "doctors",
    },
    {
      name: "branch",
      type: "relationship",
      relationTo: "branches",
    },
    {
      name: "preferredPeriod",
      type: "select",
      options: [
        {
          label: "Morning",
          value: "morning",
        },
        {
          label: "Evening",
          value: "evening",
        },
        {
          label: "Any",
          value: "any",
        },
      ],
    },
    {
      name: "preferredDate",
      type: "text",
    },
    {
      name: "notes",
      type: "textarea",
      maxLength: 2000,
      access: { create: isAdminOrEditorField },
    },
    {
      name: "locale",
      type: "select",
      defaultValue: "ar",
      options: [
        {
          label: "Arabic",
          value: "ar",
        },
        {
          label: "English",
          value: "en",
        },
      ],
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        {
          label: "New",
          value: "new",
        },
        {
          label: "Contacted",
          value: "contacted",
        },
        {
          label: "Confirmed",
          value: "confirmed",
        },
        {
          label: "Closed",
          value: "closed",
        },
      ],
      access: {
        create: isAdminOrEditorField,
        update: isAdminOrEditorField,
      },
    },
  ],
};
