import React, { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router";

import data from "./product.json";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";

const Product = ({ id, thumbnail, title, brand, price, desc, rating }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <Link
        to={`/details/${id}`}
        style={{ color: "#000", textDecoration: "none" }}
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
            <b>Brand:</b> {brand}
          </p>
          <p>
            <b>Price:</b> ₹{price}
          </p>
          <p>{desc}</p>
          <Rating value={rating} readOnly />
        </Box>
      </Link>
    </Card>
  );
};

const PList = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();

  const products = useMemo(() => {
    const brands = searchParams.get("brand");
    const rating = searchParams.get("rating");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    const brandArr = brands ? brands.split(",") : [];

    let result = data.categories.flatMap((cat) => cat.products);

    // Category filter
    if (category && category !== "all") {
      const selectedCategory = data.categories.find(
        (cat) => cat.id == category,
      );

      result = selectedCategory ? selectedCategory.products : [];
    }

    // Brand filter
    if (brandArr.length > 0) {
      result = result.filter((p) => brandArr.includes(p.brand));
    }

    // Rating filter
    if (rating > 0) {
      result = result.filter((p) => p.rating >= rating);
    }

    // Price filter
    if (minPrice && maxPrice) {
      result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);
    } else if (minPrice) {
      result = result.filter((p) => p.price >= minPrice);
    } else if (maxPrice) {
      result = result.filter((p) => p.price <= maxPrice);
    }

    return result;
  }, [category, searchParams]);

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
