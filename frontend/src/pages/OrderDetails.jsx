import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import LuxuryImage from '../components/LuxuryImage';
import LuxuryCard from '../components/LuxuryCard';
import PageHeader from '../components/PageHeader';

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderAPI
      .getById(id)
      .then(setOrder)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="page-container flex justify-center py-24">
        <div className="w-8 h-8 border border-gray-200 border-t-charcoal rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <LuxuryCard className="text-center max-w-md mx-auto">
          <p className="text-sm text-red-600/80">{error}</p>
        </LuxuryCard>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="page-container">
      <Link
        to="/orders"
        className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-gray-400 hover:text-charcoal transition-colors duration-500 mb-10"
      >
        ← Back to Orders
      </Link>

      <PageHeader
        label="Order Confirmation"
        title={`Order #${order._id.slice(-8)}`}
        subtitle={`Placed on ${new Date(order.createdAt).toLocaleString()}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-0 divide-y divide-gray-100 border-t border-gray-100">
          {order.orderItems.map((item, index) => (
            <div key={index} className="py-6 flex items-center gap-6">
              <div className="w-20 shrink-0">
                <LuxuryImage
                  src={item.image}
                  alt={item.name}
                  category="Accessories"
                  containerClassName="aspect-square"
                />
              </div>
              <div className="flex-1">
                <p className="font-serif text-lg text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500 mt-1 font-light">
                  Qty {item.quantity} × ${item.price.toFixed(2)}
                </p>
              </div>
              <span className="font-serif text-lg">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <LuxuryCard>
            <div className="space-y-6 text-sm">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-2">Status</p>
                <p className="text-gray-900 capitalize">{order.status}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-2">Payment</p>
                <p className="text-gray-900">{order.isPaid ? 'Confirmed (Dummy)' : 'Pending'}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400 mb-2">Shipping</p>
                <p className="text-gray-900 font-light leading-relaxed">
                  {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                  {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                </p>
              </div>
            </div>

            <div className="divider-gold my-8" />

            <div className="flex justify-between items-center">
              <span className="text-xs tracking-[0.2em] uppercase">Total</span>
              <span className="font-serif text-2xl">${order.totalPrice.toFixed(2)}</span>
            </div>
          </LuxuryCard>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
