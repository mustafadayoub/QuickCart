import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import LuxuryImage from '../components/LuxuryImage';
import LuxuryCard from '../components/LuxuryCard';
import ProductCard from '../components/ProductCard';
import LoadingState from '../components/LoadingState';

const ACCORDION_ITEMS = [
  {
    id: 'shipping',
    title: 'Complimentary Shipping',
    content: 'Free worldwide delivery on all orders. Express shipping available at checkout.',
  },
  {
    id: 'returns',
    title: 'Returns & Exchanges',
    content: '30-day return policy. Items must be unworn with original packaging intact.',
  },
  {
    id: 'care',
    title: 'Care Instructions',
    content: 'Each piece includes detailed care guidance to preserve its quality for years to come.',
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('shipping');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await productAPI.getById(id);
        setProduct(data);
        const all = await productAPI.getAll();
        setRelated(
          all.filter((p) => p.category === data.category && p._id !== data._id).slice(0, 3)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  if (loading) return <LoadingState message="Loading piece details..." />;
  if (error) {
    return (
      <div className="page-container">
        <LuxuryCard className="text-center max-w-md mx-auto">
          <p className="font-serif text-xl text-gray-900">{error}</p>
        </LuxuryCard>
      </div>
    );
  }
  if (!product) return null;

  return (
    <div className="bg-white">
      <div className="border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-gray-400 hover:text-charcoal transition-colors duration-500"
          >
            ← Back to Collection
          </Link>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 animate-fade-in">
            <div className="group relative aspect-[4/5] overflow-hidden bg-champagne">
              <LuxuryImage
                src={product.image}
                alt={product.name}
                category={product.category}
                zoomOnHover
                containerClassName="absolute inset-0"
                className="group-hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start animate-fade-in animate-delay-200">
            <span className="badge-luxury">{product.category}</span>

            <h1 className="font-serif text-3xl sm:text-4xl xl:text-5xl text-gray-900 mt-6 leading-[1.1] tracking-tight">
              {product.name}
            </h1>

            <p className="font-serif text-3xl sm:text-4xl text-gray-900 mt-8">
              ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>

            <div className="divider-gold my-8" />

            <p className="text-gray-500 font-light leading-relaxed tracking-wide text-sm sm:text-base">
              {product.description}
            </p>

            <p className="mt-6 text-[10px] tracking-[0.25em] uppercase text-gray-500">
              {product.stock > 0 ? `${product.stock} Available` : 'Sold Out'}
            </p>

            {product.stock > 0 && (
              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-6">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-gray-400">Qty</span>
                  <div className="flex items-center border border-gray-200">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-champagne transition-colors duration-500"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-12 h-12 flex items-center justify-center text-gray-600 hover:bg-champagne transition-colors duration-500"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button type="button" onClick={handleAddToCart} className="btn-luxury w-full">
                  Add to Bag
                </button>

                {added && (
                  <p className="text-xs tracking-widest uppercase text-gold animate-fade-in">
                    Added to your bag
                  </p>
                )}
              </div>
            )}

            <div className="mt-12 border-t border-gray-100 pt-8 space-y-0">
              {ACCORDION_ITEMS.map((item) => (
                <div key={item.id} className="border-b border-gray-100">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
                    className="w-full flex items-center justify-between py-5 text-left transition-colors duration-500 hover:text-gold"
                  >
                    <span className="text-xs tracking-[0.2em] uppercase text-gray-900">
                      {item.title}
                    </span>
                    <span className="text-gray-400 text-lg transition-transform duration-500">
                      {openAccordion === item.id ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    className="accordion-panel"
                    style={{
                      maxHeight: openAccordion === item.id ? '120px' : '0',
                      opacity: openAccordion === item.id ? 1 : 0,
                    }}
                  >
                    <p className="pb-5 text-sm text-gray-500 font-light leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-24 sm:mt-32 pt-16 border-t border-gray-100">
            <span className="text-[10px] tracking-[0.35em] uppercase text-gold">Curated For You</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 mt-4 mb-12">
              Complete the Look
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
              {related.map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
