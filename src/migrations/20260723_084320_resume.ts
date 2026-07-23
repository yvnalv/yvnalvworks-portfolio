import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "resume_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_languages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_experience_bullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "resume_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"time" varchar NOT NULL
  );
  
  CREATE TABLE "resume_education" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"degree" varchar NOT NULL,
  	"institution" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "resume_skill_proficiency" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"level" numeric NOT NULL
  );
  
  CREATE TABLE "resume_certificates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issued_by" varchar NOT NULL,
  	"year" numeric,
  	"description" varchar
  );
  
  CREATE TABLE "resume" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_location" varchar,
  	"contact_website" varchar,
  	"summary" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "resume_skills" ADD CONSTRAINT "resume_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_tools" ADD CONSTRAINT "resume_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_languages" ADD CONSTRAINT "resume_languages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_awards" ADD CONSTRAINT "resume_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience_bullets" ADD CONSTRAINT "resume_experience_bullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_experience" ADD CONSTRAINT "resume_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_education" ADD CONSTRAINT "resume_education_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_skill_proficiency" ADD CONSTRAINT "resume_skill_proficiency_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_certificates" ADD CONSTRAINT "resume_certificates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "resume_skills_order_idx" ON "resume_skills" USING btree ("_order");
  CREATE INDEX "resume_skills_parent_id_idx" ON "resume_skills" USING btree ("_parent_id");
  CREATE INDEX "resume_tools_order_idx" ON "resume_tools" USING btree ("_order");
  CREATE INDEX "resume_tools_parent_id_idx" ON "resume_tools" USING btree ("_parent_id");
  CREATE INDEX "resume_languages_order_idx" ON "resume_languages" USING btree ("_order");
  CREATE INDEX "resume_languages_parent_id_idx" ON "resume_languages" USING btree ("_parent_id");
  CREATE INDEX "resume_awards_order_idx" ON "resume_awards" USING btree ("_order");
  CREATE INDEX "resume_awards_parent_id_idx" ON "resume_awards" USING btree ("_parent_id");
  CREATE INDEX "resume_experience_bullets_order_idx" ON "resume_experience_bullets" USING btree ("_order");
  CREATE INDEX "resume_experience_bullets_parent_id_idx" ON "resume_experience_bullets" USING btree ("_parent_id");
  CREATE INDEX "resume_experience_order_idx" ON "resume_experience" USING btree ("_order");
  CREATE INDEX "resume_experience_parent_id_idx" ON "resume_experience" USING btree ("_parent_id");
  CREATE INDEX "resume_education_order_idx" ON "resume_education" USING btree ("_order");
  CREATE INDEX "resume_education_parent_id_idx" ON "resume_education" USING btree ("_parent_id");
  CREATE INDEX "resume_skill_proficiency_order_idx" ON "resume_skill_proficiency" USING btree ("_order");
  CREATE INDEX "resume_skill_proficiency_parent_id_idx" ON "resume_skill_proficiency" USING btree ("_parent_id");
  CREATE INDEX "resume_certificates_order_idx" ON "resume_certificates" USING btree ("_order");
  CREATE INDEX "resume_certificates_parent_id_idx" ON "resume_certificates" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "resume_skills" CASCADE;
  DROP TABLE "resume_tools" CASCADE;
  DROP TABLE "resume_languages" CASCADE;
  DROP TABLE "resume_awards" CASCADE;
  DROP TABLE "resume_experience_bullets" CASCADE;
  DROP TABLE "resume_experience" CASCADE;
  DROP TABLE "resume_education" CASCADE;
  DROP TABLE "resume_skill_proficiency" CASCADE;
  DROP TABLE "resume_certificates" CASCADE;
  DROP TABLE "resume" CASCADE;`)
}
