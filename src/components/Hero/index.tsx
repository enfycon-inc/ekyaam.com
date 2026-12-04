"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tag: string;
  captionLeft: string;
  captionRight: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "Pan-India Technical Consultant Hiring",
    title: "Your Strategic Partner for Technical Consultant Hiring in India",
    description:
      "Ekyaam Technology helps Indian enterprises, GCCs, and product engineering teams scale faster pan-India with pre-vetted technology consultants across on-site, hybrid, and remote engagements.",
    image: "/images/hero/hero-consulting.jpg",
    imageAlt:
      "Indian software engineering consultants collaborating around laptops and architecture diagrams",
    tag: "Contract & C2H Consulting",
    captionLeft: "Pan-India Talent Coverage",
    captionRight: "48–72 Hr Shortlists",
  },
  {
    id: 2,
    eyebrow: "Embedded Recruitment Process Outsourcing (RPO)",
    title: "Embedded RPO Execution Built for Indian Engineering Scale",
    description:
      "Accelerate direct technical hiring across India with dedicated Ekyaam RPO recruiters managing sourcing, technical screening, interview loops, and offer-to-join conversion under your brand.",
    image: "/images/hero/hero-rpo.jpg",
    imageAlt:
      "Indian technical recruitment specialists reviewing engineering candidate profiles with a hiring manager",
    tag: "Enterprise & Project RPO",
    captionLeft: "End-to-End Funnel Ownership",
    captionRight: "Higher Joining Ratios",
  },
  {
    id: 3,
    eyebrow: "Pan-India Tech Pods & Statutory Compliance",
    title: "Dedicated Engineering Pods with Full Indian Compliance",
    description:
      "Assemble full-stack, cloud, data, and QA squads anywhere in India with active notice-period tracking, PF/ESI statutory payroll, GST invoicing, and background verification.",
    image: "/images/hero/hero-pods.jpg",
    imageAlt:
      "Indian technology consulting squad collaborating across monitors in a modern workspace",
    tag: "Dedicated Tech Pods",
    captionLeft: "On-Site, Hybrid & Remote",
    captionRight: "100% Statutory Compliance",
  },
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = heroSlides[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative z-10 overflow-hidden bg-white pt-[120px] pb-16 md:pt-[150px] md:pb-[110px] xl:pt-[165px] xl:pb-[130px]"
    >
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          <div className="w-full px-4 lg:w-6/12">
            <div className="mb-12 max-w-[570px] lg:mb-0">
              <span className="bg-primary/10 text-primary mb-4 inline-block rounded-xs px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide">
                {activeSlide.eyebrow}
              </span>
              <h1 className="mb-5 text-3xl leading-tight font-bold text-black sm:text-4xl sm:leading-tight md:text-[44px] md:leading-tight">
                {activeSlide.title}
              </h1>
              <p className="text-body-color mb-8 text-base leading-relaxed! sm:text-lg">
                {activeSlide.description}
              </p>

              <div className="mb-8 flex flex-col items-start space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
                <Link
                  href="/#contact"
                  className="bg-primary hover:bg-primary/90 rounded-xs px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out"
                >
                  Partner With Us
                </Link>
                <Link
                  href="/#services"
                  className="inline-block rounded-xs bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90"
                >
                  Explore Services
                </Link>
              </div>

              <div className="border-stroke-stroke flex flex-wrap items-center gap-4 border-t pt-5">
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show slide ${index + 1}: ${slide.tag}`}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                        index === activeIndex
                          ? "bg-primary w-7"
                          : "bg-gray-300 hover:bg-gray-400 w-2.5"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-body-color text-sm font-medium">
                  0{activeIndex + 1} / 0{heroSlides.length} &bull;{" "}
                  {activeSlide.tag}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full px-4 lg:w-6/12">
            <div className="border-stroke-stroke bg-gray-light shadow-three relative overflow-hidden rounded-sm border">
              <div className="relative aspect-video w-full">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === activeIndex
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 991px) 100vw, 50vw"
                      priority={index === 0}
                      className="object-cover"
                    />
                  </div>
                ))}

                <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
                  <span className="border-stroke-stroke rounded-xs border bg-white/95 px-3 py-1.5 text-xs font-semibold text-black shadow-xs">
                    {activeSlide.tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous hero slide"
                      className="border-stroke-stroke hover:border-primary hover:text-primary flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border bg-white/95 text-black transition"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 12L6 8L10 4"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next hero slide"
                      className="border-stroke-stroke hover:border-primary hover:text-primary flex h-8 w-8 cursor-pointer items-center justify-center rounded-xs border bg-white/95 text-black transition"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6 12L10 8L6 4"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-stroke-stroke flex flex-wrap items-center justify-between gap-2 border-t bg-white px-5 py-3.5 text-sm">
                <span className="font-semibold text-black">
                  {activeSlide.captionLeft}
                </span>
                <span className="text-primary font-semibold">
                  {activeSlide.captionRight}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 z-[-1] opacity-30 lg:opacity-70">
        <svg
          width="450"
          height="556"
          viewBox="0 0 450 556"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="277"
            cy="63"
            r="225"
            fill="url(#paint0_linear_hero_ekyaam)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_hero_ekyaam"
              x1="-54.5003"
              y1="-178"
              x2="222"
              y2="288"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
