import React from "react";
import { useParams } from "react-router";
import data from "./products.json";

const ProductProfile = () => {
  const { category } = useParams();

  const product = data.find((p) => p.category === category);

  if (!product) {
    return <h3>Category Not Found</h3>;
  }

  return (
    <>
      <h3>Product Profile</h3>

      <div style={{ display: "flex", gap: "20px" }}>
        {product.products.map((item) => (
          <div key={item.id}>
            <img
              src={item.imageUrl}
              alt={item.name}
              width="180"
              height="150"
              style={{ objectFit: "cover" }}
            />

            <h4>{item.name}</h4>

            <p>Price: ₹{item.price}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductProfile;
