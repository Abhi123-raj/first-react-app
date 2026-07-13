import axios from "axios";
import { useState } from "react";

function UpdateProduct() {
  const [errorMessage, setErrorMessage] = useState("");
  const [product, setProduct] = useState({
    id: "",
    name: "",
    price: "",
    imageurl: "",
  });

  function handleChange(e) {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  }

  function updateProduct() {
    console.log(product);

    axios
      .put("http://localhost:8083/api/products/" + product.id, product)
      .then(() => {
        alert("Product Updated Successfully");
        window.location.reload();
      })
      .catch((error) => {
        console.log("error while updating product", error);

        if (error.response) {
          setErrorMessage(error.response.data.message);
          setProduct({
            id: "",
            name: "",
            price: "",
            imageurl: "",
          });
        }
        else{
            setErrorMessage("Something went wrong");
        }
      });
  }

  return (
    <div className="update-container">
      <h2 className="update-title"> Update Product</h2>

      <input
        type="number"
        name="id"
        placeholder="Enter Product Id"
        value={product.id}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="text"
        name="name"
        placeholder="Enter Product Name"
        value={product.name}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="number"
        name="price"
        placeholder="Enter Product Price"
        value={product.price}
        onChange={handleChange}
      />

      <br />
      <br />

      <input
        type="text"
        name="imageurl"
        placeholder="Enter Image URL"
        value={product.imageurl}
        onChange={handleChange}
      />

      <br />
      <br />

      <button className="update-btn" onClick={updateProduct}>
        Update Product
      </button>

      {errorMessage && (
        <p style={{ color: "orange", marginTop: "10px" }}>{errorMessage}</p>
      )}
    </div>
  );
}

export default UpdateProduct;
