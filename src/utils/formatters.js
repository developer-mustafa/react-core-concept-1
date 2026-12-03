export function formatCurrency(amount, currency = "BDT", locale = "en-BD") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
