import Header from "../components/header"
import Footer from "../components/footer"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Toast from "../components/toast";

const AddProductPage = () => {
    const [form, setform] = useState({name: "", price: "", category: "", description: "", images: ""});
    const inputChange = (e) => {
    setform({...form, [e.target.name]: e.target.value});
    }

    const fileChange = (e) => {
        setform({...form, images: e.target.files[0]});
    }

    const adminToken = window.sessionStorage.getItem("admintk");
    const navigate=useNavigate();

    useEffect(() => {
        if (!adminToken) {
            Toast.fire({icon: "error", title: "You need to be logged in!"})
            .then(() => navigate("/admin/login"))
        }
    })

    const submitHandler = (e) => {
        e.preventDefault();
        const  formObj = {...form, price: parseFloat(form.price)};
        const formData = new FormData();
        for (const prop in formObj) {
            formData.append(prop, formObj[prop])   
        }


        fetch("https://ecommmerce-api.onrender.com/products/", {
        method: "POST",
        headers: { token: "Bearer " + adminToken},
        body: formData
    })
    .then(res=> res.json())
    .then(response => {
       if (response.type === "error") {
        return Toast.fire({icon: "error", title: response.message})
       }
       Toast.fire({icon: "success", title: response.message})
       navigate("/products/" + response.productId)
    })
    .catch(() => {
        return Toast.fire({icon: "error", title: "Network error"})
    })
}
    return (
        
        <>
            <Header />
            <main className="product-details">
                <h2>Add Product</h2>
                <p class="error"></p>
                <div class="form-container">
                    <form  method="post" onSubmit={submitHandler}>
                        <div>
                            <label for="name">
                                <p>Product Name</p>
                            </label>
                            <input type="text" name="name" id="" onChange={inputChange} value={form.name} />
                        </div>
                        <div>
                            <label for="price">
                                <p>Product Price</p>
                            </label>
                            <input type="number" name="price"  onChange={inputChange} id="" value={form.price}/>
                        </div>
                        <div>
                            <label for="description">
                                <p>Product Description</p>
                            </label>
                            <textarea name="description" id="" cols="30" rows="10" onChange={inputChange} value={form.description}></textarea>
                        </div>
                        <div>
                            <label for="image">
                                <p>Product Image</p>
                            </label>
                            <input type="file" accept="image/*" name="images" id="" onChange={fileChange}  />
                        </div>
                        <div>
                            <label for="category">
                                <p>Product category</p>
                            </label>
                            <select name="category" id="" onChange={inputChange}>
                                <option value="Accessory">Accessory</option>

                                <option value="Gadget">Gadget</option>

                                <option value="Grocery">Grocery</option>
                            </select>
                        </div>
                        <input type="submit" value="Create Product"/>
                    </form>
                </div>
            </main>    
            <Footer />
        </>
    )
}
export default AddProductPage;