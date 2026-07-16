"use client";

import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink">
      {/* Decorative dots background */}
      <div className="absolute inset-0 dots-pattern pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-12 right-8 sm:top-16 sm:right-16 w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-coral opacity-40 animate-wiggle" />
      <div className="absolute bottom-20 left-6 sm:bottom-16 sm:left-12 w-12 h-12 sm:w-16 sm:h-16 bg-sunshine border-2 border-ink rounded-lg opacity-30 animate-float rotate-12" />
      <div className="absolute top-1/3 left-[10%] w-3 h-3 bg-teal rounded-full border border-ink animate-float" style={{ animationDelay: "0.5s" }} />
      <div className="absolute top-1/4 right-[15%] w-4 h-4 bg-lavender rounded-full border border-ink animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-1/3 right-[25%] w-3 h-3 bg-coral rounded-full border border-ink animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl mx-auto text-center">
          {/* Sticker badge */}
          <div className="mb-6 sm:mb-8">
            <span className="sticker bg-sunshine text-ink">
              No subscription traps
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6 sm:mb-8">
            Genuine Software Keys{" "}
            <span className="sketch-underline">Without</span>
            <br />
            <span className="text-coral">The Ridiculous</span> Price Tag
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Windows, Office, and more — real licenses, instant delivery, 
            and prices that don't require a second mortgage. 
            <span className="highlight-marker font-semibold"> Seriously.</span>
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-coral text-white font-black text-base sm:text-lg rounded-xl border-2 border-ink hover:shadow-[4px_4px_0px_#1a1a2e] hover:-translate-y-0.5 transition-all"
            >
              See All Keys
              <ArrowDown className="w-5 h-5" />
            </a>
            <a
              href="#why-us"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-cream text-ink font-black text-base sm:text-lg rounded-xl border-2 border-ink border-dashed hover:bg-soft-gray hover:-translate-y-0.5 transition-all"
            >
              Why Trust Us?
            </a>
          </div>

          {/* Mini trust bar */}
          <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm font-bold text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-lime rounded-full border border-ink" />
              50,000+ keys sold
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-teal rounded-full border border-ink" />
              99.7% success rate
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-coral rounded-full border border-ink" />
              Instant delivery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}