"use client";

import Link from "next/link";
import { getProductById } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistClient() {
  const { wishlist } = useStore();
  const items = wishlist
    .map((id) => getProductById(id))
    .filter((product) => product !== undefined);

  return (
    <div className="py-8">
      <h1 className="text-3xl font-extrabold text-stone-900">المفضلة</h1>
      <p className="mt-2 text-sm text-stone-600">
        قائمتك محفوظة في متصفحك (localStorage).
      </p>

      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-stone-900">لا توجد منتجات في المفضلة بعد</p>
          <p className="mt-1 text-sm text-stone-600">
            اضغط أيقونة القلب على أي منتج لإضافته هنا.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            تصفح المنتجات
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
