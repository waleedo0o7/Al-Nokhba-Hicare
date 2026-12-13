import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "branches" ADD COLUMN "phone_verified" boolean DEFAULT false;
  ALTER TABLE "branches" ADD COLUMN "emergency_phone_verified" boolean DEFAULT false;
  ALTER TABLE "branches" ADD COLUMN "whatsapp_number_verified" boolean DEFAULT false;
  ALTER TABLE "branches" ADD COLUMN "map_url_verified" boolean DEFAULT false;
  ALTER TABLE "_branches_v" ADD COLUMN "version_phone_verified" boolean DEFAULT false;
  ALTER TABLE "_branches_v" ADD COLUMN "version_emergency_phone_verified" boolean DEFAULT false;
  ALTER TABLE "_branches_v" ADD COLUMN "version_whatsapp_number_verified" boolean DEFAULT false;
  ALTER TABLE "_branches_v" ADD COLUMN "version_map_url_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "main_phone_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "whatsapp_appointments_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "whatsapp_inquiries_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "emergency_phone_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "email_verified" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "emergency_map_url_verified" boolean DEFAULT false;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "branches" DROP COLUMN "phone_verified";
  ALTER TABLE "branches" DROP COLUMN "emergency_phone_verified";
  ALTER TABLE "branches" DROP COLUMN "whatsapp_number_verified";
  ALTER TABLE "branches" DROP COLUMN "map_url_verified";
  ALTER TABLE "_branches_v" DROP COLUMN "version_phone_verified";
  ALTER TABLE "_branches_v" DROP COLUMN "version_emergency_phone_verified";
  ALTER TABLE "_branches_v" DROP COLUMN "version_whatsapp_number_verified";
  ALTER TABLE "_branches_v" DROP COLUMN "version_map_url_verified";
  ALTER TABLE "site_settings" DROP COLUMN "main_phone_verified";
  ALTER TABLE "site_settings" DROP COLUMN "whatsapp_appointments_verified";
  ALTER TABLE "site_settings" DROP COLUMN "whatsapp_inquiries_verified";
  ALTER TABLE "site_settings" DROP COLUMN "emergency_phone_verified";
  ALTER TABLE "site_settings" DROP COLUMN "email_verified";
  ALTER TABLE "site_settings" DROP COLUMN "emergency_map_url_verified";`)
}
