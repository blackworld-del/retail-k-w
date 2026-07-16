"use client";

import { useState } from "react";
import { products, type Product } from "@/lib/products";
import {
  Monitor,
  Laptop,
  FileText,
  Briefcase,
  Users,
  Package,
  Check,
  Star,
  X,
  ArrowRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Monitor,
  Laptop,
  FileText,
  Briefcase,
  Users,
  Package,
};

const categories = [
  { key: "all", label: "All Products" },
  { key: "windows", label: "Windows" },
  { key: "office", label: "Office" },
  { key: "bundles", label: "Bundles" },
];

function BadgeTag({ text, color }: { text: string; color: string }) {
  const colorClasses: Record<string, string> = {
    coral: "badge-coral",
    teal: "badge-teal",
    sunshine: "badge-sunshine",
    lavender: "badge-lavender",
    lime: "badge-lime",
    sky: "badge-sky",
    orange: "badge-orange",
  };
  return (
    <span
      className={`sticker ${colorClasses[color] || "badge-coral"}`}
      style={{ transform: "rotate(-2deg)" }}
    >
      {text}
    </span>
  );
}

function ProductCard({
  product,
  onViewDetails,
}: {
  product: Product;
  onViewDetails: (p: Product) => void;
}) {
  const IconComponent = iconMap[product.icon.trim()];
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="wire-card bg-white p-0 flex flex-col h-full">
      {/* Top color bar */}
      <div
        className="h-2 rounded-t-[14px]"
        style={{ background: product.iconBg }}
      />

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        {/* Badge + Popular */}
        <div className="flex items-start justify-between mb-4">
          {product.badge && (
            <BadgeTag text={product.badge} color={product.badgeColor || "coral"} />
          )}
          {product.popular && (
            <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              Popular
            </div>
          )}
        </div>

        {/* Icon + Name */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0"
            style={{ background: product.iconBg }}
          >
            {IconComponent && (
              <IconComponent className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground font-medium mt-0.5">
              {product.subtitle}
            </p>
          </div>
        </div>

        {/* Features preview */}
        <ul className="space-y-1.5 mb-5 flex-1">
          {product.features.slice(0, 4).map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <Check className="w-4 h-4 text-lime flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        {/* Price + CTA */}
        <div className="pt-4 border-t-2 border-ink/10">
          <div className="flex items-end gap-2 mb-3">
            <span className="price-tag text-xl">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through mb-1">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-xs font-black text-coral mb-1.5">
                -{discount}%
              </span>
            )}
          </div>
          <button
            onClick={() => onViewDetails(product)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-ink text-cream font-bold text-sm rounded-lg border-2 border-ink hover:bg-ink/85 hover:shadow-[3px_3px_0px_#1a1a2e] hover:-translate-y-0.5 transition-all"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetailModal({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!product) return null;

  const IconComponent = iconMap[product.icon.trim()];
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg p-0 gap-0 overflow-hidden border-2 border-ink rounded-2xl bg-white">
        {/* Top color bar */}
        <div
          className="h-3"
          style={{ background: product.iconBg }}
        />

        <div className="p-6 sm:p-8">
          <DialogHeader className="mb-6">
            <div className="flex items-start gap-4">
              <div
                className="w-14 h-14 rounded-xl border-2 border-ink flex items-center justify-center flex-shrink-0"
                style={{ background: product.iconBg }}
              >
                {IconComponent && (
                  <IconComponent className="w-7 h-7 text-white" />
                )}
              </div>
              <div className="flex-1">
                {product.badge && (
                  <BadgeTag
                    text={product.badge}
                    color={product.badgeColor || "coral"}
                  />
                )}
                <DialogTitle className="text-2xl font-black mt-2">
                  {product.name}
                </DialogTitle>
                <p className="text-muted-foreground font-medium mt-1">
                  {product.subtitle}
                </p>
              </div>
            </div>
          </DialogHeader>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {product.description}
          </p>

          {/* All features */}
          <div className="mb-6">
            <h4 className="font-black text-sm uppercase tracking-wide mb-3">
              What&apos;s included
            </h4>
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm"
                >
                  <div className="w-5 h-5 bg-lime rounded border border-ink flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-ink" />
                  </div>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Price + CTA */}
          <div className="pt-5 border-t-2 border-ink/10">
            <div className="flex items-end gap-3 mb-4">
              <span className="price-tag text-2xl">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through mb-1.5">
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
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 px-4 py-4 bg-coral text-white font-black text-base rounded-xl border-2 border-ink hover:shadow-[4px_4px_0px_#1a1a2e] hover:-translate-y-0.5 transition-all"
            >
              Get This Key
              <ArrowRight className="w-5 h-5" />
            </a>
            <p className="text-center text-xs text-muted-foreground mt-3">
              You&apos;ll be redirected to our secure payment platform to complete your purchase.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-16 sm:py-24 border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="sticker bg-teal text-ink mb-4 inline-block">
            Our Keys
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
            Pick Your <span className="text-coral">Weapon</span> of Choice
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Every key is a genuine retail license. No subscriptions unless you
            want one. No funny business, ever.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold rounded-lg border-2 border-ink transition-all ${
                activeCategory === cat.key
                  ? "bg-ink text-cream shadow-[2px_2px_0px_#1a1a2e]"
                  : "bg-white text-ink hover:bg-soft-gray"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {/* Product detail modal */}
      <ProductDetailModal
        product={selectedProduct}
        open={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}