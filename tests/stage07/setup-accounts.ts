import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { getPayload } from "payload";

import config from "../../src/payload.config";

function generateStrongPassword(): string {
  return `${randomBytes(24).toString("base64url")}!Aa1`;
}

async function main() {
  const payload = await getPayload({ config });

  const specs = [
    {
      key: "admin" as const,
      email: "stage07-admin@example.test",
      name: "Stage 07 Synthetic Admin",
      role: "admin" as const,
    },
    {
      key: "editor" as const,
      email: "stage07-editor@example.test",
      name: "Stage 07 Synthetic Editor",
      role: "editor" as const,
    },
  ];

  const output: Record<string, { id: number; email: string; password: string; role: string }> = {};

  try {
    for (const spec of specs) {
      const password = generateStrongPassword();
      const existing = await payload.find({
        collection: "users",
        where: { email: { equals: spec.email } },
        limit: 1,
        overrideAccess: true,
      });

      const user = existing.docs[0]
        ? await payload.update({
            collection: "users",
            id: existing.docs[0].id,
            data: { name: spec.name, role: spec.role, password },
            overrideAccess: true,
          })
        : await payload.create({
            collection: "users",
            data: {
              email: spec.email,
              name: spec.name,
              role: spec.role,
              password,
            },
            overrideAccess: true,
          });

      output[spec.key] = {
        id: user.id,
        email: spec.email,
        password,
        role: spec.role,
      };
    }

    const outPath = path.resolve("tests/stage07/.test-accounts.local.json");
    await writeFile(outPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
    console.log(`Created/updated ${specs.length} synthetic accounts -> ${outPath}`);
  } finally {
    await payload.destroy();
  }
}

await main();
