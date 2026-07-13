import { useState } from "react";
import axios from "axios";

function SearchById({ setProducts }) {
  const [searchId, setSearchId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(event) {
    setSearchId(event.target.value);
  }

  function getProductById() {
    axios
      .get(`http://localhost:8083/api/products/${searchId}`)
      .then((response) => {
        setProducts([response.data]);
        setErrorMessage("");
      })
      .catch((error) => {
        console.log("Error while fetching product by id", error);
        // alert("Product Not Found");
        setProducts([]);

        if (error.response) {
          setErrorMessage(error.response.data.message);
        } else {
          setErrorMessage("Something went wrong");
        }
      });
  }

  return (
    <div className="search-container">
      <input
        type="number"
        placeholder="Enter Product ID"
        value={searchId}
        onChange={handleChange}
      />

      <button onClick={getProductById}>Search</button>

      {errorMessage && (
        <p style={{ color: "red", marginTop: "10px" }}>{errorMessage}</p>
      )}
    </div>
  );
}

export default SearchById;
