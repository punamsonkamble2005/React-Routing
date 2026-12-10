import React, { useMemo } from "react";
import { useMatch } from "react-router";
import data from "./product.json";
import CheckBoxList from "./CheckBoxList";

const FilterByBrand = () => {
  const match = useMatch("/:category");
  const category = match?.params?.category;

  const brands = useMemo(() => {
    const products =
      !category || category === "all"
        ? data.categories.flatMap((cat) => cat.products)
        : data.categories.find((cat) => cat.id === Number(category))
            ?.products || [];

    return Array.from(new Set(products.map((prod) => prod.brand)));
  }, [category]);

  return (
    <div>
      <CheckBoxList items={brands} paramName="brand" />
    </div>
  );
};

export default FilterByBrand;
