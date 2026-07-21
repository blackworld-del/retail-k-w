"use client";

import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Pick Your Key",
    description:
      "Browse our collection, choose the software you need. Windows? Office? Both? Your call.",
    color: "#38BDF8",
    bgColor: "bg-sky/10",
  },
  {
    number: "02",
    title: "Pay on Our Platform",
    description:
      "Complete your purchase through our secure payment partner. Cards, PayPal — whatever works for you.",
    color: "#4ECDC4",
    bgColor: "bg-teal/10",
  },
  {
    number: "03",
    title: "Get Your Key Instantly",
    description:
      "Check your inbox. Your key is waiting there right now. Seriously, go look.",
    color: "#FF6B6B",
    bgColor: "bg-coral/10",
  },
  {
    number: "04",
    title: "Activate & Enjoy",
    description:
      "Enter your key, hit activate, and enjoy your legit software. That's it. No catch.",
    color: "#84CC16",
    bgColor: "bg-lime/10",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 border-b-2 border-ink bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="sticker bg-lime text-ink mb-4 inline-block">
            Dead Simple
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
            How It <span className="text-teal">Works</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Four steps. That&apos;s it. We didn&apos;t overcomplicate this.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              <div className="wire-card bg-cream p-6 h-full">
                {/* Step number */}
                <div
                  className={`w-12 h-12 rounded-xl border-2 border-ink flex items-center justify-center mb-4 font-black text-lg ${step.bgColor}`}
                  style={{ color: step.color }}
                >
                  {step.number}
                </div>

                <h3 className="text-lg font-black mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector (hidden on mobile and last item) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border-2 border-ink rounded-full items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}