import Link from "next/link";
import { categories } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-stone-900">متجر نور — تجريبي</p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            مشروع بورتفوليو مستقل لعرض واجهة متجر إلكتروني عربي كامل من اليمين
            لليسار. المتجر والمنتجات والأسعار كلها وهمية، ولا يتم استقبال أي
            طلبات أو مدفوعات حقيقية.
          </p>
        </div>
        <nav aria-label="تصنيفات المتجر">
          <p className="font-bold text-stone-900">التصنيفات</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/products?category=${category.id}`} className="transition hover:text-teal-700">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="روابط سريعة">
          <p className="font-bold text-stone-900">روابط سريعة</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            <li><Link href="/products" className="transition hover:text-teal-700">كل المنتجات</Link></li>
            <li><Link href="/cart" className="transition hover:text-teal-700">سلة التسوق</Link></li>
            <li><Link href="/wishlist" className="transition hover:text-teal-700">المفضلة</Link></li>
            <li><Link href="/checkout" className="transition hover:text-teal-700">إتمام الطلب (تجريبي)</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-stone-200 px-4 py-4 text-center text-xs text-stone-500">
        مشروع تجريبي من تطوير عبد العزيز مجدي — واجهة أمامية بـ Next.js وTypeScript وTailwind CSS
      </div>
    </footer>
  );
}
