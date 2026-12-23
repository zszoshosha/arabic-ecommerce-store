# متجر نور — واجهة متجر إلكتروني عربي تجريبي

مشروع بورتفوليو مستقل من تطوير **عبد العزيز مجدي (Abd Elaziz Magdy)**، مطوّر واجهات أمامية مقيم في جدة. الهدف منه عرض تجربة متجر إلكتروني عربي كاملة من اليمين لليسار (RTL) ببنية كود واضحة وسهلة القراءة.

> **تنبيه صريح:** «متجر نور» متجر وهمي. كل المنتجات والأسعار والمواصفات خيالية ومكتوبة لغرض العرض فقط. إتمام الطلب تجريبي بالكامل: لا توجد بوابة دفع، ولا تُرسل أي بيانات لأي خادم، ولا توجد تقييمات أو آراء عملاء (لأنها ستكون غير حقيقية).

## المميزات

- **الصفحة الرئيسية:** قسم رئيسي (Hero)، تصنيفات، منتجات مميزة، ومزايا المتجر.
- **قائمة المنتجات:** بحث فوري، فلترة حسب التصنيف، وترتيب حسب السعر أو الاسم أو المميزة، مع حالة «لا توجد نتائج».
- **صفحة المنتج:** معرض بثلاث زوايا مرسومة بـ SVG/CSS (بدون أي صور خارجية)، خيارات مثل المقاس/السعة واللون، اختيار الكمية، مواصفات، ومنتجات ذات صلة.
- **سلة التسوق:** إضافة وإزالة وتعديل كمية، حساب المجموع والشحن (مجاني فوق حد تجريبي)، وحفظ تلقائي في `localStorage`.
- **المفضلة:** زر قلب على كل منتج وصفحة مفضلة محفوظة في المتصفح.
- **إتمام طلب تجريبي:** نموذج مع تحقق من المدخلات (الاسم، الجوال السعودي، البريد، العنوان)، ملخص طلب، وحالة نجاح موسومة بوضوح أنها تجريبية برقم طلب وهمي.
- **عربي أولًا:** `lang="ar"` و`dir="rtl"` في كل الصفحات، أسعار بالريال السعودي عبر `Intl.NumberFormat`، وتصميم متجاوب مع الجوال.

## التقنيات

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- بيانات منتجات تجريبية مكتوبة الأنواع (typed) في `src/data/products.ts`
- حالة السلة والمفضلة عبر React Context + `localStorage` — بدون أي خادم أو قاعدة بيانات

## بنية المشروع

```
src/
  app/            # الصفحات (الرئيسية، المنتجات، تفاصيل المنتج، السلة، المفضلة، إتمام الطلب)
  components/     # مكونات صغيرة قابلة لإعادة الاستخدام
  context/        # حالة السلة والمفضلة (StoreContext)
  data/           # بيانات المنتجات والتصنيفات التجريبية
  lib/            # تنسيق الأسعار وحساب الشحن
```

## التشغيل محليًا

```bash
npm install
npm run dev
```

ثم افتح http://localhost:3000

أوامر مفيدة:

```bash
npm run build      # بناء نسخة الإنتاج
npm run start      # تشغيل نسخة الإنتاج بعد البناء
npm run lint       # فحص ESLint
npm run typecheck  # فحص TypeScript
```

## ملاحظات

- لا يحتاج المشروع أي متغيرات بيئة أو مفاتيح API.
- صور المنتجات رسومات SVG مولّدة داخل الكود (`src/components/ProductVisual.tsx`)، فلا توجد ملفات صور ولا تحميلات خارجية.
- النشر (Deployment) خطوة لاحقة يقوم بها صاحب المشروع بنفسه.

---

# Noor Store — Arabic RTL E-Commerce Demo

An independent portfolio project by **Abd Elaziz Magdy**, a frontend developer based in Jeddah, Saudi Arabia. It demonstrates a complete Arabic-first, right-to-left (RTL) e-commerce storefront with a clear, readable codebase.

> **Honest framing:** "Noor Store" is fictional. Every product, price and spec is invented for demonstration only. Checkout is a demo: there is no payment gateway, no data is sent to any server, and there are no ratings or customer reviews (because they would not be real).

## Features

- **Home page:** hero section, categories, featured products, store perks.
- **Product listing:** live search, category filtering, sorting (price / name / featured), and an empty-results state.
- **Product detail page:** a 3-variant gallery drawn with SVG/CSS (no external images), size/capacity and color options, quantity picker, specs, and related products.
- **Cart:** add/remove/quantity controls, subtotal + shipping totals (free above a demo threshold), persisted in `localStorage`.
- **Wishlist:** heart toggle on every product plus a wishlist page, persisted in the browser.
- **Demo checkout:** validated form (name, Saudi mobile number, email, address), order summary, and a clearly labelled demo success state with a fictional order number.
- **Arabic-first:** `lang="ar"` and `dir="rtl"` throughout, SAR prices via `Intl.NumberFormat`, fully responsive layout.

## Tech stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- Typed demo product data in `src/data/products.ts`
- Cart/wishlist state via React Context + `localStorage` — no backend, no database

## Project structure

```
src/
  app/            # Pages (home, products, product detail, cart, wishlist, checkout)
  components/     # Small reusable components
  context/        # Cart & wishlist state (StoreContext)
  data/           # Demo product & category data
  lib/            # Price formatting and shipping rules
```

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Useful commands:

```bash
npm run build      # production build
npm run start      # run the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Notes

- No environment variables or API keys are required.
- Product imagery is generated SVG inside the code (`src/components/ProductVisual.tsx`) — no image files, no external downloads.
- Deployment is a later step for the project owner.
