import Link from "next/link";
import { ArrowLeft, Monitor, KeyRound, CheckCircle, HelpCircle } from "lucide-react";

export default function ActivationPage() {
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
        <span className="sticker bg-teal text-white mb-4 inline-block">Help</span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
          Activation <span className="text-teal">Help</span>
        </h1>
        <p className="text-muted-foreground mt-3">
          Step-by-step guide to activate your Windows 11 key.
        </p>
      </div>

      <div className="space-y-6">
        <div className="wire-card bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-sky rounded-xl border-2 border-ink flex items-center justify-center">
              <Monitor className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-black text-lg">Before You Start</h2>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" />
              <span>Make sure you&apos;re connected to the internet.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" />
              <span>Have your license key ready (check your email).</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" />
              <span>You need Windows 11 installed (not an upgrade from Windows 10).</span>
            </li>
          </ul>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-coral rounded-xl border-2 border-ink flex items-center justify-center">
              <KeyRound className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-black text-lg">Steps to Activate</h2>
          </div>
          <ol className="space-y-4 text-sm text-muted-foreground list-decimal list-inside">
            <li>Open <strong>Settings</strong> (press <kbd className="px-1.5 py-0.5 bg-soft-gray border border-ink rounded text-xs">Win + I</kbd>).</li>
            <li>Go to <strong>System &gt; Activation</strong>.</li>
            <li>Click <strong>Change product key</strong>.</li>
            <li>Enter the key you received in your email.</li>
            <li>Click <strong>Next</strong> and follow the prompts.</li>
            <li>Once activated, you&apos;ll see &quot;Windows is activated&quot; — you&apos;re all set!</li>
          </ol>
        </div>

        <div className="wire-card bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-lavender rounded-xl border-2 border-ink flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-black text-lg">Having Issues?</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            If your key doesn&apos;t work or you get an error, don&apos;t worry. Contact our support team and we&apos;ll sort it out.
          </p>
          <Link
            href="/support/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-cream font-bold text-sm rounded-lg border-2 border-ink hover:bg-ink/90 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
