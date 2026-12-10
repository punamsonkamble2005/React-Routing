import React from "react";
const Product = ({ id, title, price, thumbnail }) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price}</p>
      <img src={thumbnail} alt={title} width="100" />
    </div>
  );
};

export default Product;
