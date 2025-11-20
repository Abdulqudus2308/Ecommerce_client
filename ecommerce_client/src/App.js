
import './App.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from './pages/home';
import ProductPage from './pages/products';
import ProductDetailsPage from './pages/productDetails';
import AddProductPage from './pages/addproduct'
import EditProductPage from './pages/editproduct';
import AdminSignupPage from './pages/admin_signup';
import AdminLogin from './pages/admin_login';
import VerifyAdmin from './pages/verify_admin';

function App() {
 return (
    <BrowserRouter>
        <Routes>
            <Route path='/' Component={HomePage} />
            <Route path='/products' Component={ProductPage} />
            <Route path='/products/:id' Component={ProductDetailsPage} />
            <Route path='/addproduct' Component={AddProductPage} />
            <Route path='/products/:id/edit' Component={EditProductPage} />
            <Route path='/admin/login' Component={AdminLogin} />
            <Route path='/admin/signup' Component={AdminSignupPage} />
            <Route path='/admin/verify-email' Component={VerifyAdmin} />

        </Routes>
    </BrowserRouter>
 );
}

export default App;
