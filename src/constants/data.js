export const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    rating: 4.5,
    image: require('../assets/images/1.jpg'),
    category: 'Electronics',
    stock: 15,
    brand: 'AudioTech',
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    description: 'Track your fitness goals with this advanced smartwatch. Features heart rate monitoring, GPS, and sleep tracking.',
    price: 199.99,
    rating: 4.2,
    image: require('../assets/images/2.jpg'),
    category: 'Electronics',
    stock: 23,
    brand: 'FitGear',
  },
  {
    id: 3,
    name: 'Portable Bluetooth Speaker',
    description: 'Compact and powerful portable speaker with 12-hour battery life. Water-resistant and perfect for outdoor adventures.',
    price: 89.99,
    rating: 4.7,
    image: require('../assets/images/3.png'),
    category: 'Electronics',
    stock: 8,
    brand: 'SoundWave',
  },
  {
    id: 4,
    name: 'Ergonomic Office Chair',
    description: 'Comfortable ergonomic chair designed for long working hours. Adjustable height and lumbar support.',
    price: 349.99,
    rating: 4.6,
    image: require('../assets/images/1.jpg'),
    category: 'Furniture',
    stock: 5,
    brand: 'ErgoComfort',
  },
  {
    id: 5,
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with customizable keys. Perfect for gamers and typists.',
    price: 129.99,
    rating: 4.4,
    image: require('../assets/images/2.jpg'),
    category: 'Electronics',
    stock: 12,
    brand: 'GamePro',
  },
  {
    id: 6,
    name: 'USB-C Charging Hub',
    description: 'Multi-port USB-C hub with fast charging capability. Supports multiple devices simultaneously.',
    price: 59.99,
    rating: 4.3,
    image: require('../assets/images/3.png'),
    category: 'Accessories',
    stock: 30,
    brand: 'TechConnect',
  },
];

export const BANNER_IMAGES = [
  require('../assets/images/banner1.png'),
  require('../assets/images/banner2.png'),
  require('../assets/images/banner3.png'),
];

export const CATEGORIES = [
  { id: 1, name: 'All', icon: 'th-large' },
  { id: 2, name: 'Electronics', icon: 'laptop' },
  { id: 3, name: 'Furniture', icon: 'couch' },
  { id: 4, name: 'Accessories', icon: 'plug' },
];

export const TAX_RATES = {
  GST: 0.18, // 18%
  CGST: 0.09, // 9%
  SGST: 0.09, // 9%
};

export const DELIVERY_CHARGE = 20;