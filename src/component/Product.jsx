import { useState } from "react";

function Product() {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 70000,
    category: "Electronics",
    inStock: true
  });

  function updateStock() {
    setProduct({
      ...product,
      inStock: false
    });
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <h2>{product.price}</h2>
      <h2>{product.category}</h2>
      <h2>{product.inStock ? "Available" : "Out of Stock"}</h2>

      <button onClick={updateStock}>
        Change Stock
      </button>
    </div>
  );
}

export default Product;