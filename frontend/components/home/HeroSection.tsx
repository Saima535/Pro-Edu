"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { heroImages } from "./data";

export function HeroSection() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveImage((currentImage) => (currentImage + 1) % heroImages.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  const currentImage = heroImages[activeImage];

  const handlePrevious = () => {
    setActiveImage((currentImageIndex) =>
      currentImageIndex === 0 ? heroImages.length - 1 : currentImageIndex - 1
    );
  };

  const handleNext = () => {
    setActiveImage((currentImageIndex) => (currentImageIndex + 1) % heroImages.length);
  };

  return (
    <section id="home" className="relative overflow-hidden text-white shadow-[0_35px_80px_rgba(15,23,42,0.15)]">
      <div className="relative mx-auto max-w-7xl px-0 py-0 sm:px-0 lg:px-0 lg:py-0">
        <div className="relative overflow-hidden">
          <div className="relative h-[420px] sm:h-[520px] md:h-[600px] lg:h-[680px] w-full">
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.16),transparent_30%)]" />

            <div className="absolute inset-x-0 top-1/2 z-10 mx-auto flex max-w-3xl -translate-y-1/2 flex-col items-center text-center px-6 sm:px-10">
              <span className="mb-4 inline-flex rounded-full border border-sky-300/25 bg-sky-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-sky-200">
                Learn without limits
              </span>
              <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                Get Started Digital Learning
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                Unlock practical skills with engaging online courses, expert instructors, and a learning experience designed to move you forward with confidence.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#courses"
                  className="inline-flex min-w-[10rem] items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(14,165,233,0.35)] transition hover:bg-sky-400"
                >
                  Get Started
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  Explore Institute
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-950/70 p-3 text-white shadow-lg transition hover:bg-slate-900/90 sm:left-6"
              aria-label="Previous slide"
            >
              <span className="block text-lg font-bold">‹</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-950/70 p-3 text-white shadow-lg transition hover:bg-slate-900/90 sm:right-6"
              aria-label="Next slide"
            >
              <span className="block text-lg font-bold">›</span>
            </button>

            <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
              {heroImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === activeImage ? "w-8 bg-white" : "w-2.5 bg-white/40"
                  }`}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
