import type { Metadata } from "next";
import CheckoutClient from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "إتمام الطلب التجريبي | متجر نور",
  description: "صفحة إتمام طلب تجريبية للعرض فقط، بدون دفع حقيقي.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
