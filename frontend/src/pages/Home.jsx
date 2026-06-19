import { useState, useEffect, useMemo } from 'react';
import { productAPI } from '../services/api';
import { filterProducts, PRICE_RANGES } from '../utils/filters';
import HeroSection from '../components/HeroSection';
import ProductFilter from '../components/ProductFilter';
import ProductGrid from '../components/ProductGrid';
import LoadingState from '../components/LoadingState';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    productAPI
      .getAll()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(
    () =>
      filterProducts(products, {
        category: selectedCategory,
        priceRange: PRICE_RANGES[selectedPriceIndex],
      }),
    [products, selectedCategory, selectedPriceIndex]
  );

  if (loading) return <LoadingState message="Curating collection..." />;
  if (error) {
    return (
      <div className="page-container">
        <div className="border border-gray-200 p-12 text-center max-w-md mx-auto">
          <p className="font-serif text-xl text-gray-900 mb-2">Unable to load collection</p>
          <p className="text-sm text-gray-500">{error}</p>
          <p className="text-xs text-gray-400 mt-4">Ensure the backend is running on port 5000.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroSection />

      {/* Collection Section */}
      <section id="collection" className="bg-white">
        <div className="page-container">
          {/* Section header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 sm:mb-20">
            <div>
              <span className="text-[10px] tracking-luxury uppercase text-gold font-medium">
                The Collection
              </span>
              <h2 className="editorial-title mt-3">
                Exceptional
                <br className="hidden sm:block" />
                <em className="italic text-gold"> Pieces</em>
              </h2>
            </div>
            <p className="editorial-subtitle max-w-md lg:text-right">
              Each item is selected for its craftsmanship, material integrity, and timeless appeal.
            </p>
          </div>

          {/* Filter + Grid layout */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 xl:gap-20">
            <ProductFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedPriceIndex={selectedPriceIndex}
              onPriceChange={setSelectedPriceIndex}
              productCount={filteredProducts.length}
              isOpen={filterOpen}
              onToggle={() => setFilterOpen(!filterOpen)}
            />

            <div className="flex-1 min-w-0">
              <ProductGrid products={filteredProducts} />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial banner */}
      <section className="bg-champagne border-y border-gray-100">
        <div className="page-container py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                alt="Editorial"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-[10px] tracking-luxury uppercase text-gold font-medium">
                Our Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-gray-900 mt-4 leading-snug">
                Less, but <em className="italic">better</em>
              </h2>
              <p className="mt-6 text-gray-500 font-light leading-relaxed tracking-wide">
                We believe in the power of restraint. Every piece in our collection is chosen not for trend,
                but for enduring quality — objects that become part of your story.
              </p>
              <a href="#collection" className="btn-luxury mt-10 inline-flex">
                Shop the Edit
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
