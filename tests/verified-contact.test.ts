import assert from "node:assert/strict";
import test from "node:test";
import type { CheckboxField, PayloadRequest, SelectField } from "payload";

import { isAdminField } from "../src/access";
import { verifiedContactFields } from "../src/fields/verifiedContact";

function makeHookArgs(overrides: Record<string, unknown>) {
  return {
    collection: null,
    context: {},
    data: {},
    field: {} as CheckboxField,
    global: null,
    indexPath: [],
    operation: "update",
    originalDoc: { whatsappAppointments: "+201001234567", whatsappAppointmentsVerified: false },
    path: ["whatsappAppointmentsVerified"],
    previousSiblingDoc: {},
    previousValue: false,
    req: { user: { role: "admin" } } as unknown as PayloadRequest,
    schemaPath: ["whatsappAppointmentsVerified"],
    siblingData: {},
    siblingDocWithLocales: {},
    siblingFields: [],
    value: undefined,
    ...overrides,
  } as unknown as Parameters<NonNullable<NonNullable<CheckboxField["hooks"]>["beforeChange"]>[number]>[0];
}

test("verifiedContactFields allows admins to verify/unverify and blocks editors", () => {
  const [, verifiedField, verificationField] = verifiedContactFields(
    "whatsappAppointments",
    "Appointment WhatsApp",
  );
  const checkbox = verifiedField as CheckboxField;
  const select = verificationField as SelectField;

  assert.equal(checkbox.admin?.readOnly, undefined);
  assert.equal(checkbox.access?.create, isAdminField);
  assert.equal(checkbox.access?.update, isAdminField);
  assert.equal(select.admin?.readOnly, false);
  assert.equal(select.access?.update, isAdminField);

  const hook = checkbox.hooks?.beforeChange?.[0];
  assert.ok(hook);

  // Admin partial REST update setting *Verified directly when channel already exists on originalDoc
  assert.equal(hook(makeHookArgs({ value: true })), true);
  assert.equal(hook(makeHookArgs({ value: false })), false);

  // Admin explicit action selector
  assert.equal(
    hook(makeHookArgs({ siblingData: { whatsappAppointmentsVerification: "verify" } })),
    true,
  );
  assert.equal(
    hook(makeHookArgs({
      originalDoc: { whatsappAppointments: "+201001234567", whatsappAppointmentsVerified: true },
      siblingData: { whatsappAppointmentsVerification: "revoke" },
    })),
    false,
  );

  // Empty contact cannot be verified
  assert.equal(
    hook(makeHookArgs({
      siblingData: { whatsappAppointments: "   ", whatsappAppointmentsVerification: "verify" },
      value: true,
    })),
    false,
  );

  // Editor cannot verify directly and changing contact resets verification
  assert.equal(
    hook(makeHookArgs({
      req: { user: { role: "editor" } } as unknown as PayloadRequest,
      value: true,
    })),
    false,
  );
  assert.equal(
    hook(makeHookArgs({
      req: { user: { role: "editor" } } as unknown as PayloadRequest,
      originalDoc: { whatsappAppointments: "+201001234567", whatsappAppointmentsVerified: true },
      siblingData: { whatsappAppointments: "+201009999999" },
      value: true,
    })),
    false,
  );
});
