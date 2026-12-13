import type { GlobalConfig } from "payload";

import { isAdmin } from "../access";
import { seoFields } from "../fields/seo";
import { verifiedContactFields } from "../fields/verifiedContact";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: "hospitalName",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "tagline",
      type: "text",
      localized: true,
    },
    {
      name: "aboutSummary",
      type: "textarea",
      localized: true,
    },
    {
      name: "aboutContent",
      type: "richText",
      localized: true,
    },
    {
      name: "mission",
      type: "textarea",
      localized: true,
    },
    {
      name: "vision",
      type: "textarea",
      localized: true,
    },
    {
      name: "values",
      type: "array",
      localized: true,
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          required: true,
        },
      ],
    },
    ...verifiedContactFields("mainPhone", "Main phone"),
    ...verifiedContactFields("whatsappAppointments", "Appointment WhatsApp"),
    ...verifiedContactFields("whatsappInquiries", "Inquiry WhatsApp"),
    ...verifiedContactFields("emergencyPhone", "Emergency phone"),
    {
      name: "channelsVerified",
      label: "Legacy channel verification",
      type: "checkbox",
      defaultValue: false,
      admin: { readOnly: true },
      access: {
        update: () => false,
      },
    },
    ...verifiedContactFields("email", "Email", "email"),
    {
      name: "address",
      type: "textarea",
      localized: true,
    },
    {
      name: "workingHours",
      type: "textarea",
      localized: true,
    },
    {
      name: "emergencyInstructions",
      type: "textarea",
      localized: true,
    },
    ...verifiedContactFields("emergencyMapUrl", "Emergency map URL"),
    seoFields(),
  ],
};
