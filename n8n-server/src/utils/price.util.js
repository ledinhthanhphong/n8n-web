const formatUsd = (value) => `$${value.toFixed(2)}`;

export const getFinalPrice = (price, discount = 0) => {
  const percent = Math.min(Math.max(Number(discount) || 0, 0), 100);

  return Number(((Number(price) || 0) * (1 - percent / 100)).toFixed(2));
};

// Computed on every read because older articles have no stored final price.
export const withPricing = (article) => {
  const finalPrice = getFinalPrice(article.price, article.discount);

  return {
    ...article,
    final_price: finalPrice,
    price_formatted: formatUsd(finalPrice),
    original_price_formatted: formatUsd(article.price ?? 0),
  };
};
