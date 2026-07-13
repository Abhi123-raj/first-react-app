import { useEffect, useState } from "react";
import DeleteProduct from "./DeleteProduct";
import axios from "axios";
import "./ProductList.css";
import SearchById from "./SearchById";
import { Link } from "react-router-dom";

//import Product from "./Product";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts();
  }, []);

  async function getAllProducts() {
    try {
      const response = await axios.get("http://localhost:8083/api/products");

      setProducts(response.data);
    } catch (error) {
      console.log("Error while fetching products", error);
    }
  }
  return (
    <div className="product-list-page">
      <h1 className="list-title">Product List</h1>

      <SearchById setProducts={setProducts} />

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>

            <p>
              <strong>Price:</strong>₹{product.price}
            </p>

            <div>
              <Link to={"/product/" + product.id}>View</Link>
              <Link to={"/edit-product/" + product.id}> Edit </Link>
            </div>

            <div className="image-box">
              <img
                src={product.imageurl}
                alt="no image"
                className="product-image"
              />
              <div />
            </div>

            <br />

            <DeleteProduct
              productId={product.id}
              getAllProducts={getAllProducts}
            />

            {/* <p>
                            <strong>Category:</strong>
                            {product.category}
                        </p> */}

            {/* <p>
                            <strong>Brand:</strong>
                            {product.brand}
                        </p>
 
                        <p>
                            <strong>Quantity:</strong>
                            {product.quantity}
                        </p>
  */}
            {/* <p>
                            <strong>Stock:</strong>
                            {product.inStock ? "In Stock" : "Out of Stock"}
                        </p>
 
                        <p>
                            <strong>Description:</strong>
                            {product.description}
                        </p> */}
          </div>
        ))}
      </div>
    </div>
  );
}
export default ProductList;
