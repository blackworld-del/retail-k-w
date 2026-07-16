"use client";

import { trustStats } from "@/lib/products";
import { Heart, CheckCircle, Zap, Headphones } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  CheckCircle,
  Zap,
  Headphones,
};

const reasons = [
  {
    color: "#FF6B6B",
    title: "Genuine or It's Free",
    description:
      "Every key is verified through Microsoft's activation servers. If it doesn't activate (it will), you get a full refund. We don't play games with your money.",
    icon: "Shield",
  },
  {
    color: "#4ECDC4",
    title: "Instant. Like, Really Instant.",
    description:
      "Your key arrives the moment your payment clears. Check your email, grab the key, activate your software. The whole process is faster than making instant noodles.",
    icon: "Clock",
  },
  {
    color: "#FFE66D",
    title: "Humans, Not Bots",
    description:
      "Got a question? A problem? An existential crisis about licensing? Our support team is actual humans who actually know things. Response in minutes, not days.",
    icon: "MessageCircle",
  },
  {
    color: "#A78BFA",
    title: "No Subscription Nonsense",
    description:
      "We sell lifetime licenses because that's what people actually want. Choose a one-time purchase and never think about it again. Your future self will thank you.",
    icon: "Ban",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-16 sm:py-24 border-b-2 border-ink bg-white relative overflow-hidden">
      {/* Decorative stripes */}
      <div className="absolute inset-0 stripes-pattern pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="sticker bg-sunshine text-ink mb-4 inline-block">
            The Details
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
            Why People{" "}
            <span className="sketch-underline">Actually</span> Trust Us
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            We could brag, but we&apos;d rather let the numbers do the talking.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16 sm:mb-20">
          {trustStats.map((stat, i) => {
            const Icon = iconMap[stat.icon.trim()];
            const bgColors = ["bg-coral/10", "bg-teal/10", "bg-sunshine/30", "bg-lavender/10"];
            return (
              <div
                key={stat.label}
                className="wire-card p-4 sm:p-6 text-center bg-cream"
              >
                {Icon && (
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 border-ink flex items-center justify-center mx-auto mb-3 ${bgColors[i]}`}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-ink" />
                  </div>
                )}
                <div className="text-2xl sm:text-3xl font-black">{stat.value}</div>
                <div className="text-xs sm:text-sm text-muted-foreground font-bold mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="wire-card bg-cream p-6 sm:p-8 flex gap-4 sm:gap-5"
            >
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0 text-white font-black text-xl"
                style={{ background: reason.color }}
              >
                {i + 1}
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}