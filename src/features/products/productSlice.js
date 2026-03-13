import { createSlice } from "@reduxjs/toolkit";

const loadProducts = () => {
  const data = localStorage.getItem("products");
  return data ? JSON.parse(data) : [];
};

const initialState = {
  products: loadProducts()
};

const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {

    addProduct: (state, action) => {
      state.products.push(action.payload);

      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    },

    deleteProduct: (state, action) => {

      state.products = state.products.filter(
        product => product.id !== action.payload
      );

      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    },

    updateProduct: (state, action) => {

      const index = state.products.findIndex(
        p => p.id === action.payload.id
      );

      if (index !== -1) {
        state.products[index] = action.payload;
      }

      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    }

  }
});

export const { addProduct, deleteProduct, updateProduct } =
  productSlice.actions;

export default productSlice.reducer;