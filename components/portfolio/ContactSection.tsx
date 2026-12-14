import Image from "next/image";
import { profile } from "@/data/portfolio";
import ContactItem from "../reusable/ContactItem";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaMobileScreen } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { FaRegAddressCard } from "react-icons/fa";
import Link from "next/link";

export default function ContactSection() {
  return (
    <footer
      id="section-footer"
      className="relative isolate mt-20 overflow-hidden rounded-2xl border border-gray-800 bg-gray-950"
    >
      {/* Background portrait */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%]">
        <Image
          src="/images/portfolio-dotted.png"
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-contain object-right-bottom opacity-40 grayscale"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/30" />
      </div>

      {/* Footer content */}
      <div className="relative z-10 px-6 py-16 sm:px-10 md:px-16 md:py-20">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Let's Connect
          </p>

          <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Get <span className="text-blue-500">in </span>
            Touch
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-gray-400">
            Have a project in mind or looking for a developer? Feel free to
            reach out. Let's build something meaningful together.
          </p>
        </div>

        {/* Contact information */}
        {/* <div className="mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3"> */}
        <div className="mt-12 flex flex-wrap max-w-5xl gap-5">
          <ContactItem
            icon={FaMobileScreen}
            value={profile.contact.phone}
            href={`tel:${profile.contact.phone.replaceAll(" ", "")}`}
          />

          <ContactItem
            icon={MdOutlineEmail}
            value={profile.contact.email}
            href={`mailto:${profile.contact.email}`}
          />

          <ContactItem
            icon={FaRegAddressCard}
            value={profile.contact.location}
          />
        </div>

        {/* Social links and footer bottom */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold text-white">{profile.name}</p>
            <p className="mt-1 text-sm text-gray-500">
              Software Engineer | Full Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={profile.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
            >
              <FaGithub size={19} />
            </Link>

            <Link
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
            >
              <FaLinkedin size={19} />
            </Link>

            <Link
              href="#section-header"
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-blue-600"
            >
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <p className="mt-8 text-xs text-gray-500">
          © {profile.copyrightYear} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
