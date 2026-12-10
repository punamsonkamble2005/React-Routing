import React from "react";
import { useParams } from "react-router";
import data from "./data.json";

const ProductDetails = () => {
  const { productId } = useParams();

  const prod = data.products.find((p) => p.id == productId);

  if (!prod) {
    return <h3>Product Not Found</h3>;
  }

  return (
    <>
      <h3>Product Details</h3>

      <img src={prod.thumbnail} alt={prod.title} width="200" />

      <h2>{prod.title}</h2>

      <p>Product ID: {prod.id}</p>

      <p>Category ID: {prod.categoryId}</p>

      <p>Price: ₹{prod.price}</p>

      <p>Description: {prod.description}</p>
    </>
  );
};

export default ProductDetails;
