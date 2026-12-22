export const formatCurrency = (value: number): string => {
  return `Rp ${new Intl.NumberFormat("id-ID").format(value)}`;
};
