import { useEffect } from "react";
import Filter from "./Filter";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import {
  fetchMyProducts,
  myError,
  myItems,
  myStatus,
} from "./store/productSlice";

const Products = () => {
  const dispatch = useAppDispatch();

  //   const allProducts = useAppSelector((state) => state.productReducer.items);
  //   const error = useAppSelector((state) => state.productReducer.error);
  //   const status = useAppSelector((state) => state.productReducer.status);
  const status = useAppSelector(myStatus);
  const allProducts = useAppSelector(myItems);
  const error = useAppSelector(myError);

  console.log(allProducts);
  console.log(error);
  console.log(status);

  useEffect(() => {
    dispatch(fetchMyProducts());
  }, [dispatch]);

  return (
    <>
      <h2>Products</h2>
      <h4>products found - 0</h4>

      <Filter />

      <div className="d-flex">
        <div>
          <img src="" alt="" />
          <p>title</p>
          <p>desc</p>
          <p>category</p>
          <p>price</p>
          <p>rating</p>
        </div>
      </div>
    </>
  );
};
export default Products;
