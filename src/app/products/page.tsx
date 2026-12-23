import type { Metadata } from "next";
import { categories, type CategoryId } from "@/data/products";
import ProductsClient from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: "كل المنتجات | متجر نور التجريبي",
  description: "تصفح المنتجات التجريبية مع البحث والفلترة والترتيب.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const valid = categories.some((c) => c.id === category);
  const initialCategory = valid ? (category as CategoryId) : "all";

  // Remount when the category in the URL changes (e.g. footer links).
  return <ProductsClient key={initialCategory} initialCategory={initialCategory} />;
}
