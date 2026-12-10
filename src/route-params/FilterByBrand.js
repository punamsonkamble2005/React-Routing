import React from "react";
import data from "./data.json";
import CheckBoxList from "./CheckBoxList";

const brands = Array.from(
  new Set(data.products?.map((prod) => prod.brand) || []),
);

const FilterByBrand = () => {
  return (
    <div>
      <CheckBoxList items={brands} paramName="brand" />
    </div>
  );
};

export default FilterByBrand;
