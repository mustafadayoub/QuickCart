import { useState } from 'react';

const CATEGORY_FALLBACKS = {
  Electronics:
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&auto=format&fit=crop&q=80',
  Fashion:
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop&q=80',
  'Home Decor':
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80',
  Accessories:
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
};

const DEFAULT_FALLBACK =
  'https://images.unsplash.com/photo-1441984904996-e0c44cac4c4e?w=800&auto=format&fit=crop&q=80';

const LuxuryImage = ({
  src,
  alt,
  category,
  className = '',
  containerClassName = '',
  zoomOnHover = false,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  const handleError = () => {
    if (!failed) {
      setFailed(true);
      setImgSrc(CATEGORY_FALLBACKS[category] || DEFAULT_FALLBACK);
    }
  };

  return (
    <div className={`relative overflow-hidden bg-champagne ${containerClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-champagne via-white to-champagne animate-pulse" />
      )}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          zoomOnHover ? 'group-hover:scale-105' : ''
        } ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
};

export default LuxuryImage;
