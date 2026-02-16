import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  isOpen: false
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size } = action.payload;
      const existingItem = state.items.find(
        item => item.id === product.id && item.size === size
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          productId: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          image: product.image,
          size: size,
          quantity: 1
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => 
        !(item.productId === action.payload.productId && item.size === action.payload.size)
      );
    },
    updateQuantity: (state, action) => {
      const { productId, size, change } = action.payload;
      const item = state.items.find(
        item => item.productId === productId && item.size === size
      );
      if (item) {
        item.quantity = Math.max(1, item.quantity + change);
      }
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    }
  }
});

export const { 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  openCart, 
  closeCart, 
  toggleCart 
} = cartSlice.actions;

export default cartSlice.reducer;
