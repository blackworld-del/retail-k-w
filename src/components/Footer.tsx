import { KeyRound, ArrowUp } from "lucide-react";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Products: [
    { label: "Windows 11 Home", href: "/products/windows-11-home" },
    { label: "Windows 11 Pro", href: "/products/windows-11-pro" },
  ],
  About: [
    { label: "About Us", href: "/company/about" },
    { label: "Blog", href: "/company/blog" },
    { label: "FAQ", href: "/faq" },
  ],
  Support: [
    { label: "Contact Us", href: "/support/contact" },
    { label: "Activation Help", href: "/support/activation" },
    { label: "Key Support", href: "/support/key-support" },
  ],
  Legal: [
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Refund Policy", href: "/legal/refund" },
    { label: "Licensing Info", href: "/legal/licensing" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      {/* CTA band */}
      <div className="border-b border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black">
                Ready to save some serious money?
              </h3>
              <p className="text-cream/60 mt-2 text-sm sm:text-base">
                Your license key is just a few clicks away.
              </p>
            </div>
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coral text-white font-black text-base rounded-xl border-2 border-coral hover:shadow-[4px_4px_0px_rgba(255,107,107,0.3)] hover:-translate-y-0.5 transition-all flex-shrink-0"
            >
              Browse Keys Now
            </a>
          </div>
        </div>
      </div>

      {/* Links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-coral rounded-lg flex items-center justify-center">
                <KeyRound className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight">
                Yurwin
              </span>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed mb-6">
              Genuine Windows 11 keys at prices that make sense. No nonsense, no subscriptions.
            </p>
            {/* Social-style decorative icons */}
            <div className="flex gap-2">
              {["X", "In", "Gh"].map((s) => (
                <div
                  key={s}
                  className="w-9 h-9 border border-cream/20 rounded-lg flex items-center justify-center text-xs font-bold text-cream/50 hover:bg-cream/10 hover:text-cream transition-colors cursor-pointer"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-black text-xs uppercase tracking-widest text-cream/40 mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-cream/60 hover:text-cream transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 sm:mt-16 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/30">
          <p>&copy; {new Date().getFullYear()} Yurwin. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with
            <span className="inline-block w-3 h-3 bg-coral rounded-sm" />
            and questionable humor
          </p>
        </div>
      </div>

      {/* Back to top */}
      <a
        href="#"
        className="fixed bottom-6 right-6 w-11 h-11 bg-cream text-ink border-2 border-ink rounded-full flex items-center justify-center hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all z-40"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </a>
    </footer>
  );
}