require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for seeding');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    console.log('Data cleared');

    // Create admin user
    const admin = await User.create({
      name: 'Flash Admin',
      email: 'admin@flashstore.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Admin user created:', admin.email);

    // Create demo user
    const user = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      phone: '+91 9876543210',
      address: {
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        country: 'India',
      },
    });
    console.log('Demo user created:', user.email);

    // Create products
    const products = await Product.insertMany([
      // Apple Products
      {
        name: 'iPhone 15 Pro Silicone Case - Midnight Black',
        brand: 'Apple',
        category: 'Phone Covers',
        price: 1499,
        description: 'Premium silicone case for iPhone 15 Pro. Soft-touch finish with microfiber interior. MagSafe compatible.',
        images: ['/images/iphone15-pro-case.jpg'],
        stock: 150,
        rating: 4.5,
        numReviews: 45,
        isFeatured: true,
      },
      {
        name: 'MagSafe Charger - White',
        brand: 'Apple',
        category: 'Chargers',
        price: 2999,
        description: 'Official Apple MagSafe wireless charger. Fast 15W charging for iPhone 12 and later.',
        images: ['/images/magsafe-charger.jpg'],
        stock: 80,
        rating: 4.7,
        numReviews: 120,
        isFeatured: true,
      },
      {
        name: 'Lightning to USB-C Cable (1m)',
        brand: 'Apple',
        category: 'Cables',
        price: 999,
        description: 'Original Apple Lightning cable with USB-C connector. Supports fast charging and data sync.',
        images: ['/images/lightning-cable.jpg'],
        stock: 200,
        rating: 4.3,
        numReviews: 89,
      },

      // Samsung Products
      {
        name: 'Galaxy S24 Ultra Clear Case',
        brand: 'Samsung',
        category: 'Phone Covers',
        price: 1299,
        description: 'Crystal clear case for Galaxy S24 Ultra. Anti-yellowing technology, shows off your phone\'s design.',
        images: ['/images/s24-ultra-case.jpg'],
        stock: 120,
        rating: 4.4,
        numReviews: 67,
        isFeatured: true,
      },
      {
        name: 'Samsung 45W Fast Charger',
        brand: 'Samsung',
        category: 'Chargers',
        price: 1999,
        description: 'Official Samsung 45W Super Fast Charger. USB-C PD technology for ultra-fast charging.',
        images: ['/images/samsung-45w-charger.jpg'],
        stock: 100,
        rating: 4.6,
        numReviews: 156,
      },
      {
        name: 'Galaxy S24 Flip Cover - Navy Blue',
        brand: 'Samsung',
        category: 'Phone Covers',
        price: 1799,
        description: 'Premium leather flip cover with card slot. Auto wake/sleep function. Full screen protection.',
        images: ['/images/s24-flip-cover.jpg'],
        stock: 75,
        rating: 4.2,
        numReviews: 34,
      },

      // OnePlus Products
      {
        name: 'OnePlus 12 Bumper Case - Black',
        brand: 'OnePlus',
        category: 'Phone Covers',
        price: 899,
        description: 'Slim bumper case with TPU edges. Raised bezels for screen and camera protection. Grip-friendly design.',
        images: ['/images/op12-bumper.jpg'],
        stock: 180,
        rating: 4.3,
        numReviews: 52,
      },
      {
        name: 'OnePlus Bullets Z2 Wireless Earphones',
        brand: 'OnePlus',
        category: 'Earphones',
        price: 1499,
        description: 'Wireless neckband earphones with 30 hours battery life. Fast charge: 10 min = 20 hours. Bass Boost technology.',
        images: ['/images/bullets-z2.jpg'],
        stock: 150,
        rating: 4.5,
        numReviews: 210,
        isFeatured: true,
      },

      // Xiaomi Products
      {
        name: 'Redmi Note 13 Back Cover - Matte Black',
        brand: 'Xiaomi',
        category: 'Phone Covers',
        price: 399,
        description: 'Matte finish back cover for Redmi Note 13. Anti-fingerprint coating with precise cutouts.',
        images: ['/images/redmi-note13-cover.jpg'],
        stock: 250,
        rating: 4.1,
        numReviews: 78,
      },
      {
        name: 'Xiaomi 33W SonicCharge Adapter',
        brand: 'Xiaomi',
        category: 'Chargers',
        price: 799,
        description: 'Compact 33W fast charger with Smart IC. Compatible with all USB-C devices.',
        images: ['/images/xiaomi-33w.jpg'],
        stock: 200,
        rating: 4.4,
        numReviews: 95,
      },

      // Realme Products
      {
        name: 'Realme 12 Pro Designer Case - Space Blue',
        brand: 'Realme',
        category: 'Phone Covers',
        price: 599,
        description: 'Premium designer case with unique patterns. Dual-layer protection with soft inner shell.',
        images: ['/images/realme-12pro-case.jpg'],
        stock: 140,
        rating: 4.2,
        numReviews: 43,
      },
      {
        name: 'Realme Buds T100 True Wireless',
        brand: 'Realme',
        category: 'Earphones',
        price: 1199,
        description: 'TWS earbuds with 36 hours total battery. AI ENC for clear calls. Bass Boost+ mode.',
        images: ['/images/buds-t100.jpg'],
        stock: 160,
        rating: 4.3,
        numReviews: 145,
      },

      // Vivo Products
      {
        name: 'Vivo V30 Liquid Silicone Case',
        brand: 'Vivo',
        category: 'Phone Covers',
        price: 699,
        description: 'Liquid silicone gel case with smooth touch. Anti-scratch and anti-fingerprint. Multiple colors.',
        images: ['/images/vivo-v30-case.jpg'],
        stock: 130,
        rating: 4.1,
        numReviews: 28,
      },

      // Oppo Products
      {
        name: 'Oppo Reno 11 Armor Case',
        brand: 'Oppo',
        category: 'Phone Covers',
        price: 799,
        description: 'Military-grade protection case. Reinforced corners for drop protection. Built-in kickstand.',
        images: ['/images/oppo-reno11-armor.jpg'],
        stock: 110,
        rating: 4.4,
        numReviews: 39,
      },

      // Google Pixel Products
      {
        name: 'Google Pixel 8 Fabric Case - Charcoal',
        brand: 'Google Pixel',
        category: 'Phone Covers',
        price: 1999,
        description: 'Official Google fabric case. Premium woven material with microfiber lining. Supports wireless charging.',
        images: ['/images/pixel8-fabric.jpg'],
        stock: 60,
        rating: 4.6,
        numReviews: 87,
        isFeatured: true,
      },
      {
        name: 'USB-C to USB-C Cable (2m) - White',
        brand: 'Google Pixel',
        category: 'Cables',
        price: 799,
        description: 'High-quality USB-C cable supporting 60W PD fast charging. Durable braided design.',
        images: ['/images/usb-c-cable.jpg'],
        stock: 180,
        rating: 4.4,
        numReviews: 62,
      },

      // Universal Products
      {
        name: 'PopSocket PopGrip - Marble Design',
        brand: 'Universal',
        category: 'PopSockets',
        price: 499,
        description: 'Stylish phone grip and stand. Swappable top, repositionable adhesive. Works with all phones.',
        images: ['/images/popsocket-marble.jpg'],
        stock: 300,
        rating: 4.5,
        numReviews: 189,
        isFeatured: true,
      },
      {
        name: 'Metal Ring Holder - Rose Gold',
        brand: 'Universal',
        category: 'Ring Holders',
        price: 299,
        description: 'Premium metal ring holder with 360° rotation. Strong adhesive backing. Works with magnetic car mounts.',
        images: ['/images/ring-holder.jpg'],
        stock: 400,
        rating: 4.2,
        numReviews: 156,
      },
      {
        name: 'Car Phone Mount - Air Vent Clip',
        brand: 'Universal',
        category: 'Phone Stands',
        price: 699,
        description: 'Universal car phone mount with strong grip. 360° rotation, easy one-hand operation. Fits 4-7 inch phones.',
        images: ['/images/car-mount.jpg'],
        stock: 150,
        rating: 4.3,
        numReviews: 98,
      },
      {
        name: 'Universal Tempered Glass Screen Protector (2 Pack)',
        brand: 'Universal',
        category: 'Screen Protectors',
        price: 399,
        description: '9H hardness tempered glass. Anti-scratch, anti-fingerprint. Easy bubble-free installation kit included.',
        images: ['/images/tempered-glass.jpg'],
        stock: 500,
        rating: 4.4,
        numReviews: 267,
      },
      {
        name: 'Desktop Phone Stand - Aluminum',
        brand: 'Universal',
        category: 'Phone Stands',
        price: 599,
        description: 'Premium aluminum desktop stand. Adjustable angle, anti-slip base. Works with phones and tablets.',
        images: ['/images/desktop-stand.jpg'],
        stock: 120,
        rating: 4.6,
        numReviews: 74,
      },
      {
        name: 'PopSocket Phone Grip - Solid Black',
        brand: 'Universal',
        category: 'PopSockets',
        price: 399,
        description: 'Classic PopSocket grip in solid black. Expands for grip, collapses flat. Swappable design.',
        images: ['/images/popsocket-black.jpg'],
        stock: 350,
        rating: 4.3,
        numReviews: 145,
      },
      {
        name: 'Wireless Charging Pad - 15W',
        brand: 'Universal',
        category: 'Chargers',
        price: 1199,
        description: 'Universal 15W wireless charging pad. LED indicator, slim design. Compatible with all Qi-enabled devices.',
        images: ['/images/wireless-pad.jpg'],
        stock: 100,
        rating: 4.5,
        numReviews: 112,
      },
      {
        name: 'Braided USB-C Cable Pack (3ft, 6ft, 10ft)',
        brand: 'Universal',
        category: 'Cables',
        price: 699,
        description: 'Set of 3 braided USB-C cables in different lengths. 100W PD support, durable and tangle-free.',
        images: ['/images/cable-pack.jpg'],
        stock: 180,
        rating: 4.5,
        numReviews: 89,
      },
    ]);

    console.log(`${products.length} products created`);

    console.log('\n=== SEEDING COMPLETE ===');
    console.log('Admin Login: admin@flashstore.com / admin123');
    console.log('User Login: john@example.com / user123');
    console.log('========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
