import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./Slices/productSlice";
import wishlistReducer from "./Slices/wishlistSlice";
import cartReducer  from "./Slices/cartSlice" 

const store = configureStore({
  reducer: {
    product: productReducer,
    wishlist: wishlistReducer,
    cart: cartReducer
  },
});

export default store;