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

export const fetchProducts = createAsyncThunk(
  "products/get",
  async (_, thunkAPI) => {
    // console.log(_);
    // console.log(thunkAPI);
    try {
      const res = await fetch("https://dummyjson.com/products?limit=20");
      console.log(res);
      if (!res.ok) {
        const errorData = await res.json();
        console.log(errorData);
        // return thunkAPI.rejectWithValue(`Server error: ${res.status}`);
        throw new Error(errorData.message || `Server error: ${res.status}`);
      }

      const data: { products: Product[] } = await res.json();
      return data.products;
    } catch (error) {
      console.log("my error - ", error);
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : "Network error",
      );
    }
  },
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    // fetchProductsStart: (state) => {
    //   state.status = "pending";
    //   state.error = null;
    // },
    // fetchProductsSuccess: (state, action: PayloadAction<Product[]>) => {
    //   state.status = "fulfilled";
    //   state.items = action.payload;
    //   state.filteredItems = action.payload;
    // },
    // fetchProductsFailure: (state, action: PayloadAction<string>) => {
    //   state.status = "failed";
    //   state.error = action.payload;
    // },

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
        console.log(action);
        state.status = "fulfilled";
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        console.log(action);
        state.status = "failed";
        state.error =
          (action.payload as string) ?? action.error.message ?? "Unknown error";
      });
  },
});

// export const fetchProducts = () => {
//   return async (dispatch: AppDispatch) => {
//     dispatch(fetchProductsStart());

//     try {
//       const res = await fetch("https://dummyjson.com/products?limit=20");

//       if (!res.ok) {
//         throw new Error(`Server error: ${res.status}`);
//       }

//       const data: { products: Product[] } = await res.json();
//       dispatch(fetchProductsSuccess(data.products));
//     } catch (error) {
//       console.log("check my error ", error);
//       const message = error instanceof Error ? error.message : "Network error";
//       dispatch(fetchProductsFailure(message));
//     }
//   };
// };

export const { filterCategories, clearFilter } = productSlice.actions;

// export const {
//   fetchProductsStart,
//   fetchProductsSuccess,
//   fetchProductsFailure,
//   filterCategories,
//   clearFilter,
// } = productSlice.actions;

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
export const errors = (state: RootState) => {
  return state.products.error;
};
