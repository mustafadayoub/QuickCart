import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';
import PageHeader from '../components/PageHeader';
import LuxuryCard from '../components/LuxuryCard';

const statusStyle = {
  pending: 'text-gray-500',
  processing: 'text-gray-900',
  shipped: 'text-gray-900',
  delivered: 'text-gold',
  cancelled: 'text-red-500',
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    orderAPI
      .getMyOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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

  return (
    <div className="page-container">
      <PageHeader label="Account" title="Your Orders" subtitle="Track and review your purchases" />

      {orders.length === 0 ? (
        <LuxuryCard className="text-center py-16">
          <p className="font-serif text-xl text-gray-900">No orders yet</p>
          <Link to="/" className="btn-luxury mt-8 inline-flex">Start Shopping</Link>
        </LuxuryCard>
      ) : (
        <div className="space-y-0 divide-y divide-gray-100 border-t border-gray-100">
          {orders.map((order) => (
            <div
              key={order._id}
              className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in"
            >
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
                  Order #{order._id.slice(-8)}
                </p>
                <p className="font-serif text-xl text-gray-900 mt-2">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-sm text-gray-500 mt-1 font-light">
                  {order.orderItems.length} {order.orderItems.length === 1 ? 'piece' : 'pieces'}
                </p>
              </div>
              <div className="flex items-center gap-8">
                <span className={`text-[10px] tracking-[0.2em] uppercase ${statusStyle[order.status] || 'text-gray-500'}`}>
                  {order.status}
                </span>
                <span className="font-serif text-xl">${order.totalPrice.toFixed(2)}</span>
                <Link to={`/orders/${order._id}`} className="btn-luxury-outline !py-2 !px-5 !text-[10px]">
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
