import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
          Privacy <span className="text-teal">Policy</span>
        </h1>
        <p className="text-muted-foreground mt-3">Last updated: July 1, 2026</p>
      </div>

      <div className="wire-card bg-white p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-black text-ink mb-2">1. Information We Collect</h2>
          <p>We collect information you provide when making a purchase, including your name, email address, and payment information (processed by our third-party payment provider). We also collect basic usage data such as pages visited and browser type.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">2. How We Use Your Information</h2>
          <p>We use your information to process orders, deliver license keys, provide customer support, and improve our service. We do not sell or share your personal information with third parties except as necessary to process your order.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">3. Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information. Payment transactions are encrypted and processed through PCI-compliant payment providers.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">4. Cookies</h2>
          <p>We use essential cookies for site functionality and analytics cookies to understand how visitors use our site. You can control cookie settings through your browser preferences.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">5. Third-Party Services</h2>
          <p>We use third-party payment processors to handle transactions. These providers have their own privacy policies governing the use of your payment information.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information. Contact us at <a href="mailto:support@yurwin.com" className="font-bold text-teal hover:underline">support@yurwin.com</a> to exercise these rights.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">7. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">8. Contact</h2>
          <p>For questions about this policy, contact us at <a href="mailto:support@yurwin.com" className="font-bold text-teal hover:underline">support@yurwin.com</a>.</p>
        </section>
      </div>
    </div>
  );
}
