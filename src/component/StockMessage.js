function StockMessage() {
  const productsList = [
    { id: 1, name: "Laptop", price: 65000, category: "Electronics", inStock: true },
    { id: 2, name: "Mouse", price: 1000, category: "Electronics", inStock: true },
    { id: 3, name: "Shoes", price: 4500, category: "Fashion", inStock: false },
    { id: 4, name: "T-Shirt", price: 2000, category: "Fashion", inStock: true },
    { id: 5, name: "Mobile", price: 50000, category: "Electronics", inStock: false }
  ];

  const stockStatusList = productsList.map((product) => ({
    name: product.name,
    stockStatus: product.inStock ? "Available" : "Out of Stock"
  }));

  return (
    <div>
      <h2>Stock Status</h2>

      {stockStatusList.map((product, index) => (
        <div key={index}>
          <p>
            {product.name} - {product.stockStatus}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StockMessage;