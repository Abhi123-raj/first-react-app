import { Link } from "react-router-dom";
function Navbar(){
    return(
        <nav className="nav">

            {/* instead of normal html ,<a href="/add-product",we use react router */}

            <Link to="/">Product List</Link>

            {/* because link change page without full browser reload */}

            <Link to="/add-product">Add Product</Link>

        </nav>
    );
}
export default Navbar;