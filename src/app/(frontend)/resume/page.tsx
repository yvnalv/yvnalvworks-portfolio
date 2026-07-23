// src/app/resume/page.tsx
import { getResume } from "@/lib/resume";
import { getSiteSettings } from "@/lib/settings";
import ResumeView from "./ResumeView";

export default async function ResumePage() {
  const [resume, settings] = await Promise.all([getResume(), getSiteSettings()]);

  return (
    <ResumeView
      resume={resume}
      contact={{
        email: settings.contactEmail,
        linkedin: settings.socials.linkedin,
        github: settings.socials.github,
      }}
    />
  );
}
