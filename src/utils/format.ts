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

export const formatArrayWithSlash = (items: (string | number)[]): string => {
  return [...new Set(items)].map(String).join(" - ");
};

export const formatArrayWithDash = (items: string[]): string => {
  return [...new Set(items)].join(" - ");
};

export const formatTimelineDate = (dates: Date[]): string => {
  const formatDay = (date: Date) =>
    new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
    }).format(date);

  const formatMonth = (date: Date) =>
    new Intl.DateTimeFormat("id-ID", {
      month: "short",
    }).format(date);

  const formatFullDate = (date: Date) =>
    new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);

  const startDate = dates[0];
  const endDate = dates[1];

  // Jika hanya memiliki satu tanggal
  if (!endDate) {
    return formatFullDate(startDate);
  }

  const sameYear = startDate.getFullYear() === endDate.getFullYear();

  const sameMonth = startDate.getMonth() === endDate.getMonth();

  // Jika tanggal awal dan akhir sama
  if (sameYear && sameMonth && startDate.getDate() === endDate.getDate()) {
    return formatFullDate(startDate);
  }

  // Jika bulan dan tahun berbeda
  if (!sameYear) {
    return `${formatFullDate(startDate)} - ${formatFullDate(endDate)}`;
  }

  // Jika bulan berbeda tetapi tahun sama
  if (!sameMonth) {
    return `${formatDay(startDate)} ${formatMonth(startDate)} - ${formatFullDate(endDate)}`;
  }

  // Jika hanya tanggal yang berbeda
  return `${formatDay(startDate)} - ${formatFullDate(endDate)}`;
};
