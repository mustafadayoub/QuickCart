import { Link } from 'react-router-dom';
import LuxuryImage from './LuxuryImage';
import useScrollFadeIn from '../hooks/useScrollFadeIn';

const ProductCard = ({ product, variant = 'default' }) => {
  const { ref, isVisible } = useScrollFadeIn();
  const isWide = variant === 'wide';

  return (
    <article
      ref={ref}
      className={`scroll-fade group ${isVisible ? 'visible' : ''} ${
        isWide ? 'col-span-1 sm:col-span-2' : ''
      }`}
    >
      <Link to={`/products/${product._id}`} className="block">
        <LuxuryImage
          src={product.image}
          alt={product.name}
          category={product.category}
          zoomOnHover
          containerClassName={`${isWide ? 'aspect-[21/9] sm:aspect-[2/1]' : 'aspect-[3/4]'}`}
        />

        <div className={`pt-6 ${isWide ? 'sm:flex sm:items-end sm:justify-between sm:gap-8' : ''}`}>
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
              {product.category}
            </span>
            <h3 className="font-serif text-lg sm:text-xl text-gray-900 mt-2 leading-snug group-hover:text-gold transition-colors duration-500">
              {product.name}
            </h3>
            {isWide && (
              <p className="mt-2 text-sm text-gray-500 font-light leading-relaxed line-clamp-2 max-w-lg hidden sm:block">
                {product.description}
              </p>
            )}
          </div>
          <p className={`font-serif text-lg text-gray-900 ${isWide ? 'sm:shrink-0 mt-2 sm:mt-0' : 'mt-3'}`}>
            ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </Link>
    </article>
  );
};

export default ProductCard;
