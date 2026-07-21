import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function RefundPolicyPage() {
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
        <span className="sticker bg-ink text-cream mb-4 inline-block">Policy</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Refund <span className="text-coral">Policy</span>
        </h1>
        <p className="text-muted-foreground mt-3">Last updated: July 21, 2026</p>
      </div>

      <div className="wire-card bg-white p-8 space-y-6 text-sm text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-lg font-black text-ink mb-2">1. Digital Product Policy</h2>
          <p>All products sold on Yurwin are digital license keys. Due to the nature of digital goods, all sales are final once the key has been delivered via email.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">2. No Cash Refunds</h2>
          <p>Because license keys are delivered instantly and can be activated immediately, we do not offer cash refunds after delivery. This is standard practice across the digital software industry.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">3. We Still Help You</h2>
          <p>If your key doesn&apos;t work or you run into activation issues, contact our support team. We&apos;ll replace your key at no extra charge or help you troubleshoot until your key activates. We stand behind every sale.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">4. Key Replacement</h2>
          <p>If your key has a genuine technical issue (invalid key, already used, region lock, etc.), we will provide a replacement key free of charge. Email us at <a href="mailto:support@yurwin.com" className="font-bold text-coral hover:underline">support@yurwin.com</a> with your order number.</p>
        </section>

        <section>
          <h2 className="text-lg font-black text-ink mb-2">5. Contact</h2>
          <p>For any questions or issues, reach out to <a href="mailto:support@yurwin.com" className="font-bold text-coral hover:underline">support@yurwin.com</a>. We&apos;re here to help.</p>
        </section>
      </div>
    </div>
  );
}
