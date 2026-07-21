"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { faqs } from "@/lib/products";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="text-center mb-10 sm:mb-14">
        <span className="sticker bg-lavender text-white mb-4 inline-block">
          FAQ
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Questions We Get{" "}
          <span className="text-teal">A Lot</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          And the honest answers you deserve.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className={`border-2 border-ink rounded-xl overflow-hidden transition-colors ${
                isOpen ? "bg-white" : "bg-cream hover:bg-white"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
              >
                <span className="font-bold text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-lg border-2 border-ink flex items-center justify-center flex-shrink-0 transition-transform ${
                    isOpen
                      ? "bg-ink text-cream rotate-180"
                      : "bg-cream"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <div className="border-t-2 border-ink/10 pt-4">
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
