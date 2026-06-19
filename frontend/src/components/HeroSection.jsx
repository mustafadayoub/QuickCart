import { Link } from 'react-router-dom';

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-end overflow-hidden bg-jet">
    <div className="absolute inset-0 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&auto=format&fit=crop&q=80"
        alt="Luxury collection"
        className="w-full h-full object-cover opacity-50 ken-burns"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-jet via-jet/50 to-jet/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-jet/90 via-jet/30 to-transparent" />
    </div>

    <div className="relative w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-28 lg:pb-36">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8 animate-fade-in">
          <span className="inline-block text-[10px] tracking-[0.35em] uppercase text-gold mb-8">
            Spring / Summer 2026
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-normal text-white leading-[1.02] tracking-tight">
            The Art of
            <br />
            <em className="italic text-champagne">Refined</em> Living
          </h1>
        </div>

        <div className="lg:col-span-4 animate-fade-in animate-delay-200">
          <p className="text-sm sm:text-base text-white/60 font-light leading-relaxed tracking-wide mb-10 max-w-sm">
            An curated selection of exceptional pieces — where craftsmanship meets contemporary elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#collection" className="btn-luxury !bg-white !text-charcoal !border-white hover:!bg-charcoal hover:!text-white hover:!border-charcoal text-center">
              Explore Collection
            </a>
            <Link to="/register" className="btn-luxury-outline !text-white !border-white/40 hover:!bg-white hover:!text-charcoal text-center">
              Join Us
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-3 animate-fade-in animate-delay-400">
        <span className="text-[10px] tracking-[0.35em] uppercase text-white/30">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </div>
  </section>
);

export default HeroSection;
