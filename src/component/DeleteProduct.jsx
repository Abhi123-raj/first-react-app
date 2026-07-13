import axios from "axios"

function DeleteProduct({productId,getAllProducts}){

    function deleteProduct(){
        axios.delete("http://localhost:8083/api/products/"  +
            productId)
            .then(() => {
                console.log("Product deleted successfully !");
                getAllProducts();
            })
            .catch((err) => {
                console.log("error while deleting product!",err);
            });
    }
    return(
        <button className="delete-btn" onClick={deleteProduct}> Delete </button>

    );

}
export default DeleteProduct;