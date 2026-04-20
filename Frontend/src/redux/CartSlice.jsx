import { createSlice } from "@reduxjs/toolkit";

// ================= GET USER =================
const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

// ================= LOAD CART =================
const loadCart = () => {
  const user = getUser();

  if (user?._id) {
    const savedCart = localStorage.getItem(`cart_${user._id}`);
    return savedCart ? JSON.parse(savedCart) : [];
  }

  return [];
};

// ================= SAVE CART =================
const saveCart = (cartItems) => {
  const user = getUser();

  if (user?._id) {
    localStorage.setItem(
      `cart_${user._id}`,
      JSON.stringify(cartItems)
    );
  }
};

const cartSlice = createSlice({
  name: "cart",

  // ✅ IMPORTANT CHANGE HERE
  initialState: {
    cartItems: loadCart(), // 🔥 LOAD ON START
  },

  reducers: {
    setCart: (state, action) => {
      state.cartItems = action.payload;
    },

    addToCart: (state, action) => {
      const item = action.payload;

      const exist = state.cartItems.find(
        (i) => i._id === item._id
      );

      if (exist) {
        exist.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }

      saveCart(state.cartItems);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload
      );

      saveCart(state.cartItems);
    },

    increaseQty: (state, action) => {
      const item = state.cartItems.find(
        (i) => i._id === action.payload
      );

      if (item) item.quantity += 1;

      saveCart(state.cartItems);
    },

    decreaseQty: (state, action) => {
      const item = state.cartItems.find(
        (i) => i._id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      saveCart(state.cartItems);
    },

    clearCart: (state) => {
      state.cartItems = [];
      saveCart([]);
    },
  },
});

export const {
  setCart,
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;