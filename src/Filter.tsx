import { useAppDispatch, useAppSelector } from "./store/hooks";
import {
  filterCategories,
  clearCategories,
  myCategories,
} from "./store/productSlice";

const Filter = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector(myCategories);

  return (
    <>
      {categories.length > 0 &&
        categories.map((item) => {
          return (
            <button
              onClick={() => dispatch(filterCategories({ item }))}
              key={item}
            >
              {item}
            </button>
          );
        })}
      <button onClick={() => dispatch(clearCategories())}>clear</button>
    </>
  );
};
export default Filter;
