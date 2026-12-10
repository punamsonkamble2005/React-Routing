import React from "react";

import { useParams } from "react-router";

import data from "./product.json";

const ProductDetails = () => {
  const { productId } = useParams();

  // Product and its category find karna
  const category = data.categories.find((cat) =>
    cat.products.some((p) => p.id === Number(productId)),
  );

  const prod = category?.products.find((p) => p.id === Number(productId));

  if (!prod) {
    return <h3>Product Not Found</h3>;
  }

  return (
    <>
      <h2>Product Details</h2>

      <img
        src={prod.image}
        alt={prod.title}
        width="250"
        style={{ objectFit: "contain" }}
      />

      <h2>{prod.title}</h2>

      <p>
        <b>Product ID:</b> {prod.id}
      </p>

      <p>
        <b>Category:</b> {category.category}
      </p>

      <p>
        <b>Category ID:</b> {category.id}
      </p>

      <p>
        <b>Brand:</b> {prod.brand}
      </p>

      <p>
        <b>Price:</b> ₹{prod.price}
      </p>

      <p>
        <b>Description:</b> {prod.desc}
      </p>
    </>
  );
};

export default ProductDetails;
