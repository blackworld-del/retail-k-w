import Link from "next/link";
import { ArrowLeft, Mail, Clock } from "lucide-react";

export default function ContactPage() {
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
        <span className="sticker bg-coral text-white mb-4 inline-block">Contact</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Get in <span className="text-coral">Touch</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          We&apos;re here to help. Reach out and we&apos;ll get back to you.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="wire-card bg-white p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 bg-coral rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-black text-lg">Email Us</h2>
            <p className="text-muted-foreground text-sm mt-1">We reply within 2 hours during business hours.</p>
            <a href="mailto:support@yurwin.com" className="inline-block mt-2 font-bold text-coral hover:underline">
              support@yurwin.com
            </a>
          </div>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8 flex items-start gap-4">
          <div className="w-12 h-12 bg-sunshine rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-ink" />
          </div>
          <div>
            <h2 className="font-black text-lg">Business Hours</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Monday to Friday, 9 AM — 6 PM EST.<br />
              We try to respond to all inquiries within 2 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
