// Small utility for parsing and formatting prices consistently across the app
export const parsePrice = (price) => {
  if (price == null) return 0;
  if (typeof price === 'number') return price;
  const n = parseFloat(String(price).replace(/[^0-9.]+/g, ''));
  return Number.isNaN(n) ? 0 : n;
};

export const parsePriceSafe = (price) => parsePrice(price);

export const formatPrice = (price, locale = 'en-US', currency = 'USD') => {
  const num = parsePrice(price);
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(num);
};

export default { parsePrice, parsePriceSafe, formatPrice };
