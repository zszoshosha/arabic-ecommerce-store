"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.6" />
      <circle cx="17" cy="20" r="1.6" />
      <path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4a5.2 5.2 0 0 1 9.3 5.1c-1.8 4.4-9.3 9-9.3 9Z" />
    </svg>
  );
}

export default function Header() {
  const { cartCount, wishlist } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="bg-teal-800 px-4 py-1.5 text-center text-xs font-medium text-teal-50 sm:text-sm">
        متجر تجريبي للعرض في البورتفوليو — المنتجات وهمية ولا توجد عملية شراء أو دفع حقيقي
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-lg font-bold text-white">
            ن
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-stone-900">متجر نور</span>
            <span className="block text-xs text-stone-500">نسخة تجريبية Demo</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-700 md:flex" aria-label="التنقل الرئيسي">
          <Link href="/" className="transition hover:text-teal-700">الرئيسية</Link>
          <Link href="/products" className="transition hover:text-teal-700">كل المنتجات</Link>
          <Link href="/products?category=electronics" className="transition hover:text-teal-700">إلكترونيات</Link>
          <Link href="/products?category=home" className="transition hover:text-teal-700">المنزل</Link>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/wishlist"
            className="relative rounded-full p-2 text-stone-700 transition hover:bg-stone-100 hover:text-teal-700"
            aria-label={`المفضلة، ${wishlist.length} منتج`}
          >
            <HeartIcon />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -start-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[11px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            className="relative rounded-full p-2 text-stone-700 transition hover:bg-stone-100 hover:text-teal-700"
            aria-label={`سلة التسوق، ${cartCount} منتج`}
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -start-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-700 px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
