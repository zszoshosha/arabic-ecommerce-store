/** Format a demo price in Saudi Riyal, e.g. «٣٤٩ ر.س.» style via Intl. */
const sarFormatter = new Intl.NumberFormat("ar-SA", {
  style: "currency",
  currency: "SAR",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return sarFormatter.format(value);
}

/** Flat demo shipping fee; free above the threshold. Fictional values. */
export const SHIPPING_FEE = 25;
export const FREE_SHIPPING_THRESHOLD = 200;

export function shippingFor(subtotal: number): number {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}
