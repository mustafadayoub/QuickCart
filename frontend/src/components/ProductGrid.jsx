import ProductCard from './ProductCard';

const ProductGrid = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="font-serif text-2xl text-gray-900 mb-2">No pieces found</p>
        <p className="text-sm text-gray-500 font-light">Try adjusting your filters to discover more.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16">
      {products.map((product, index) => (
        <ProductCard
          key={product._id}
          product={product}
          variant={index % 7 === 0 ? 'wide' : 'default'}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
