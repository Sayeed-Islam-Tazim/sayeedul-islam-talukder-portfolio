'use client'

import { services } from "@/data/portfolio";
import {
  Globe,
  Code2,
  Server,
  Database,
  Cloud,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

const serviceIcons = {
  web: Globe,
  code: Code2,
  api: Server,
  database: Database,
  cloud: Cloud,
  workflow: Workflow,
} as const;

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[#070a0c] py-4 text-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-emerald-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-green-400/[0.05] blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] ">
              What I Do
            </span>
            <span className="h-px w-8 bg-blue-500" />
          </div>

          <h2 className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl md:text-6xl">
            My <span className="text-blue-500">Expertise</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            I build reliable, scalable, and maintainable software solutions
            across frontend, backend, database, and cloud technologies.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon =
              serviceIcons[service.icon as keyof typeof serviceIcons] ?? Code2;

            return (
              <article
                key={service.title}
                className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101819]/80 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#141d22] hover:shadow-[0_20px_60px_-20px_rgba(16,185,129,0.18)]"
              >
                {/* Hover accent */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />

                {/* Background number */}
                <span className="pointer-events-none absolute right-5 top-3 text-6xl font-black text-white/[0.035] transition-colors duration-500 group-hover:text-blue-500/[0.08]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon and number */}
                <div className="relative z-10 mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/[0.08] text-blue-500 transition-all duration-500 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-[#08110C] group-hover:shadow-[0_0_25px_rgba(52,211,153,0.2)]">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>

                  {/* <ArrowUpRight className="h-5 w-5 text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-500" /> */}
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-1 flex-col">
                  <h3 className="mb-4 text-xl font-bold tracking-tight text-gray-100 transition-colors duration-300 group-hover:text-blue-500">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="mt-7 h-px w-full bg-white/[0.07] transition-colors duration-500 group-hover:bg-blue-500/30" />
              </article>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
          <p className="text-sm text-gray-500">
            Turning complex requirements into practical software solutions.
          </p>
        </div>
      </div>
    </section>
  );
}
