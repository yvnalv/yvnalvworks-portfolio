import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_contact_page_include" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_services_page_how_it_works" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"desc" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_services_page_prepare_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_intro" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_primary_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_mailto_subject" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_mailto_body" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_include_note" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_channels_linkedin" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_channels_github" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_channels_instagram" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "contact_page_availability" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "services_page_intro" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "services_page_mailto_subject" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "services_page_mailto_body" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "services_page_prepare_intro" varchar;
  ALTER TABLE "site_settings_contact_page_include" ADD CONSTRAINT "site_settings_contact_page_include_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_services_page_how_it_works" ADD CONSTRAINT "site_settings_services_page_how_it_works_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_services_page_prepare_items" ADD CONSTRAINT "site_settings_services_page_prepare_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_contact_page_include_order_idx" ON "site_settings_contact_page_include" USING btree ("_order");
  CREATE INDEX "site_settings_contact_page_include_parent_id_idx" ON "site_settings_contact_page_include" USING btree ("_parent_id");
  CREATE INDEX "site_settings_services_page_how_it_works_order_idx" ON "site_settings_services_page_how_it_works" USING btree ("_order");
  CREATE INDEX "site_settings_services_page_how_it_works_parent_id_idx" ON "site_settings_services_page_how_it_works" USING btree ("_parent_id");
  CREATE INDEX "site_settings_services_page_prepare_items_order_idx" ON "site_settings_services_page_prepare_items" USING btree ("_order");
  CREATE INDEX "site_settings_services_page_prepare_items_parent_id_idx" ON "site_settings_services_page_prepare_items" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_contact_page_include" CASCADE;
  DROP TABLE "site_settings_services_page_how_it_works" CASCADE;
  DROP TABLE "site_settings_services_page_prepare_items" CASCADE;
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_intro";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_primary_note";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_mailto_subject";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_mailto_body";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_include_note";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_channels_linkedin";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_channels_github";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_channels_instagram";
  ALTER TABLE "site_settings" DROP COLUMN "contact_page_availability";
  ALTER TABLE "site_settings" DROP COLUMN "services_page_intro";
  ALTER TABLE "site_settings" DROP COLUMN "services_page_mailto_subject";
  ALTER TABLE "site_settings" DROP COLUMN "services_page_mailto_body";
  ALTER TABLE "site_settings" DROP COLUMN "services_page_prepare_intro";`)
}
