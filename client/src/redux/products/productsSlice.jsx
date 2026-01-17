import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  loading: false,
  errors: { isError: false, show: false, msg: "" },
  filters: {
    search: "",
    category: "all",
    company: "all",
    sortBy: "a-z",
    price: 0,
    minPrice: 0,
    maxPrice: 0,
    shipping: false,
  },
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: build => {},
});

export default productsSlice.reducer;
