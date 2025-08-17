import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div>
      <div className="sec-des">
        <img src={product.image} width="130px" height="130px" />
        <div>{product.title}</div>
        <p>{product.price}</p>
        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
