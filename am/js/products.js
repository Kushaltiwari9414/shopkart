// ===================== PRODUCT DATA =====================
// Using emoji-based placeholder thumbnails (no external images needed)

const PRODUCTS = [
  // ---------- ELECTRONICS ----------
  { id: 'e1', category: 'electronics', name: 'Wireless Over-Ear Headphones', emoji: '🎧', price: 2499, oldPrice: 4999, rating: 4.3, reviews: 1284, badge: '50% off' },
  { id: 'e2', category: 'electronics', name: '27" 4K UHD Monitor', emoji: '🖥️', price: 18999, oldPrice: 23999, rating: 4.5, reviews: 642, badge: null },
  { id: 'e3', category: 'electronics', name: 'Smart Watch Series X', emoji: '⌚', price: 3299, oldPrice: 5999, rating: 4.1, reviews: 2310, badge: '45% off' },
  { id: 'e4', category: 'electronics', name: 'Portable Bluetooth Speaker', emoji: '🔊', price: 1599, oldPrice: 2299, rating: 4.4, reviews: 891, badge: null },
  { id: 'e5', category: 'electronics', name: 'Mechanical Gaming Keyboard', emoji: '⌨️', price: 2899, oldPrice: 3599, rating: 4.6, reviews: 455, badge: null },
  { id: 'e6', category: 'electronics', name: 'Wireless Mouse', emoji: '🖱️', price: 699, oldPrice: 999, rating: 4.2, reviews: 1023, badge: null },
  { id: 'e7', category: 'electronics', name: 'Laptop Backpack 15.6"', emoji: '🎒', price: 1299, oldPrice: 1899, rating: 4.5, reviews: 738, badge: null },
  { id: 'e8', category: 'electronics', name: 'Power Bank 20000mAh', emoji: '🔋', price: 1199, oldPrice: 1799, rating: 4.3, reviews: 1567, badge: '33% off' },

  // ---------- FASHION ----------
  { id: 'f1', category: 'fashion', name: "Men's Casual Cotton Shirt", emoji: '👔', price: 899, oldPrice: 1499, rating: 4.2, reviews: 312, badge: '40% off' },
  { id: 'f2', category: 'fashion', name: "Women's Summer Floral Dress", emoji: '👗', price: 1199, oldPrice: 1999, rating: 4.4, reviews: 567, badge: null },
  { id: 'f3', category: 'fashion', name: 'Running Sneakers', emoji: '👟', price: 2199, oldPrice: 3499, rating: 4.5, reviews: 1890, badge: '37% off' },
  { id: 'f4', category: 'fashion', name: 'Classic Leather Wallet', emoji: '👛', price: 599, oldPrice: 999, rating: 4.1, reviews: 245, badge: null },
  { id: 'f5', category: 'fashion', name: 'Denim Jacket', emoji: '🧥', price: 1799, oldPrice: 2799, rating: 4.3, reviews: 423, badge: null },
  { id: 'f6', category: 'fashion', name: 'Aviator Sunglasses', emoji: '🕶️', price: 799, oldPrice: 1299, rating: 4.0, reviews: 198, badge: null },
  { id: 'f7', category: 'fashion', name: 'Formal Analog Watch', emoji: '⌚', price: 1599, oldPrice: 2499, rating: 4.4, reviews: 356, badge: null },
  { id: 'f8', category: 'fashion', name: 'Cotton Polo T-Shirt', emoji: '👕', price: 449, oldPrice: 699, rating: 4.2, reviews: 612, badge: null },

  // ---------- HOME & KITCHEN ----------
  { id: 'h1', category: 'home', name: 'Non-Stick Cookware Set (5pc)', emoji: '🍳', price: 1899, oldPrice: 2999, rating: 4.5, reviews: 723, badge: '36% off' },
  { id: 'h2', category: 'home', name: 'Electric Kettle 1.8L', emoji: '☕', price: 899, oldPrice: 1399, rating: 4.3, reviews: 1102, badge: null },
  { id: 'h3', category: 'home', name: 'Memory Foam Pillow Set', emoji: '🛏️', price: 1099, oldPrice: 1799, rating: 4.4, reviews: 489, badge: null },
  { id: 'h4', category: 'home', name: 'LED Desk Lamp', emoji: '💡', price: 699, oldPrice: 999, rating: 4.2, reviews: 345, badge: null },
  { id: 'h5', category: 'home', name: 'Ceramic Dinner Set (16pc)', emoji: '🍽️', price: 2299, oldPrice: 3499, rating: 4.6, reviews: 267, badge: null },
  { id: 'h6', category: 'home', name: 'Cotton Bedsheet Set', emoji: '🛌', price: 1299, oldPrice: 1999, rating: 4.3, reviews: 534, badge: null },
  { id: 'h7', category: 'home', name: 'Stainless Steel Knife Set', emoji: '🔪', price: 1499, oldPrice: 2199, rating: 4.5, reviews: 410, badge: null },
  { id: 'h8', category: 'home', name: 'Aroma Diffuser & Humidifier', emoji: '🪔', price: 999, oldPrice: 1599, rating: 4.1, reviews: 289, badge: null },

  // ---------- BOOKS ----------
  { id: 'b1', category: 'books', name: 'Atomic Habits', emoji: '📘', price: 399, oldPrice: 599, rating: 4.7, reviews: 5230, badge: null },
  { id: 'b2', category: 'books', name: 'The Psychology of Money', emoji: '📗', price: 349, oldPrice: 499, rating: 4.6, reviews: 3120, badge: null },
  { id: 'b3', category: 'books', name: 'Sapiens: A Brief History', emoji: '📙', price: 449, oldPrice: 699, rating: 4.5, reviews: 4012, badge: null },

  // ---------- BEAUTY ----------
  { id: 'be1', category: 'beauty', name: 'Vitamin C Face Serum', emoji: '🧴', price: 599, oldPrice: 899, rating: 4.3, reviews: 1234, badge: null },
  { id: 'be2', category: 'beauty', name: 'Herbal Shampoo & Conditioner', emoji: '🧼', price: 449, oldPrice: 699, rating: 4.2, reviews: 876, badge: null },
  { id: 'be3', category: 'beauty', name: 'Matte Lipstick Set', emoji: '💄', price: 699, oldPrice: 1099, rating: 4.4, reviews: 654, badge: null },
];

// Helper: get products by category
function getByCategory(cat, limit) {
  const list = PRODUCTS.filter(p => p.category === cat);
  return limit ? list.slice(0, limit) : list;
}

// Helper: format price in INR
function formatPrice(num) {
  return '₹' + num.toLocaleString('en-IN');
}

// Helper: render star rating
function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  let stars = '★'.repeat(fullStars);
  if (hasHalf) stars += '✬';
  stars += '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));
  return stars;
}
