export const formatCurrency = (value: number): string => {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
};

export const formatNumber = (value: number): string => {
  return value.toLocaleString("id-ID");
};

export const formatNumberPadStart = (value: number): string => {
  return String(value).padStart(2, "0");
};
