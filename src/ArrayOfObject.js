function ArrayList() {
    const productsList=[
    {id:1,name:"Laptop",price:65000 , category:"Electronics",inStock:true},
    {id:2,name:"Mouse",price:1000,category:"Electronics",inStock:true},
    {id:3,name:"Shoes",price:4500,category: "Faishon",inStock:false},
    {id:4,name:"T-Shirt",price:2000,category:"Faishon",inStock:true},
    {id:5,name:"Mobile",price:5000,category:"Electronics",inStock:false}
]

return(
    <div>
        <h2> Product List:</h2>
        {productsList.map(product => (
            <div key={product.id}>
                <h3>{product.name}</h3>
                <p> price:{product.price}</p>
             </div>   
        ))}
    </div>
);
}

export default ArrayList;