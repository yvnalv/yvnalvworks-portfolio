import Image from 'next/image';
import Link from 'next/link';
import {FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import Container from "@/components/layout/Container";

export default function Hero() {
  return (
    <Container className='py-30 md:pt-40 pb-20'>
      <div>
        <Image
          src="/profile2.png"
          alt="Profile"
          width={80}
          height={80}
          className="rounded-full mb-6 border border-zinc-800"
        />
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-left">
          Data Scientist<br />and Software Engineer.
        </h1>
        <p className="text-gray-300 mb-6 text-left">
          I’m Yovan Alvianto, a data scientist and software engineer based in Indonesia.
          <br />
          I really love working with data and help people to make the right data-driven decisions.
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
            href="/(CV) Yovan Alvianto - Software Engineer.pdf"
            download
            className="inline-block border border-[#c1ff72] text-[#c1ff72] hover:bg-[#c1ff72] hover:text-black font-medium px-6 py-3 rounded-sm transition duration-200 hover:scale-[1.02] hover:shadow-teal-500/20 shadow"
          >
            Download Resume
          </a>
        </div>


        {/* Social Icons */}
        <div className="flex space-x-6 mt-2">
          <a href="https://github.com/yvnalv" aria-label="Github" className="text-gray-400 hover:text-white">
            <FaGithub className="w-6 h-6" />
          </a>
          <a href="https://www.instagram.com/yvnalvworks" aria-label="Instagram" className="text-gray-400 hover:text-white">
            <FaInstagram className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/yovan-alvianto/" aria-label="LinkedIn" className="text-gray-400 hover:text-white">
            <FaLinkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </Container>
  );
}
