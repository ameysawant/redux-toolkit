import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "./store";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  images: string;
};

type ProductState = {
  items: Product[];
  filteredItems: Product[];
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error: null | string;
};

const initialState: ProductState = {
  items: [],
  filteredItems: [],
  status: "idle",
  error: null,
};

export const fetchMyProducts = createAsyncThunk(
  "products/get",
  async (arg, thunkApi) => {
    console.log(thunkApi);
    try {
      const response = await fetch("https://dummyjson.com/products?limit=20");

      if (!response.ok) {
        const errorData = await response.json();
        // return thunkApi.rejectWithValue(
        //   errorData.message || `My Api Error ${response.status}`,
        // );
        throw new Error(errorData.message || `My Api Error ${response.status}`);
      }
      const data = await response.json();
      return data.products;
    } catch (error) {
      console.log(error);
      const message = error instanceof Error ? error.message : "Network Error";
      return thunkApi.rejectWithValue(message);
    }
  },
);

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    filterCategories: (state, action) => {
      console.log(action);
      const { item } = action.payload;
      if (item) {
        state.filteredItems = state.items.filter((c) => c.category === item);
      }
    },
    clearCategories: (state) => {
      state.filteredItems = state.items;
    },
    // fetchMyProductsPending: (state) => {
    //   state.status = "pending";
    //   state.error = null;
    // },
    // fetchMyProductsFullfilled: (state, action) => {
    //   console.log(action);
    //   state.status = "fulfilled";
    //   state.items = action.payload;
    // },
    // fetchMyProductsRejected: (state, action) => {
    //   console.log(action);
    //   state.status = "rejected";
    //   state.error = action.payload;
    // },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMyProducts.pending, (state) => {
      state.status = "pending";
      state.error = null;
    });
    builder.addCase(fetchMyProducts.fulfilled, (state, action) => {
      // console.log(action);
      state.status = "fulfilled";
      state.items = action.payload;
      state.filteredItems = action.payload;
    });
    builder.addCase(fetchMyProducts.rejected, (state, action) => {
      // console.log(action);
      state.status = "rejected";
      state.error = action.payload as string;
    });
  },
});

// export const fetchMyProducts = () => {
//   return async (dispatch: AppDispatch) => {
//     dispatch(fetchMyProductsPending());
//     try {
//       const response = await fetch("https://dummyjson.com/products?limit=20");

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || `My Api Error ${response.status}`);
//       }

//       const data = await response.json();
//       dispatch(fetchMyProductsFullfilled(data.products));
//     } catch (error) {
//       const message = error instanceof Error ? error.message : "Network Error";
//       dispatch(fetchMyProductsRejected(message));
//     }
//   };
// };

export const {
  // fetchMyProductsPending,
  // fetchMyProductsFullfilled,
  // fetchMyProductsRejected,
  filterCategories,
  clearCategories,
} = productSlice.actions;

export default productSlice.reducer;

export const myStatus = (state: RootState) => state.productReducer.status;
export const myFilteredItems = (state: RootState) =>
  state.productReducer.filteredItems;
export const myError = (state: RootState) => state.productReducer.error;
export const myCategories = (state: RootState) => {
  return [...new Set(state.productReducer.items.map((item) => item.category))];
};
