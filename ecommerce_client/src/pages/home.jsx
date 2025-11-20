import manImg from "../assets/images/man.png"
import Header from "../components/header";
import Footer  from "../components/footer";
const HomePage = () => {
    return (
        <>
        <Header/>

    <main class="home">
        <section class="flex">
            <div>
                <p>SHOP ALL YOUR PRODUCTS</p>
                <p class="big">At the Best Prices</p>
                <p>Enjoy up to 30% discount when you buy up to <u>5 products</u> as a Geegstacker!</p>

                <a href="/products" class="explore-btn">Explore </a>
            </div>
            <img src={manImg} alt=""/>
        </section>
    </main>
    <Footer/>
    </>
    )
}
export default HomePage;

    