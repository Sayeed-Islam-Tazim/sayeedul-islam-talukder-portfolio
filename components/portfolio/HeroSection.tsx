"use client";

import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";

import { heroImages, profile } from "@/data/portfolio";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Link from 'next/link'
import { Phone } from "lucide-react";
import { SiReaddotcv } from "react-icons/si";

export default function HeroSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateSelected = () => setActiveImage(api.selectedScrollSnap());

    updateSelected();
    api.on("select", updateSelected);

    return () => {
      api.off("select", updateSelected);
    };
  }, [api]);
const heroText = profile?.heroText ?? "";
const midpoint = Math.ceil(heroText.length / 2);
  return (
    <section id="section-header" className="scroll-mt-24">
      <div className="hero relative flex min-h-[560px] items-center overflow-hidden rounded-xl sm:min-h-[580px] lg:min-h-[620px]">
        <Carousel
          setApi={setApi}
          opts={{ loop: true, align: "start" }}
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
          className="absolute inset-0 h-full w-full"
        >
          <CarouselContent className="ml-0 h-full">
            {heroImages.map((image) => (
              <CarouselItem
                key={image}
                className="relative h-[560px] basis-full pl-0 sm:h-[580px] lg:h-[620px]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url("${image}")`,
                  }}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-black/65" />

        {/* Hero content */}
        <div className="relative z-20 w-full px-5 py-20 sm:px-10 lg:ml-12 lg:max-w-3xl lg:px-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 sm:text-sm">
            {profile.role}
          </p>

          <p className="mt-5 text-xl font-bold leading-tight sm:text-2xl md:text-3xl lg:text-4xl">
            <span>{profile.heroText.substring(0, midpoint)}</span>
            <span className="mt-1 text-blue-500">
              {profile.heroText.substring(midpoint)}
            </span>
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base sm:leading-8">
            {profile.heroDescription}
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg border border-gray-500 bg-gray-800/80 px-4 py-3 text-sm font-medium transition hover:bg-gray-700 sm:px-5"
            >
              My Resume
              <SiReaddotcv className="ml-2 h-4 w-4" />
            </Link>

            <Link
              href="#section-footer"
              className="inline-flex items-center rounded-lg border border-blue-500 bg-blue-500 px-4 py-3 text-sm font-medium transition hover:bg-blue-600 sm:px-5"
            >
              Contact Me
              <Phone className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/20 bg-gray-800/70 px-3 py-1.5 text-xs text-gray-100 sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Carousel indicators */}
        {heroImages.length > 1 && (
          <div className="absolute bottom-5 left-0 right-0 z-20 flex justify-center gap-2">
            {heroImages.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show hero image ${index + 1}`}
                aria-current={activeImage === index}
                onClick={() => api?.scrollTo(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  activeImage === index
                    ? "bg-blue-500"
                    : "bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
