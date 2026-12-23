"use client";

import { formatPrice, FREE_SHIPPING_THRESHOLD, shippingFor } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

/** ملخص الطلب التجريبي: المجموع الفرعي والشحن والإجمالي. */
export default function OrderSummary() {
  const { subtotal } = useStore();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - subtotal;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <h2 className="text-lg font-extrabold text-stone-900">ملخص الطلب</h2>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-stone-600">المجموع الفرعي</dt>
          <dd className="font-bold text-stone-900">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-stone-600">الشحن (تجريبي)</dt>
          <dd className="font-bold text-stone-900">
            {shipping === 0 ? "مجاني" : formatPrice(shipping)}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-stone-100 pt-3 text-base">
          <dt className="font-extrabold text-stone-900">الإجمالي</dt>
          <dd className="font-extrabold text-teal-800">{formatPrice(total)}</dd>
        </div>
      </dl>
      {subtotal > 0 && remainingForFreeShipping > 0 && (
        <p className="mt-3 rounded-xl bg-teal-50 px-3 py-2 text-xs leading-5 text-teal-900">
          أضف منتجات بقيمة {formatPrice(remainingForFreeShipping)} لتحصل على شحن
          مجاني في هذا العرض التجريبي.
        </p>
      )}
      <p className="mt-3 text-xs leading-5 text-stone-500">
        الأسعار والشحن أرقام تجريبية للعرض فقط، ولا يتم تحصيل أي مبلغ حقيقي.
      </p>
    </div>
  );
}
