// Rendered per request from the CMS: content changes appear without a rebuild,
// and the Docker image can be built without a database.
export const dynamic = "force-dynamic";

import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Articles from "@/components/sections/Articles";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <Articles />
    </>
  );
}
