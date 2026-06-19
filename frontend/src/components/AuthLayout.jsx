import { Link } from 'react-router-dom';

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&q=80';

const AuthLayout = ({
  title,
  subtitle,
  children,
  footerText,
  footerLink,
  footerLinkLabel,
}) => (
  <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
    {/* Left — cinematic panel */}
    <div className="relative hidden lg:block overflow-hidden bg-charcoal">
      <img
        src={AUTH_IMAGE}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105 animate-hero-reveal"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal/60 via-charcoal/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/20" />

      <div className="relative h-full flex flex-col justify-between p-12 xl:p-16">
        <Link
          to="/"
          className="font-serif text-2xl text-white tracking-tight hover:text-champagne transition-colors duration-500"
        >
          QuickCart
        </Link>

        <div className="animate-fade-in animate-delay-200">
          <p className="text-[10px] tracking-[0.35em] uppercase text-white/40 mb-6">
            Members Only
          </p>
          <h2 className="font-serif text-4xl xl:text-5xl text-white font-normal leading-[1.15] tracking-tight">
            Where refinement
            <br />
            <em className="italic text-champagne">meets</em> access.
          </h2>
        </div>

        <p className="text-xs tracking-widest uppercase text-white/30">
          Est. 2026
        </p>
      </div>
    </div>

    {/* Right — form panel */}
    <div className="relative flex flex-col min-h-screen bg-white">
      {/* Mobile header */}
      <div className="lg:hidden px-8 pt-8 pb-4">
        <Link
          to="/"
          className="font-serif text-xl text-gray-900 tracking-tight"
        >
          QuickCart
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-8 sm:px-16 xl:px-24 py-12 lg:py-0">
        <div className="w-full max-w-sm animate-fade-in">
          <div className="mb-12">
            <h1 className="font-serif text-3xl sm:text-4xl text-gray-900 tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 text-sm text-gray-400 font-light tracking-wide leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {children}

          {footerText && footerLink && (
            <p className="mt-12 text-center text-xs text-gray-400 tracking-wide">
              {footerText}{' '}
              <Link
                to={footerLink}
                className="text-gray-900 uppercase tracking-widest text-[10px] border-b border-gray-300 hover:border-charcoal transition-colors duration-500"
              >
                {footerLinkLabel}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
