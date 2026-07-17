import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_email" varchar NOT NULL,
  	"socials_github" varchar,
  	"socials_linkedin" varchar,
  	"socials_instagram" varchar,
  	"hero_name" varchar,
  	"hero_headline" varchar,
  	"hero_intro" varchar,
  	"hero_profile_image_id" integer,
  	"hero_resume_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_hero_profile_image_id_media_id_fk" FOREIGN KEY ("hero_profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_hero_resume_id_media_id_fk" FOREIGN KEY ("hero_resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_hero_hero_profile_image_idx" ON "site_settings" USING btree ("hero_profile_image_id");
  CREATE INDEX "site_settings_hero_hero_resume_idx" ON "site_settings" USING btree ("hero_resume_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings" CASCADE;`)
}
