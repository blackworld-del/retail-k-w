import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
          Terms of <span className="text-coral">Service</span>
        </h1>
        <p className="text-muted-foreground mt-3">Last updated: July 1, 2026</p>
      </div>

      <div className="wire-card bg-white p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-black text-ink mb-2">1. Acceptance of Terms</h2>
          <p>By accessing and using Yurwin, you agree to be bound by these Terms of Service. If you do not agree, please do not use our service.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">2. Products and Services</h2>
          <p>Yurwin sells genuine retail license keys for Microsoft Windows 11. All keys are sourced from authorized distributors. Keys are delivered digitally via email after payment confirmation.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">3. Payment</h2>
          <p>All prices are listed in USD. Payment is processed through our secure third-party payment partner. Your payment information is never stored on our servers.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">4. Delivery</h2>
          <p>License keys are delivered to the email address provided during checkout. Delivery typically occurs within minutes of payment confirmation. Yurwin is not responsible for incorrect email addresses provided by the customer.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">5. Refunds</h2>
          <p>Our refund policy is outlined in detail on our Refund Policy page. In summary, we offer a 30-day satisfaction guarantee for defective or non-working keys.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">6. Limitation of Liability</h2>
          <p>Yurwin shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our products or services.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">7. Changes to Terms</h2>
          <p>We reserve the right to update these terms at any time. Changes will be posted on this page with an updated effective date.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">8. Contact</h2>
          <p>For questions about these terms, contact us at <a href="mailto:support@yurwin.com" className="font-bold text-coral hover:underline">support@yurwin.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
