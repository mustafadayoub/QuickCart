import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = (path) =>
    `nav-link-luxury ${location.pathname === path ? 'active' : ''}`;

  return (
    <nav
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-500 ${
        scrolled ? 'border-gray-200 shadow-sm' : 'border-gray-100'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl text-gray-900 tracking-tight hover:text-gold transition-colors duration-500"
          >
            QuickCart
          </Link>

          <div className="flex items-center gap-6 sm:gap-8">
            <Link to="/" className={navClass('/')}>
              Collection
            </Link>

            <Link to="/cart" className={`relative ${navClass('/cart')}`}>
              Bag
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-4 flex items-center justify-center w-4 h-4 text-[9px] font-medium text-white bg-charcoal">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link to="/orders" className={`hidden sm:inline ${navClass('/orders')}`}>
                  Orders
                </Link>
                {user.isAdmin && (
                  <Link to="/admin/products" className={`hidden md:inline ${navClass('/admin/products')}`}>
                    Admin
                  </Link>
                )}
                <button onClick={logout} className="btn-ghost-luxury">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className={navClass('/login')}>
                  Sign In
                </Link>
                <Link to="/register" className="btn-luxury !py-2.5 !px-5 !text-[10px]">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
