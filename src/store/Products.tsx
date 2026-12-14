import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { fetchProducts, status, filteredProducts } from "./productSlice";

import Filter from "./Filter";

const Products = () => {
  const dispatch = useAppDispatch();
  const filteredProductItems = useAppSelector(filteredProducts);
  const statuses = useAppSelector(status);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (statuses === "pending") return <p>Loading...</p>;

  console.log("products component render");
  return (
    <>
      <Filter />
      <hr />
      products found - {filteredProductItems.length}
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
    </>
  );
};

export default Products;
