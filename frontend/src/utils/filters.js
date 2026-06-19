export const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home Decor', 'Accessories'];

export const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $100', min: 0, max: 100 },
  { label: '$100 – $300', min: 100, max: 300 },
  { label: '$300 – $600', min: 300, max: 600 },
  { label: 'Over $600', min: 600, max: Infinity },
];

export const filterProducts = (products, { category, priceRange }) => {
  return products.filter((product) => {
    const categoryMatch =
      category === 'All' || product.category === category;
    const priceMatch =
      product.price >= priceRange.min && product.price < priceRange.max;
    return categoryMatch && priceMatch;
  });
};
