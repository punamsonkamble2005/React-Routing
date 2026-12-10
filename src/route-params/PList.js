import React, { useMemo } from "react";

import { Link, useParams, useSearchParams } from "react-router";

import data from "./data.json";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

const Product = ({ id, thumbnail, title, price, desc }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <Link
        to={`/details/${id}`}
        style={{
          color: "#000",
          textDecoration: "none",
        }}
      >
        <img
          src={thumbnail}
          alt={title}
          style={{
            width: "100%",
            height: 200,
            objectFit: "contain",
          }}
        />

        <Box sx={{ p: 2 }}>
          <h3>{title}</h3>

          <p>
            <b>Price:</b> ₹{price}
          </p>

          <p>{desc}</p>
        </Box>
      </Link>
    </Card>
  );
};

const PList = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const brandParam = searchParams.get("brand");

  const products = useMemo(() => {
    let categoryProducts;
    // All categories ke products
    if (!category || category === "all") {
      categoryProducts = data.categories.flatMap((cat) => cat.products);
    } else {
      // Selected category ke products
      const selectedCategory = data.categories.find(
        (cat) => cat.id === Number(category),
      );
      categoryProducts = selectedCategory ? selectedCategory.products : [];
    }

    const selectedBrands = brandParam
      ? brandParam.split(",").filter(Boolean)
      : [];

    if (selectedBrands.length > 0) {
      return categoryProducts.filter((p) => selectedBrands.includes(p.brand));
    }

    return categoryProducts;
  }, [category, brandParam]);

  return (
    <>
      <h2>Product List</h2>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
            <Product {...p} />
          </Grid>
        ))}
      </Grid>

      {products.length === 0 && <h3>No Products Found</h3>}
    </>
  );
};

export default PList;
