export const formatCurrency = (value: number): string => {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
};

export const formatNumber = (value: number): string => {
  return value.toLocaleString("id-ID");
};
