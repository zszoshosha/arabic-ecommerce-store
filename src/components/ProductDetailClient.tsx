"use client";

/**
 * الجزء التفاعلي من صفحة المنتج: معرض رسومات SVG بثلاث زوايا،
 * اختيار الخيارات (مقاس/سعة/لون)، الكمية، والإضافة للسلة والمفضلة.
 *
 * Interactive part of the product page: a 3-variant SVG gallery,
 * option/color pickers, quantity, add-to-cart and wishlist.
 */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCategory, type Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import ProductVisual from "@/components/ProductVisual";
import { WishlistButton } from "@/components/ProductCard";

const galleryLabels = ["الزاوية الرئيسية", "لقطة أقرب", "زاوية جانبية"];

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const [variant, setVariant] = useState(0);
  const [option, setOption] = useState(product.options?.values[0]);
  const [color, setColor] = useState(product.colors?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const handleAdd = () => {
    addToCart(product, { option, color, quantity });
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div>
        <div className="relative overflow-hidden rounded-3xl border border-stone-200">
          <ProductVisual product={product} variant={variant} className="aspect-[4/3] w-full" />
          <span className="absolute bottom-3 start-3 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">
            رسم توضيحي تجريبي — {galleryLabels[variant]}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {galleryLabels.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setVariant(index)}
              aria-pressed={variant === index}
              aria-label={`عرض ${label}`}
              className={`overflow-hidden rounded-2xl border-2 transition ${
                variant === index ? "border-teal-700" : "border-transparent opacity-80 hover:opacity-100"
              }`}
            >
              <ProductVisual product={product} variant={index} className="aspect-[4/3] w-full" />
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div>
        <p className="text-sm font-bold text-teal-700">
          <Link href={`/products?category=${product.category}`} className="hover:underline">
            {getCategory(product.category).name}
          </Link>
        </p>
        <h1 className="mt-1 text-3xl font-extrabold leading-snug text-stone-900">{product.name}</h1>
        <p className="mt-3 leading-7 text-stone-600">{product.description}</p>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-stone-900">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-lg text-stone-400 line-through">{formatPrice(product.compareAtPrice)}</span>
          )}
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800">
            سعر تجريبي
          </span>
        </div>

        {product.options && (
          <fieldset className="mt-6">
            <legend className="text-sm font-bold text-stone-900">{product.options.label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.options.values.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setOption(value)}
                  aria-pressed={option === value}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                    option === value
                      ? "bg-teal-700 text-white"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-teal-600"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {product.colors && (
          <fieldset className="mt-5">
            <legend className="text-sm font-bold text-stone-900">اللون</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setColor(value)}
                  aria-pressed={color === value}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                    color === value
                      ? "bg-teal-700 text-white"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-teal-600"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-xl border border-stone-300 bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="تقليل الكمية"
              className="px-3.5 py-2.5 text-lg font-bold text-stone-700 transition hover:text-teal-700"
            >
              −
            </button>
            <span className="min-w-8 text-center font-bold" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label="زيادة الكمية"
              className="px-3.5 py-2.5 text-lg font-bold text-stone-700 transition hover:text-teal-700"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 rounded-xl px-5 py-3 text-sm font-bold text-white transition sm:flex-none sm:px-8 ${
              added ? "bg-emerald-600" : "bg-teal-700 hover:bg-teal-800"
            }`}
          >
            {added ? "تمت الإضافة إلى السلة" : "أضف إلى السلة"}
          </button>
          <WishlistButton product={product} className="border border-stone-300 !h-11 !w-11" />
        </div>

        {added && (
          <p className="mt-3 text-sm font-medium text-emerald-700" aria-live="polite">
            أُضيف المنتج إلى سلتك التجريبية.{" "}
            <Link href="/cart" className="font-bold underline">
              عرض السلة
            </Link>
          </p>
        )}

        <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-extrabold text-stone-900">المواصفات (تجريبية)</h2>
          <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-6 text-stone-600">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
          <p className="mt-4 border-t border-stone-100 pt-3 text-xs leading-5 text-stone-500">
            هذا المنتج وهمي بالكامل ضمن مشروع بورتفوليو، والمواصفات مكتوبة لعرض
            شكل صفحة المنتج فقط. لا توجد تقييمات أو آراء عملاء لأنها ستكون غير حقيقية.
          </p>
        </div>
      </div>
    </div>
  );
}
