import './App.css';
import ProductForm from './component/ProductForm.jsx';
import ProductList from './component/ProductList.jsx';
import SearchById from './component/SearchById.jsx';
import UpdateProduct from './component/UpdateProduct.jsx';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from './component/NavBar.jsx';

function App() {
  return (
    // <div>
    //   <ProductForm />
    //   <ProductList />
    //   <UpdateProduct/>
    // </div>

    <BrowserRouter>
    <div className="app-container">
      <h1 className="app-title"> Product Management</h1>
      <Navbar/>
      <Routes>
        {/* routes coontains all route definition */}
        <Route path="/" element={<ProductList/>}/>

        <Route path="/add-product" element={<ProductForm/>}/>

        <Route path="/product/:id" element={<SearchById/>}/>

        <Route path="/edit-product/:id" element={<UpdateProduct/>}/>

      </Routes>
    </div>
    </BrowserRouter>
  );
}
export default App;