import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreProvider } from "@/context/StoreContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "متجر نور | متجر إلكتروني تجريبي",
  description:
    "مشروع بورتفوليو: واجهة متجر إلكتروني عربي كامل (RTL) بـ Next.js وTypeScript وTailwind CSS. المنتجات وهمية والشراء تجريبي بدون دفع حقيقي.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl px-4">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
