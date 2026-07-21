import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle } from "lucide-react";

export default function LicensingPage() {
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
        <span className="sticker bg-ink text-cream mb-4 inline-block">Legal</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Licensing <span className="text-sky">Info</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          What you get with every Yurwin license key.
        </p>
      </div>

      <div className="space-y-6">
        <div className="wire-card bg-white p-6 sm:p-8">
          <h2 className="font-black text-lg mb-4">What You Get</h2>
          <ul className="space-y-3">
            {[
              "Genuine Microsoft retail license key",
              "Lifetime activation — no expiration",
              "Free Windows updates and security patches",
              "Transferable to another PC",
              "Full Microsoft support eligibility",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8">
          <h2 className="font-black text-lg mb-4">What You Don&apos;t Get</h2>
          <ul className="space-y-3">
            {[
              "No subscription fees — pay once, own forever",
              "No OEM lock-in — works on any compatible PC",
              "No volume license — this is a full retail key",
              "No grey market — sourced from authorized distributors",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm">
                <XCircle className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="wire-card bg-cream p-6 sm:p-8">
          <h2 className="font-black text-lg mb-2">Retail vs. OEM</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All keys sold on Yurwin are <strong>retail licenses</strong>. Unlike OEM keys that are tied to a single motherboard, retail keys can be transferred to a new PC if you upgrade or replace your hardware. This is the same type of license you&apos;d buy from a store.
          </p>
        </div>
      </div>
    </div>
  );
}
