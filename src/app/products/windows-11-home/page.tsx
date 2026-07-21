import Link from "next/link";
import { ArrowLeft, Monitor, Check } from "lucide-react";
import { products } from "@/lib/products";

export default function Windows11HomePage() {
  const product = products.find((p) => p.id === "win11-home")!;
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Link
        href="/#products"
        className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div className="wire-card bg-white p-8 sm:p-10">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0" style={{ background: product.iconBg }}>
            <Monitor className="w-8 h-8 text-white" />
          </div>
          <div>
            {product.badge && (
              <span className="sticker bg-coral text-white text-xs mb-2 inline-block">
                {product.badge}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-black">{product.name}</h1>
            <p className="text-muted-foreground font-medium mt-1">{product.subtitle}</p>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

        <h2 className="font-black text-lg mb-4">What&apos;s included</h2>
        <ul className="space-y-3 mb-8">
          {product.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <div className="w-6 h-6 bg-lime rounded border border-ink flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-ink" />
              </div>
              <span className="text-sm sm:text-base">{f}</span>
            </li>
          ))}
        </ul>

        <div className="pt-6 border-t-2 border-ink/10">
          <div className="flex items-end gap-3 mb-4">
            <span className="text-3xl font-black">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through mb-1">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {discount > 0 && (
              <span className="sticker bg-coral text-white text-xs mb-1">
                SAVE {discount}%
              </span>
            )}
          </div>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-coral text-white font-black text-base rounded-xl border-2 border-ink hover:shadow-[4px_4px_0px_#1a1a2e] hover:-translate-y-0.5 transition-all"
          >
            Get This Key
          </a>
        </div>
      </div>
    </div>
  );
}
