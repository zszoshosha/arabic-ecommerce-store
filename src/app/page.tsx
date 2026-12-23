import Link from "next/link";
import { categories, featuredProducts, products } from "@/data/products";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import ProductVisual from "@/components/ProductVisual";

const perks = [
  {
    title: "شحن تجريبي سريع",
    text: `شحن مجاني للطلبات فوق ${formatPrice(FREE_SHIPPING_THRESHOLD)} داخل هذا العرض التجريبي.`,
  },
  {
    title: "إرجاع سهل",
    text: "سياسة إرجاع وهمية لعرض تجربة المتجر — لا توجد طلبات حقيقية أصلًا.",
  },
  {
    title: "دفع آمن (تجريبي)",
    text: "صفحة إتمام الطلب للعرض فقط، ولا يتم إدخال أو معالجة أي بيانات دفع حقيقية.",
  },
];

export default function HomePage() {
  const heroProduct = featuredProducts[0];

  return (
    <div className="space-y-14 py-8">
      {/* Hero */}
      <section className="grid items-center gap-8 overflow-hidden rounded-3xl bg-teal-900 px-6 py-10 text-white sm:px-10 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
            مشروع بورتفوليو تجريبي — متجر وهمي
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-snug sm:text-4xl">
            كل احتياجات يومك،
            <br />
            في متجر عربي واحد
          </h1>
          <p className="mt-3 max-w-md leading-7 text-teal-100">
            تصفّح التصنيفات، ابحث ورتّب المنتجات، أضف إلى السلة والمفضلة،
            وجرّب إتمام طلب تجريبي — تجربة متجر كاملة بالعربية من اليمين لليسار.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-teal-900 transition hover:bg-teal-50"
            >
              تسوّق كل المنتجات
            </Link>
            <Link
              href="/products?category=electronics"
              className="rounded-xl border border-white/40 px-5 py-3 text-sm font-bold transition hover:bg-white/10"
            >
              قسم الإلكترونيات
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <ProductVisual product={heroProduct} className="aspect-[4/3] w-full" />
        </div>
      </section>

      {/* Categories */}
      <section aria-labelledby="categories-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="categories-heading" className="text-2xl font-extrabold text-stone-900">
            تسوّق حسب التصنيف
          </h2>
          <Link href="/products" className="text-sm font-bold text-teal-700 hover:underline">
            عرض الكل
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const count = products.filter((p) => p.category === category.id).length;
            return (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group rounded-2xl p-5 text-white shadow-sm transition hover:shadow-md"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${category.gradient[0]}, ${category.gradient[1]})`,
                }}
              >
                <p className="text-lg font-extrabold">{category.name}</p>
                <p className="mt-1 text-sm leading-6 text-white/85">{category.tagline}</p>
                <p className="mt-3 text-xs font-bold text-white/70">{count} منتجات تجريبية</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured products */}
      <section aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="featured-heading" className="text-2xl font-extrabold text-stone-900">
            منتجات مميزة
          </h2>
          <Link href="/products" className="text-sm font-bold text-teal-700 hover:underline">
            كل المنتجات
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="grid gap-4 rounded-3xl border border-stone-200 bg-white p-6 sm:grid-cols-3 sm:p-8" aria-label="مزايا المتجر التجريبي">
        {perks.map((perk) => (
          <div key={perk.title}>
            <h3 className="font-extrabold text-stone-900">{perk.title}</h3>
            <p className="mt-1 text-sm leading-6 text-stone-600">{perk.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
