import { rm } from "node:fs/promises";
import path from "node:path";
import { getPayload } from "payload";

import config from "../../src/payload.config";

async function main() {
  const payload = await getPayload({ config });
  try {
    const users = await payload.find({
      collection: "users",
      pagination: false,
      overrideAccess: true,
    });

    const targets = users.docs.filter(
      (user) => typeof user.email === "string" && user.email.endsWith("@example.test"),
    );

    for (const user of targets) {
      await payload.delete({
        collection: "users",
        id: user.id,
        overrideAccess: true,
      });
    }

    const outPath = path.resolve("tests/stage07/.test-accounts.local.json");
    await rm(outPath, { force: true });
    console.log(`Deleted ${targets.length} @example.test user(s) and removed ${outPath}`);
  } finally {
    await payload.destroy();
  }
}

await main();
