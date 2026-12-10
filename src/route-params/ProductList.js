import React, { useMemo } from "react";
import { useParams, useSearchParams } from "react-router";

import data from "./data.json";
import Product from "./Product";

import Grid from "@mui/material/Grid";

const ProductList = () => {
  const { category } = useParams();

  const [searchParams] = useSearchParams();

  const products = useMemo(() => {
    const brands = searchParams.get("brand");
    const arr = brands?.split(",");

    if (arr?.length > 0) {
      return data?.products?.filter((p) => arr.includes(p.brand));
    }

    if (category === "all") {
      return data?.products;
    }

    return data?.products?.filter((p) => p?.categoryId == category);
  }, [category, searchParams]);

  return (
    <Grid container spacing={2}>
      {products?.map((p) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={p.id}>
          <Product {...p} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductList;
