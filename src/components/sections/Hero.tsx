import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import Container from "@/components/layout/Container";
import { getSiteSettings } from "@/lib/settings";

export default async function Hero() {
  const { hero, socials } = await getSiteSettings();
  const headlineLines = hero.headline.split("\n");

  return (
    <Container className="py-30 md:pt-40 pb-20">
      <div>
        <Image
          src={hero.profileImage}
          alt={hero.name}
          width={80}
          height={80}
          className="rounded-full mb-6 border border-border-subtle"
        />
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-left">
          {headlineLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < headlineLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <p className="text-gray-300 mb-6 text-left whitespace-pre-line">
          {hero.intro}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Link
            href="/projects"
            className="inline-block bg-[#c1ff72] hover:bg-[#c1ff72] text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] hover:shadow-teal-500/20 shadow"
          >
            View Projects
          </Link>
          <a
            href={hero.resume}
            download
            className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] hover:shadow-teal-500/20 shadow"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6 mt-2">
          {socials.github && (
            <a href={socials.github} aria-label="Github" className="text-gray-400 hover:text-white">
              <FaGithub className="w-6 h-6" />
            </a>
          )}
          {socials.instagram && (
            <a href={socials.instagram} aria-label="Instagram" className="text-gray-400 hover:text-white">
              <FaInstagram className="w-6 h-6" />
            </a>
          )}
          {socials.linkedin && (
            <a href={socials.linkedin} aria-label="LinkedIn" className="text-gray-400 hover:text-white">
              <FaLinkedin className="w-6 h-6" />
            </a>
          )}
        </div>
      </div>
    </Container>
  );
}
