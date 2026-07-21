import Link from "next/link";
import { ArrowLeft, KeyRound, Shield, Heart } from "lucide-react";

export default function AboutPage() {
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
        <span className="sticker bg-coral text-white mb-4 inline-block">About</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          About <span className="text-coral">Yurwin</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          Genuine Windows licenses. Honest prices. No nonsense.
        </p>
      </div>

      <div className="prose-like space-y-6">
        <div className="wire-card bg-white p-6 sm:p-8">
          <p className="text-muted-foreground leading-relaxed">
            Yurwin was founded on a simple idea: software licenses shouldn&apos;t cost a fortune. We source genuine Windows 11 keys directly from authorized Microsoft distributors and pass the savings directly to you.
          </p>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8">
          <p className="text-muted-foreground leading-relaxed">
            No grey market. No sketchy resellers. Every key we sell is a legitimate retail license that activates directly through Microsoft&apos;s servers — the same as buying from a big-box store, just without the markup.
          </p>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8">
          <h2 className="font-black text-lg mb-4">Why choose Yurwin?</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-teal rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold">100% Genuine Keys</p>
                <p className="text-sm text-muted-foreground">All keys are sourced from authorized distributors.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-coral rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
                <KeyRound className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold">Instant Delivery</p>
                <p className="text-sm text-muted-foreground">Keys are delivered to your inbox within minutes.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-lime rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-ink" />
              </div>
              <div>
                <p className="font-bold">Customer First</p>
                <p className="text-sm text-muted-foreground">24/7 support and a 30-day satisfaction guarantee.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
