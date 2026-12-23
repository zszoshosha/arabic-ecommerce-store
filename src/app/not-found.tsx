import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl font-extrabold text-teal-800">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-stone-900">الصفحة غير موجودة</h1>
      <p className="mt-2 text-sm text-stone-600">
        ربما تغيّر الرابط أو أن المنتج التجريبي غير موجود.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-block rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
      >
        العودة إلى المنتجات
      </Link>
    </div>
  );
}
