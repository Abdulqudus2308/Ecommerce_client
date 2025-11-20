import { Link, useNavigate } from "react-router-dom";
import Toast from "./toast";
const Header = () => {
    const adminToken = window.sessionStorage.getItem("admintk");
    const navigate = useNavigate();

    const logout = () => {
        window.sessionStorage.removeItem("admintk");
        Toast.fire({icon: "success", title: "Logged out"})
        navigate("/")
    }

    return (
        <header className="flex">
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
            </ul>
        </nav>

        {/*<!-- <img src="images/geegstack-standalone.png" alt="Geegstack Logo" id="logo"> -->*/}
        <h3 class="title">Geegstack Store</h3>

        {/*<!-- <img src="../images/search-icon.svg" alt="Search" id="search-icon"> -->
     
        <!-- <div>
            <a href="/products/new">
                <button class="price">Add Product</button>
            </a>

            <form 
            action="/admin/logout" 
            method="post" 
            onsubmit="return confirm('Are you sure you want to logout?')"
            >
                <button type="submit">Logout</button>
            </form>
        </div> --> */}
        {
            adminToken ?
            <button class="price" onClick={logout}> Logout</button>
            :
                <Link to="/admin/login">
                    <button class="price">Login</button>
                </Link>
            
        }
        

        {/*<!-- <a href="/admin/login">
            <button class="price">Login</button>
        </a> -->*/}
        </header>
    )
}




export default Header;