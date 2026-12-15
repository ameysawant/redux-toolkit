import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import {
  fetchProducts,
  status,
  filteredProducts,
  errors,
} from "./exampleSlice";

import Filter from "./Filter";

const Products = () => {
  const dispatch = useAppDispatch();
  const filteredProductItems = useAppSelector(filteredProducts);
  const statuses = useAppSelector(status);
  const error = useAppSelector(errors);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (statuses === "pending") return <p>Loading...</p>;

  if (error) return <p>{error ?? "some error"}...</p>;

  console.log("products component render");
  return (
    <>
      <Filter />
      <hr />
      products found - {filteredProductItems.length}
      <div className="d-flex">
        {filteredProductItems.length > 0 ? (
          filteredProductItems.map((item) => (
            <div key={item.id}>
              <img src={item.images[0]} alt="" width={150} />
              <p>{item.title}</p>
              <p>{item.description}</p>
              <p>{item.category}</p>
              <p>{item.price}</p>
              <p>{item.rating}</p>
            </div>
          ))
        ) : (
          <h2>No products found in this category.</h2>
        )}
      </div>
    </>
  );
};

export default Products;
