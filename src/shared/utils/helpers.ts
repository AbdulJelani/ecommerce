// Utility functions
export const fmt = (n: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(n);

export const calculateDiscount = (
  price: number,
  originalPrice: number | undefined | null
): number => {
  if (!originalPrice) return 0;
  return Math.round((1 - price / originalPrice) * 100);
};
