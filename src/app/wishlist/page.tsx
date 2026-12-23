import type { Metadata } from "next";
import WishlistClient from "@/components/WishlistClient";

export const metadata: Metadata = {
  title: "المفضلة | متجر نور التجريبي",
  description: "قائمة المفضلة التجريبية المحفوظة في المتصفح.",
};

export default function WishlistPage() {
  return <WishlistClient />;
}
