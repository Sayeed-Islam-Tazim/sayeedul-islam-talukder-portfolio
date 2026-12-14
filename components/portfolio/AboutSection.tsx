import Image from "next/image";
import { profile } from "@/data/portfolio";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import SectionTitle from "../reusable/SectionTitle";
import SocialLink from "../reusable/SocialLink";

export default function AboutSection() {
  return (
    <section id="section-about" className="scroll-mt-24 py-2">
      <SectionTitle>About Me</SectionTitle>

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-right text-base leading-8 text-gray-200 sm:text-lg">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <div className="flex flex-row-reverse gap-3 pt-3">
            <SocialLink
              href={profile.socialLinks.linkedin}
              icon={FaLinkedin}
              label="LinkedIn"
            />

            <SocialLink
              href={profile.socialLinks.github}
              icon={FaGithub}
              label="GitHub"
            />
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl">
          <Image
            src="/images/sayeedul-islam-talukder-pp-2.png"
            alt={`${profile.name} profile`}
            fill
            sizes="(max-width: 1024px) 80vw, 30vw"
            className="object-cover grayscale transition duration-500 hover:grayscale-0"
          />
        </div>
      </div>
    </section>
  );
}
