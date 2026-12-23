"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategory, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import ProductVisual from "@/components/ProductVisual";

export function WishlistButton({ product, className = "" }: { product: Product; className?: string }) {
  const { toggleWishlist, isWishlisted } = useStore();
  const active = isWishlisted(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product.id)}
      aria-pressed={active}
      aria-label={active ? `إزالة ${product.name} من المفضلة` : `إضافة ${product.name} إلى المفضلة`}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:scale-105 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill={active ? "#e11d48" : "none"}
        stroke={active ? "#e11d48" : "#44403c"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 20.5s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9.3 5.1c-1.8 4.4-9.3 9-9.3 9Z" />
      </svg>
    </button>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative">
        <Link href={`/products/${product.slug}`} aria-label={`عرض تفاصيل ${product.name}`}>
          <ProductVisual product={product} className="aspect-[4/3] w-full" />
        </Link>
        <WishlistButton product={product} className="absolute top-3 start-3" />
        {discount !== null && (
          <span className="absolute top-3 end-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-bold text-white">
            خصم {discount}٪
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium text-teal-700">{getCategory(product.category).name}</p>
        <h3 className="font-bold leading-6 text-stone-900">
          <Link href={`/products/${product.slug}`} className="transition hover:text-teal-700">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-stone-600">{product.shortDescription}</p>

        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="text-lg font-extrabold text-stone-900">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-stone-400 line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-1 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition ${
            added ? "bg-emerald-600" : "bg-teal-700 hover:bg-teal-800"
          }`}
        >
          {added ? "تمت الإضافة إلى السلة" : "أضف إلى السلة"}
        </button>
      </div>
    </article>
  );
}
