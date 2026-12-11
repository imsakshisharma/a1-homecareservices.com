"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteConfig";
import { useDesign } from "@/components/shared/DesignContext";

export function TestimonialsSlider() {
  const { design } = useDesign();
  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / TESTIMONIALS.length}%)`,
            width: `${(TESTIMONIALS.length * 100) / visibleCount}%`,
          }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="px-3"
              style={{ width: `${100 / TESTIMONIALS.length}%` }}
            >
              <blockquote
                className={`h-full bg-white/10 border border-white/15 p-6 flex flex-col justify-between ${
                  design === "A" ? "rounded-2xl" : "rounded-3xl"
                }`}
              >
                <div>
                  <Quote className="w-6 h-6 text-[#FF7F32] mb-3 opacity-90" />
                  <p className="text-sm text-white/95 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-white/15">
                  <p className="font-semibold text-white">{t.author}</p>
                  <p className="text-xs text-[#7FE6EE]">
                    {t.relation}, {t.location}
                  </p>
                </footer>
              </blockquote>
            </div>
          ))}
        </div>
      </div>

      {/* Controls: Dots + Prev/Next Arrows */}
      <div className="mt-8 flex items-center justify-between gap-4 px-3">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Testimonial slide ${idx + 1}`}
                aria-selected={active}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  active
                    ? "w-8 bg-[#FF7F32]"
                    : "w-2.5 bg-white/30 hover:bg-[#7FE6EE]"
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className={`w-10 h-10 flex items-center justify-center border border-white/25 bg-white/10 text-white hover:bg-[#FF7F32] hover:border-[#FF7F32] transition-colors cursor-pointer ${
              design === "A" ? "rounded-lg" : "rounded-full"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className={`w-10 h-10 flex items-center justify-center border border-white/25 bg-white/10 text-white hover:bg-[#FF7F32] hover:border-[#FF7F32] transition-colors cursor-pointer ${
              design === "A" ? "rounded-lg" : "rounded-full"
            }`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
