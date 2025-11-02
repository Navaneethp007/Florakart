import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  cartItems: [],
  
  // Add item to cart
  addToCart: (product) => {
    const { cartItems } = get();
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      set({
        cartItems: cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({
        cartItems: [...cartItems, { ...product, quantity: 1 }],
      });
    }
  },
  
  // Remove item from cart
  removeFromCart: (productId) => {
    set({
      cartItems: get().cartItems.filter(item => item.id !== productId),
    });
  },
  
  // Update quantity
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    
    set({
      cartItems: get().cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ),
    });
  },
  
  // Increment quantity
  incrementQuantity: (productId) => {
    set({
      cartItems: get().cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    });
  },
  
  // Decrement quantity
  decrementQuantity: (productId) => {
    const item = get().cartItems.find(i => i.id === productId);
    if (item && item.quantity > 1) {
      set({
        cartItems: get().cartItems.map(i =>
          i.id === productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      });
    } else {
      get().removeFromCart(productId);
    }
  },
  
  // Clear cart
  clearCart: () => {
    set({ cartItems: [] });
  },
  
  // Get cart total
  getCartTotal: () => {
    return get().cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
  
  // Get cart count
  getCartCount: () => {
    return get().cartItems.reduce(
      (count, item) => count + item.quantity,
      0
    );
  },
}));

export default useCartStore;