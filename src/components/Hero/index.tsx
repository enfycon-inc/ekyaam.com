"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSlide {
  id: number;
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  image: string;
  imageAlt: string;
}

const SLIDE_INTERVAL_MS = 5500;

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "Software Engineering & IT Services",
    headingPrefix: "Reliable ",
    headingHighlight: "Software Development",
    headingSuffix: " Built for Scale.",
    description:
      "Ekyaam Technology designs and delivers custom web applications, mobile apps, cloud platforms, and enterprise software backed by dependable engineering support.",
    image: "/images/hero/hero-consulting.jpg",
    imageAlt:
      "Indian software engineers collaborating around laptops and system architecture diagrams",
  },
  {
    id: 2,
    eyebrow: "Digital Marketing & Growth Solutions",
    headingPrefix: "Result-Driven ",
    headingHighlight: "Digital Marketing",
    headingSuffix: " & SEO.",
    description:
      "Grow qualified leads and brand authority through technical SEO, performance advertising, social media campaigns, and conversion-focused web experiences.",
    image: "/images/hero/hero-pods.jpg",
    imageAlt:
      "Indian digital and technology team reviewing analytics and campaign performance together",
  },
  {
    id: 3,
    eyebrow: "IT Staffing & Embedded RPO Across India",
    headingPrefix: "Pan-India ",
    headingHighlight: "Tech Staffing & RPO",
    headingSuffix: " Partner.",
    description:
      "Scale your engineering teams across India with pre-vetted IT consultants, Contract-to-Hire specialists, and embedded Recruitment Process Outsourcing (RPO).",
    image: "/images/hero/hero-rpo.jpg",
    imageAlt:
      "Indian technical recruitment specialists reviewing engineering candidate profiles with a hiring manager",
  },
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const activeSlide = heroSlides[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      id="home"
      aria-label="Ekyaam Technology Pan-India Hiring Hero"
      className="pt-[80px] sm:pt-[88px]"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative isolate flex h-[540px] w-full items-center overflow-hidden bg-black md:h-[600px] lg:h-[640px]"
      >
        {/* Full-width auto-changing background image stack */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          {heroSlides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1200 ease-in-out ${
                  isActive ? "z-1 opacity-100" : "z-0 opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className={`object-cover object-right transition-transform duration-6500 ease-out will-change-transform ${
                    isActive ? "scale-[1.08]" : "scale-[1.02]"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Feathered blur over the background image near heading & description */}
        <div
          className="hero-blur-zone pointer-events-none absolute inset-0 z-2"
          aria-hidden="true"
        />

        {/* Multi-layer project-themed gradient overlay */}
        <div
          className="hero-gradient pointer-events-none absolute inset-0 z-3"
          aria-hidden="true"
        />

        {/* Foreground content container */}
        <div className="relative z-4 container">
          <div className="max-w-[640px]">
            <div className="border-white/20 bg-white/10 text-gray-light mb-6 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-xs">
              <span
                className="bg-primary h-2 w-2 rounded-full shadow-[0_0_0_4px_rgba(74,108,247,0.3)]"
                aria-hidden="true"
              />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="mb-5 text-3xl leading-[1.1] font-bold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-[54px]">
              {activeSlide.headingPrefix}
              <span className="bg-linear-to-r from-white to-[#a9bcff] bg-clip-text text-transparent">
                {activeSlide.headingHighlight}
              </span>
              {activeSlide.headingSuffix}
            </h1>

            <p className="text-stroke-stroke mb-9 max-w-[540px] text-base leading-relaxed sm:text-lg">
              {activeSlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="bg-primary hover:bg-primary/90 shadow-btn inline-flex h-[52px] items-center justify-center gap-2.5 rounded-sm px-7 text-[15px] font-semibold text-white transition duration-200 hover:-translate-y-0.5"
              >
                Partner With Us
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/#services"
                className="text-gray-light inline-flex h-[52px] items-center justify-center rounded-sm border border-white/25 bg-white/10 px-7 text-[15px] font-semibold backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/20"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom-left animated progress-bar indicators & bottom-right round Prev/Next buttons */}
        <div className="absolute right-0 bottom-7 left-0 z-5">
          <div className="container flex items-center justify-between gap-4">
            <div
              className="flex items-center gap-2.5"
              role="tablist"
              aria-label="Background slide controls"
            >
              {heroSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className="relative h-1 w-11 cursor-pointer overflow-hidden rounded-full bg-white/25 transition hover:bg-white/40"
                  >
                    {isActive && (
                      <span
                        key={`${slide.id}-${activeIndex}`}
                        className={`hero-indicator-fill absolute inset-0 rounded-full ${
                          isPaused ? "is-paused" : ""
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero slide"
                className="hover:bg-primary hover:border-primary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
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
                className="hover:bg-primary hover:border-primary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm transition"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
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
      </div>
    </section>
  );
};

export default Hero;
