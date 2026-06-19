import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import FloatingInput from '../components/FloatingInput';
import PageHeader from '../components/PageHeader';
import LuxuryCard from '../components/LuxuryCard';
import LuxuryImage from '../components/LuxuryImage';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!user) {
    return (
      <div className="page-container">
        <LuxuryCard className="text-center max-w-md mx-auto py-16">
          <h1 className="font-serif text-2xl text-gray-900">Sign In Required</h1>
          <p className="mt-4 text-sm text-gray-500 font-light">
            Please{' '}
            <Link to="/login" className="text-charcoal border-b border-gray-300 hover:border-charcoal transition-colors duration-500">
              sign in
            </Link>{' '}
            to complete your order.
          </p>
        </LuxuryCard>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="page-container">
        <LuxuryCard className="text-center max-w-md mx-auto py-16">
          <h1 className="font-serif text-2xl text-gray-900">Bag is Empty</h1>
          <Link to="/" className="btn-luxury mt-8 inline-flex">Continue Shopping</Link>
        </LuxuryCard>
      </div>
    );
  }

  const handleChange = (field) => (e) => {
    setAddress({ ...address, [field]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const order = await orderAPI.create({
        orderItems: cartItems.map((item) => ({
          product: item._id,
          quantity: item.quantity,
        })),
        shippingAddress: address,
      });
      clearCart();
      navigate(`/orders/${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <PageHeader
        label="Checkout"
        title="Complete Order"
        subtitle="Complimentary shipping on all orders. No payment gateway — dummy checkout for demonstration."
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8 animate-fade-in">
          <LuxuryCard>
            <h2 className="text-[10px] tracking-[0.35em] uppercase text-gray-400 mb-10">
              Shipping Address
            </h2>

            <div className="space-y-8">
              <FloatingInput id="address" label="Street Address" value={address.address} onChange={handleChange('address')} required />
              <FloatingInput id="city" label="City" value={address.city} onChange={handleChange('city')} required />
              <FloatingInput id="postalCode" label="Postal Code" value={address.postalCode} onChange={handleChange('postalCode')} required />
              <FloatingInput id="country" label="Country" value={address.country} onChange={handleChange('country')} required />
            </div>

            {error && (
              <p className="mt-6 text-xs tracking-wide text-red-600/80">{error}</p>
            )}

            <button type="submit" className="btn-luxury w-full mt-10" disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </LuxuryCard>
        </form>

        <div className="lg:col-span-2 lg:sticky lg:top-28 lg:self-start animate-fade-in animate-delay-200">
          <LuxuryCard>
            <h2 className="text-[10px] tracking-[0.35em] uppercase text-gray-400 mb-8">
              Order Summary
            </h2>

            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item._id} className="flex gap-4">
                  <div className="w-16 shrink-0">
                    <LuxuryImage
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      containerClassName="aspect-square"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 font-medium truncate">{item.name}</p>
                    <p className="text-xs text-gray-400 mt-1">Qty {item.quantity}</p>
                  </div>
                  <span className="text-sm text-gray-900 shrink-0">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="divider-gold my-8" />

            <div className="flex justify-between items-center">
              <span className="text-xs tracking-[0.2em] uppercase">Total</span>
              <span className="font-serif text-2xl">${cartTotal.toFixed(2)}</span>
            </div>
          </LuxuryCard>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
