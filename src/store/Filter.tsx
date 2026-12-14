import { memo } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { clearFilter, filterCategories, categories } from "./productSlice";

const Filter = () => {
  const dispatch = useAppDispatch();
  const allCategories = useAppSelector(categories);
  console.log("filter component render");
  return (
    <>
      {allCategories.map((item) => {
        return (
          <button
            key={item}
            onClick={() => dispatch(filterCategories({ item: item }))}
          >
            {item}
          </button>
        );
      })}
      <button onClick={() => dispatch(clearFilter())}>clear</button>
    </>
  );
};
export default memo(Filter);
