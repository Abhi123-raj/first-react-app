
function FilterProduct() {
  const productsList = [
    {id:1,name:"Laptop",price:65000,category:"Electronics",inStock:true},
    {id:2,name:"Mouse",price:1000,category:"Electronics",inStock:true},
    {id:3,name:"Shoes",price:4500,category:"Faishon",inStock:false},
    {id:4,name:"T-Shirt",price:2000,category:"Faishon",inStock:true},
    {id:5,name:"Mobile",price:5000,category:"Electronics",inStock:false}
  ];

  const filteredProduct = productsList.filter(
    (product) => product.category === "Electronics" && product.id !=5
  );

return (
  <div>
    {filteredProduct.map((product) => (
      <div key={product.id}>
        <h3> <u>Product Details are :-</u></h3>
        <p>{product.id}</p>
        <p>{product.name}</p>
        <p>{product.price}</p>
        <p>{product.category}</p>
      </div>
    ))}
  </div>
);

}
export default FilterProduct;
