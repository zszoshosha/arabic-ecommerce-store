"use client";

/**
 * قائمة المنتجات مع بحث وفلترة بالتصنيف وترتيب — كلها على جهة العميل
 * فوق بيانات تجريبية ثابتة.
 *
 * Product listing with search, category filter and sorting, all
 * client-side over the static demo data.
 */

import { useMemo, useState } from "react";
import { categories, products, type CategoryId } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";
type CategoryFilter = CategoryId | "all";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "المميزة أولًا" },
  { value: "price-asc", label: "السعر: من الأقل للأعلى" },
  { value: "price-desc", label: "السعر: من الأعلى للأقل" },
  { value: "name", label: "الاسم أبجديًا" },
];

export default function ProductsClient({
  initialCategory,
}: {
  initialCategory: CategoryFilter;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sort, setSort] = useState<SortKey>("featured");

  const visible = useMemo(() => {
    const normalized = query.trim();
    const filtered = products.filter((product) => {
      const inCategory = category === "all" || product.category === category;
      const matchesQuery =
        normalized === "" ||
        product.name.includes(normalized) ||
        product.shortDescription.includes(normalized);
      return inCategory && matchesQuery;
    });

    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name, "ar"));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    }
    return sorted;
  }, [query, category, sort]);

  return (
    <div className="py-8">
      <h1 className="text-3xl font-extrabold text-stone-900">كل المنتجات</h1>
      <p className="mt-2 text-sm text-stone-600">
        منتجات وهمية لعرض تجربة التسوّق — الأسعار بالريال السعودي لغرض العرض فقط.
      </p>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex-1">
          <span className="sr-only">ابحث عن منتج</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن منتج… مثال: سماعات"
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-stone-700">
          الترتيب
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="فلترة حسب التصنيف">
        <button
          type="button"
          onClick={() => setCategory("all")}
          aria-pressed={category === "all"}
          className={`rounded-full px-4 py-2 text-sm font-bold transition ${
            category === "all"
              ? "bg-teal-700 text-white"
              : "border border-stone-300 bg-white text-stone-700 hover:border-teal-600 hover:text-teal-700"
          }`}
        >
          الكل
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            aria-pressed={category === item.id}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              category === item.id
                ? "bg-teal-700 text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:border-teal-600 hover:text-teal-700"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <p className="mt-5 text-sm text-stone-500" aria-live="polite">
        عرض {visible.length} من {products.length} منتجًا تجريبيًا
      </p>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-stone-900">لا توجد نتائج مطابقة</p>
          <p className="mt-1 text-sm text-stone-600">
            جرّب كلمة بحث مختلفة أو أعد ضبط التصنيف.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-4 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            إعادة الضبط
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
