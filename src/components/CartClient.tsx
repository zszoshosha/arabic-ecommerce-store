"use client";

import Link from "next/link";
import { getProductById } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { cartItemKey, useStore } from "@/context/StoreContext";
import ProductVisual from "@/components/ProductVisual";
import OrderSummary from "@/components/OrderSummary";

export default function CartClient() {
  const { cartItems, setQuantity, removeFromCart, clearCart } = useStore();

  if (cartItems.length === 0) {
    return (
      <div className="py-8">
        <h1 className="text-3xl font-extrabold text-stone-900">سلة التسوق</h1>
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-stone-900">سلتك فارغة</p>
          <p className="mt-1 text-sm text-stone-600">
            أضف بعض المنتجات التجريبية لتجربة السلة وإتمام الطلب.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold text-stone-900">سلة التسوق</h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-bold text-rose-600 transition hover:underline"
        >
          إفراغ السلة
        </button>
      </div>
      <p className="mt-2 text-sm text-stone-600">
        تُحفظ السلة في متصفحك (localStorage) وتبقى بعد تحديث الصفحة.
      </p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {cartItems.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            const key = cartItemKey(item);
            const variantLabel = [item.option, item.color].filter(Boolean).join(" — ");

            return (
              <li
                key={key}
                className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-4"
              >
                <Link href={`/products/${product.slug}`} className="shrink-0 overflow-hidden rounded-xl">
                  <ProductVisual product={product} className="h-24 w-24 object-cover sm:h-28 sm:w-32" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="font-bold leading-6 text-stone-900">
                        <Link href={`/products/${product.slug}`} className="hover:text-teal-700">
                          {product.name}
                        </Link>
                      </h2>
                      {variantLabel && (
                        <p className="mt-0.5 text-xs text-stone-500">{variantLabel}</p>
                      )}
                      <p className="mt-1 text-sm text-stone-600">
                        سعر القطعة: {formatPrice(product.price)}
                      </p>
                    </div>
                    <p className="font-extrabold text-stone-900">
                      {formatPrice(product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <div className="flex items-center rounded-lg border border-stone-300">
                      <button
                        type="button"
                        onClick={() => setQuantity(key, item.quantity - 1)}
                        aria-label={`تقليل كمية ${product.name}`}
                        className="px-3 py-1.5 font-bold text-stone-700 transition hover:text-teal-700"
                      >
                        −
                      </button>
                      <span className="min-w-7 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(key, item.quantity + 1)}
                        aria-label={`زيادة كمية ${product.name}`}
                        className="px-3 py-1.5 font-bold text-stone-700 transition hover:text-teal-700"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(key)}
                      className="text-sm font-bold text-rose-600 transition hover:underline"
                    >
                      إزالة
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="space-y-4">
          <OrderSummary />
          <Link
            href="/checkout"
            className="block rounded-xl bg-teal-700 px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-teal-800"
          >
            إتمام الطلب (تجريبي)
          </Link>
          <Link
            href="/products"
            className="block rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-center text-sm font-bold text-stone-700 transition hover:border-teal-600 hover:text-teal-700"
          >
            متابعة التسوق
          </Link>
        </div>
      </div>
    </div>
  );
}
