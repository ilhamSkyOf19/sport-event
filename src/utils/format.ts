export const formatCurrency = (value: number): string => {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
};

export const formatNumber = (value: number): string => {
  return value.toLocaleString("id-ID");
};

export const formatNumberPadStart = (value: number): string => {
  return String(value).padStart(2, "0");
};

export const formatPriceRange = (prices: number[]): string => {
  const uniquePrices = [...new Set(prices)];

  if (uniquePrices.length === 0) return "-";

  return uniquePrices.map((price) => formatCurrency(price)).join(" - ");
};

export const formatDateIndonesia = (date: Date): string => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

export const formatArrayWithAnd = (items: (string | number)[]): string => {
  return [...new Set(items)].map(String).join(" & ");
};

export const formatArrayWithDash = (items: string[]): string => {
  return [...new Set(items)].join(" - ");
};
