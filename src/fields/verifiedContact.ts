import type { Field, FieldAccess } from "payload";

import { isAdminField } from "../access";

export function verifiedContactFields(
  name: string,
  label: string,
  type: "text" | "email" = "text",
): Field[] {
  const verifiedName = `${name}Verified`;
  const verificationName = `${name}Verification`;
  const readValue: FieldAccess = ({ req, siblingData }) =>
    Boolean(req.user) || siblingData?.[verifiedName] === true;
  const valueField = { name, label, access: { read: readValue } };

  return [
    type === "email"
      ? { ...valueField, type: "email" }
      : { ...valueField, type: "text" },
    {
      name: verifiedName,
      label: `${label} verified`,
      type: "checkbox",
      defaultValue: false,
      access: {
        create: isAdminField,
        update: isAdminField,
      },
      hooks: {
        beforeChange: [
          ({ context, operation, originalDoc, req, siblingData, value }) => {
            const contactValue =
              siblingData[name] !== undefined
                ? siblingData[name]
                : originalDoc?.[name];
            if (typeof contactValue !== "string" || !contactValue.trim()) {
              return false;
            }

            // Admins may toggle the checkbox directly or use the explicit action selector.
            if (req.user?.role === "admin" && !context.isRestoringVersion) {
              const action = siblingData[verificationName];
              if (action === "verify") return true;
              if (action === "revoke") return false;

              if (
                operation === "update" &&
                siblingData[name] !== undefined &&
                originalDoc?.[name] !== contactValue
              ) {
                return false;
              }

              if (typeof value === "boolean") {
                return value;
              }
            }

            return (
              operation === "update" &&
              originalDoc?.[verifiedName] === true &&
              originalDoc[name] === contactValue
            );
          },
        ],
      },
    },
    {
      name: verificationName,
      label: `${label} verification on save`,
      type: "select",
      virtual: true,
      admin: { readOnly: false },
      options: [
        { label: "Verify this value", value: "verify" },
        { label: "Revoke verification", value: "revoke" },
      ],
      access: {
        read: isAdminField,
        create: isAdminField,
        update: isAdminField,
      },
      hooks: {
        beforeValidate: [({ siblingData }) => siblingData[verificationName] ?? null],
        afterRead: [() => null],
      },
    },
  ];
}
