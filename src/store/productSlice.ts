import {
  createAsyncThunk,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";
import type { RootState } from "./store";

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  images: string[];
};

type ProductState = {
  items: Product[];
  filteredItems: Product[];
  status: "idle" | "pending" | "fulfilled" | "failed";
  error: string | null;
};

const initialState: ProductState = {
  items: [],
  filteredItems: [],
  status: "idle",
  error: null,
};

// export const fetchProducts = createAsyncThunk("products/fetch", async () => {
//   const res = await fetch("https://dummyjson.com/products?limit=20");
//   if (!res.ok) throw new Error("Failed to fetch products");
//   const data: { products: Product[] } = await res.json();
//   return data.products;
// });

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/fetch", async (_, thunkAPI) => {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=20");

    if (!res.ok) {
      return thunkAPI.rejectWithValue(`Server error: ${res.status}`);
    }

    const data: { products: Product[] } = await res.json();
    return data.products;
  } catch {
    return thunkAPI.rejectWithValue("Network error: Failed to fetch products");
  }
});

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    filterCategories: (state, action) => {
      const { item } = action.payload;
      if (item) {
        state.filteredItems = state.items.filter((c) => c.category === item);
      }
    },
    clearFilter: (state) => {
      state.filteredItems = state.items;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Unknown error";
      });
  },
});

export const { filterCategories, clearFilter } = productSlice.actions;
export default productSlice.reducer;

export const allProducts = (state: RootState) => {
  return state.products.items;
};
// export const categories = (state: RootState) => {
//   return [...new Set(state.products.items.map((i) => i.category))];
// };

const selectItems = (state: RootState) => state.products.items;
export const categories = createSelector([selectItems], (items) => {
  return [...new Set(items.map((i) => i.category))];
});

export const filteredProducts = (state: RootState) => {
  return state.products.filteredItems;
};
export const status = (state: RootState) => {
  return state.products.status;
};
