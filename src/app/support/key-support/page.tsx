import Link from "next/link";
import { ArrowLeft, ShieldCheck, RefreshCw, Headphones, Mail } from "lucide-react";

export default function KeySupportPage() {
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
        <span className="sticker bg-lime text-ink mb-4 inline-block">Support</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Key <span className="text-lime">Support</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          Since digital products can&apos;t be refunded, we make sure your key works — or we make it right.
        </p>
      </div>

      <div className="space-y-6">
        <div className="wire-card bg-white p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 bg-teal rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-black text-lg">We&apos;ve Got Your Back</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Digital product keys can&apos;t be refunded once delivered, but if your key doesn&apos;t work or you have any activation issues, we&apos;ll help you get it sorted. Our support team will work with you until your key activates.
            </p>
          </div>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 bg-lime rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
            <RefreshCw className="w-6 h-6 text-ink" />
          </div>
          <div>
            <h2 className="font-black text-lg">Key Replacement</h2>
            <p className="text-sm text-muted-foreground mt-1">
              If your key has a genuine activation problem, we&apos;ll replace it with a working one at no extra cost. Just contact us and we&apos;ll take care of it.
            </p>
          </div>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 bg-coral rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
            <Headphones className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-black text-lg">Need Help?</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Email us at <a href="mailto:support@yurwin.com" className="font-bold text-coral hover:underline">support@yurwin.com</a> with your order number and a description of the issue. We&apos;ll respond within 2 hours during business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
