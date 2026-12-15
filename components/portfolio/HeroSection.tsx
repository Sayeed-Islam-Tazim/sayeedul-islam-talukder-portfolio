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
      <div className="hero relative flex min-h-[400px] items-center overflow-hidden rounded-xl">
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
                className="relative h-[400px] basis-full pl-0"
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

          {heroImages.length > 1 && (
            <>
              {/* <CarouselPrevious className="left-4 z-20" />
              <CarouselNext className="right-4 z-20" /> */}
            </>
          )}
        </Carousel>

        <div className="pointer-events-none absolute inset-0 z-10 bg-black/65" />

        <div className="relative z-20 mx-auto lg:mx-48 flex max-w-3xl flex-col items-start px-5 py-16">
          <p className="text-2xl sm:text-3xl">
            <span className="text-blue-500">Hi, I'm </span>
            {profile.name}
          </p>

          <p className="mt-3 text-base sm:text-lg">
            Currently Working as a {profile.role}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex rounded-lg border border-gray-600 bg-gray-800 px-5 py-3 text-sm font-medium hover:bg-gray-700"
            >
              My Resume
            </Link>
            <Link
              href="#section-footer"
              className="mt-5 inline-flex rounded-lg border border-gray-600 bg-gray-800 px-5 py-3 text-sm font-medium hover:bg-gray-700"
            >
              Contact Me
            </Link>
          </div>
          {/* <p className="mt-6 text-sm font-bold sm:text-base">
            {profile.specialties.map((specialty, index) => (
              <span
                key={specialty}
                className={index % 2 === 0 ? "" : "text-blue-500"}
              >
                {index > 0 && <span className="text-gray-500"> / </span>}
                {specialty}
              </span>
            ))}
          </p> */}
          <p className="mt-6 text-sm font-bold sm:text-lg">
            {profile.heroText.substring(0, midpoint)}
            <span className="text-blue-500">
              {" "}
              {profile.heroText.substring(midpoint)}
            </span>
          </p>
          <p className="mt-4 text-base sm:text-lg">{profile.heroDescription}</p>
        </div>

        {heroImages.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
            {heroImages.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show hero image ${index + 1}`}
                aria-current={activeImage === index}
                onClick={() => api?.scrollTo(index)}
                className={`h-2.5 w-2.5 rounded-full ${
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
