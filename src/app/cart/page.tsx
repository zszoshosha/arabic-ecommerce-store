import type { Metadata } from "next";
import CartClient from "@/components/CartClient";

export const metadata: Metadata = {
  title: "سلة التسوق | متجر نور التجريبي",
  description: "سلة تسوق تجريبية محفوظة في المتصفح.",
};

export default function CartPage() {
  return <CartClient />;
}
