import { useState } from "react";
import "./ProductForm.css";
import axios from "axios";

function ProductForm({ getAllProducts }) {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    imageurl: "",
    // brand: "",
    // category: "",
    // quantity: "",
    // inStock: "",
    // description: ""
  });

  const [error, setError] = useState({}); //change 1

  function handleChange(event) {
    const { name, value } = event.target;

    setProduct({
      ...product,
      [name]: value,
    });

    //remove the error message when user starts correcting the filed
    //change 2
    setError({
      ...error,
      [name]: "",
    });
  }

  function saveProduct(event) {
    event.preventDefault();
    console.log(product);
    axios
      .post("http://localhost:8083/api/products", product)
      .then((response) => {
        console.log("Product Saved:", response.data);

        alert("Product Saved Successfully");

        setError({});
      })
      .catch((error) => {
        console.log(error.response.data);

        setError(error.response.data.map);
      });
  }

  return (
    <div className="product-form-page">
      <div className="product-form-card">
        <h2 className="form-title">Product Management</h2>

        <form onSubmit={saveProduct}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter Product Name"
            />
            {error.name && <p style={{ color: "red" }}>{error.name}</p>}
          </div>

          <div className="form-group">
            <label>Product Price</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter Product Price"
            />
            {error.price && <p style={{ color: "red" }}>{error.price}</p>}
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="imageurl"
              value={product.imageurl}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter Image URL"
            />
            {error.imageurl && <p style={{ color: "red" }}>{error.imageurl}</p>}
          </div>

          {/* <div className="form-group">
                        <label>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={product.category}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter Category"
                        />
                    </div> */}

          {/* <div className="form-group">
                        <label>Brand</label>
                        <input
                            type="text"
                            name="brand"
                            value={product.brand}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter Brand"
                        />
                    </div> */}

          {/* <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            value={product.quantity}
                            onChange={handleChange}
                            className="form-input"
                            placeholder="Enter Quantity"
                        />
                    </div> */}
          {/*  
                    <div className="form-group">
                        <label>Stock Status</label>
 
                        <select
                            name="inStock"
                            value={product.inStock}
                            onChange={handleChange}
                            className="form-input"
                        >
                            <option value="">Select Status</option>
                            <option value="true">In Stock</option>
                            <option value="false">Out of Stock</option>
                        </select>
                    </div>
 
                    <div className="form-group">
                        <label>Description</label>
 
                        <textarea
                            name="description"
                            value={product.description}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder="Enter Product Description"
                        />
                    </div> */}

          <button type="submit" className="submit-btn">
            Save Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
