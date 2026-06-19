import { CATEGORIES, PRICE_RANGES } from '../utils/filters';

const ProductFilter = ({
  selectedCategory,
  onCategoryChange,
  selectedPriceIndex,
  onPriceChange,
  productCount,
  isOpen,
  onToggle,
}) => {
  const FilterContent = () => (
    <div className="space-y-10">
      {/* Categories */}
      <div>
        <h3 className="text-[10px] font-medium tracking-luxury uppercase text-gray-400 mb-5">
          Category
        </h3>
        <ul className="space-y-1">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => onCategoryChange(cat)}
                className={`w-full text-left py-2.5 px-3 text-sm transition-all duration-300 border-l-2 ${
                  selectedCategory === cat
                    ? 'border-gold text-gray-900 font-medium bg-champagne/50'
                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200'
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-[10px] font-medium tracking-luxury uppercase text-gray-400 mb-5">
          Price Range
        </h3>
        <ul className="space-y-1">
          {PRICE_RANGES.map((range, index) => (
            <li key={range.label}>
              <button
                onClick={() => onPriceChange(index)}
                className={`w-full text-left py-2.5 px-3 text-sm transition-all duration-300 border-l-2 ${
                  selectedPriceIndex === index
                    ? 'border-gold text-gray-900 font-medium bg-champagne/50'
                    : 'border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200'
                }`}
              >
                {range.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Count */}
      <div className="pt-6 border-t border-gray-100">
        <p className="text-xs text-gray-400 tracking-wide">
          Showing <span className="text-gray-900 font-medium">{productCount}</span> pieces
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={onToggle}
        className="lg:hidden flex items-center gap-3 w-full py-4 px-5 mb-6 border border-gray-200 text-sm font-medium tracking-wide uppercase text-gray-700 hover:border-gray-900 transition-colors duration-300"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        Filters
        <span className="ml-auto text-gold">{productCount} items</span>
      </button>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={onToggle}>
          <div
            className="absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white p-8 overflow-y-auto shadow-2xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-xl text-gray-900">Refine</h2>
              <button onClick={onToggle} className="text-gray-400 hover:text-gray-900 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-56 xl:w-64 shrink-0">
        <div className="sticky top-28">
          <h2 className="font-serif text-xl text-gray-900 mb-8">Refine</h2>
          <FilterContent />
        </div>
      </aside>
    </>
  );
};

export default ProductFilter;
