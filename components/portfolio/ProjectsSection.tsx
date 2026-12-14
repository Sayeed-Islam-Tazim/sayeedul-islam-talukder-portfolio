import Image from "next/image";
import { projects } from "@/data/portfolio";
import SectionTitle from "../reusable/SectionTitle";
import Link from "next/link";

export default function ProjectsSection() {
  return (
    <section id="section-projects" className="scroll-mt-24 py-2">
      <SectionTitle>Recent Projects</SectionTitle>

      <div className="mt-10 grid gap-6 sm:grid-cols-1 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="project-card group">
            <div className="project-card-inner">
              <div className="project-card-front">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="rounded-xl object-cover"
                />
              </div>

              <div className="project-card-back">
                <div className="flex h-full flex-col items-center justify-center gap-4 px-5 py-6 text-center sm:px-7">
                  <h3 className="text-2xl font-bold text-blue-400">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-100">
                    {project.description}
                  </p>

                  <p className="text-sm text-gray-300">
                    <span className="font-semibold text-white">
                      Technology:
                    </span>{" "}
                    {project.technologies.join(", ")}
                  </p>

                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 text-sm font-semibold text-blue-400 hover:underline"
                  >
                    Visit Project ↗
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
