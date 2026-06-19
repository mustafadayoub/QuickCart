import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import LuxuryImage from '../components/LuxuryImage';
import PageHeader from '../components/PageHeader';
import LuxuryCard from '../components/LuxuryCard';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <LuxuryCard className="text-center max-w-lg mx-auto py-16 sm:py-24 animate-fade-in">
          <p className="text-[10px] tracking-[0.35em] uppercase text-gray-400 mb-4">Your Bag</p>
          <h1 className="font-serif text-3xl text-gray-900">Currently Empty</h1>
          <p className="mt-4 text-sm text-gray-500 font-light tracking-wide">
            Discover our curated collection and find your next essential piece.
          </p>
          <Link to="/" className="btn-luxury mt-10 inline-flex">
            Explore Collection
          </Link>
        </LuxuryCard>
      </div>
    );
  }

  return (
    <div className="page-container">
      <PageHeader
        label="Your Selection"
        title="Shopping Bag"
        subtitle={`${cartItems.length} ${cartItems.length === 1 ? 'piece' : 'pieces'} awaiting checkout`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-2 space-y-0 divide-y divide-gray-100">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="py-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center animate-fade-in"
            >
              <Link to={`/products/${item._id}`} className="shrink-0 w-28 sm:w-32">
                <LuxuryImage
                  src={item.image}
                  alt={item.name}
                  category={item.category}
                  containerClassName="aspect-[3/4]"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item._id}`}
                  className="font-serif text-xl text-gray-900 hover:text-gold transition-colors duration-500"
                >
                  {item.name}
                </Link>
                <p className="mt-2 text-sm text-gray-500 font-light">
                  ${item.price.toFixed(2)} each
                </p>

                <div className="flex flex-wrap items-center gap-6 mt-6">
                  <div className="flex items-center border border-gray-200">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      className="w-10 h-10 hover:bg-champagne transition-colors duration-500"
                    >
                      −
                    </button>
                    <span className="w-10 text-center text-sm">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                      className="w-10 h-10 hover:bg-champagne transition-colors duration-500"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    className="text-[10px] tracking-[0.2em] uppercase text-gray-400 hover:text-charcoal transition-colors duration-500"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <p className="font-serif text-xl text-gray-900 shrink-0">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <LuxuryCard>
            <h2 className="text-[10px] tracking-[0.35em] uppercase text-gray-400 mb-8">Summary</h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="text-gray-900">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Shipping</span>
                <span className="text-gray-900">Complimentary</span>
              </div>
            </div>

            <div className="divider-gold my-8" />

            <div className="flex justify-between items-center mb-8">
              <span className="text-xs tracking-[0.2em] uppercase text-gray-900">Total</span>
              <span className="font-serif text-2xl text-gray-900">${cartTotal.toFixed(2)}</span>
            </div>

            <Link to="/checkout" className="btn-luxury w-full text-center">
              Proceed to Checkout
            </Link>
            <Link to="/" className="btn-ghost-luxury w-full justify-center mt-4">
              Continue Shopping
            </Link>
          </LuxuryCard>
        </div>
      </div>
    </div>
  );
};

export default Cart;
