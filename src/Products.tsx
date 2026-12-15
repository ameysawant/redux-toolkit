import { useEffect } from "react";
import Filter from "./Filter";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import {
  fetchMyProducts,
  myError,
  myFilteredItems,
  myStatus,
} from "./store/productSlice";

const Products = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(myStatus);

  const error = useAppSelector(myError);
  const filteredProducts = useAppSelector(myFilteredItems);

  useEffect(() => {
    dispatch(fetchMyProducts());
  }, [dispatch]);

  if (status === "pending") {
    return <h2>loading.....</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <>
      <h2>Products</h2>
      <h2>products found - {filteredProducts && filteredProducts.length}</h2>

      <Filter />

      <div className="d-flex">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => {
            return (
              <div key={item.id}>
                <img src={item.images[0]} alt={item.title} width={150} />
                <p>{item.title}</p>
                <p>{item.description}</p>
                <p>{item.category}</p>
                <p>{item.price}</p>
                <p>{item.rating}</p>
              </div>
            );
          })
        ) : (
          <h2>products not found</h2>
        )}
      </div>
    </>
  );
};
export default Products;
