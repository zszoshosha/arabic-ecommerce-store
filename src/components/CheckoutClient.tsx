"use client";

/**
 * إتمام طلب تجريبي بالكامل: نموذج مع تحقق من المدخلات وملخص طلب،
 * وينتهي بحالة نجاح موسومة بوضوح أنها تجريبية.
 * لا تُرسل البيانات لأي خادم ولا توجد أي عملية دفع حقيقية.
 *
 * Fully demo checkout: validated form + order summary ending in a
 * clearly-labelled demo success state. Nothing is sent to a server
 * and no real payment happens.
 */

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getProductById } from "@/data/products";
import { formatPrice, shippingFor } from "@/lib/format";
import { cartItemKey, useStore } from "@/context/StoreContext";
import OrderSummary from "@/components/OrderSummary";

interface FormState {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  payment: "cod" | "card";
  notes: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  payment: "cod",
  notes: "",
};

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 3) {
    errors.name = "أدخل الاسم الكامل (3 أحرف على الأقل).";
  }
  // Saudi mobile: 05xxxxxxxx, optionally with +966 / 966 prefix.
  const phone = form.phone.replace(/[\s-]/g, "");
  if (!/^(\+966|966|0)?5\d{8}$/.test(phone)) {
    errors.phone = "أدخل رقم جوال سعودي صحيح، مثال: 05xxxxxxxx.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "أدخل بريدًا إلكترونيًا صحيحًا.";
  }
  if (form.city.trim().length < 2) {
    errors.city = "أدخل المدينة.";
  }
  if (form.address.trim().length < 8) {
    errors.address = "أدخل عنوانًا تفصيليًا (الحي والشارع على الأقل).";
  }
  return errors;
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
    hasError
      ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
      : "border-stone-300 focus:border-teal-600 focus:ring-teal-100"
  }`;

export default function CheckoutClient() {
  const { cartItems, subtotal, clearCart } = useStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [demoOrderId, setDemoOrderId] = useState<string | null>(null);
  const [placedTotal, setPlacedTotal] = useState(0);

  const update = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Demo only: invent an order number locally, clear the cart.
    setPlacedTotal(subtotal + shippingFor(subtotal));
    setDemoOrderId(`DEMO-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  };

  if (demoOrderId) {
    return (
      <div className="py-10">
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-emerald-50 px-6 py-10 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 text-white">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m4.5 12.5 5 5 10-11" />
            </svg>
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-emerald-900">
            تم إنشاء الطلب التجريبي بنجاح
          </h1>
          <p className="mt-2 leading-7 text-emerald-800">
            رقم الطلب التجريبي: <strong dir="ltr">{demoOrderId}</strong>
            <br />
            الإجمالي التجريبي: <strong>{formatPrice(placedTotal)}</strong>
          </p>
          <p className="mt-4 rounded-2xl bg-white/70 px-4 py-3 text-sm leading-6 text-emerald-900">
            تنبيه: هذا طلب تجريبي لعرض تجربة المتجر فقط. لم يتم إرسال أي بيانات،
            ولن يصلك أي منتج، ولم يتم خصم أي مبلغ.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-block rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            متابعة تصفح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="py-8">
        <h1 className="text-3xl font-extrabold text-stone-900">إتمام الطلب (تجريبي)</h1>
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-stone-900">سلتك فارغة</p>
          <p className="mt-1 text-sm text-stone-600">
            أضف منتجات إلى السلة أولًا لتجربة إتمام الطلب.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-extrabold text-stone-900">إتمام الطلب (تجريبي)</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
        هذا نموذج عرض فقط: البيانات لا تغادر متصفحك، ولا توجد بوابة دفع أو طلب
        حقيقي. لا تُدخل بيانات بطاقة حقيقية — خيار البطاقة هنا شكلي بالكامل.
      </p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-stone-200 bg-white p-6"
        >
          <fieldset>
            <legend className="text-lg font-extrabold text-stone-900">بيانات التواصل</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">الاسم الكامل</span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="مثال: محمد أحمد"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass(Boolean(errors.name))}
                />
                {errors.name && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">رقم الجوال</span>
                <input
                  type="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="05xxxxxxxx"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  className={`${inputClass(Boolean(errors.phone))} text-left`}
                />
                {errors.phone && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.phone}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">البريد الإلكتروني</span>
                <input
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputClass(Boolean(errors.email))} text-left`}
                />
                {errors.email && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.email}</span>}
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-lg font-extrabold text-stone-900">عنوان التوصيل</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">المدينة</span>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="مثال: جدة"
                  autoComplete="address-level2"
                  aria-invalid={Boolean(errors.city)}
                  className={inputClass(Boolean(errors.city))}
                />
                {errors.city && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.city}</span>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">الحي والشارع</span>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => update("address", e.target.value)}
                  placeholder="مثال: حي الفيصلية، شارع الأمير ماجد"
                  autoComplete="street-address"
                  aria-invalid={Boolean(errors.address)}
                  className={inputClass(Boolean(errors.address))}
                />
                {errors.address && <span className="mt-1 block text-xs font-medium text-rose-600">{errors.address}</span>}
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-sm font-bold text-stone-700">ملاحظات (اختياري)</span>
                <textarea
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  rows={3}
                  placeholder="أي ملاحظات إضافية عن التوصيل التجريبي…"
                  className={inputClass(false)}
                />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-lg font-extrabold text-stone-900">طريقة الدفع (تجريبية)</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  form.payment === "cod" ? "border-teal-700 bg-teal-50" : "border-stone-300 hover:border-teal-500"
                }`}
              >
                <span className="flex items-center gap-2 font-bold text-stone-900">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={form.payment === "cod"}
                    onChange={() => update("payment", "cod")}
                    className="accent-teal-700"
                  />
                  الدفع عند الاستلام
                </span>
                <span className="mt-1 block text-sm text-stone-600">خيار شكلي داخل العرض التجريبي.</span>
              </label>
              <label
                className={`cursor-pointer rounded-2xl border p-4 transition ${
                  form.payment === "card" ? "border-teal-700 bg-teal-50" : "border-stone-300 hover:border-teal-500"
                }`}
              >
                <span className="flex items-center gap-2 font-bold text-stone-900">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={form.payment === "card"}
                    onChange={() => update("payment", "card")}
                    className="accent-teal-700"
                  />
                  بطاقة ائتمانية (تجريبي)
                </span>
                <span className="mt-1 block text-sm text-stone-600">
                  لا توجد حقول بطاقة ولا معالجة دفع — للعرض فقط.
                </span>
              </label>
            </div>
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-xl bg-teal-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-teal-800"
          >
            تأكيد الطلب التجريبي
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <h2 className="text-lg font-extrabold text-stone-900">منتجات الطلب</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {cartItems.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const variantLabel = [item.option, item.color].filter(Boolean).join(" — ");
                return (
                  <li key={cartItemKey(item)} className="flex items-start justify-between gap-3">
                    <span className="text-stone-700">
                      {product.name} × {item.quantity}
                      {variantLabel && <span className="block text-xs text-stone-500">{variantLabel}</span>}
                    </span>
                    <span className="font-bold text-stone-900">
                      {formatPrice(product.price * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
