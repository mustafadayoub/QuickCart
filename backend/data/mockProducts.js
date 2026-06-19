const CATEGORY_FALLBACKS = {
  Electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&auto=format&fit=crop&q=80',
  Fashion: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&auto=format&fit=crop&q=80',
  'Home Decor': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80',
  Accessories: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
};

const DEFAULT_FALLBACK =
  'https://images.unsplash.com/photo-1441984904996-e0c44cac4c4e?w=800&auto=format&fit=crop&q=80';

const mockProducts = [
  {
    name: 'Aura Pro Wireless Headphones',
    description:
      'Studio-grade noise cancellation encased in brushed aluminum. 40-hour battery life with adaptive sound profiling for the discerning listener.',
    price: 349.99,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 18,
  },
  {
    name: 'Nexus Smart Watch Series X',
    description:
      'Titanium case with sapphire crystal display. Health monitoring, GPS, and seamless ecosystem integration in an impossibly thin profile.',
    price: 499.0,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 12,
  },
  {
    name: 'Lumina 4K Cinema Projector',
    description:
      'Transform any space into a private screening room. Native 4K resolution with HDR10+ and whisper-quiet thermal engineering.',
    price: 1299.0,
    image:
      'https://images.unsplash.com/photo-1593359677877-a4bb892178fb?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 8,
  },
  {
    name: 'Cipher Mechanical Keyboard',
    description:
      'Hand-lubricated linear switches on a solid brass plate. Programmable RGB with per-key actuation for the ultimate typing experience.',
    price: 189.99,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 25,
  },
  {
    name: 'Pulse Portable Speaker',
    description:
      '360° omnidirectional sound in a sculptural ceramic enclosure. IPX7 waterproof with 24-hour playback and wireless daisy-chaining.',
    price: 229.0,
    image:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 30,
  },
  {
    name: 'Vision Pro Tablet',
    description:
      "11-inch OLED display with stylus support and all-day battery. The creative professional's canvas, reimagined.",
    price: 799.99,
    image:
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
    category: 'Electronics',
    stock: 15,
  },
  {
    name: 'Meridian Cashmere Overcoat',
    description:
      'Double-faced Mongolian cashmere in charcoal. Unstructured shoulders and horn buttons — timeless elegance for the modern gentleman.',
    price: 890.0,
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 10,
  },
  {
    name: 'Silk Route Evening Dress',
    description:
      'Bias-cut Italian silk with hand-finished seams. A silhouette that moves with you — refined, effortless, unforgettable.',
    price: 620.0,
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 14,
  },
  {
    name: 'Artisan Leather Oxford',
    description:
      'Full-grain calfskin hand-stitched on a Goodyear welt sole. Patina develops beautifully with wear — a shoe that tells your story.',
    price: 445.0,
    image:
      'https://images.unsplash.com/photo-1614252238956-69c3a680bf41?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 20,
  },
  {
    name: 'Lunar Phase Silk Scarf',
    description:
      'Screen-printed on the finest mulberry silk. An accessory that elevates any ensemble with understated artistry.',
    price: 185.0,
    image:
      'https://images.unsplash.com/photo-1601924994987-69e10d2c37f6?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 35,
  },
  {
    name: 'Velocity Performance Runner',
    description:
      'Engineered mesh upper with carbon fiber plate. Responsive cushioning meets avant-garde design for the urban athlete.',
    price: 275.0,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 28,
  },
  {
    name: 'Heritage Denim Jacket',
    description:
      '14oz Japanese selvedge denim, rope-dyed and sanforized. Raw construction that ages into a one-of-a-kind piece.',
    price: 320.0,
    image:
      'https://images.unsplash.com/photo-1576995853123-5a10305d93d0?w=800&auto=format&fit=crop&q=80',
    category: 'Fashion',
    stock: 16,
  },
  {
    name: 'Sculptural Arc Floor Lamp',
    description:
      'Brushed brass arc with hand-blown opal glass shade. A statement piece that casts warm, diffused light across any room.',
    price: 560.0,
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 11,
  },
  {
    name: 'Marble & Walnut Coffee Table',
    description:
      'Carrara marble top on solid American walnut base. Minimal geometry meets natural materiality.',
    price: 780.0,
    image:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 7,
  },
  {
    name: 'Artisan Ceramic Vase Set',
    description:
      'Hand-thrown stoneware with reactive glaze finish. Three complementary forms for curated botanical displays.',
    price: 145.0,
    image:
      'https://images.unsplash.com/photo-1578500494197-9f246fe81601?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 22,
  },
  {
    name: 'Linen Cloud Sofa Throw',
    description:
      'Belgian flax linen in natural oatmeal. Pre-washed for supreme softness — the perfect layer of quiet luxury.',
    price: 195.0,
    image:
      'https://images.unsplash.com/photo-1616627548454-8745f8ad953e?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 40,
  },
  {
    name: 'Monolith Bookend Pair',
    description:
      'Cast concrete with brass inlay accents. Functional sculpture for the thoughtfully curated bookshelf.',
    price: 89.0,
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 50,
  },
  {
    name: 'Noir Scented Candle Collection',
    description:
      'Three signature fragrances in hand-poured soy wax. Oud, fig, and amber notes housed in matte black vessels.',
    price: 68.0,
    image:
      'https://images.unsplash.com/photo-1603006905394-0704eee52400?w=800&auto=format&fit=crop&q=80',
    category: 'Home Decor',
    stock: 60,
  },
  {
    name: 'Vanguard Leather Weekender',
    description:
      'Vegetable-tanned leather with solid brass hardware. The quintessential travel companion — rugged yet refined.',
    price: 520.0,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 15,
  },
  {
    name: 'Prism Aviator Sunglasses',
    description:
      'Titanium frame with polarized CR-39 lenses. UV400 protection in a silhouette that transcends seasons.',
    price: 295.0,
    image:
      'https://images.unsplash.com/photo-1572635196233-8f11f754b2eb?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 24,
  },
  {
    name: 'Continental Slim Wallet',
    description:
      'Croc-embossed leather with RFID blocking. Holds 8 cards and cash in a profile thinner than your phone.',
    price: 165.0,
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 45,
  },
  {
    name: 'Horizon Canvas Tote',
    description:
      'Waxed canvas with leather trim and magnetic closure. From boardroom to beach — effortlessly versatile.',
    price: 210.0,
    image:
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 32,
  },
  {
    name: 'Sterling Chain Bracelet',
    description:
      '925 sterling silver Cuban link chain. Hand-polished to a mirror finish — subtle power on the wrist.',
    price: 380.0,
    image:
      'https://images.unsplash.com/photo-1611591434247-4444a4d7832e?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 18,
  },
  {
    name: 'Nomad Travel Organizer',
    description:
      'Full-grain leather roll with dedicated compartments for passport, cards, and cables. Travel, organized beautifully.',
    price: 135.0,
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d12836?w=800&auto=format&fit=crop&q=80',
    category: 'Accessories',
    stock: 38,
  },
];

module.exports = mockProducts;
module.exports.CATEGORY_FALLBACKS = CATEGORY_FALLBACKS;
module.exports.DEFAULT_FALLBACK = DEFAULT_FALLBACK;
