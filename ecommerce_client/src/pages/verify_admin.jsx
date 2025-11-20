import Footer from "../components/footer"
import Header from "../components/header"
import Toast from "../components/toast"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const VerifyAdmin = () => {
    const [code, setCode] = useState("");
        
    const navigate = useNavigate();
    
        const submitHandler = (e) => {
            e.preventDefault();
            const email = window.sessionStorage.getItem("usermail");
            const formData = JSON.stringify({authCode: code, email: email});
    
            fetch("https://ecommmerce-api.onrender.com/admin/verify", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: formData
    
        })
        .then(res => res.json())
        .then(response => {
            if (response.type === "error") {
                return Toast.fire({icon: "errror", title: response.message})
            }
            Toast.fire({icon: "success", title: response.message})
            navigate("/admin/login")
        })
        .catch(() => {
            return Toast.fire({icon: "error", title: "Network error"})
        })
    }
    return  (
        <>
            <Header />
                <main className="product-details">
                    <h2>Verify Email</h2>
                    <p>Enter the code sent to your email address to proceed</p>
                    <div className="form-container">
                        <form onSubmit={submitHandler} method="post">
                            <div>
                                <label htmlFor="code">
                                    <p>Verificaion Code</p>
                                </label>
                                <input type="text" name="code" onChange={(e) => setCode(e.target.value)} />
                            </div>
                            <input type="submit" value="verify Account"/>
                        </form>
                    </div>
                </main>
            <Footer />
        </>
        
    )
}
export default VerifyAdmin;